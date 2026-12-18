const tokens = ['paper', 'white', 'linen', 'ink', 'muted', 'line', 'wood', 'moss'];
const styles = getComputedStyle(document.documentElement);
for (const name of tokens) {
  const v = styles.getPropertyValue('--' + name).trim();
  const b = document.createElement('button');
  b.innerHTML = `<b style="background:${v}"></b>--${name}<span>${v.toUpperCase()}</span>`;
  b.onclick = async () => {
    const token = 'var(--' + name + ')';
    try {
      await navigator.clipboard.writeText(token);
      $('#feedback').textContent = t('คัดลอกแล้ว ', 'Copied ') + token;
    } catch {
      $('#feedback').textContent = t('คัดลอกค่านี้ด้วยตนเอง ', 'Copy this value manually — ') + token;
    }
  };
  $('.palette').append(b);
}
$('#icons').innerHTML = Object.keys(paths)
  .map((k) => icon(k, 22))
  .join('');
let savedExample = false;
function renderGuide(reset = false) {
  const sample = pieces[0];
  const finish = reset ? undefined : $('#finish :checked')?.value;
  const sizes = [
    ['--gutter', 'ขอบหน้า', 'Page margins'],
    ['--gap', 'ระยะห่างคอลัมน์', 'Column gap'],
    ['--section', 'ระยะห่างส่วนเนื้อหา', 'Section spacing'],
    ['--radius', 'รัศมีมุม', 'Corner radius'],
  ];
  $('#measures').innerHTML = sizes
    .map(
      ([key, th, en]) =>
        `<div class="row"><span>${t(th, en)} · ${key}</span><code>${styles.getPropertyValue(key)}</code></div>`,
    )
    .join('');
  $('#pricing').innerHTML = families
    .slice(0, 3)
    .map((f) => `<div class="row"><strong>${f.name}</strong>${price(pieceById(f.image).price)}</div>`)
    .join('');
  $('#card').innerHTML = tile(sample);
  $('#finish').innerHTML = swatches(sample.options, finish);
  if (reset) {
    $('#width').value = '60';
    savedExample = false;
  }
  $('#selection').textContent = $('#feedback').textContent = '';
  $('.piece').onclick = preview;
  function update() {
    $('.heart').setAttribute('aria-pressed', savedExample);
    $('.heart').setAttribute('aria-label', saveLabel(sample, savedExample));
  }
  update();
  $('.heart').onclick = () => {
    savedExample = !savedExample;
    update();
    $('#selection').textContent = savedExample
      ? t('บันทึกสินค้าตัวอย่างแล้ว', 'Sample saved for this preview.')
      : t('นำสินค้าตัวอย่างออกแล้ว', 'Sample removed.');
  };
}
function preview() {
  const v = $('#width').value.trim();
  $('#selection').textContent = validDim(v)
    ? [
        pieces[0].name,
        material($('#finish :checked').value),
        v ? v + t(' ซม.', ' cm drop') : t('ยังไม่ระบุระยะห้อย', 'Drop to confirm'),
      ].join(' · ')
    : measurementError();
}
$('#reset').onclick = () => renderGuide(true);
$('#preview').onclick = preview;
document.addEventListener('languagechange', () => renderGuide());
renderGuide(true);
