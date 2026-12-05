# WeForm Website V10 — Two Hero Rows + Larger Project Information

This is a direct refinement of the existing WeForm website. It is a **static, GitHub Pages-ready** site (HTML + CSS + JavaScript). There is no database, payment system, server, framework or build step.

## What's refined in V10

This release preserves the Version 9 site and changes **only two visual details**:

1. **Hero:** restores the compact two-row spacing for the existing muted MP4 carousel. Both video tracks are visible on first load at 1440×900 and 1366×768 without changing the videos, looping, 3D parallax, or autoplay code.
2. **Selected Work:** larger external hover cards with approximately 218–232px-wide information panels and 14px description text on standard desktop sizes. Project names remain visible underneath the videos, and hover information never covers the thumbnails.

These overrides live in `weform-v10.css`, which is linked after `weform-v9.css`. The existing code, content, and eight optimized clips are preserved.

## What's included from V9

- **Hero:** all eight user-provided `.m4v` clips were converted to **silent, lightweight H.264 MP4s** and added to `assets/hero-videos/`. The existing two-row, infinite-scrolling, subtle-depth layout stays in place. The cards **do not stop on hover, do not have controls, and are not clickable**.
- **Autoplay efficiency:** muted, looping, inline HTML5 video, with posters as fallback. Videos are attached only when approaching the viewport and paused when offscreen or the tab is hidden. For reduced-motion users, the JPEG posters appear instead.
- **Selected Work:** six 16:9 videos in a desktop **two-column × three-row** grid. Less excessive spacing, visible project names, and gentle Play Video cues.
- **Hovering Selected Work:** loads only the hovered project's muted, looping preview (Vimeo/YouTube, or a local `previewMp4` when supplied). A refined glass-like project information card appears **outside** the video to its left or right; the thumbnail is not covered. If a video service does not start, its original poster remains visible.
- **Click:** still opens the existing large project dialog. Contact methods, navigation, logo and branding, audience section, and two informational service cards are preserved.

## Important distinction: two types of videos

| Where | Source | Behavior |
| --- | --- | --- |
| Hero 3D marquee | `assets/hero-videos/hero-01.mp4` … `hero-08.mp4` | Autoplay muted, loop, never clickable |
| Selected Work (6 cards) | Vimeo links in `config.js` | Hover preview muted; click opens project dialog |
| Optional local portfolio preview | `previewMp4` value in a selected project | Preferred lightweight hover video instead of Vimeo |

### Hero clip preparation

The user provided eight `.m4v` files. We produced audio-free `.mp4` files with:

- H.264 video, `yuv420p`, **576 × 384**, **20 fps**
- Encoding preset **fast**, quality **CRF 29**
- `-movflags +faststart` for faster browser playback
- JPEG poster for each clip at approximately 1 second

Their combined MP4 size is approximately **2.94 MB** (compared with ~11.57 MB of uploaded `.m4v` files). This reduces the transfer size by about 75% and removes unnecessary audio. Files stay at the source's 3:2 aspect ratio and are visually cropped by `object-fit: cover` in the hero cards.

The mapping from uploaded filename to new video is documented in `HERO_VIDEO_MANIFEST.csv`.

## Files to edit

**Only `config.js` is normally needed.** It includes:

- `WEFORM_CONTENT.heroVideos`: hero MP4 path, JPG poster, title, order
- `WEFORM_CONFIG.portfolioVideos`: project name, client name, summary, Vimeo link, optional `previewMp4`, card visibility/order
- `WEFORM_CONTENT.hero`: headings and button labels
- `WEFORM_CONTENT.services`: SaaS Explainer and Product Feature text
- Brand color tokens and direct-contact links

See `OWNER_EDITING_GUIDE.md` for step-by-step non-technical instructions.

## Publishing on GitHub Pages

1. Extract the ZIP and open the **`weform_site_v10`** directory.
2. Upload **everything inside** it to the folder that GitHub Pages publishes in your existing repository (usually the root). Preserve `assets/hero-videos/` and all `.js`/`.css` files.
3. Replace the older site files. Delete obsolete `services.html`, `about.html`, and `pricing.html` from your repository if they still exist; they are not part of this version.
4. Commit. After GitHub Pages updates, hard-refresh your website.
5. Check the eight silent hero MP4s, one left and one right Selected Work hover, a click-to-watch modal, and WhatsApp/LinkedIn/Email links.

No build or paid hosting service is necessary. Hosting the MP4s as regular GitHub Pages assets works, subject to normal repository and bandwidth limits.

## V10 visual verification

Checked in in-memory Chromium at 1440×900, 1366×768, 1280×800, 1120×850, 820×1024, and 390×844. Both hero rows fit in the initial desktop viewport at 1440×900 and 1366×768. On wide-screen tests, all six larger information panels opened on their intended exterior side without screen clipping or covering the film. No horizontal overflow or JavaScript page errors were detected. The existing click-to-watch project modal still opens and closes.

## Testing and external limitations

- **Verified in Chromium using an in-memory page:** eight configured hero clips, 32 reusable marquee card nodes with ~5–8 active players at a time, six Selected Work cards, hover-player iframe insertion, info panels, click-to-open/close dialogs, and no horizontal overflow at 1440px, 1120px, 820px, and 390px widths. No page-level JavaScript errors appeared.
- **Unverified live external provider playback:** the test environment restricts browsing to Vimeo and YouTube. The player URLs, autoplay flags, muted/loop settings, and provider-event handlers are implemented, but actual remote video playback requires checking on the published domain. Vimeo privacy/domain restrictions may affect autoplay. The poster is retained until real playback is signaled.
- Because HTML5 videos are muted, browser autoplay is generally permitted, but visitor/browser settings can still prevent it. Poster fallbacks cover that case.
- Original `.m4v` uploads are **not** included in the ZIP, as the eight optimized MP4 files replace them.
- The LinkedIn URL and WhatsApp number are inherited from the earlier configuration; **verify these before going live**.

**Brand:** WeForm. Approved colors `#1D55E6`, `#2F8DFE`, `#36D7D9`, `#5DF7B2`, `#EAF8FF`, `#FFFFFF`, with navy text `#081637`; Sora typography.

## File layout (Dec 2026 clean-up)

- Each page now loads **one** stylesheet (`css/home.css` or `css/case-study.css`) and **one** script bundle (`js/home.js` or `js/case-study.js`), down from 16 CSS and 10 JS files.
- The original layered files (V3–V10) live in `src/`. If you change one, run `node tools/build.mjs` to rebuild the bundles.
- `config.js` and `weform-content.js` are unchanged and remain the only files you need for routine content edits.

## Contact form

The **Send message** button delivers enquiries straight to `contactEmail` through [FormSubmit](https://formsubmit.co) (no account or server needed). The very first message triggers a one-time **activation email** from FormSubmit to that inbox; click its link and every later enquiry arrives normally. WhatsApp, LinkedIn and Email buttons remain as alternatives.
