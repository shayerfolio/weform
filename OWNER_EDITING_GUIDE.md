# WeForm V10 — Owner's Editing Guide

You do **not** need to edit HTML, CSS or JavaScript logic to replace normal website content. Open `config.js` in VS Code, press **Ctrl + F**, and search for the fields below. Keep quotation marks and commas in place.

## 1. Change one of the eight hero videos

Open `assets/hero-videos/`. Each looping video is named `hero-01.mp4` to `hero-08.mp4`, with a corresponding `hero-01.jpg` poster, etc.

The simplest method is to **replace an MP4 file using the same filename** and keep the existing `config.js` entry. Or search for `heroVideos:` in `config.js` and edit:

```js
{
  id: "motion-01",
  title: "Motion Preview 01",
  src: "assets/hero-videos/hero-01.mp4",      // YOUR NEW MP4 PATH
  poster: "assets/hero-videos/hero-01.jpg",  // A STILL IMAGE FOR LOADING
  order: 1
}
```

**Use MP4 (H.264), muted/no audio, ~500–700px wide, 15–24 fps.** Short loops keep the website fast. All hero videos auto-loop and keep scrolling; hovering merely lifts a card. Clicking a hero video does nothing.

## 2. Replace one of the six Selected Work projects

Search for `portfolioVideos:` in `config.js` and find the project's `id`, for example `lucihub`.

```js
{
  "id": "lucihub",                        // KEEP THIS ID
  "title": "Lucihub Creative Copilot",      // Name visible under the video
  "clientName": "Lucihub",                  // Name in the floating hover panel
  "projectSummary": "We made the product's value clear in motion.",
  "previewMp4": "",                        // OPTIONAL: local MP4 for hover playback
  "url": "https://vimeo.com/1237512254",   // Full project video on click
  "fallback": "assets/saas-blue.jpg",      // Local cover image
  "showInSelectedWork": true,
  "portfolioOrder": 1
}
```

The site reads those fields once and uses them everywhere. To reorder projects, change `portfolioOrder`; smaller numbers appear first. Keep `showInSelectedWork: true` for the six films you want shown. Their order is **left–right, then the next row**, for a 2-column × 3-row layout.

## 3. How hover preview works

**Default:** hovering a Selected Work video automatically loads a muted, looping Vimeo/YouTube preview for that project's `url` (if the service permits embedded autoplay). Clicking opens the larger player.

**More reliable option:** if you have a short optimized project preview MP4, place it in `assets/work-previews/` and set:

```js
"previewMp4": "assets/work-previews/my-project.mp4",
```

This preview will autoplay **only on hover** and loop without sound. The full video still opens from `url` when clicked. Create the `assets/work-previews/` folder when needed. If Vimeo blocks preview playback, the poster stays visible; users can still click to watch.

The **larger, easier-to-read** floating client information opens on the **left of a left-column video**, and on the **right of a right-column video** on wide screens. It never obscures the video itself. On tablet/mobile, the complete description is available from the clicked project dialog rather than a clipped tooltip.

## 4. Edit the play cue, client details, and thumbnail

- `title` — the project name permanently visible below the video.
- `clientName` — the optional client name inside its hover information panel.
- `projectSummary` — the short description inside its hover information panel.
- `fallback` — replace with a 16:9 JPG/WebP cover in the `assets/` folder.
- `poster` — remote thumbnail URL; blank it if you want to always use the local `fallback`.

The Play Video pill is built automatically on every project card. You don't need to add one manually.

## 5. Change contact details and text

In `config.js`, edit `contactEmail`, `whatsappNumber` (digits including country code), and `socialLinks.linkedin`. **Verify that all three destinations are correct before launch.** Contact opens only Name, Email, and About Your Project; visitors choose WhatsApp, LinkedIn, or email to finish the conversation directly.

Edit the homepage headline via `hero.words`, `hero.fixedTitle` and `hero.description`. The two service cards are editable under `services.saas` and `services.feature`. Brand palette values are in `colors`.

## 6. Publish the updates on GitHub Pages

1. Extract `WeForm_Website_V10_Two_Hero_Rows.zip` and open `weform_site_v10`.
2. Upload **all files inside** that folder to your existing GitHub Pages publication folder, including `assets/hero-videos` and the existing `weform-hero-v9.js`, `weform-v9.js`, `weform-v9.css`, and new `weform-v10.css`.
3. Replace old files and remove previously deleted pages from GitHub if still present.
4. Commit the changes and hard-refresh your live site.
5. Check the hero loops, hover a Selected Work project, click it, then test Contact on mobile.

No hosting migration, code build, or paid API is needed.
