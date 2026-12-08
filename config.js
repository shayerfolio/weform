/*
  WEFORM V9 — EDIT WEBSITE CONTENT HERE
  This is your ONLY routine editing file. No coding or build step required.
  1. HERO VIDEOS: search for `heroVideos:` to change the EIGHT muted MP4 loops.
     Copy your files into assets/hero-videos/ and edit src/poster paths.
  2. PORTFOLIO: search for `portfolioVideos:` to edit project title, Vimeo URL,
     clientName, projectSummary, thumbnail or display order.
  3. SELECTED WORK: exactly SIX 16:9 videos in TWO columns x THREE rows.
     Each has a subtle Play cue. Hover starts a muted preview (Vimeo by default)
     and reveals a floating information panel; click opens the video dialog.
     Optional local hover preview: set previewMp4 to an optimized MP4 path.
  4. SERVICES: find `services:` for descriptions.
  5. CONTACT: find `contactEmail:` and `socialLinks:`.
  6. COLORS: find `colors:` (approved brand colors only).
  No coding or build system required. Preserve unique project IDs.
*/
window.WEFORM_CONFIG = {
  whatsapp: '8801638538012',
  contactEmail: '',   // synchronized automatically from WEFORM_CONTENT
  bookingUrl: '',
  meetingTimeZone: 'Asia/Dhaka',
  videos: {},
  demoVideos: {},
  caseStudies: {
  "aat3d": {
    "title": "AAT3D",
    "type": "PRODUCT EXPLAINER",
    "poster": "assets/precision-wide.jpg",
    "format": "16:9 explainer",
    "craft": "Motion design / industrial",
    "intro": "Making an on-machine measurement workflow clear, from actual values to better offsets.",
    "challenge": "The idea involves precision checks, target measurements, deviation values and offset correction. The story needs to make a technical sequence easy to follow in a short amount of time.",
    "approach": "Structure the narrative around the part and its measurements. A target, actual reading and deviation become the visual anchor before we move into corrective offsets and continued machining."
  }
}
};

