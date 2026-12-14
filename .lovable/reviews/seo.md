# SEO and social visual review

0 failing findings in the fresh foundations scan. All 9 checks are current and passing. Older full-review findings are stale and are not a current diagnosis.

| Finding | Level | State |
|---|---|---|
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Crawler rules look good | low | passing |
| Sitemap looks good | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

## Published-site verification

The live sitemap at https://terrier-cycle-showroom.lovable.app/sitemap.xml contains 22 URLs: 11 main pages, nine Terrier size pages (12–27.5 inches) and two Lowrider pages. The 29-inch bike is covered by /terrier-29. All 22 URLs returned HTTP 200 and each has one canonical link and one description. robots.txt allows crawlers and references the sitemap. The sitemap has no lastmod values, avoiding misleading freshness dates.

Social previews use the current 2026 catalogue images, the replacement Lowrider photos and the current 29-inch homepage image. These images all returned HTTP 200. However, they are not consistently formatted for social cards: the size posters are 1122×1402, the Lowriders are 1448×1086, and the homepage image is 1440×621. The range preview uses a 1672×941 PNG weighing about 2.5 MB. Other informational pages receive a shared hosting-provided 1920×1080 preview rather than individually configured images.

## Approved finishing work — verification results

- Added 22 share-only 1200×630 JPEG renditions using existing page photos or the header logo. Complete photos are preserved without cropping. Image sizes range from approximately 44–173 KB; catalogue photos remain unchanged.
- The range preview is now approximately 119 KB rather than the previous 2.5 MB PNG.
- Every public page now has its own explicit sharing image; no page relies on a hosting fallback.
- Added business data from the existing company contact details, page breadcrumbs, Lowrider Product data and Terrier 29 Product data. Lowriders have no model-level price offer because only a range-wide starting price is confirmed. Terrier 29 uses a starting-price AggregateOffer rather than a fixed offer.
- Legal drafts remain unchanged pending owner-approved Privacy Policy and Terms wording; the legal finding remains unresolved.
- All 25 automated tests passed. Browser verification checked all 22 public pages: each has one canonical, working 1200×630 share images, business data and appropriate breadcrumbs/product data. Sharing links and copying the correct product URL were exercised on the 12-inch and Lowrider Upright pages with no page errors.

These changes are in the editor and require publishing to reach the live URL. Actual social-platform debugger rendering and Google indexing were not checked.

WhatsApp, Facebook, X, copy-link and device-share choices are present in the product-sharing code. Their links and copy action were browser-tested on representative standard and Lowrider product pages. No social-platform preview debugger was checked, and this review does not establish Google indexing or rankings.
