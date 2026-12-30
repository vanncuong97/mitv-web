'use strict';

const $ = id => document.getElementById(id);
const checks = [...document.querySelectorAll('#choices input')];
const titles = Object.fromEntries(checks.map(input => [input.value, input.closest('label').querySelector('b').textContent]));
Object.assign(titles, {reboot: 'Khởi động lại TV', download: 'Chuẩn bị tài nguyên'});
const assetLabels = {
  'Projectivy.apk': 'Projectivy Launcher', 'Google_Voice.apk': 'Google Voice',
  'ytb.apk': 'YouTube', 'downloader.apk': 'Downloader', 'RS_File_Manager.apk': 'RS File Manager',
  'vxmstore.apk': 'VXM Store', 'LeanKeyboard.apk': 'LeanKey Keyboard',
  'image.jpg': 'Hình nền TV', 'settings-launcher.png': 'Cấu hình Projectivy'
};
const actionLabels = {
  scan: 'Đang tìm TV', connect: 'Đang kết nối TV', setup: 'Chạy mô phỏng',
  clear: 'Đang xóa bộ đệm', download: 'Đang tải tài nguyên', refresh: 'Đang đọc thông tin TV'
};
let state;
let sending = false;
let online = false;
let pollTimer;
let generation = 0;
let hiddenScan = null;
let showApk = false;
let toastTimer;
let confirmAction;
let pendingInfo = false;
let lastJob = null;
let session = [];
let assetSignature = '';
let resultSignature = '';
let changedSelection = false;

function create(tag, text, css) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (css) node.className = css;
  return node;
}

function icon(name) {
  const item = create('i');
  item.dataset.lucide = name;
  return item;
}

function drawIcons() {
  if (window.lucide) lucide.createIcons({attrs: {'aria-hidden': 'true'}});
}

