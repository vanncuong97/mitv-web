'use strict';
window.lucide?.createIcons({attrs:{'aria-hidden':'true','stroke-width':1.9}});
for (const btn of document.querySelectorAll('[data-code]')) {
  const status=btn.parentElement.querySelector('[role="status"]');
  let clear;
  btn.addEventListener('click',async()=>{
    clearTimeout(clear);
    try {
      await navigator.clipboard.writeText(btn.dataset.code);
      status.textContent='Đã sao chép mã';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(btn.querySelector('strong'));
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent='Đã chọn mã. Hãy chọn Sao chép.';
    }
    clear=setTimeout(()=>status.textContent='',3000);
  });
}
