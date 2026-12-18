function collections() {
  $('#families').innerHTML = families
    .slice(0, 3)
    .map((f) => {
      const p = pieceById(f.image);
      return `<a href="#${f.key}" class="category"><span class="frame">${photo(f.image, p.alt)}</span><div class="row"><div><h3>${f.name}</h3>${price(p.price)}</div><span class="circle">${icon('upRight')}</span></div></a>`;
    })
    .join('');
  $('#collectionsMenu').innerHTML = all
    .map((f) => `<a href="#${f.key}">${f.name}${icon('arrow', 16)}</a>`)
    .join('');
  $('.hero').setAttribute('aria-roledescription', t('ภาพสไลด์', 'carousel'));
}
const dialog = $('dialog');
let slide = 0;
function showSlide(step) {
  const scenes = $$('.scene');
  slide = (slide + step + scenes.length) % scenes.length;
  scenes.forEach((el, i) => {
    el.classList.toggle('current', i === slide);
    el.setAttribute('aria-hidden', i !== slide);
  });
  $('#number').textContent = '0' + (slide + 1);
  $('.track').style.setProperty('--position', slide * 100 + '%');
}
let touch;
$('.hero').addEventListener('touchstart', (e) => (touch = e.touches[0]), { passive: true });
$('.hero').addEventListener('touchend', (e) => {
  if (!touch) return;
  const dx = touch.clientX - e.changedTouches[0].clientX,
    dy = touch.clientY - e.changedTouches[0].clientY;
  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) showSlide(Math.sign(dx));
  touch = null;
});
function closeMenus() {
  $$('[data-menu]').forEach((b) => {
    b.setAttribute('aria-expanded', 'false');
    $('#' + b.dataset.menu).hidden = true;
  });
}
function toggleMenu(b) {
  const menu = $('#' + b.dataset.menu),
    open = menu.hidden;
  closeMenus();
  if (!open) return;
  menu.hidden = false;
  b.setAttribute('aria-expanded', 'true');
  if (menu.id === 'collectionsMenu') menu.style.left = b.offsetLeft - 26 + 'px';
  menu.querySelector('a').focus({ preventScroll: true });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !dialog.open) {
    $('[data-menu][aria-expanded="true"]')?.focus();
    closeMenus();
  }
});
window.addEventListener('resize', closeMenus);
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('.dropdown,[data-menu]')) closeMenus();
});
let saved = [];
try {
  saved = JSON.parse(localStorage.getItem('vandee.saved.v1') || '[]').filter((id) => pieceById(id));
} catch {
  saved = [];
}
function sync() {
  $$('[data-save]').forEach((b) => {
    const isSaved = saved.includes(b.dataset.save);
    b.setAttribute('aria-pressed', isSaved);
    b.setAttribute('aria-label', saveLabel(pieceById(b.dataset.save), isSaved));
  });
  $('[data-saved]').classList.toggle('full', !!saved.length);
  $$('.tools [data-quote]').forEach((b) => b.classList.toggle('full', !!quote.length));
}
const quote = [];
const project = { type: '0', room: '0', notes: '', style: false };
const fields = () =>
  t(
    ['เฟอร์นิเจอร์และของแต่งบ้าน', 'งานบิลต์อิน', 'ตกแต่งภายใน', 'ทั้งบ้าน'],
    ['Furniture & home décor', 'Fitted interiors', 'Interior styling', 'Whole home'],
  );
const rooms = () =>
  t(
    ['ห้องนั่งเล่น', 'ห้องรับประทานอาหาร', 'ห้องนอน', 'ห้องทำงาน', 'ห้องครัว', 'หลายห้อง', 'อื่น ๆ'],
    ['Living room', 'Dining room', 'Bedroom', 'Home office', 'Kitchen', 'Multiple rooms', 'Other'],
  );
const axes = () => t(['กว้าง', 'ลึก', 'สูง'], ['Width', 'Depth', 'Height']);
const empty = () =>
  `<div class="empty"><p>${t('กดรูปหัวใจที่สินค้าเพื่อบันทึกไว้ที่นี่', 'Select the heart on a piece to save it here.')}</p><a class="btn" href="#all">${all[0].name} ${icon('arrow')}</a></div>`;
