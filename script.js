(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  if (menu) {
    const navigation = menu.closest('nav');
    const links = Array.from(navigation.querySelectorAll('.nav-links a'));
    const isOpen = () => menu.getAttribute('aria-expanded') === 'true';
    const close = () => {
      if (isOpen()) menu.setAttribute('aria-expanded', 'false');
    };

    // Without JavaScript the links remain visible at every screen size.
    menu.hidden = false;
    menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!isOpen())));
    document.addEventListener('click', event => {
      if (isOpen() && !menu.contains(event.target)) close();
    });
    navigation.addEventListener('focusout', event => {
      if (!navigation.contains(event.relatedTarget)) close();
    });
    navigation.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) {
        close();
        menu.focus();
      }
    });
    window.matchMedia('(max-width: 620px)').addEventListener?.('change', close);

    const markCurrentSection = () => {
      const current = links.find(link => link.hash === location.hash) || links[0];
      for (const link of links) {
        if (link === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    };
    markCurrentSection();
    window.addEventListener('hashchange', markCurrentSection);
  }

  const year = document.getElementById('copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());
  document.querySelectorAll('.copy-citation').forEach(button => {
    button.addEventListener('click', async () => {
      const code = button.parentElement.querySelector('code');
      const status = document.getElementById('copy-status');
      try {
        if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
        if (status) status.textContent = 'Citation copied to clipboard.';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(code);
        if (selection) { selection.removeAllRanges(); selection.addRange(range); }
        button.textContent = 'Selected — copy manually';
        if (status) status.textContent = 'Citation selected. Press Control C or Command C to copy.';
      }
      window.setTimeout(() => { button.textContent = 'Copy citation'; }, 3500);
    });
  });
  const printButton = document.getElementById('print-cv');
  if (printButton) printButton.addEventListener('click', () => window.print());
})();
