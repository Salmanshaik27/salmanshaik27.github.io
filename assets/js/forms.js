/* Contact form and suggestion box (home page and /contact/).
   While LIVE is false they only show on a link that ends with ?formtest, for testing.
   The key is the Web3Forms access key. It is made to be public and only allows sending to the inbox it belongs to. */
(function () {
  const LIVE = false;
  const FORM_KEY = '45def943-f0c3-4f77-ada1-ce006c6487a2';
  const ENDPOINT = 'https://api.web3forms.com/submit';
  const EMAIL = 'salluhshyc@gmail.com';
  if (!LIVE && !new URLSearchParams(location.search).has('formtest')) return;

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/assets/css/forms.css';
  document.head.appendChild(css);

  const PRIVACY = 'Your message goes to my inbox through a form service called <a href="https://web3forms.com/privacy" target="_blank" rel="noopener">Web3Forms</a>, which keeps a copy for a limited time together with technical details such as your IP address. I only use it to read and answer your message.';
  const field = (id, name, label, attrs, optional) =>
    `<label for="${id}">${label}${optional ? ' <small>(optional)</small>' : ''}</label><input id="${id}" name="${name}" ${attrs}${optional ? '' : ' required'}>`;

  const FORMS = {
    contact: {
      button: 'Send message',
      done: 'Thank you, your message is on its way. I will get back to you as soon as possible.',
      fields: p =>
        `<div class="two"><div>${field(p + 'name', 'name', 'Your name', 'type="text" autocomplete="name" maxlength="100"')}</div>` +
        `<div>${field(p + 'email', 'email', 'Your email', 'type="email" autocomplete="email" maxlength="150"')}</div></div>` +
        field(p + 'topic', 'topic', 'Subject', 'type="text" maxlength="150"') +
        `<label for="${p}message">Your message</label><textarea id="${p}message" name="message" rows="6" maxlength="4000" required></textarea>`,
      subject: d => 'Website message: ' + d.topic
    },
    suggest: {
      button: 'Send suggestion',
      done: 'Thank you, I got your suggestion and I will read it carefully.',
      fields: p =>
        `<label for="${p}message">Your suggestion</label><textarea id="${p}message" name="message" rows="5" maxlength="4000" required></textarea>` +
        `<div class="two"><div>${field(p + 'name', 'name', 'Your name', 'type="text" autocomplete="name" maxlength="100"', true)}</div>` +
        `<div>${field(p + 'email', 'email', 'Your email, if you want a reply', 'type="email" autocomplete="email" maxlength="150"', true)}</div></div>`,
      subject: () => 'Website suggestion for my career'
    }
  };

  document.querySelectorAll('[data-form]').forEach(box => {
    const type = box.dataset.form;
    const cfg = FORMS[type];
    if (!cfg) return;
    const form = document.createElement('form');
    form.className = 'sform';
    form.innerHTML = cfg.fields('f-' + type + '-') +
      '<input class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      `<button class="btn dark" type="submit">${cfg.button}</button>` +
      '<p class="fmsg" role="status" aria-live="polite"></p>' +
      `<p class="fnote">${PRIVACY}</p>`;
    box.appendChild(form);
    box.hidden = false;
    const section = box.closest('section[hidden]');
    if (section) section.hidden = false;

    const msg = form.querySelector('.fmsg');
    const button = form.querySelector('button');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (data.botcheck) return;
      const body = { access_key: FORM_KEY, from_name: 'salmanshaik.ch', subject: cfg.subject(data), message: data.message };
      if (data.name) body.name = data.name;
      if (data.email) body.email = data.email;
      button.disabled = true;
      msg.className = 'fmsg';
      msg.textContent = 'Sending…';
      try {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body)
        });
        const out = await res.json();
        if (!res.ok || !out.success) throw new Error('not sent');
        form.reset();
        msg.classList.add('ok');
        msg.textContent = cfg.done;
      } catch (err) {
        msg.classList.add('bad');
        msg.textContent = 'Sorry, that did not go through. Your text is still here, so please try again or write to ' + EMAIL + '.';
      }
      button.disabled = false;
    });
  });
})();