function results(list) {
  return list.length
    ? `<div class="grid">${list.map(tile).join('')}</div><p class="note small">${t('สินค้าและตัวเลือกเป็นตัวอย่าง', 'Products and options are illustrative.')} ${priceNote()}</p>`
    : empty();
}
function go(preserve = false) {
  if (preserve !== true) {
    closeMenus();
    if (dialog.open) dialog.close();
  }
  const key = location.hash.slice(1),
    f = all.find((c) => c.key === key),
    browse = $('#browse'),
    isSaved = key === 'saved';
  browse.hidden = !f && !isSaved;
  $('#home').hidden = !browse.hidden;
  if (browse.hidden) {
    if (preserve !== true)
      (['styling', 'studio', 'collections'].includes(key) ? $('#' + key) : $('#home')).scrollIntoView({
        behavior: browse.innerHTML ? 'instant' : 'auto',
      });
    browse.innerHTML = '';
    return;
  }
  const list = isSaved
    ? saved.map(pieceById)
    : pieces.filter((p) => key === 'all' || families[p.family].key === key);
  const title = isSaved ? t('รายการโปรด', 'Saved pieces') : f.name;
  document.title = title + ' — VANDEE';
  browse.innerHTML = `<a href="#collections" class="link">${icon('back', 16)} ${t('หมวดสินค้า', 'Collections')}</a>
 <h1>${title}</h1><p>${isSaved ? t('สินค้าที่คุณบันทึกไว้ในอุปกรณ์นี้', 'Your favourites on this device.') : f.description || t('เลือกชมโคมไฟ เครื่องครัว เตียงนอน เฟอร์นิเจอร์สั่งทำ และของแต่งบ้าน', 'Explore lamps, kitchenware, beds, custom furniture and home décor.')}</p>
 ${isSaved ? '' : `<nav class="filters" aria-label="${t('เลือกหมวดสินค้า', 'Filter collection')}">${all.map((c) => `<a href="#${c.key}" ${key === c.key ? 'aria-current="page"' : ''}>${c.name}</a>`).join('')}</nav>`}
 <div class="results">${results(list)}</div>`;
  sync();
  if (preserve !== true) window.scrollTo({ top: 0, behavior: 'instant' });
}
function savePiece(id) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  try {
    localStorage.setItem('vandee.saved.v1', JSON.stringify(saved));
  } catch {}
  if (location.hash === '#saved') $('.results').innerHTML = results(saved.map(pieceById));
  sync();
}
let redraw = null;
function panel(kind, content, refresh) {
  redraw = refresh;
  dialog.className = kind;
  dialog.innerHTML =
    `<div class="panelbar">${languages()}<button type="button" class="circle" aria-label="${t('ปิด', 'Close')}" data-close>${icon('close')}</button></div>` +
    content;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#dialogTitle').focus({ preventScroll: true });
  sync();
}
function search(query = '') {
  panel(
    'search',
    `<h2 id="dialogTitle" tabindex="-1">${t('ค้นหาสินค้า', 'Find a piece')}</h2>
 <label class="field"><input aria-label="${t('ค้นหาในรายการสินค้า', 'Search catalogue')}" type="search" placeholder="${t('ลองค้นหา โคมไฟ ไม้ หรือเตียง', 'Try “lamp”, “oak” or “bed”')}"></label>
 <div class="matches"></div>`,
    () => search($('.search input').value),
  );
  const field = $('.search input');
  field.value = query;
  const normalize = (v) =>
    v
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  function filter() {
    const matches = pieces.filter((p) => normalize(p.keywords).includes(normalize(field.value)));
    $('.matches').innerHTML =
      matches
        .map(
          (p) =>
            `<button class="mini" data-detail="${p.id}">${photo(p.id)}<span>${p.name}<br>${price(p.price)}</span>${icon('arrow')}</button>`,
        )
        .join('') ||
      `<p>${t('ไม่พบสินค้า ลองค้นหาด้วยชื่อหรือวัสดุอื่น', 'No matching pieces. Try another name or material.')}</p>`;
  }
  field.addEventListener('input', filter);
  field.focus();
  filter();
}
function select(name, label, values, selected) {
  return `<label class="field">${label}<select name="${name}">${values.map((s, i) => `<option value="${i}" ${String(i) === selected ? 'selected' : ''}>${s}</option>`).join('')}</select></label>`;
}
function configuration(id) {
  const data = new FormData($('#configure'));
  return {
    id,
    finish: data.get('finish'),
    size: data.get('size'),
    dims: data.getAll('dim').map((d) => d.trim()),
  };
}
function validateDimensions(focus) {
  const inputs = $$('[name=dim]');
  let invalid;
  inputs.forEach((input) => {
    const bad = !validDim(input.value.trim());
    input.setAttribute('aria-invalid', bad);
    if (bad && !invalid) invalid = input;
  });
  $('#error').textContent = invalid ? measurementError() : '';
  if (focus) invalid?.focus();
  return !invalid;
}
function detail(id, index = -1, choice = quote[index], showError = false) {
  const p = pieceById(id),
    edit = index >= 0;
  panel(
    'detail',
    `<div class="detailgrid">${photo(id, p.alt)}
 <form id="configure" novalidate>
 <div class="eyebrow">${families[p.family].name}</div>
 <div><h2 tabindex="-1" id="dialogTitle">${p.name}</h2>${price(p.price)}</div>
 <p>${p.text}</p>
 ${swatches(p.options, choice?.finish)}
 ${select('size', p.family === 3 ? t('รูปแบบ', 'Configuration') : p.family === 2 ? t('ขนาดที่นอน', 'Mattress size') : t('ขนาด', 'Size'), p.sizes, choice?.size)}
 ${
   p.custom
     ? `<fieldset><legend>${t('ขนาดเป็นเซนติเมตร', 'Measurements in cm')} <span>${t('ไม่บังคับ', 'Optional')}</span></legend><div class="dimensions">${axes()
         .map(
           (label) =>
             `<label class="field">${label}<input type="text" name="dim" inputmode="decimal" aria-describedby="error" placeholder="—"></label>`,
         )
         .join('')}</div><p class="small" id="error" role="alert"></p></fieldset>`
     : ''
 }
 <p class="small">${priceNote()}</p>
 <div class="actions"><button class="btn">${edit ? t('บันทึกการแก้ไข', 'Update quote') : t('เพิ่มในคำขอ', 'Add to quote')} ${icon(edit ? 'tick' : 'plus')}</button>${heart(p)}</div>
 </form></div>`,
    () => detail(id, index, configuration(id), !!$('#error')?.textContent),
  );
  $$('[name=dim]').forEach((el, i) => {
    el.value = choice?.dims[i] ?? '';
    el.oninput = () => {
      if ($('#error').textContent) validateDimensions(false);
    };
  });
  if (showError) validateDimensions(false);
  $('#configure').onsubmit = (e) => {
    e.preventDefault();
    if (p.custom && !validateDimensions(true)) return;
    const item = configuration(id);
    if (!quote.length && project.type === '2') project.style = true;
    if (edit) quote[index] = item;
    else quote.push(item);
    brief();
  };
}
const specification = (item) =>
  [
    material(item.finish),
    pieceById(item.id).sizes[item.size],
    ...item.dims.map((d, i) => (d ? axes()[i] + ' ' + d + t(' ซม.', ' cm') : '')),
  ]
    .filter(Boolean)
    .join(' · ');