function navigate() {
  const target = ['history', 'resources'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  document.querySelectorAll('.page').forEach(page => page.hidden = page.id !== target);
  document.querySelectorAll('[data-tab]').forEach(link => {
    if (link.dataset.tab === target) {
      link.setAttribute('aria-current', 'page');
      document.title = 'MiTV Tools · Mô phỏng · ' + link.textContent.trim();
    } else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);

function setText(id, text, type = '') {
  const el = $(id);
  if (el.textContent !== text) el.textContent = text;
  for (const name of ['active', 'done', 'error']) el.classList.toggle(name, name === type);
}
function toast(message) {
  clearTimeout(toastTimer);
  $('toast').textContent = message;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => $('toast').hidden = true, 3500);
}
function feedback(text, error = false) {
  setText('connectionHelp', text, error ? 'error' : '');
  $('connectionHelp').hidden = !text;
}

function displayLogLine(value) {
  return String(value || '').replace(/Nhấn n ở menu để xem nhật ký\./g, 'Xem Nhật ký → Cài APK.')
    .replace(/Chọn (?:mục )?2 để tải lại[^.]*\./g, 'Mở Tài nguyên để tải lại.')
    .replace(/Chọn 8 để kết nối lại\./g, 'Kết nối lại TV ở trang Tổng quan.')
    .replace(/^[⚠❌✅⏳️\s]+/u, '').trim();
}

function record(message, type = '') {
  message = displayLogLine(message);
  if (!message || session[0]?.message === message) return;
  session.unshift({time: new Date().toLocaleTimeString('vi-VN', {hour12: false}), message, type});
  session.length = Math.min(session.length, 250);
}

function showEvents() {
  function row(item) {
    const li = create('li');
    li.append(create('span', '', 'event-dot ' + item.type), create('time', item.time), create('span', item.message));
    return li;
  }
  $('recent').replaceChildren(...session.slice(0, 3).map(row));
  $('sessionList').replaceChildren(...session.map(row));
}

function track(data) {
  const job = data.job;
  if (!state || state.demo !== data.demo) {
    session = [];
    lastJob = null;
    changedSelection = false;
    hiddenScan = null;
    $('toast').hidden = true;
    $('address').value = '';
    feedback('');
    record('MiTV Tools sẵn sàng trên ' + data.platform + '.', 'good');
    if (data.demo) record('Đã bật mô phỏng · 9 tệp mẫu sẵn sàng.', 'good');
    else if (!job || job.action !== 'resources') record(data.resources.length + '/9 tài nguyên sẵn sàng.');
    if (!data.device) record('Đang chờ kết nối TV.');
  }
  if (!job) return;
  if (lastJob?.id !== job.id) {
    lastJob = {id: job.id, lines: 0};
    if (job.action === 'setup') {
      changedSelection = false;
      if (job.requested.some(id => id !== 'reboot')) {
        for (const input of checks) input.checked = job.requested.includes(input.value);
        $('autoReboot').checked = job.requested.includes('reboot');
      }
    }
    if (actionLabels[job.action]) record(actionLabels[job.action] + '…', 'waiting');
  }
  const interrupted = job.status === 'error';
  for (const line of job.logs.slice(lastJob.lines)) {
    if (line === job.message && job.status !== 'running') continue;
    record(line, /FAIL|TIMEOUT|lỗi|thất bại|❌/i.test(line) ? 'error' : /^\[OK\]|^✓/.test(line) ? 'good' : '');
  }
  lastJob.lines = job.logs.length;
  if (!lastJob.finished && job.status !== 'running') {
    lastJob.finished = true;
    record(job.message, interrupted ? 'error' : 'good');
    if (job.action === 'refresh' && pendingInfo) {
      pendingInfo = false;
      if (data.device && !interrupted) showInfo(data.device);
    }
    if (interrupted && !['connect', 'scan'].includes(job.action)) toast(job.message);
    if (state && job.action === 'setup' && !interrupted) toast(job.message);
  }
}

function asTime(seconds) {
  return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, '0')).join(':');
}
function selected() { return checks.filter(input => input.checked).map(input => input.value); }
function busy() { return sending || !online || state?.job?.status === 'running'; }
function timerMessage(job) {
  const timer = job?.timer;
  if (!timer) return '';
  const labels = {scan: 'Đang tìm TV', auth: 'Mô phỏng xác nhận', reboot: 'TV sẽ khởi động lại sau'};
  return labels[timer.kind] + ' · ' + timer.remaining + ' giây';
}
function updateConnection() {
  const {device, job, demo} = state;
  const running = job?.status === 'running';
  const searching = running && job.action === 'scan';
  const connecting = running && job.action === 'connect';
  const status = $('deviceStatus');
  status.classList.toggle('good', !!device);
  status.classList.toggle('waiting', !!(searching || connecting));
  const label = device ? 'Đã kết nối' : searching ? 'Đang tìm TV' : connecting ? 'Đang kết nối' : 'Chưa kết nối';
  status.querySelector('strong').textContent = label + (demo ? ' · Mô phỏng' : '');
  $('connectedActions').hidden = !device;
  $('connectForm').hidden = !!device;
  setText('heroTitle', device?.model || 'Kết nối TV');
  setText('heroText', device ? [device.endpoint, device.android && 'Android ' + device.android, device.abi].filter(Boolean).join(' · ')
    : demo ? 'Nhấn Tìm TV để thử cài đặt trên TV mô phỏng.' : 'Đảm bảo thiết bị của bạn và TV dùng chung mạng Wi-Fi.');
  if (searching || connecting) feedback(timerMessage(job) || job.message + '…');
  else if (job && ['scan','connect','refresh'].includes(job.action) && job.status === 'error') feedback(job.message, true);
  else if (job?.action === 'scan' && !state.found.length) feedback(job.message);
  else if (device || job?.action === 'disconnect' || job?.action === 'scan') feedback('');

  const key = state.found.join(',');
  if (key !== resultSignature) {
    resultSignature = key;
    $('candidates').replaceChildren(...state.found.map(endpoint => {
      const btn = create('button', undefined, 'button neutral');
      btn.append(icon('tv-minimal'), document.createTextNode(endpoint), icon('arrow-right'));
      btn.onclick = () => connect(endpoint);
      return btn;
    }));
    drawIcons();
  }
  $('results').hidden = !!device || !key || hiddenScan === key || !!connecting;
}
function updateProgress() {
  const {job, lastSetup, device} = state;
  const setup = changedSelection ? null : job?.action === 'setup' ? job : lastSetup;
  const steps = setup?.requested || selected();
  const tasks = steps.length > 1 ? steps.filter(s => s !== 'reboot') : steps;
  const results = setup?.steps || {};
  for (const input of checks) {
    const item = input.closest('.choice');
    item.dataset.result = results[input.value] || '';
    const status = {running: 'Đang thực hiện', ok: 'Hoàn tất', error: 'Có lỗi'}[results[input.value]];
    item.title = status || '';
  }
  const done = tasks.filter(key => results[key] === 'ok').length;
  const percent = Math.round(done * 100 / Math.max(1, tasks.length));
  setText('elapsed', asTime(setup?.elapsed || 0));
  setText('percent', percent + '%');
  setText('count', done + '/' + tasks.length + ' tác vụ hoàn tất');
  $('meter').value = percent;
  $('meter').classList.toggle('done', percent === 100 && setup?.status === 'ok');
  if (setup?.status === 'running') {
    setText('taskStatus', timerMessage(setup) || [setup.message, setup.detail].filter(Boolean).join(' · '), 'active');
  } else if (setup?.status === 'error') {
    const failures = Object.keys(results).filter(key => results[key] === 'error').map(key => titles[key]);
    setText('taskStatus', failures.length ? 'Cần kiểm tra ' + failures.join(', ') + '. Xem Nhật ký.' : setup.message, 'error');
  } else if (setup?.status === 'ok') {
    setText('taskStatus', setup.message, 'done');
  } else {
    setText('taskStatus', !device ? 'Kết nối TV để bắt đầu cài đặt.' : !selected().length ?
      'Chọn ít nhất một tác vụ.' : state.demo ? 'Sẵn sàng chạy trên TV mô phỏng.' : 'Sẵn sàng cài đặt trên ' + device.model + '.');
  }
  $('start').querySelector('span').textContent = setup?.status === 'running' ? 'Đang thực hiện…' :
    setup?.status === 'error' && device ? 'Thử lại tác vụ đã chọn' : 'Chạy mô phỏng';
  $('selectAll').textContent = selected().length === checks.length ? 'Bỏ chọn tất cả' : 'Chọn tất cả';
}
function updateResources() {
  const {assets, resources, job} = state;
  const total = resources.length;
  setText('assetStatus', 'Đã có ' + total + '/' + assets.length + ' tệp');
  $('assetMeter').value = total;
  $('assetMeter').classList.toggle('done', total === assets.length);
  const active = job && ['download','resources','clear'].includes(job.action);
  const detail = (active || job?.step === 'download') && job.status === 'running' ? [job.message, job.detail].filter(Boolean).join(' · ') :
    active && job.status === 'error' ? job.message : total === assets.length ? 'Tất cả tài nguyên đã sẵn sàng.' :
      'Khi cài đặt, công cụ sẽ tự tải các tệp cần dùng.';
  setText('assetFeedback', detail, active && job.status === 'error' ? 'error' : '');
  const key = assets.join() + ':' + resources.join();
  if (key === assetSignature) return;
  assetSignature = key;
  $('assetList').replaceChildren(...assets.map(filename => {
    const item = create('li', undefined, 'asset');
    const isApk = filename.endsWith('.apk');
    const tile = create('span', undefined, isApk ? 'tile blue' : 'tile mint');
    tile.append(icon(isApk ? 'package' : 'file'));
    const label = create('div');
    label.append(create('b', assetLabels[filename] || filename), create('small', filename));
    const ok = resources.includes(filename);
    item.append(tile, label, create('span', ok ? 'Sẵn sàng' : 'Cần tải', ok ? 'status-tag' : 'status-tag waiting'));
    return item;
  }));
  drawIcons();
}
function updateLog() {
  $('showSession').setAttribute('aria-pressed', String(!showApk));
  $('showApk').setAttribute('aria-pressed', String(showApk));
  $('sessionList').hidden = showApk;
  $('refreshLog').hidden = !showApk;
  $('apkList').hidden = !showApk;
  setText('logInfo', showApk ? '40 dòng gần nhất của nhật ký cài ứng dụng.' : 'Hoạt động trong phiên trình duyệt này, mới nhất ở trên.');
  setText('apkList', state.log.join('\n') || (state.job?.action === 'log' && busy() ? 'Đang đọc nhật ký…' : 'Chưa có nhật ký cài APK.'));
}
function disableControls() {
  const locked = busy();
  for (const id of ['demo','info','switchDevice','reboot','connect','scan','address','selectAll',
                    'autoReboot','inspect','download','clear','refreshLog']) $(id).disabled = locked;
  $('start').disabled = locked || !selected().length;
  for (const check of checks) check.disabled = locked;
  document.querySelectorAll('#candidates button').forEach(btn => btn.disabled = locked);
  if (state) {
    $('clear').disabled = locked || state.demo && !state.resources.length;
    $('download').disabled = locked || state.resources.length === state.assets.length;
    $('saveLog').disabled = showApk && !state.log.length;
  }
}
function render(next) {
  const eventKey = session[0];
  const switched = state && state.demo !== next.demo;
  if (switched && $('modal').open) $('modal').close();
  track(next);
  state = next;
  online = true;
  $('offline').hidden = true;
  $('demo').checked = state.demo;
  setText('platform', state.platform);
  updateConnection();
  updateProgress();
  updateResources();
  updateLog();
  if (eventKey !== session[0]) showEvents();
  disableControls();
}
// Browser-only walkthrough. No connection to ADB, no scan and no server requests.
const assets = Object.keys(assetLabels);
const sample = {demo:true, platform:'Web · Mô phỏng', device:null, found:[], job:null, lastSetup:null,
                resources:assets.slice(), assets, log:[]};
