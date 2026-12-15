# Website extraction report

- Source website: https://roshani.net
- Extraction date: 2026-12-15
- HTML routes crawled: 33
- WordPress page records: 9
- WordPress post records: 5
- WordPress media records returned: 103 unique records; REST header reports 107
- Image URLs inventoried: 273
- Image URLs verified available: 259
- Image URLs rate-limited (HTTP 429): 13
- Image URLs confirmed missing (HTTP 404): 1
- Image records missing exposed dimensions: 10
- Video URLs: 2 embedded/linked video records plus 1 YouTube channel link
- Video records verified available: 3

## WordPress endpoints
- `https://roshani.net/wp-json/wp/v2/pages?per_page=100` ? HTTP 200, total=9, pages=1
- `https://roshani.net/wp-json/wp/v2/posts?per_page=100` ? HTTP 200, total=5, pages=1
- `https://roshani.net/wp-json/wp/v2/media?per_page=100` ? HTTP 200, header total=107, 2 pages; 103 distinct records were returned after pagination. Four records implied by the total header were not present in the returned payload, so no missing URLs or metadata were fabricated.

## Sitemaps
- `https://roshani.net/post-sitemap.xml` ? HTTP 200, 6 URL entries
- `https://roshani.net/page-sitemap.xml` ? HTTP 200, 8 URL entries
- `https://roshani.net/pagelayer-template-sitemap.xml` ? HTTP 200, 7 URL entries
- `https://roshani.net/category-sitemap.xml` ? HTTP 200, 2 URL entries

## Crawled routes
- HTTP 200: `https://roshani.net/` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/blog/` ? Blog - ROSHANI TECHNOLOGIES PVT LTD [blog-archive]
- HTTP 200: `https://roshani.net/%f0%9f%8c%9fheritage-and-innovation-in-baroda%f0%9f%8c%9f/` ? Heritage and Innovation in Baroda – Shaping the Future with Roshani Technologies [post]
- HTTP 200: `https://roshani.net/https-www-roshani-net-master-bim-revit-training-india/` ? Master BIM & Revit with India’s Most Trusted Training Institute – Roshani Technologies Pvt. Ltd. [post]
- HTTP 200: `https://roshani.net/nata-training-institute-dream-big-excel-bigger-in-exams-with-indias-top-ranked-1/` ? NATA TRAINING INSTITUTE ,DREAM BIG EXCEL BIGGER IN EXAMS WITH INDIA'S TOP RANKED 1 - ROSHANI TECHNOLOGIES PVT LTD [post]
- HTTP 200: `https://roshani.net/opening-soon-new-institute-manjalpur-vadodara-rtpl/` ? OPENING SOON | NEW INSTITUTE | MANJALPUR | VADODARA | RTPL - ROSHANI TECHNOLOGIES PVT LTD [post]
- HTTP 200: `https://roshani.net/welcome-to-roshani-technologies-pvt-ltd/` ? Welcome To Roshani Technologies Pvt Ltd - ROSHANI TECHNOLOGIES PVT LTD [post]
- HTTP 200: `https://roshani.net/lakshaya-nirman-nata-aspirants/` ? Lakshaya Nirman (NATA Aspirants) - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/nav-nirman-professional-bim-course/` ? Nav Nirman (Professional BIM Course) - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/student-registration-form/` ? Student Registration Form - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/about/` ? About - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/contact/` ? Contact - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/franchise/` ? Franchise - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/sample-page/` ? Sample Page - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 504: `https://roshani.net/?post_type=pagelayer-template` ? (no title) [wordpress-template]
- HTTP 200: `https://roshani.net/?pagelayer-template=home-header` ? Home Header - ROSHANI TECHNOLOGIES PVT LTD [wordpress-template]
- HTTP 200: `https://roshani.net/?pagelayer-template=header` ? Header - ROSHANI TECHNOLOGIES PVT LTD [wordpress-template]
- HTTP 504: `https://roshani.net/?pagelayer-template=footer` ? (no title) [wordpress-template]
- HTTP 200: `https://roshani.net/?pagelayer-template=blog-template` ? Blog Template - ROSHANI TECHNOLOGIES PVT LTD [wordpress-template]
- HTTP 200: `https://roshani.net/?pagelayer-template=single-template` ? Single Template - ROSHANI TECHNOLOGIES PVT LTD [wordpress-template]
- HTTP 200: `https://roshani.net/?pagelayer-template=404` ? 404 - ROSHANI TECHNOLOGIES PVT LTD [wordpress-template]
- HTTP 200: `https://roshani.net/category/uncategorized/` ? Uncategorized - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/category/rtpl-insights/` ? RTPL INSIGHTS - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/author/admin/` ? admin - ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/2025/07/02/` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/%F0%9F%8C%9Fheritage-and-innovation-in-baroda%F0%9F%8C%9F/` ? Heritage and Innovation in Baroda – Shaping the Future with Roshani Technologies [page]
- HTTP 200: `https://roshani.net/2025/05/18/` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/2024/07/25/` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `http://roshani.net/` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 200: `https://roshani.net/2024/07/24/` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]
- HTTP 404: `https://roshani.net/author/` ? (no title) [page]
- HTTP 200: `https://roshani.net/2024/05/25/` ? Best Training Institute in India with 100& job placement- ROSHANI TECHNOLOGIES PVT LTD [page]