const summaryRow = (item, i, review) => {
  const p = pieceById(item.id);
  return `<div class="mini">${photo(p.id)}<div><strong>${p.name}</strong><p class="small">${specification(item)}</p>${price(p.price)}
 ${review ? '' : `<div class="actions"><button type="button" data-edit="${i}">${t('แก้ไข', 'Edit')}</button><button type="button" data-remove="${i}">${t('นำออก', 'Remove')}</button></div>`}</div></div>`;
};
const demo = () => t('คำขอใบเสนอราคา · ตัวอย่าง', 'Quote request · Demo');
const stylingNote = () => t('งานตกแต่งภายในคิดราคาแยกต่างหาก', 'Styling is quoted separately.');
const quoteHeading = () => `<div class="eyebrow">${demo()}</div><div class="legal">${company}</div>`;
function brief() {
  panel(
    'brief',
    `${quoteHeading()}
 <h2 id="dialogTitle" tabindex="-1">${t('รายละเอียดโครงการ', 'Your project')}</h2>
 <p class="small">${t('กรอกข้อมูลเพื่อดาวน์โหลดฉบับร่างเท่านั้น ไม่มีการส่งคำขอหรือสั่งซื้อสินค้า', 'Prepare a brief to download. Nothing is sent and no order is placed.')}</p>
 <div class="items">${quote.map((q, i) => summaryRow(q, i, false)).join('')}</div>
 <a class="link" href="#all">${icon('plus', 16)} ${quote.length ? t('เพิ่มสินค้าอื่น', 'Add another piece') : t('เลือกสินค้า (ไม่บังคับ)', 'Choose pieces (optional)')}</a>
 <form id="project">
 ${quote.length ? '' : select('type', t('ประเภทงาน', 'Project type'), fields(), project.type)}
 ${select('room', t('พื้นที่', 'Space'), rooms(), project.room)}
 <label class="check" ${!quote.length && project.type === '2' ? 'hidden' : ''}><input type="checkbox" name="style" ${project.style ? 'checked' : ''}> ${t('รวมงานตกแต่งภายใน', 'Include interior styling')}</label>
 <label class="field">${t('หมายเหตุ', 'Project notes')} <small>${t('ไม่บังคับ', 'Optional')}</small><textarea name="notes" maxlength="1800" placeholder="${t('ขนาด วัสดุ จำนวน งบประมาณ หรือช่วงเวลาที่ต้องการ…', 'Measurements, materials, quantities, budget or timing…')}"></textarea></label>
 <p class="small">${priceNote()} ${stylingNote()}</p>
 <button class="btn">${t('ตรวจสอบคำขอ', 'Review request')} ${icon('arrow')}</button>
 </form>`,
    brief,
  );
  $('#project textarea').value = project.notes;
  $('#project').oninput = ({ target }) => {
    project[target.name] = target.type === 'checkbox' ? target.checked : target.value;
    if (target.name === 'type') $('.check').hidden = target.value === '2';
  };
  $('#project').onsubmit = (e) => {
    e.preventDefault();
    review();
  };
}
function review() {
  const service = quote.length ? t('สินค้าที่เลือก', 'Selected pieces') : fields()[project.type];
  const title = service + (service !== fields()[2] && project.style ? ' + ' + fields()[2] : '');
  const room = rooms()[project.room];
  const note = [
    t('ราคาทั้งหมดเป็นราคาเริ่มต้นในสกุลเงินบาท', 'All amounts are starting prices in Thai baht.'),
    priceNote(),
    stylingNote(),
  ].join(' ');
  const local = t(
    'ฉบับร่างนี้อยู่ในอุปกรณ์ของคุณเท่านั้น ไม่มีการส่งคำขอหรือคำสั่งซื้อ',
    'This is a local draft. No request or order was sent.',
  );
  panel(
    'brief',
    `${quoteHeading()}<h2 tabindex="-1" id="dialogTitle">${t('สรุปคำขอใบเสนอราคา', 'Your brief')}</h2>
 <p>${title} · ${room}</p>
 <div class="items">${quote.map((q, i) => summaryRow(q, i, true)).join('')}</div>
 <p class="userNotes"></p><p class="small">${note}</p>
 <div class="actions"><button class="btn" data-download>${t('ดาวน์โหลดฉบับร่าง', 'Download brief')} ${icon('download', 17)}</button><button class="link" data-quote>${t('แก้ไขคำขอ', 'Edit request')}</button></div>
 <p class="small" role="status">${local}</p><address class="small">${contact()}</address>`,
    review,
  );
  $('.userNotes').textContent = project.notes;
  $('[data-download]').onclick = () => {
    const text = [
      company,
      address(),
      email + ' · ' + phone,
      '',
      demo(),
      title,
      room,
      '',
      ...quote.map((item, i) => {
        const p = pieceById(item.id);
        return i + 1 + '. ' + p.name + ' — ' + from(p.price) + '\n' + specification(item) + '\n';
      }),
      project.notes,
      '',
      note,
      local,
    ].join('\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = t('VANDEE-คำขอใบเสนอราคา.txt', 'VANDEE-project-brief.txt');
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    $('dialog [role=status]').textContent = t(
      'เตรียมไฟล์สำหรับดาวน์โหลดแล้ว ยังไม่มีการส่งคำขอ',
      'Brief prepared for download. Nothing was sent.',
    );
  };
}
document.addEventListener('languagechange', () => {
  const scroll = dialog.scrollTop;
  collections();
  go(true);
  sync();
  if (dialog.open) {
    redraw();
    dialog.scrollTop = scroll;
  }
});
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    dialog.close();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button,a');
  if (b?.hasAttribute('data-menu')) return toggleMenu(b);
  closeMenus();
  if (!b) return;
  const d = b.dataset;
  if (b.hash && b.pathname === location.pathname) {
    if (dialog.open) dialog.close();
    if (location.hash === b.hash) {
      e.preventDefault();
      go();
    }
  }
  if ('step' in d) showSlide(+d.step);
  if ('saved' in d) {
    if (location.hash === '#saved') go();
    else location.hash = 'saved';
  }
  if ('save' in d) savePiece(d.save);
  if ('search' in d) search();
  if ('detail' in d) detail(d.detail);
  if ('quote' in d) brief();
  if ('style' in d) {
    if (quote.length) project.style = true;
    else project.type = '2';
    brief();
  }
  if ('edit' in d) detail(quote[d.edit].id, +d.edit);
  if ('remove' in d) {
    quote.splice(+d.remove, 1);
    brief();
  }
  if ('close' in d) dialog.close();
});
window.addEventListener('hashchange', () => {
  translate();
  go();
});
collections();
sync();
go();