const pause = milliseconds => new Promise(resolve => setTimeout(resolve,milliseconds));
function poll() { render(JSON.parse(JSON.stringify(sample))); }
async function send(action, options = {}) {
  if (busy()) return;
  const endpoint = options.endpoint;
  if (action === 'connect') {
    const [host, port = '5555', ...other] = endpoint.split(':');
    const octets = host.split('.');
    if (other.length || octets.length !== 4 || octets.some(n => !/^(0|[1-9]\d{0,2})$/.test(n) || +n>255) ||
        !/^\d{1,5}$/.test(port) || +port<1 || +port>65535 ||
        !/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) {
      feedback('Nhập IP nội bộ hợp lệ hoặc nhấn Tìm TV để chọn TV mẫu.',true);
      return;
    }
  }
  if (['setup','connect','disconnect'].includes(action)) sample.lastSetup=null;
  if (action==='scan') sample.found=[];
  const job = sample.job = {id:Date.now(), action,status:'running',step:'',detail:'',logs:[],
    requested:options.steps || [],steps:{},timer:null,elapsed:0,message:actionLabels[action]||'Đang mô phỏng'};
  function draw() { job.elapsed = Math.floor((Date.now()-job.id)/1000); poll(); }
  async function countdown(kind, seconds) {
    for (let remaining=seconds; remaining; remaining--) {
      job.timer={kind,remaining}; draw(); await pause(1000);
    }
    job.timer=null;
  }
  async function prepare(names) {
    for(const name of names.filter(n=> !sample.resources.includes(n))) {
      job.detail = name; draw(); await pause(230); sample.resources.push(name);
    }
    job.detail='';
  }
  draw();
  let message='Hoàn tất mô phỏng.';
  if (action==='scan') {
    await countdown('scan',2);
    sample.found=['192.168.1.20:5555','192.168.1.27:5555'];
    message='Tìm thấy 2 TV mẫu.';
  } else if(action==='connect') {
    await countdown('auth',2);
    sample.device={model:'Mi TV 4S',brand:'Xiaomi',android:'11',abi:'arm64-v8a',
      endpoint:endpoint.includes(':')?endpoint:endpoint+':5555',serial:'DEMO-136'};
    message='Đã kết nối TV mô phỏng.';
  } else if(action==='disconnect') {
    sample.device=null; message='Đã bỏ chọn TV mẫu.';
  } else if(action==='setup') {
    for (const step of job.requested) {
      job.step=step; job.steps[step]='running'; job.message=titles[step]; job.detail=''; draw();
      const files=step==='launcher'?assets.slice(0,1):step==='apps'?assets.slice(1,7):step==='data'?assets.slice(7):[];
      await prepare(files);
      if(step==='reboot') {
        await countdown('reboot',3); sample.device=null;
      } else if(step==='launcher'||step==='apps') {
        for(const [i,name] of files.entries()) {
          job.detail=(i+1)+'/'+files.length+' · '+name; draw(); await pause(520);
          const line='[OK] '+name+' · Mô phỏng';
          sample.log.push(line);sample.log=sample.log.slice(-40);job.logs.push(line);
        }
      } else await pause(720);
      job.steps[step]='ok'; job.logs.push('[OK] '+titles[step]); draw();
    }
    message='Đã mô phỏng đủ '+job.requested.length+'/'+job.requested.length+' bước.';
    sample.lastSetup=job;
  } else if(action==='clear') {
    sample.resources=[]; message='Đã xóa dữ liệu mẫu trong phiên thử.';
  } else if(action==='download') {
    await prepare(assets); message='Đã chuẩn bị 9/9 tài nguyên mẫu.';
  } else if(action==='resources') {
    message='Đã kiểm tra tài nguyên mẫu.';
  } else if(action==='refresh') {
    message='Đã cập nhật thông tin TV mẫu.';
  } else if(action==='log') {
    message='Đã đọc nhật ký mẫu.';
  }
  job.status='ok'; job.message=message;job.timer=null;job.detail='';
  draw();
}

