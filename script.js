const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  toggle.textContent = '☰';
}));

// Open a browser-based Gmail compose window instead of relying only on
// the visitor's locally configured mail application.
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const address = link.getAttribute('href').slice('mailto:'.length).split('?')[0];
    const composeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(address);
    window.location.assign(composeUrl);
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
