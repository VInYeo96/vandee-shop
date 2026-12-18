# VANDEE DTK TRADING CO., LTD.

เปิด **index.html** ใน Google Chrome ได้โดยตรง ไม่ต้องใช้เซิร์ฟเวอร์ เลือก TH หรือ EN เพื่อเปลี่ยนภาษาได้ทุกขั้นตอน เว็บไซต์ตัวอย่างนี้ดาวน์โหลดคำขอใบเสนอราคาเป็นไฟล์ข้อความในอุปกรณ์เท่านั้น ไม่มีการส่งคำขอ สั่งซื้อ หรือชำระเงิน

Open **index.html** in Google Chrome. Keep the assets directory alongside the HTML files. No installation, server or network connection is required. The design system is in **design-system.html** and image sources are in **credits.html**. External credit links require a connection. The phone and email links can open external applications.

## Review scope

- Thai is the default. TH and EN switch the current screen, including product configuration and quote review. Language and saved favourites use browser storage when available. Storage for local files can vary by browser and file location.
- Lamp prices start at ฿5,999, kitchenware at ฿3,999 and beds at ฿10,000. Final prices depend on measurements and materials. The company identity, business description, address, email, phone and three featured starting prices are supplied details. The photography, product names, additional prices, sizes, finishes and configurations are illustrative.
- Select a finish and size, add optional measurements for furniture, then review, edit or remove pieces. Project notes remain as typed when switching languages. The downloadable UTF-8 text is a local request draft. A page reload or navigation away clears the current quote. No submissions, analytics, orders, payments or messaging services are connected.

## Editing

| File | Purpose |
| --- | --- |
| index.html | Homepage, navigation and company profile. Thai text and English data-en attributes |
| assets/system.css and system.js | Typography, tokens, UI components, language switch, contact details, shared pricing and validation |
| assets/catalog.js | Bilingual products, stable identifiers, sample options and starting prices. Featured family images reference the entry product |
| assets/shop.css and shop.js | Responsive layout, search, saved items and quote screens |
| design-system.html and assets/guide.* | Interactive component library and visual guidance |
| assets/mark.svg | Editable house mark |
| CREDITS.md, credits.html and assets/fonts | Photo sources and font licences |

Run `python3 build.py` to regenerate **VANDEE.html** in the parent directory. The portable file embeds the storefront, guide, credits, images, fonts and licences. Keep the existing page head and body structure when editing. Python 3 requires no extra packages.
