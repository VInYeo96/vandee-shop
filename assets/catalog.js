// Keep identifiers and option order stable. Only labels change with the language.
const wood = ['oak', 'teak', 'walnut'],
  fabric = ['oat', 'ivory', 'moss'];
const collectionData = [
  [
    'lamps',
    'pendants',
    'โคมไฟ',
    'Lamps',
    'เลือกโคมไฟแขวนเหนือโต๊ะอาหารหรือโคมไฟตั้งโต๊ะสำหรับมุมอ่านหนังสือ',
    'Pendant lights for the dining table and table lamps for a reading corner.',
  ],
  [
    'kitchenware',
    'board',
    'เครื่องครัว',
    'Kitchenware',
    'เครื่องครัวและภาชนะสำหรับเตรียมอาหารและจัดโต๊ะ',
    'Pieces for preparing meals and setting the table.',
  ],
  [
    'beds',
    'bed',
    'เตียงนอน',
    'Beds',
    'เลือกขนาดเตียงและวัสดุหัวเตียงให้เข้ากับห้องนอนของคุณ',
    'Find a bed size and headboard finish to suit your room.',
  ],
  [
    'custom-fit',
    'divider',
    'เฟอร์นิเจอร์สั่งทำ',
    'Custom-fit furniture',
    'เลือกวัสดุและระบุขนาดพื้นที่โดยประมาณสำหรับเฟอร์นิเจอร์สั่งทำ',
    'Choose a finish and add approximate measurements for your fitted furniture.',
  ],
  [
    'decor',
    'chair',
    'เฟอร์นิเจอร์และของแต่งบ้าน',
    'Furniture & décor',
    'เก้าอี้ โต๊ะ และแจกันสำหรับมุมโปรดของคุณ',
    'Chairs, tables and vases for your favourite corner.',
  ],
];
const bedSizes = [
  ['3.5 ฟุต', '5 ฟุต', '6 ฟุต'],
  ['Single · 3.5 ft', 'Queen · 5 ft', 'King · 6 ft'],
];
const products = [
  {
    id: 'pendants',
    family: 0,
    price: 5999,
    options: ['brass', 'bronze', 'charcoal'],
    name: ['โคมไฟแขวนจันทร์', 'Chan pendant'],
    alt: ['โคมไฟแขวนทรงกลมเหนือแจกันกิ่งไม้', 'Globe pendant lights above a vase of branches'],
    text: [
      'โคมแก้วทรงกลมให้แสงนุ่มเหนือโต๊ะอาหาร เลือกสีโครงโลหะและระยะห้อยจากเพดาน',
      'Round glass shades soften the light above the table. Choose the metal finish and drop from the ceiling.',
    ],
    sizes: [
      ['ระยะห้อย 60 ซม.', 'ระยะห้อย 90 ซม.', 'ระยะห้อย 120 ซม.'],
      ['60 cm drop', '90 cm drop', '120 cm drop'],
    ],
  },
  {
    id: 'lamp',
    family: 0,
    price: 5999,
    options: wood,
    name: ['โคมไฟตั้งโต๊ะดาว', 'Dao table lamp'],
    alt: ['โคมไฟตั้งโต๊ะฐานไม้ทรงกลมและโป๊ะจีบ', 'Table lamp with a rounded wooden base and pleated shade'],
    text: [
      'โป๊ะจีบสีครีมบนฐานไม้ทรงกลม เหมาะสำหรับโต๊ะข้างเตียงหรือมุมอ่านหนังสือ',
      'A cream pleated shade sits on a round wooden base for a bedside table or reading nook.',
    ],
    sizes: [
      ['สูง 35 ซม.', 'สูง 45 ซม.'],
      ['35 cm tall', '45 cm tall'],
    ],
  },
  {
    id: 'board',
    family: 1,
    price: 3999,
    options: wood,
    name: ['ชุดเครื่องครัวไม้ ไผ่ล้อม', 'Phai Lom kitchen set'],
    alt: ['เขียงไม้และช้อนส้อมไม้สำหรับจัดเสิร์ฟ', 'Wooden cutting board and salad servers'],
    text: [
      'เขียงไม้พร้อมช้อนและส้อมคลุกสลัด เลือกความยาวของเขียงตามพื้นที่บนเคาน์เตอร์',
      'A chopping board and a pair of salad servers. Choose the board length to suit your worktop.',
    ],
    sizes: [
      ['เขียงยาว 32 ซม.', 'เขียงยาว 42 ซม.'],
      ['32 cm board', '42 cm board'],
    ],
  },
  {
    id: 'bowls',
    family: 1,
    price: 3999,
    options: ['chalk', 'sand', 'clay'],
    name: ['ชุดชามดิน', 'Din bowl set'],
    alt: ['ชามเซรามิกสีอ่อนวางซ้อนกัน', 'Stacks of pale ceramic bowls'],
    text: [
      'ชามเซรามิกขอบโค้งอิสระสำหรับเสิร์ฟข้าวหรือกับข้าว',
      'Soft, uneven rims give each bowl its own silhouette. Choose a smaller set for rice or a larger set for shared dishes.',
    ],
    sizes: [
      ['4 ใบ · 14 ซม.', '4 ใบ · 20 ซม.'],
      ['4 bowls · 14 cm', '4 bowls · 20 cm'],
    ],
  },
  {
    id: 'bed',
    family: 2,
    price: 10000,
    options: wood,
    custom: true,
    name: ['เตียงนอนไม้คีรี', 'Kiri timber bed'],
    alt: ['เตียงไม้กับชุดเครื่องนอนสีขาวและผนังสีเขียว', 'Wooden bed with white bedding against a green wall'],
    text: [
      'หัวเตียงไม้แนวตั้งเข้ากับชุดเครื่องนอนสีอ่อน เลือกขนาดที่นอนแล้วระบุขนาดโครงเตียงที่ต้องการได้',
      'A slatted wooden headboard pairs with pale bedding. Select a mattress size and add your preferred frame measurements.',
    ],
    sizes: bedSizes,
  },
  {
    id: 'linen',
    family: 2,
    price: 10000,
    options: fabric,
    custom: true,
    name: ['เตียงนอนมะลิ', 'Mali upholstered bed'],
    alt: [
      'เตียงหัวบุผ้าสีเบจข้างหน้าต่างและโคมไฟอ่านหนังสือ',
      'Beige upholstered headboard next to a window and a reading lamp',
    ],
    text: [
      'หัวเตียงบุผ้าโทนอ่อนสำหรับนั่งอ่านหนังสือก่อนนอน เลือกผ้าและความสูงให้พอดีกับผนัง',
      'An upholstered headboard for reading before bed. Pick a fabric and a height that suits your wall.',
    ],
    sizes: bedSizes,
  },
  {
    id: 'divider',
    family: 3,
    price: 10000,
    options: wood,
    custom: true,
    name: ['ฉากกั้นห้องลาย', 'Lai room divider'],
    alt: ['ฉากไม้สีอ่อนพร้อมชั้นวางของ', 'Pale timber screen with display shelves'],
    text: [
      'ฉากไม้โปร่งแบ่งพื้นที่โดยยังให้แสงผ่าน เลือกชั้นวางหรือแผงสานได้',
      'An open screen divides the room while letting light through. Choose shelves, woven panels or both.',
    ],
    sizes: [
      ['ชั้นวางแบบเปิด', 'แผงสาน', 'ชั้นวางและแผงสาน'],
      ['Open shelves', 'Woven panels', 'Both'],
    ],
  },
  {
    id: 'desk',
    family: 3,
    price: 15500,
    options: wood,
    custom: true,
    name: ['โต๊ะทำงานนิรันดร์', 'Niran fitted study'],
    alt: ['โต๊ะทำงานบิลต์อินพร้อมชั้นหนังสือสูง', 'A fitted desk with tall bookshelves'],
    text: [
      'วางแผนมุมทำงานให้พอดีกับอุปกรณ์และพื้นที่เก็บของที่ต้องใช้',
      'Plan a desk around your equipment and choose how much storage you need.',
    ],
    sizes: [
      ['โต๊ะอย่างเดียว', 'โต๊ะพร้อมชั้นวาง', 'โต๊ะพร้อมลิ้นชัก'],
      ['Desk only', 'Desk and shelves', 'Desk and drawers'],
    ],
  },
  {
    id: 'wardrobe',
    family: 3,
    price: 18000,
    options: wood,
    custom: true,
    name: ['ตู้เสื้อผ้าต้น', 'Ton wardrobe'],
    alt: ['ตู้เสื้อผ้าไม้สูงจรดเพดาน', 'Floor-to-ceiling wooden wardrobe'],
    text: [
      'ตู้บานเรียบสูงจรดเพดาน จัดสัดส่วนราวแขวน ชั้นวาง และลิ้นชักตามการใช้งาน',
      'Full-height doors conceal your choice of rails, shelves and drawers.',
    ],
    sizes: [
      ['ราวแขวน', 'ชั้นวางและลิ้นชัก', 'แบบผสม'],
      ['Hanging rails', 'Shelves and drawers', 'Mixed storage'],
    ],
  },
  {
    id: 'chair',
    family: 4,
    price: 5999,
    options: fabric,
    custom: true,
    name: ['เก้าอี้พักผ่อนศิลา', 'Sila lounge chair'],
    alt: ['เก้าอี้บุผ้าสีอ่อนพร้อมที่วางแขนไม้', 'Pale upholstered armchair with wooden arms'],
    text: [
      'พนักสูง ที่วางแขนเอียงเล็กน้อย และหมอนพิงหลังสำหรับนั่งอ่านหนังสือ',
      'A high back, angled arms and a loose lumbar cushion for afternoons with a book.',
    ],
    sizes: [
      ['กว้าง 68 ซม.', 'กว้าง 76 ซม.', 'กว้าง 84 ซม.'],
      ['68 cm wide', '76 cm wide', '84 cm wide'],
    ],
  },
  {
    id: 'table',
    family: 4,
    price: 7200,
    options: wood,
    custom: true,
    name: ['โต๊ะข้างเดือน', 'Duean side table'],
    alt: ['โต๊ะไม้ทรงกลมขาเดี่ยว', 'Round wooden pedestal table'],
    text: [
      'โต๊ะกลมขนาดเล็กสำหรับวางโคมไฟหรือถ้วยชาไว้ข้างเก้าอี้',
      'A compact round table for a reading lamp or a cup of tea beside your chair.',
    ],
    sizes: [
      ['เส้นผ่านศูนย์กลาง 35 ซม.', 'เส้นผ่านศูนย์กลาง 45 ซม.'],
      ['35 cm diameter', '45 cm diameter'],
    ],
  },
  {
    id: 'vessels',
    family: 4,
    price: 3999,
    options: ['sand', 'chalk', 'clay'],
    name: ['ชุดแจกันทราย', 'Sai vase trio'],
    alt: ['แจกันเซรามิกสามใบโทนสีทราย', 'Three textured sand-coloured ceramic vases'],
    text: [
      'แจกันสามใบต่างรูปทรง วางรวมกันหรือแยกจัดบนชั้นได้',
      'Group the three different silhouettes together or place each on a separate shelf.',
    ],
    sizes: [
      ['ชุดเล็ก · 12–18 ซม.', 'ชุดใหญ่ · 18–28 ซม.'],
      ['Small · 12–18 cm', 'Large · 18–28 cm'],
    ],
  },
];
let families, pieces, all;
const pieceById = (id) => pieces.find((p) => p.id === id);
function localizeCatalog() {
  families = collectionData.map(([key, image, th, en, a, b]) => ({
    key,
    image,
    name: t(th, en),
    description: t(a, b),
  }));
  all = [{ key: 'all', name: t('สินค้าทั้งหมด', 'All pieces') }, ...families];
  pieces = products.map((p) => ({
    ...p,
    name: t(...p.name),
    text: t(...p.text),
    alt: t(...p.alt),
    sizes: t(...p.sizes),
    keywords: [
      ...p.name,
      ...p.text,
      ...collectionData[p.family].slice(2, 4),
      ...p.options.flatMap((k) => finishes[k].slice(1)),
    ].join(' '),
  }));
}
localizeCatalog();
document.addEventListener('languagechange', localizeCatalog);