function dialog(title, paragraphs, button, action, items = []) {
  setText('modalTitle', title);
  const body = $('modalContent');
  body.replaceChildren(...paragraphs.map(line => create('p', line)));
  if (items.length) {
    const list = create('ul');
    list.append(...items.map(item => create('li', item)));
    body.append(list);
  }
  $('confirm').hidden = !button;
  $('cancel').textContent = button ? 'Quay lại' : 'Đóng';
  $('confirm').textContent = button || '';
  confirmAction = action;
  if (!$('modal').open) $('modal').showModal();
}
$('modal').addEventListener('close', () => { if (!$('modal').open) confirmAction = null; });
$('cancel').onclick = $('dismiss').onclick = () => $('modal').close();
$('confirm').onclick = () => {
  const action = confirmAction;
  $('modal').close();
  if (action && !busy()) action();
};
$('help').onclick = () => dialog('Thử MiTV Web', [
 'Đây là bản mô phỏng trong trình duyệt. Trang không gửi địa chỉ IP đi, không dò mạng và không thay đổi TV.',
 'Nhấn Tìm TV, chọn một TV mẫu và chạy mô phỏng. Tải lại trang để bắt đầu phiên mới.',
 'Để cài trên TV thật, chọn Dùng TV thật ở góc trên màn hình.',
 'MiTV Tools v1.3.6 · Vann Cuong · 0969 589 297'
]);
function showInfo(tv) {
  dialog('Thông tin TV', [tv.model + ' · ' + tv.endpoint], 'Khởi động lại', () => confirmSetup(['reboot']), [
    'Hãng sản xuất · ' + (tv.brand || 'Chưa rõ'), 'Android · ' + (tv.android || 'Chưa rõ'),
    'Kiến trúc CPU · ' + (tv.abi || 'Chưa rõ'), 'Số sê-ri · ' + (tv.serial || 'Chưa rõ')
  ]);
}
function connect(endpoint) {
  $('address').value = endpoint;
  feedback('');
  send('connect', {endpoint: endpoint.trim()});
}
$('connectForm').onsubmit = event => {
  event.preventDefault();
  const address = $('address').value.trim();
  if (!address) {
    feedback('Nhập IP của TV hoặc nhấn Tìm TV.', true);
    $('address').focus();
  } else connect(address);
};
$('scan').onclick = () => {
  hiddenScan = null;
  feedback('');
  send('scan');
};
$('closeResults').onclick = () => {
  hiddenScan = resultSignature;
  $('results').hidden = true;
};
$('address').oninput = () => feedback('');
$('info').onclick = () => { pendingInfo = true; send('refresh'); };
$('switchDevice').onclick = () => {
  hiddenScan = null;
  $('address').value = '';
  send('disconnect');
};
$('useReal').onclick = () => {
  dialog('Dùng TV thật', [
    'Trên Windows, tải và mở MiTV-Web.exe. Nếu máy thiếu ADB, đọc điều khoản của Google rồi chọn Đồng ý và tải.',
    'Trên Pixel đã thiết lập, chạm biểu tượng MiTV Web ngoài màn hình chính.',
    'Nếu MiTV Web đã chạy trên thiết bị này, mở trang điều khiển và kiểm tra Mô phỏng đang tắt.'
  ]);
  const open = create('a','Mở trang điều khiển trên máy này','button primary wide');
  open.id='openLocal'; open.href='http://127.0.0.1:8765/'; open.rel='noopener noreferrer'; open.target='_blank';
  const exe = create('a','Tải MiTV Web cho Windows x64 · 14,4 MB','get-app');
  exe.download='MiTV-Web.exe'; exe.href='./MiTV-Web.exe';
  $('modalContent').append(open,exe);
};
function changeSelection() {
  if (!state) return;
  changedSelection = true;
  updateProgress();
  disableControls();
}
$('choices').onchange = $('autoReboot').onchange = changeSelection;
$('selectAll').onclick = () => {
  const select = selected().length !== checks.length;
  checks.forEach(box => box.checked = select);
  changeSelection();
};
function confirmSetup(steps) {
  if (!state?.device) {
    $('address').focus();
    feedback('Nhập IP hoặc nhấn Tìm TV để kết nối trước.', true);
    $('home').scrollIntoView({block:'start'});
    return;
  }
  const {endpoint, model} = state.device;
  const rebootOnly = steps.length === 1 && steps[0] === 'reboot';
  const notes = [model + ' · ' + endpoint];
  if (state.demo) notes.push('Phiên mô phỏng chỉ dùng dữ liệu mẫu.');
  if (steps.includes('debloat')) notes.push('Chỉ tắt ứng dụng gốc sau khi xác minh Projectivy là màn hình chính.');
  if (steps.includes('reboot') && !rebootOnly) notes.push('TV sẽ khởi động lại sau 3 giây nếu tất cả tác vụ thành công.');
  const title = rebootOnly ? 'Khởi động lại TV?' : 'Xác nhận mô phỏng';
  const button = state.demo ? 'Chạy mô phỏng' : rebootOnly ? 'Khởi động lại' : 'Xác nhận mô phỏng';
  dialog(title, notes, button, () => {
    changedSelection = false;
    send('setup', {endpoint, steps, confirmed:true});
    if (matchMedia('(max-width: 760px)').matches) $('progress').scrollIntoView({block:'start', behavior:'smooth'});
  }, steps.filter(id => id !== 'reboot').map(id => titles[id]));
}
$('start').onclick = () => confirmSetup([...selected(), ...($('autoReboot').checked ? ['reboot'] : [])]);
$('reboot').onclick = () => confirmSetup(['reboot']);
$('inspect').onclick = () => send('resources');
$('download').onclick = () => send('download');
$('clear').onclick = () => dialog('Xóa bộ đệm?', [
  state.demo ? 'Xóa các tệp mô phỏng trong phiên thử này.' : 'Toàn bộ tệp trong thư mục mi_data của người dùng hiện tại sẽ bị xóa, kể cả tài nguyên của bản dòng lệnh. Khi cần, công cụ sẽ tải lại các tệp.'
], 'Xóa bộ đệm', () => send('clear', {confirmed:true}));
$('showSession').onclick = () => { showApk = false; updateLog(); disableControls(); };
$('showApk').onclick = () => {
  showApk = true;
  updateLog();
  if (!busy()) send('log');
};
$('refreshLog').onclick = () => send('log');
$('saveLog').onclick = () => {
  const lines = showApk ? state.log : session.map(item => item.time + '  ' + item.message);
  const link = create('a');
  link.download = showApk ? 'mitv-apk.log' : 'mitv-session.log';
  link.href = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], {type: 'text/plain;charset=utf-8'}));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
$('reload').onclick = () => location.reload();
document.addEventListener('visibilitychange', () => { if (!document.hidden) poll(); });
drawIcons();
navigate();
disableControls();
poll();
