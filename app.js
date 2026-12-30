'use strict';

const byId = id => document.getElementById(id);
const pcHint = byId('hint').textContent;

function showGuide(android) {
  byId('android').setAttribute('aria-pressed', String(android));
  byId('windows').setAttribute('aria-pressed', String(!android));
  byId('pcStep').hidden = android;
  byId('phoneStep').hidden = !android;
  byId('hint').textContent = android
    ? 'Mở lối tắt MiTV Web trên điện thoại đã thiết lập và giữ Termux chạy.'
    : pcHint;
  document.body.classList.toggle('phone', android);
}

byId('android').addEventListener('click', () => showGuide(true));
byId('windows').addEventListener('click', () => showGuide(false));
showGuide(/Android/i.test(navigator.userAgent));
window.lucide?.createIcons({attrs: {'aria-hidden': 'true', 'stroke-width': 1.9}});
