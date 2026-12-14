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

## Recommended finishing work — not yet applied

- Create lightweight 1200×630 social renditions using the existing page imagery, preserving the complete bike and important poster content rather than blindly cropping.
- Replace the large range preview with a lightweight share rendition.
- Add deliberate, page-relevant previews where the site currently relies on the hosting fallback.
- Extend Product structured data to the Lowriders and Terrier 29; add accurate Organization/LocalBusiness data and breadcrumbs. The nine size pages already contain Product and Offer data.
- Replace the explicitly draft Privacy and Terms text with owner-reviewed information.

WhatsApp, Facebook, X, copy-link and device-share choices are present in the product-sharing code. Their interactions were not browser-tested in this review. No social-platform preview debugger was checked, and this review does not establish Google indexing or rankings.