// ===============================================================
// WEFORM — EDIT WEBSITE CONTENT HERE
// Only publish projects relevant to SaaS and AI companies.
// ===============================================================
window.WEFORM_CONTENT = {
  brandName: 'WeForm',
  hero: {
  "fixedTitle": "Ideas in",
  "words": [
    "Motion.",
    "Focus.",
    "Action."
  ],
  "description": "We turn complex SaaS and AI products into videos people understand—and remember.",
  "mainButton": "View Our Work",
  "secondButton": "Start a Conversation"
},
  buttons: {},
  // Approved blue / cyan / mint palette from the supplied brand identity.
  colors: {
  "navy": "#081637",
  "blue": "#1D55E6",
  "sky": "#2F8DFE",
  "cyan": "#36D7D9",
  "mint": "#5DF7B2",
  "mist": "#EAF8FF",
  "white": "#FFFFFF"
},
  // The only public portfolio categories; each video may have multiple.
  categories: {
  "saas": "SaaS & AI Product Videos",
  "feature": "Product Feature Videos"
},
  services: {
  "saas": {
    "title": "SaaS Explainer / Demo",
    "description": "Turn complex product workflows into a story people understand.",
    "category": "saas"
  },
  "feature": {
    "title": "Product Feature Video",
    "description": "Show what your feature does—and why it matters.",
    "category": "saas"
  },

},
  contactEmail: "hello.shayer@gmail.com",
  bookingUrl: "",
  // Direct-contact information — verify LinkedIn vanity URL before publishing.
  whatsappNumber: "8801638538012", // international format, digits only
  socialLinks: {
  "instagram": "",
  "linkedin": "https://www.linkedin.com/company/weformcreative/",
  "youtube": ""
},
  // ===============================================================
  // HERO VIDEOS — 8 LOCAL MP4 LOOPS, NO AUDIO, NO CLICKS.
  // Replace each `src` with your own .mp4 and `poster` with its JPEG.
  // Keep them short and compressed, e.g. H.264 576px wide, 20 fps.
  // Names below are general descriptors; these 8 clips are YOUR uploads.
  // ===============================================================
  heroVideos: [
    {
      id: "motion-01",
      title: "Motion Preview 01",
      src: "assets/hero-videos/hero-01.mp4",
      poster: "assets/hero-videos/hero-01.jpg",
      sourceName: "Snipe 2-1.m4v",
      order: 1
    },
    {
      id: "motion-02",
      title: "Motion Preview 02",
      src: "assets/hero-videos/hero-02.mp4",
      poster: "assets/hero-videos/hero-02.jpg",
      sourceName: "Snipe 3-2.m4v",
      order: 2
    },
    {
      id: "motion-03",
      title: "Motion Preview 03",
      src: "assets/hero-videos/hero-03.mp4",
      poster: "assets/hero-videos/hero-03.jpg",
      sourceName: "Snipe 4-3.m4v",
      order: 3
    },
    {
      id: "motion-04",
      title: "Motion Preview 04",
      src: "assets/hero-videos/hero-04.mp4",
      poster: "assets/hero-videos/hero-04.jpg",
      sourceName: "Timeline 9-8.m4v",
      order: 4
    },
    {
      id: "motion-05",
      title: "Motion Preview 05",
      src: "assets/hero-videos/hero-05.mp4",
      poster: "assets/hero-videos/hero-05.jpg",
      sourceName: "Timeline 1-7.m4v",
      order: 5
    },
    {
      id: "motion-06",
      title: "Motion Preview 06",
      src: "assets/hero-videos/hero-06.mp4",
      poster: "assets/hero-videos/hero-06.jpg",
      sourceName: "Snipe 8-6.m4v",
      order: 6
    },
    {
      id: "motion-07",
      title: "Motion Preview 07",
      src: "assets/hero-videos/hero-07.mp4",
      poster: "assets/hero-videos/hero-07.jpg",
      sourceName: "Snipe 7-5.m4v",
      order: 7
    },
    {
      id: "motion-08",
      title: "Motion Preview 08",
      src: "assets/hero-videos/hero-08.mp4",
      poster: "assets/hero-videos/hero-08.jpg",
      sourceName: "Snipe 6-4.m4v",
      order: 8
    }
  ],

  // ===============================================================
  // SELECTED WORK: SIX LANDSCAPE 16:9 VIDEOS, 2 COLUMNS x 3 ROWS.
  // Names stay visible. Fancy details reveal outside the cards; hover plays muted previews.
  // Change showInSelectedWork and portfolioOrder to control the six tiles.
  // ===============================================================
  selectedWorkMaxLandscape: 6,
  selectedWorkMaxReels: 0,
  // ===============================================================
  // PORTFOLIO VIDEOS — ADD OR REPLACE WORK HERE
  // url: your Vimeo or YouTube URL
  // categories: ["saas"] or ["feature"] (not displayed as tags)
  // type: actual video aspect, "landscape" or "reel" for Work page
  // clientName: client name shown in a side hover panel OUTSIDE the video
  // projectSummary: brief description shown in the hover panel
  // selectedWorkType: keep "landscape" for the six matching 16:9 featured cards
  // showInSelectedWork: true = eligible for the six homepage positions
  // portfolioOrder: display order on homepage, smaller comes first
  // workOrder: reserved if you add a larger Work page later
  // ===============================================================
  portfolioVideos: [
    // VIDEO 01: Lucihub Creative Copilot
    {
        "id": "lucihub",
        "title": "Lucihub Creative Copilot",
        "clientName": "Lucihub",
        "projectSummary": "We translated the idea of a creative copilot into a concise, visual SaaS product story.",
        "previewMp4": "", // OPTIONAL: local muted hover MP4, e.g. assets/work-previews/client.mp4
        "url": "https://vimeo.com/1237512254",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": true,
        "portfolioOrder": 1,
        "workOrder": 1,
        "subtitle": "SaaS / AI Product",
        "description": "Introducing a creative copilot for video teams.",
        "poster": "https://i.vimeocdn.com/video/2214308199-6ab3cedefa3773071efbf8e0fa67fc8a1d45ea6867a8a752e9e1f483f1532a6d-d_2400?region=us",
        "fallback": "assets/saas-blue.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 02: YuzeData
    {
        "id": "yuzedata",
        "title": "YuzeData",
        "clientName": "YuzeData",
        "projectSummary": "An approachable explainer that makes a complex data platform easier to understand.",
        "previewMp4": "", // OPTIONAL: local muted hover MP4, e.g. assets/work-previews/client.mp4
        "url": "https://vimeo.com/1237513781",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": true,
        "portfolioOrder": 4,
        "workOrder": 2,
        "subtitle": "SaaS Explainer",
        "description": "A SaaS product story told through motion.",
        "poster": "https://i.vimeocdn.com/video/2214309956-16b64c94316813370c362d00666de53b05cd8a04a4475936d2272308681cb9ff-d_2400?region=us",
        "fallback": "assets/saas-laptop.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 03: Cranium — AI Launch
    {
        "id": "cranium",
        "title": "Cranium — AI Launch",
        "clientName": "Cranium",
        "projectSummary": "An AI product launch presented through clear, engaging motion and a focused narrative.",
        "previewMp4": "", // OPTIONAL: local muted hover MP4, e.g. assets/work-previews/client.mp4
        "url": "https://vimeo.com/1237522282",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": true,
        "portfolioOrder": 3,
        "workOrder": 3,
        "subtitle": "AI Product Launch",
        "description": "A realistic visual launch for an AI product.",
        "poster": "https://i.vimeocdn.com/video/2214321107-1cdb41ff8249d614d55cd9b8e2c4f051995e1064fa3971385870ff58390086a5-d_2400?region=us",
        "fallback": "assets/dark-product.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 04: OneTouchPoint
    {
        "id": "otp",
        "title": "OneTouchPoint",
        "clientName": "OneTouchPoint",
        "projectSummary": "A product-led animation bringing clarity to multi-channel brand and workflow management.",
        "previewMp4": "", // OPTIONAL: local muted hover MP4, e.g. assets/work-previews/client.mp4
        "url": "https://vimeo.com/1237522283",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": true,
        "portfolioOrder": 2,
        "workOrder": 4,
        "subtitle": "Marketing / Product Motion",
        "description": "Motion storytelling for a marketing operations platform.",
        "poster": "https://i.vimeocdn.com/video/2214321591-3cb0539c6522b374b53078308947a4b5db3d7629fc5b041b8f510a23fa4b4e3b-d_2400?region=us",
        "fallback": "assets/motion-illustration.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 05: TestAssure
    {
        "id": "testassure",
        "title": "TestAssure",
        "clientName": "TestAssure",
        "projectSummary": "A brand overview that helps viewers understand what the product offers.",
        "previewMp4": "", // OPTIONAL: local muted hover MP4, e.g. assets/work-previews/client.mp4
        "url": "https://vimeo.com/1237508364",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": true,
        "portfolioOrder": 5,
        "workOrder": 5,
        "subtitle": "Brand Overview",
        "description": "A clear introduction to the TestAssure brand.",
        "poster": "https://i.vimeocdn.com/video/2214302357-9bf5970cfc2d3a14a11187fa0303094f06d2d81bc9da59a3446f3c891da4e38c-d_2400?region=us",
        "fallback": "assets/saas-asset.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 06: AAT3D
    {
        "id": "aat3d",
        "title": "AAT3D",
        "url": "https://vimeo.com/1237507808",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": false,
        "portfolioOrder": 106,
        "workOrder": 6,
        "subtitle": "Product Feature",
        "description": "On-machine probing explained visually.",
        "poster": "https://i.vimeocdn.com/video/2214301561-35f6cc34ba732f08fa1ee44078844dddd9691c2c1900dcbaec1906a79d4ff96d-d_2400?region=us",
        "fallback": "assets/precision-wide.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 07: HubSync
    {
        "id": "hubsync",
        "title": "HubSync",
        "clientName": "HubSync",
        "projectSummary": "A short feature story that makes a software workflow easier to follow.",
        "previewMp4": "", // OPTIONAL: local muted hover MP4, e.g. assets/work-previews/client.mp4
        "url": "https://vimeo.com/1237507000",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": true,
        "portfolioOrder": 6,
        "workOrder": 7,
        "subtitle": "SaaS Feature Video",
        "description": "A product feature focused on engagement letters.",
        "poster": "https://i.vimeocdn.com/video/2214300284-80fe952abb08328e1619921fa4b9be745760ff1abce27503e3469660fb222f26-d_2400?region=us",
        "fallback": "assets/saas-blue.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 08: From Concept to Final Cut
    {
        "id": "fullservice",
        "title": "From Concept to Final Cut",
        "url": "https://vimeo.com/1237506149",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": false,
        "portfolioOrder": 108,
        "workOrder": 8,
        "subtitle": "Video Services",
        "description": "An overview of the production process.",
        "poster": "https://i.vimeocdn.com/video/2214299047-60522ebb7942efee52e8881444d4867af0b12b4b5e9e12a623697f7f479cdcb1-d_2400?region=us",
        "fallback": "assets/brand-filmmaker.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 09: US BID — America 250
    {
        "id": "usbid",
        "title": "US BID — America 250",
        "url": "https://vimeo.com/1237522281",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": false,
        "portfolioOrder": 109,
        "workOrder": 9,
        "subtitle": "AI Storytelling Motion",
        "description": "A visual story commemorating America’s 250th anniversary.",
        "poster": "https://i.vimeocdn.com/video/2214321134-e715de1757a08b8be0ca1f005c2e8bba2c40650bfc193545a0030ce4446be1e2-d_2400?region=us",
        "fallback": "assets/aviation-wide.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 10: SaaS Project 10
    {
        "id": "saas-yt-01",
        "title": "SaaS Project 10",
        "url": "https://www.youtube.com/watch?v=lxgeMqABPiA",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": false,
        "portfolioOrder": 110,
        "workOrder": 10,
        "subtitle": "Product / SaaS Video",
        "description": "Product video from the SaaS collection.",
        "poster": "https://i.ytimg.com/vi/lxgeMqABPiA/hqdefault.jpg",
        "fallback": "assets/saas-blue.jpg",
        "selectedWorkType": "landscape"
    },
    // VIDEO 11: SaaS Project 11
    {
        "id": "saas-yt-02",
        "title": "SaaS Project 11",
        "url": "https://www.youtube.com/watch?v=5YpXAuboV8w",
        "categories": [
            "saas"
        ],
        "type": "landscape",
        "showInSelectedWork": false,
        "portfolioOrder": 111,
        "workOrder": 11,
        "subtitle": "Product / SaaS Video",
        "description": "Product video from the SaaS collection.",
        "poster": "https://i.ytimg.com/vi/5YpXAuboV8w/hqdefault.jpg",
        "fallback": "assets/motion-illustration.jpg",
        "selectedWorkType": "landscape"
    }
  ]
};

// KEEP THIS PART UNCHANGED: it adapts the simple video records to the
// existing player and project-dialog code. No server/build process needed.
(function () {
  const content=window.WEFORM_CONTENT;
  const known=new Set(Object.keys(content.categories));
  const seen=new Set();
  const valid=[];
  function parseSource(input) {
    try {
      const url=new URL(input);
      const host=url.hostname.replace(/^www\./,'').toLowerCase();
      const segments=url.pathname.split('/').filter(Boolean);
      if (host==='vimeo.com' || host==='player.vimeo.com') {
        const id=(segments.find(part=>/^\d+$/.test(part))||'');
        if (!id) return null;
        return {provider:'vimeo',videoId:id,privacyHash:url.searchParams.get('h')||''};
      }
      if (['youtube.com','m.youtube.com','youtube-nocookie.com','youtu.be'].includes(host)) {
        const id=(host==='youtu.be'?segments[0]:url.searchParams.get('v')||segments[segments[0]==='embed'?1:0]||'');
        if (!/^[A-Za-z0-9_-]{11}$/.test(id))return null;
        return {provider:'youtube',videoId:id,privacyHash:''};
      }
    } catch (_) {}
    return null;
  }
  for (const v of content.portfolioVideos) {
    if (!v.id || seen.has(v.id)) {console.warn('WeForm: duplicate or missing video id:',v.id);continue;}
    seen.add(v.id);
    const src=parseSource(v.url);
    if (!src) {console.warn('WeForm: unsupported video URL for:',v.id);continue;}
    v.categories=Array.isArray(v.categories) ? v.categories.filter(category=>known.has(category)) : [];
    if (!v.categories.length) console.warn('WeForm: no valid categories for:',v.id);
    v.type=v.type==='reel'?'reel':'landscape';
    valid.push({ ...v, ...src,
      name:v.title, category:v.categories[0]||'',format:v.type==='reel'?'portrait':'wide',
      typeLabel:v.subtitle,type:v.subtitle || 'Video', // backward-compatible player metadata
      displayType:v.type==='reel'?'reel':'landscape' });
  }
  const cfg=window.WEFORM_CONFIG || (window.WEFORM_CONFIG={});
  cfg.contactEmail=content.contactEmail;
  cfg.bookingUrl=content.bookingUrl;
  cfg.externalVideoCatalog=valid;
  cfg.externalVideos=Object.fromEntries(valid.map(v=>[v.id,v]));
  cfg.portfolioVideos=valid;
})();