## Confirmed unavailable media
- Image `https://roshani.net/wp-content/plugins/pagelayer/css/owl.video.play.png` ? HTTP 404


## Rate-limited image variants
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/CODE-YODHA-PROGRAMMING.png?w=3000&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/HOME-PAGE-1.png?resize=2048%2C1133&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/HOME-PAGE-1.png?w=3000&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/HOME-PAGE-1.png?fit=1024%2C566&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/05/Key-Features-Dipak-SHah-1-scaled.jpg?fit=1024%2C922&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/07/NATA-2ND-BROCHOURE.png?resize=2048%2C1153&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/07/NATA-2ND-BROCHOURE.png?w=3000&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/NATA-LAKSHAYA-NIRMAN.png?w=3000&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/NAV-NIRMAN-ARCHITECTURE.png?w=3000&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/NAV-NIRMAN-ARCHITECTURE.png?fit=3348%2C1825&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/OUR-SERVICES-1.png?resize=1536%2C849&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/rachnakar-product-design.png?w=3000&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/06/RTPL-KE-SATH-CAREER-DUMDAAR.png?w=3000&ssl=1` ? HTTP 429; retried after throttling and still rate-limited, availability unknown


## Dimensions not exposed
- `https://roshani.net/wp-content/themes/zeever/assets/img/background.webp` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://roshani.net/wp-content/plugins/pagelayer/fonts/fa-brands-400.svg` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://roshani.net/wp-content/plugins/pagelayer/fonts/fa-regular-400.svg` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://roshani.net/wp-content/plugins/pagelayer/fonts/fa-solid-900.svg` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://roshani.net/wp-content/plugins/ninja-forms/assets/fonts/fontawesome-webfont.svg?v=4.5.0` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://i0.wp.com/roshani.net/wp-content/uploads/2024/09/LAKSHAYA-NIRMAN-FINA-1.jpg?fit=%2C&ssl=1` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://roshani.net/wp-content/plugins/pagelayer/css/owl.video.play.png` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://i0.wp.com/roshani.net/wp-content/uploads/2025/05/STEP-INTO-THE-FUTUTRE-OF-ARCHITECTURE-COVER-PAGE-.jpg?ssl=1` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://i0.wp.com/roshani.net/wp-content/uploads/2025/05/STEP-INTO-THE-FUTUTRE-OF-ARCHITECTURE-PAGE-1-.jpg?ssl=1` ? width/height unavailable from page attributes, media API metadata, or image headers
- `https://i0.wp.com/roshani.net/wp-content/uploads/2025/05/STEP-INTO-THE-FUTUTRE-OF-ARCHITECTURE-PAGE-2-.jpg?ssl=1` ? width/height unavailable from page attributes, media API metadata, or image headers


## Notes
- Page text is taken from rendered HTML; WordPress REST content and excerpts are retained in `website-pages.json` when returned.
- Image references include REST media entries, HTML img/source src/srcset/lazy attributes, inline background styles, and first-party stylesheet background URLs. Original URLs are preserved.
- `page` is the first page where an asset appeared; `pages` lists all observed pages. Unreferenced library images are labeled as unmapped.
- Video inventory includes an embedded YouTube video and an Instagram Reel. The linked YouTube channel is recorded separately as a channel link, not represented as an individual video.
- HTTP checks were performed with curl HEAD requests; HTTP 429 indicates temporary rate limiting and is recorded as unknown rather than broken.
- Two WordPress template sitemap URLs returned HTTP 504 and `/author/` returned HTTP 404; inaccessible routes are retained in the route list.
