'use strict';

const byId = id => document.getElementById(id);
const pcHint = byId('hint').textContent;

// The browser handles the fixed app link. It does not report whether the app opened.
byId('startApp').addEventListener('click', () => {
  byId('hint').textContent = 'Xác nhận mở MiTV Web nếu được hỏi. Nếu ứng dụng chưa mở, hãy tải và chạy bản Windows mới nhất.';
});

function showGuide(android) {
  byId('android').setAttribute('aria-pressed', String(android));
  byId('windows').setAttribute('aria-pressed', String(!android));
  byId('pcStep').hidden = android;
  byId('phoneStep').hidden = !android;
  byId('startApp').hidden = android;
  byId('hint').textContent = android
    ? 'Mở lối tắt MiTV Web trên điện thoại đã thiết lập và giữ Termux chạy.'
    : pcHint;
  document.body.classList.toggle('phone', android);
}

byId('android').addEventListener('click', () => showGuide(true));
byId('windows').addEventListener('click', () => showGuide(false));
showGuide(/Android/i.test(navigator.userAgent));
window.lucide?.createIcons({attrs: {'aria-hidden': 'true', 'stroke-width': 1.9}});
