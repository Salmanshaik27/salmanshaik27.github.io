#!/usr/bin/env python3
"""Writes the German, French and Italian pages from the English ones.

1. Build the site:            jekyll build -d /tmp/site
2. Write the translated pages: python3 bin/translate.py /tmp/site
3. Commit the folders de/, fr/ and it/.

The page list is in _data/languages.yml, the texts are in bin/translations/.
English text without a translation stays English and is printed at the end.
"""
import json, os, re, sys
from bs4 import BeautifulSoup, NavigableString, Tag

SITE = sys.argv[1]
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGIN = "https://salmanshaik.ch"
LANGS = {"de": ("Deutsch", "de_CH", "Aus dem Englischen übersetzt"),
         "fr": ("Français", "fr_CH", "Traduit de l'anglais"),
         "it": ("Italiano", "it_CH", "Tradotto dall'inglese")}
INLINE = {"a", "b", "strong", "em", "i", "span", "br", "small", "u", "sup", "sub", "code", "mark", "abbr"}
SKIP = {"script", "style", "svg", "noscript", "iframe"}
ATTRS = ("alt", "aria-label", "title", "placeholder")
PAGES = re.findall(r"^\s+- (/\S*)", open(f"{REPO}/_data/languages.yml").read(), re.M)


def norm(s):
    return re.sub(r"\s+", " ", s).strip().replace("’", "'")


def only_inline(e):
    return all(not isinstance(c, Tag) or (c.name in INLINE and only_inline(c)) for c in e.children)


def units(e):
    """Smallest elements that hold a whole sentence, plus loose text beside other blocks."""
    if e.name in SKIP or "langsw" in (e.get("class") or []):
        return
    if only_inline(e) and any(type(c) is NavigableString and re.search(r"\w", c) for c in e.children):
        yield e
        return
    for c in list(e.children):
        if isinstance(c, Tag):
            yield from units(c)
        elif type(c) is NavigableString and re.search(r"[^\W\d_]", c):
            yield c


def pack(e, tags):
    """Inner text with numbered markers for the inline tags."""
    out = ""
    for c in e.children:
        if isinstance(c, Tag):
            tags.append(c)
            n = len(tags)
            out += f"<{n}/>" if not c.contents else f"<{n}>{pack(c, tags)}</{n}>"
        elif type(c) is NavigableString:
            out += str(c)
    return out


def unpack(text, tags, soup):
    """The reverse of pack: puts the real tags around the translated text."""
    root = soup.new_tag("x")
    stack = [root]
    for part in re.split(r"(</?\d+/?>)", text):
        m = re.fullmatch(r"<(/?)(\d+)(/?)>", part)
        if not m:
            if part:
                stack[-1].append(NavigableString(part))
        elif m[1]:
            stack.pop()
        else:
            t = tags[int(m[2]) - 1]
            t.extract()
            t.clear()
            stack[-1].append(t)
            if not m[3]:
                stack.append(t)
    assert len(stack) == 1, text
    return list(root.contents)


def link(url, lang):
    path, _, anchor = url.partition("#")
    if path in PAGES:
        return f"/{lang}{path}" + ("#" + anchor if anchor else "")
    if url.startswith("assets/"):
        return "/" + url
    return url


def translate(page, lang, words, missing):
    soup = BeautifulSoup(open(f"{SITE}{page}index.html", encoding="utf-8").read(), "html.parser")
    name, locale, note = LANGS[lang]

    def tr(s):
        k = norm(s)
        if k not in words:
            missing.setdefault(k, page)
        return words.get(k, s)

    for u in list(units(soup.body)):
        if isinstance(u, Tag):
            tags = []
            text = pack(u, tags)
            if norm(text) in words:
                new = unpack(words[norm(text)], tags, soup)
                u.clear()
                for n in new:
                    u.append(n)
            else:
                missing.setdefault(norm(text), page)
        else:
            s = str(u)
            lead, tail = s[: len(s) - len(s.lstrip())], s[len(s.rstrip()):]
            u.replace_with(NavigableString(lead + tr(s) + tail))

    for t in soup.body.find_all(True):
        if t.find_parent(class_="langsw"):
            continue
        for a in ATTRS:
            if t.get(a):
                t[a] = tr(t[a])
    for t in soup.find_all(True):
        for a in ("href", "src"):
            if t.get(a) and t.name not in ("link",):
                t[a] = link(t[a], lang)
    for s in soup.find_all("script"):
        if s.get("type") == "application/ld+json":
            s.decompose()
        elif s.string and "const groups=" in s.string:
            def q(m):
                k = norm(m[2])
                return json.dumps(words[k], ensure_ascii=False) if k in words else m[0]
            code = re.sub(r"(?<![\w\\])(['\"])((?:(?!\1)[^\n\\])*)\1", q, s.string)
            s.string = code.replace("H='assets/", "H='/assets/")

    # head
    soup.html["lang"] = lang
    title = tr(soup.title.string)
    soup.title.string = title
    for m in soup.find_all("meta"):
        key = m.get("name") or m.get("property")
        if key in ("description", "og:description", "twitter:description"):
            m["content"] = tr(m["content"])
        elif key in ("og:title", "twitter:title") and norm(m["content"]) != "Salman Shaik":
            m["content"] = title.replace(" | Salman Shaik", "")
        elif key == "og:url":
            m["content"] = f"{ORIGIN}/{lang}{page}"
        elif key == "og:locale":
            m["content"] = locale
    soup.find("link", rel="canonical")["href"] = f"{ORIGIN}/{lang}{page}"

    # language buttons and the note in the footer
    for a in soup.select(".langsw a"):
        code = a["lang"]
        a["href"] = page if code == "en" else f"/{code}{page}"
        a.attrs.pop("aria-current", None)
        if code == lang:
            a["aria-current"] = "true"
    foot = soup.find("footer")
    p = soup.new_tag("p", attrs={"class": "trnote"})
    p.string = note
    foot.append(p)

    out = f"{REPO}/{lang}{page}index.html"
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(str(soup))


missing = {}
for lang in LANGS:
    words = json.load(open(f"{REPO}/bin/translations/{lang}.json", encoding="utf-8"))
    for page in PAGES:
        translate(page, lang, words, missing)
print(f"{len(PAGES)} pages in {len(LANGS)} languages")
for k, page in missing.items():
    print("still English:", page, k)
