const menu = document.querySelector('#menu');
const links = document.querySelector('nav');
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}
menu.onclick = () => toggle(!links.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggle(false);
});
const photos = document.querySelectorAll('.photos img');
const buttons = document.querySelectorAll('#slides button');
buttons.forEach((button, index) => button.onclick = () => {
  buttons.forEach((b, i) => {
    b.setAttribute('aria-pressed', String(i === index));
    photos[i].classList.toggle('selected', i === index);
  });
});
const dialog = document.querySelector('dialog');
function checkRoute() {
  if (location.hash === '#apply') dialog.showModal();
  else dialog.close();
}
window.addEventListener('hashchange', checkRoute);
checkRoute();
document.querySelector('#close').onclick = () => dialog.close();
dialog.onclose = () => {
  if (location.hash === '#apply') history.replaceState(null, '', location.pathname + location.search);
};
document.querySelector('form').onsubmit = e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const company = data.get('company').trim();
  const message = 'Hello SarasByte,\n\nI’m ' + data.get('person').trim() +
    (company ? ' from ' + company : '') + ', based in ' + data.get('city').trim() +
    '. I’m interested in becoming a digital signature partner. Could you share the requirements, pricing and next steps?\n\nThank you.';
  location.href = 'mailto:sarasbyte@gmail.com?subject=SarasByte%20partner%20enquiry&body=' + encodeURIComponent(message);
};
