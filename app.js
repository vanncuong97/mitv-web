'use strict';

const byId = id => document.getElementById(id);
const pcHint = byId('hint').textContent;

// The browser handles the fixed app link. It does not report whether the app opened.
byId('startApp').addEventListener('click', () => {
  byId('hint').textContent = 'Xác nhận mở ứng dụng nếu trình duyệt hỏi. Nếu ứng dụng chưa mở, hãy tải và chạy bản Windows mới nhất.';
});

function showGuide(android) {
  byId('android').setAttribute('aria-pressed', String(android));
  byId('windows').setAttribute('aria-pressed', String(!android));
  byId('pcStep').hidden = android;
  byId('phoneStep').hidden = !android;
  byId('startApp').hidden = android;
  byId('hint').textContent = android
    ? 'Mở lối tắt điều khiển TV trên điện thoại đã thiết lập và giữ Termux chạy.'
    : pcHint;
  document.body.classList.toggle('phone', android);
}

byId('android').addEventListener('click', () => showGuide(true));
byId('windows').addEventListener('click', () => showGuide(false));
showGuide(/Android/i.test(navigator.userAgent));
window.lucide?.createIcons({attrs: {'aria-hidden': 'true', 'stroke-width': 1.9}});

const links = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = links.map(link => byId(link.hash.slice(1)));
function markSection() {
  const nearBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const requested = links.findIndex(link => link.hash === location.hash);
  const atGuide = requested === 1 && sections[1].getBoundingClientRect().top >= 90;
  const current = nearBottom && atGuide ? 1 :
    nearBottom && (window.scrollY > 1 || requested === 2) ? 2 :
      sections.reduce((found, section, i) => section.getBoundingClientRect().top <= 110 ? i : found, 0);
  links.forEach((link,i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
window.addEventListener('hashchange', markSection);
document.querySelectorAll('details').forEach(item => item.addEventListener('toggle',markSection));
markSection();
