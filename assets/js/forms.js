/* Contact form (home page and /contact/).
   While LIVE is false it only shows on a link that ends with ?formtest, for testing.
   The key is the Web3Forms access key. It is made to be public and only allows sending to the inbox it belongs to. */
(function () {
  const LIVE = false; // when this becomes true, also set form_live to true in privacy/index.html
  const FORM_KEY = '45def943-f0c3-4f77-ada1-ce006c6487a2';
  const ENDPOINT = 'https://api.web3forms.com/submit';
  const EMAIL = 'salluhshyc@gmail.com';
  if (!LIVE && !new URLSearchParams(location.search).has('formtest')) return;

  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/assets/css/forms.css';
  document.head.appendChild(css);

  const field = (id, name, label, attrs) =>
    `<label for="${id}">${label}</label><input id="${id}" name="${name}" ${attrs} required>`;
  const topic = (value, checked) =>
    `<label class="pick"><input type="radio" name="topic" value="${value}"${checked ? ' checked' : ''}><span>${value}</span></label>`;

  const FIELDS =
    '<fieldset><legend>What is it about?</legend><div class="picks">' +
    topic('Opportunity', true) + topic('Networking') + topic('Advice or feedback') + '</div></fieldset>' +
    `<div class="two"><div>${field('f-name', 'name', 'Your name', 'type="text" autocomplete="name" maxlength="100"')}</div>` +
    `<div>${field('f-email', 'email', 'Your email', 'type="email" autocomplete="email" maxlength="150"')}</div></div>` +
    '<label for="f-message">Your message</label><textarea id="f-message" name="message" rows="6" maxlength="4000" required></textarea>';
  const DONE = 'Thank you, your message is on its way. I will get back to you as soon as possible.';

  document.querySelectorAll('[data-form]').forEach(box => {
    const form = document.createElement('form');
    form.className = 'sform';
    form.innerHTML = FIELDS +
      '<input class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn send" type="submit">Send message</button>' +
      '<p class="fmsg" role="status" aria-live="polite"></p>';
    box.appendChild(form);
    box.hidden = false;

    const msg = form.querySelector('.fmsg');
    const button = form.querySelector('button');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (data.botcheck) return;
      const body = { access_key: FORM_KEY, from_name: 'salmanshaik.ch', subject: 'Website message: ' + data.topic, name: data.name, email: data.email, message: data.message };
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
        msg.textContent = DONE;
      } catch (err) {
        msg.classList.add('bad');
        msg.textContent = 'Sorry, that did not go through. Your text is still here, so please try again or write to ' + EMAIL + '.';
      }
      button.disabled = false;
    });
  });
})();
