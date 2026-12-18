/* Shared visual primitives. All template arguments here are studio catalogue data. */
const paths = {
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  upRight: 'M5 19 19 5M5 5h14v14',
  down: 'm6 9 6 6 6-6',
  heart: 'M12 20.6S2 14.8 2 8.1a5.25 5.25 0 0 1 10-2 5.25 5.25 0 0 1 10 2c0 6.7-10 12.5-10 12.5Z',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5',
  close: 'm5 5 14 14M5 19 19 5',
  menu: 'M2 8h20M2 16h20',
  plus: 'M5 12h14M12 5v14',
  tick: 'm4 12 5 5L20 6',
  download: 'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',
  back: 'M21 12H3m7-7-7 7 7 7',
};
const icon = (key, size = 20) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
const photo = (id, alt = '', attrs = '') => `<img src="assets/images/${id}.jpg" alt="${alt}" ${attrs}>`;
const baht = (value) => '฿' + value.toLocaleString('en-US');
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const company = 'VANDEE DTK TRADING CO., LTD.';
const phone = '0929674362',
  email = 'vandeeditkrajan@gmail.com';
let language = 'th';
try {
  if (localStorage.getItem('vandee.language') === 'en') language = 'en';
} catch {}
const t = (th, en) => (language === 'th' ? th : en);
const address = () =>
  t(
    'เลขที่ 64 หมู่ที่ 2 ตำบลกระจัน อำเภออู่ทอง จังหวัดสุพรรณบุรี 72160',
    'HOUSE NO. 64 MOO 2 Subdistrict KRACHAN District U THONG Province SUPHAN BURI 72160',
  );
const priceNote = () =>
  t('ราคาสุดท้ายขึ้นอยู่กับขนาดและวัสดุที่เลือก', 'Final prices depend on measurements and materials.');
const from = (value) => t('เริ่มต้น ', 'From ') + baht(value);
const price = (value) => '<span class="price">' + from(value) + '</span>';
const contact = () =>
  `<div>${address()}</div><a href="tel:${phone}">${phone}</a> · <a href="mailto:${email}">${email}</a>`;
function languages() {
  return `<div class="languages" role="group" aria-label="${t('ภาษา', 'Language')}">${['th', 'en'].map((lang) => `<button type="button" data-lang="${lang}" lang="${lang}" aria-label="${lang === 'th' ? 'ภาษาไทย' : 'English'}" aria-pressed="${language === lang}">${lang.toUpperCase()}</button>`).join('<span aria-hidden="true">/</span>')}</div>`;
}
const finishes = {
  oak: ['#c9a678', 'ไม้โอ๊กธรรมชาติ', 'Natural oak'],
  teak: ['#a06940', 'ไม้สัก', 'Teak'],
  walnut: ['#62412c', 'ไม้วอลนัต', 'Walnut'],
  charcoal: ['#423f39', 'สีเทาถ่าน', 'Charcoal'],
  oat: ['#d3c5ae', 'ผ้าลินินสีข้าวโอ๊ต', 'Oat linen'],
  ivory: ['#ebe4d6', 'ผ้าบูเคล่สีงาช้าง', 'Ivory bouclé'],
  moss: ['#797961', 'กำมะหยี่สีเขียวมอส', 'Moss velvet'],
  sand: ['#d6bda2', 'สีทราย', 'Sand'],
  chalk: ['#eee8dc', 'สีขาวนวล', 'Chalk'],
  clay: ['#b07558', 'สีดินเผา', 'Clay'],
  brass: ['#b29461', 'ทองเหลืองรมดำ', 'Aged brass'],
  bronze: ['#71513d', 'สีบรอนซ์', 'Bronze'],
};
const material = (key) => t(...finishes[key].slice(1));
const swatches = (
  values,
  selected = values[0],
) => `<fieldset class="finishes"><legend>${t('วัสดุและสี', 'Finish')} <span>${material(selected)}</span></legend>
${values.map((v) => `<label title="${material(v)}"><input type="radio" name="finish" aria-label="${material(v)}" value="${v}" style="--tone:${finishes[v][0]}" ${selected === v ? 'checked' : ''}></label>`).join('')}</fieldset>`;
document.addEventListener('change', (e) => {
  if (e.target.matches('.finishes input'))
    e.target.closest('fieldset').querySelector('span').textContent = material(e.target.value);
});
const saveLabel = (p, saved = false) =>
  (saved ? t('นำออกจากรายการโปรด ', 'Unsave ') : t('เพิ่มในรายการโปรด ', 'Save ')) + p.name;
const heart = (p) =>
  `<button type="button" class="heart circle" data-save="${p.id}" aria-label="${saveLabel(p)}" aria-pressed="false">${icon('heart')}</button>`;
const tile = (p) =>
  `<article class="tile"><button class="piece" data-detail="${p.id}"><span class="frame">${photo(p.id, p.alt, 'loading="lazy"')}</span><span class="pieceName">${p.name}</span>${price(p.price)}</button>${heart(p)}</article>`;
const measurementError = () =>
  t(
    'กรอกขนาดตั้งแต่ 1 ถึง 5,000 ซม. โดยใช้ทศนิยมได้ 1 ตำแหน่ง',
    'Enter 1 to 5,000 cm with up to one decimal place.',
  );
const validDim = (v) => !v || (/^\d+(?:\.\d)?$/.test(v) && +v >= 1 && +v <= 5000);
function translate() {
  document.documentElement.lang = language;
  const name = $('#home')
    ? t('เฟอร์นิเจอร์และของแต่งบ้าน', 'Furniture & home décor')
    : $('.credits')
      ? t('เครดิตภาพและแบบอักษร', 'Image and type credits')
      : t('คู่มือการออกแบบ', 'Design system');
  document.title = 'VANDEE — ' + name;
  $('meta[name=description]').content = $('#home')
    ? t(
        'โคมไฟ เครื่องครัว เตียงนอน และเฟอร์นิเจอร์สั่งทำจาก VANDEE จังหวัดสุพรรณบุรี',
        'Explore lamps, kitchenware, beds and custom furniture from VANDEE in Suphan Buri.',
      )
    : name + ' · ' + company;
  $$('[data-en]').forEach((el) => {
    el.dataset.th ??= el.textContent.trim();
    el.textContent = t(el.dataset.th, el.dataset.en);
  });
  $$('[data-alt]').forEach((el) => (el.alt = t(...el.dataset.alt.split('|'))));
  $$('[data-label]').forEach((el) => el.setAttribute('aria-label', t(...el.dataset.label.split('|'))));
  $$('[data-brand]').forEach(
    (el) =>
      (el.innerHTML = `<a class="brand" href="${$('#home') ? '#home' : 'index.html'}" aria-label="${t('หน้าหลัก VANDEE', 'VANDEE home')}"><img src="assets/mark.svg" alt="" width="42" height="42">VANDEE</a>`),
  );
  $$('[data-contact]').forEach((el) => (el.innerHTML = contact()));
  $$('[data-languages]').forEach((el) => (el.innerHTML = languages()));
}
$$('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon, el.dataset.size || 20)));
translate();
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lang]');
  if (!b || language === b.dataset.lang) return;
  const inDialog = !!b.closest('dialog');
  language = b.dataset.lang;
  try {
    localStorage.setItem('vandee.language', language);
  } catch {}
  translate();
  document.dispatchEvent(new Event('languagechange'));
  $(`${inDialog ? 'dialog' : 'header'} [data-lang="${language}"]`)?.focus({ preventScroll: true });
});
