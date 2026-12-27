import { readFileSync } from 'node:fs';
import { conceptRoutes } from './concepts.mjs';
import { agentsPage, demoPage, loremPage } from './auxiliary.mjs';
import { artwork } from './art.mjs';
import { projects } from './projects.mjs';

const reference = JSON.parse(readFileSync(new URL('./reference-content.json', import.meta.url), 'utf8'));
const escapeAttribute = (value) => value.replace(/[&"<>]/g, char => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' })[char]);
function photo(src, alt = '', className = '') {
  return `<img class="${className}" src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}" loading="lazy" decoding="async">`;
}

const teamLogos = [
  ['sieva-network', 'Sieva Networks'],
  ['matrack-inc', 'Matrack Inc.'],
  ['mach1-digital', 'Mach1 Digital'],
  ['hav-strategy', 'Hav Strategy'],
  ['neurologix-technology', 'Neurologix Technology'],
  ['show-craft', 'Show Craft'],
  ['amritpex-2023', 'AMRITPEX 2023'],
  ['netaji', 'Netaji'],
  ['anardana', 'Anardana'],
  ['lisai-man', 'Li Sai Man'],
  ['opaque-studio', 'Opaque Studio'],
  ['pravo', 'Pravo'],
];

const external = ' target="_blank" rel="noopener noreferrer"';
const contactEmail = 'saurabh@spixelx.com';
const linkedIn = 'https://www.linkedin.com/in/spenigma/';
const github = 'https://github.com/xRaudra';
const identity = '<a class="identity" href="/"><strong>Saurabh Pandey</strong><span>Lead Product Designer</span></a>';

function header(route) {
  const nav = (url, text) => `<a href="/${url}"${route === url ? ' aria-current="page"' : ''}>${text}</a>`;
  return `<header class="site-header">${identity}<nav aria-label="Main navigation">${nav('work', 'Work')}${nav('about', 'About')}<a class="social" href="${linkedIn}" aria-label="LinkedIn"${external}>${socialIcon('linkedin')}</a></nav></header>`;
}

function contacts() {
  return `<div class="actions"><a class="pill primary" href="${github}"${external}>GitHub ↗</a></div>`;
}

function contact(homepage = false) {
  if (!homepage) {
    return `<section class="contact"><h2>Have an idea you’d like to get into people’s hands? Let’s talk.</h2>${contacts()}</section>`;
  }

  return `<section class="contact contact-home">
    <h2>Let’s have coffee.</h2>
    <p class="contact-description">Tell me what you’re working on and what you’d like to get into people’s hands.</p>
    <div class="actions">
      <a class="pill primary" href="mailto:${contactEmail}">${contactEmail}</a>
      <a class="pill" href="${linkedIn}"${external}>LinkedIn <span aria-hidden="true">↗</span></a>
      <a class="pill" href="mailto:${contactEmail}?subject=Resume%20request" aria-label="Request resume by email">Resume ${socialIcon('resume')}</a>
    </div>
  </section>`;
}

function footer(large = false) {
  const credit = '© 2026 Saurabh Pandey';
  if (!large) return `<footer class="small-footer">${credit}</footer>`;
  return `<footer class="large-footer"><p class="footer-credit">${credit}</p><p class="footer-wordmark" aria-hidden="true">${Array.from('Designerrr', (letter, index) => `<b${index >= 7 ? ' class="loose"' : ''}>${letter}</b>`).join('')}</p></footer>`;
}

const testimonials = [
  [
    'Saurabh was the driving force behind our UX &amp; visual design in the team. … Working with Saurabh is always smooth and full of empathy. He consistently delivers outstanding work with attention to detail, on-time delivery, and within budget.',
    'Dhruv Sharma',
    'Digital Marketing Expert | 11+ Years of Experience Driving Growth for 80+ Global Clients',
  ],
  [
    'He consistently impressed us with his ability to create visually stunning and intuitive user interfaces. … He worked well with others and was highly collaborative, which made him an invaluable member of our team.',
    'Keshav Gattani',
    '6yrs in Marketing Analytics | Ex Start-up Founder | Simon Alum',
  ],
];
const skills = [
  ['Tools I use', 'tools'], ['UX & research', 'chart'], ['Interaction & prototyping', 'health'],
  ['AI & conversation', 'chat'], ['Design systems', 'design'], ['Code', 'appointment'],
];
const wall = reference.wall;

const toolLogos = [
  ['Figma','figma-color'], ['Claude','claude'], ['Cursor','cursor'],
  ['ChatGPT','chatgpt'], ['Framer','framer'], ['Gemini','googlegemini'],
  ['Miro','miro'], ['NotebookLM','notebooklm'],
];
function toolImage([name, file]) {
  return photo(`/media/sketches/tools/${file}.svg`,name,'tool-icon');
}
function skillScene(type) {
  if (type === 'tools') return `<div class="tool-fan reference-tool-fan">${[[0,3,4],[1,5,6],[2,7]].map(indices => indices.map(index => toolLogos[index])).map(group => `<span>${group.map(toolImage).join('')}</span>`).join('')}</div>`;

  if (type === 'chart') return `<div class="research-cycle">${reference.charts.map(({src,alt}) => photo(src,alt,'reference-chart')).join('')}</div>`;
  if (type === 'chat') return `<div class="med-chat-demo" aria-label="Med Care Co-ordinator sample conversation about finding a specialist"><div class="med-chat-nav"><span class="med-back" aria-hidden="true">←</span><strong>Care Co-ordinator</strong></div><div class="med-chat-stage"><div class="med-chat-welcome"><div><strong>Hi Kwame Mensah,</strong><p>This is Med, I will help users to find book appointments and travel easily.</p></div><div class="med-question-grid"><div class="med-question"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v12"/></svg></span>How much will my treatment cost?</div><div class="med-question med-question-selected"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3v6a4 4 0 0 0 8 0V3M3 3h4m4 0h4m-6 10v2a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="10" r="3"/></svg></span>How do I find the right specialist?</div><div class="med-question"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 3h6m-6 3h4"/></svg></span>What documents will I need?</div><div class="med-question"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21V10h5V4h8v6h5v11zM10 21v-4h4v4M12 6v5m-2-2h4"/></svg></span>How long is the recovery stay?</div></div></div><div class="med-chat-conversation"><div class="med-msg med-msg-user">How do I find the right specialist?</div><div class="med-typing"><i></i><i></i><i></i></div><div class="med-msg med-msg-assistant"><small>Med · Care Co-ordinator</small>I can help you find the right specialist. What type of care are you looking for?</div><div class="med-msg med-msg-followup">A cardiology consultation.</div><div class="med-msg med-msg-result"><small>Med · Care Co-ordinator</small>Let’s find a cardiologist for you. You can explore hospitals and request a consultation.<div class="med-chat-action">Find cardiologists →</div></div></div></div><div class="med-chat-composer"><span class="med-chat-camera"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h5l2-3h4l2 3h5v13H3z"/><circle cx="12" cy="13" r="4"/></svg></span><div>Search doctors, specialties...<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-3 0h6"/></svg></span></div></div></div>`;
  if (type === 'health') return `<div class="prototype-pan">${artwork(type)}<span class="prototype-pointer">➤</span></div>`;
  if (type === 'appointment') return `<div class="fuel-composition"><div class="fuel-demo" role="img" aria-label="Fuel level interface demonstrating two tanks filling from red through yellow to green"><div class="fuel-body"><div class="fuel-update"><span>◷ &nbsp;Last updated: 10 mins ago</span><b>Refresh</b></div><div class="fuel-tanks">${[1,2].map(n=>`<div class="fuel-tank-unit"><div class="fuel-tank fuel-tank-${n}"><div class="fuel-liquid"><svg class="fuel-wave fuel-wave-back" viewBox="0 0 160 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q10 0 20 8 T40 8 T60 8 T80 8 T100 8 T120 8 T140 8 T160 8 V16 H0 Z"/></svg><svg class="fuel-wave fuel-wave-front" viewBox="0 0 160 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q10 16 20 8 T40 8 T60 8 T80 8 T100 8 T120 8 T140 8 T160 8 V16 H0 Z"/></svg></div><span class="fuel-percent"></span></div><span>Tank ${n}</span></div>`).join('')}</div><div class="fuel-def"><div><small>Low</small><b>Diesel Exhaust Level</b></div><strong>25%</strong></div><div class="fuel-stats"><div><small>Total Fuel</small><b class="fuel-total"></b><span>Combined Capacity</span></div><div><small>Estimated Range</small><b>~580 mi</b><span>Based on current levels</span></div></div><div class="fuel-warning">⚠ &nbsp; Low DEF level. Refill soon.</div></div></div><aside class="fuel-editor" aria-hidden="true"><div class="fuel-editor-title">FuelLevel.tsx</div><div class="fuel-editor-lines"><div class="fuel-editor-line" style="--line:0"><i>const</i> level = tank.fuel;</div><div class="fuel-editor-line" style="--line:1"><i>const</i> color =</div><div class="fuel-editor-line" style="--line:2">  level &lt; <b>35</b> ? <em>'red'</em> :</div><div class="fuel-editor-line" style="--line:3">  level &lt; <b>75</b> ? <em>'yellow'</em> :</div><div class="fuel-editor-line" style="--line:4">  <em>'green'</em>;</div><div class="fuel-editor-line" style="--line:5">&nbsp;</div><div class="fuel-editor-line" style="--line:6"><i>animate</i>({</div><div class="fuel-editor-line" style="--line:7">  height: level + <em>'%'</em>,</div><div class="fuel-editor-line" style="--line:8">  fill: color,</div><div class="fuel-editor-line" style="--line:9">  wave: <b>true</b></div><div class="fuel-editor-line" style="--line:10">});</div><span class="fuel-editor-cursor">▍</span></div></aside></div>`;
  if (type === 'design') return `<div class="medical-system"><div class="medical-scene medical-scene-cards"><small class="medical-label">◇ Components · Cards</small><div class="medical-hospital"><div class="medical-hospital-top"><span class="medical-hospital-icon">♧</span><div><strong>Apollo Hospitals Pvt. Ltd.</strong><small>Delhi &amp; 70+ locations</small></div><span class="medical-view">View</span></div><div class="medical-tags"><span>Cardiology</span><span>Orthopedics</span><span>Oncology</span><span>Transplant</span></div><div class="medical-meta"><span>⭐ 4.9 <small>73 Reviews</small></span><span>1983 <small>Estd.</small></span><span>JCI/NABH</span></div></div><div class="medical-banner"><div class="medical-banner-main"><div class="medical-banner-copy"><strong>Global Medical Treatment in India</strong><small>Connect with top NABH &amp; JCI accredited hospitals</small><span>• 40+ Partner Hospitals</span><span>• 24*7 Care Co-Ordinator</span></div><img class="medical-doctor" src="/media/skills/design-systems/doctor.webp" alt="" width="150" height="155"></div><div class="medical-banner-action">Get Free Treatment Plan »</div></div></div><div class="medical-scene medical-scene-fields">
    <small class="medical-label">◇ Component · Email field</small>
    <ul class="medical-field-states">
      <li><span>Default</span><span class="medical-field-value">Enter email</span></li>
      <li><span>Hover</span><span class="medical-field-value medical-field-hover">Enter email</span></li>
      <li><span>Selected</span><span class="medical-field-value medical-field-focus">Enter email</span></li>
      <li><span>Text entered</span><span class="medical-field-value medical-field-filled">name@example.com</span></li>
      <li><span>Disabled</span><span class="medical-field-value medical-field-disabled">Enter email</span></li>
      <li><span>Error</span><span class="medical-field-value medical-field-error">name@</span><small class="medical-field-error-message">Enter a valid email.</small></li>
    </ul>
  </div><div class="medical-scene medical-scene-tokens"><small class="medical-label">◇ Components · Button</small><div class="medical-button-demo">Book Appointment →</div><small class="medical-label">◇ Color tokens</small><div class="medical-swatches"><i></i><i></i><i></i><i></i></div><small class="medical-label">◇ Input field</small><div class="medical-field-demo">Email <span>example@gmail.com</span></div></div></div>`;
  return artwork(type);
}

function newYearGreeting() {
  const strokes = [
    'M7 48 C0 43 9 23 22 12 C30 5 33 8 29 17 L12 55 C20 44 29 33 46 32 M49 9 C42 21 34 42 36 51 C37 58 44 51 50 45',
    'M50 45 C53 36 64 31 68 37 C65 48 58 55 52 52 C46 49 53 37 64 35 C70 34 68 40 64 48 C60 58 69 53 77 44',
    'M77 44 C80 39 84 34 86 34 C82 47 73 66 69 73 C66 78 64 75 67 68 C71 56 83 34 94 35 C103 36 96 51 88 52 C84 53 81 51 82 49 C87 55 98 51 106 44',
    'M106 44 C110 39 113 34 115 34 C112 46 102 67 98 73 C94 78 93 74 96 67 C101 54 112 34 123 35 C132 36 125 51 117 52 C113 53 110 51 111 49 C117 55 126 51 133 44',
    'M133 44 C137 39 140 36 141 33 C134 51 137 57 145 50 C151 45 155 38 157 33 C150 52 144 72 132 76 C124 79 122 73 129 67 C135 61 148 57 161 47',
    'M174 52 C184 38 191 20 191 12 C187 17 181 36 184 46 C187 55 192 52 197 44 C202 36 207 20 216 11 C222 5 227 9 224 15',
    'M199 46 C206 47 221 41 218 36 C215 30 204 37 203 46 C202 57 216 54 225 44',
    'M225 44 Q232 37 233 34 C224 54 232 61 244 42 C238 58 248 57 255 45 C259 38 257 32 254 35 C251 39 258 43 265 40',
    'M274 22 C267 20 274 9 283 9 C290 9 286 17 284 24 C281 36 286 40 294 33 C300 27 303 16 308 9 C300 25 294 48 286 61 C281 70 271 73 269 68 C266 61 281 54 298 48',
    'M298 48 C306 48 321 42 318 36 C315 31 304 37 303 46 C302 57 316 54 325 44',
    'M325 44 C329 36 340 32 344 37 C341 48 334 55 328 52 C322 49 329 37 340 35 C346 34 344 40 340 48 C336 58 345 53 353 44',
    'M353 44 C357 40 361 33 360 32 C356 32 356 40 366 37 C369 36 370 37 367 42 C361 52 365 56 375 51 Q386 46 394 41',
  ];
  const ink = `<svg viewBox="0 0 400 82" aria-hidden="true">${strokes.map((path, index) =>
    `<path pathLength="1" d="${path}" style="--stroke-order:${index}"/>`).join('')}</svg>`;
  return `<div class="new-year-greeting" style="margin-block:0 14px" role="img" aria-label="Happy New Year">
    <div class="new-year-design">${ink}</div><div class="new-year-live">${ink}</div>
  </div>`;
}

function home() {
  const hero = `<div class="hero-content">${newYearGreeting()}<h1 data-measure="H1"><span>Craft.</span><span>Innovate.</span></h1><p data-measure="BODY">I’m Saurabh, a product designer who likes getting ideas out of Figma and into people’s hands.</p><div class="actions"><a class="pill primary" href="#work" data-measure="BUTTON 01">See the work</a><a class="pill" href="/about" data-measure="BUTTON 02">About <span aria-hidden="true">→</span></a></div></div>`;
  const snowShapes = [
    'M4 8 7 6 8 3 11 5 14 4 15 8 17 10 14 12 15 15 11 14 9 17 7 14 4 13 5 10Z',
    'M4 9 6 6 9 6 11 3 14 5 14 8 17 10 15 14 12 14 10 17 7 15 7 12 4 12Z',
    'M3 9 6 8 5 5 8 4 10 7 13 4 15 6 13 9 17 10 16 13 12 12 12 16 9 17 8 13 5 15 3 12Z',
    'M4 7 7 8 7 4 10 3 12 6 15 5 17 8 14 10 16 13 13 16 10 14 7 17 5 14 6 11 3 10Z',
  ];
  const snowflakes = Array.from({ length: 32 }, (_, index) => {
    const left = 2 + (index * 31) % 96;
    const large = index % 11 === 0;
    const size = large ? 13 + index % 3 : 3 + (index * 7) % 6;
    const duration = (large ? 8 : 10) + (index * 11) % 9;
    const progress = ((index * 37) % 101) / 101;
    const drift = (index % 2 === 0 ? 1 : -1) * (12 + index % 5 * 6);
    const turn = 45 + (index * 29) % 220;
    return `<svg viewBox="0 0 20 20" style="--snow-left:${left}%;--snow-size:${size + 2}px;--snow-duration:${duration}s;--snow-delay:${(-duration * progress).toFixed(2)}s;--snow-drift:${drift}px;--snow-turn:${turn}deg;--snow-rest:${(progress * 100).toFixed(2)}%"><path d="${snowShapes[index % snowShapes.length]}"/></svg>`;
  }).join('');
  return `<div class="hero" data-hero>
    <svg class="hero-snow-defs" width="0" height="0" aria-hidden="true"><defs>
      <radialGradient id="hero-snow-ice" cx="40%" cy="35%" r="70%">
        <stop stop-color="#fff"/>
        <stop offset=".35" stop-color="#fcfcfc"/>
        <stop offset=".76" stop-color="#e7e7e7"/>
        <stop offset="1" stop-color="#c5c5c5"/>
      </radialGradient>
    </defs></svg>
    <div class="hero-snow hero-snow-live" aria-hidden="true">${snowflakes}</div>
    <div class="hero-snow hero-snow-design" aria-hidden="true">${snowflakes}</div>
    ${header('')}
    ${hero}
    <canvas class="hero-snow hero-snow-live hero-snow-settled" aria-hidden="true"></canvas>
    <canvas class="hero-snow hero-snow-design hero-snow-settled" aria-hidden="true"></canvas>
    <div class="design-overlay" aria-hidden="true"><div class="design-grid"></div><div class="ruler ruler-x"></div><div class="ruler ruler-y"></div><div class="measurements"></div><div class="inspect-guides"></div><span class="dimensions"></span></div>
    <div class="divider" aria-hidden="true"></div>
    <div class="intro-sheet" aria-hidden="true" inert><div class="intro-columns">${Array.from({ length: 12 }, (_, i) => `<i style="--column:${i}"></i>`).join('')}</div><div class="intro-ink"></div><div class="intro-boxes"></div><div class="intro-dimensions"></div><div class="intro-pointer"><svg viewBox="0 0 16 22" aria-hidden="true"><path d="M2 1.5 14 13h-5l2.3 5.6-2.7 1.1L6.4 14 2 18z" fill="#fff" stroke="#7b7b7b" stroke-width="1.2" stroke-linejoin="round"/></svg><b>Saurabh</b></div><small class="intro-caption"></small><div class="intro-edge"></div></div>
    <div class="hero-controls"><button data-side="design">Design file</button><button data-inspect aria-pressed="false">Click to inspect</button><button data-side="live">Live page</button><button data-live-exit hidden>Exit Live Page</button></div>
    <aside class="inspect-panel" aria-label="Design inspector" inert>
      <div class="inspect-title"><span data-inspect-icon aria-hidden="true">#</span><div><strong data-inspect-name>Home</strong><small data-inspect-context>Frame · Page 1</small></div><button data-inspect-step="-1" aria-label="Previous layer">‹</button><button data-inspect-step="1" aria-label="Next layer">›</button><button data-inspect-close aria-label="Close inspector">−</button></div>
      <p>This page, as its design file. Pick a layer on the canvas. Click a value to copy it.</p>
      <div class="inspect-details"><strong>Layout</strong><div class="inspect-box-model"><small data-inspect-spacing>Margin</small><span data-margin="top"></span><span data-margin="left"></span><button class="inspect-size" data-inspect-size data-inspect-value></button><span data-margin="right"></span><span data-margin="bottom"></span></div><div class="inspect-values" data-inspect-position></div><small data-inspect-grid></small></div>
      <div class="inspect-details" data-typography hidden><strong>Typography</strong><div class="inspect-type"><span>Ag</span><p data-inspect-font></p></div><div class="inspect-values" data-inspect-type-values></div><p class="inspect-sample" data-inspect-sample></p></div>
      <div class="inspect-details"><strong>Colors</strong><div class="inspect-color"><i data-inspect-swatch></i><small data-inspect-color-label></small><button data-inspect-color data-inspect-value></button><small data-inspect-opacity></small></div></div>
      <div class="inspect-details"><div class="inspect-code-bar"><div><button data-inspect-language="css" aria-pressed="true">CSS</button><button data-inspect-language="tailwind" aria-pressed="false">Tailwind</button></div><button data-inspect-copy>Copy</button></div><pre data-inspect-code></pre><span class="visually-hidden" role="status" data-inspect-status></span></div>
    </aside>
    <input class="split-input" type="range" min="0" max="100" value="50" aria-label="Design file and live page comparison">
  </div><main class="home-main">
    <section class="teams"><p>Teams I’ve designed for</p><div class="teams-row">${teamLogos.map(([file, name]) => photo(`/media/sketches/marks/${file}.png`, name, 'team-logo')).join('')}</div></section>
    <section class="selected" id="work"><div class="section-head bound"><h2>Selected work.</h2><a class="pill primary" href="/work">See all →</a></div>
      <div class="wall" tabindex="0" aria-label="Scrollable work gallery"><div class="wall-track">${[0, 1].map(i => `<div class="wall-group" ${i ? 'aria-hidden="true"' : ''}>${wall.map(item => `<figure class="wall-item portfolio-upload"><div class="wall-clip">${photo(item.src, i ? '' : item.alt, 'wall-image')}</div></figure>`).join('')}</div>`).join('')}</div></div>
      <button class="motion pill" data-motion aria-pressed="false">Ⅱ <span>Pause motion</span></button>
    </section>
    <section class="skills bound"><h2>Skills and tools.</h2><div class="skills-grid">${skills.map(([title,type]) => `<article class="skill" data-skill="${type}"><h3>${title}</h3><div class="skill-art">${skillScene(type)}</div></article>`).join('')}</div></section>
    <section class="testimonials bound"><h2>What people say.</h2><div>${testimonials.map(([quote, name, position]) => `<figure><blockquote>“${quote}”</blockquote><figcaption>${name}<small>${position}</small></figcaption></figure>`).join('')}</div></section>
    ${contact(true)}</main>${footer(true)}`;
}

const workMetadata = [
  ["Beyond Craft | TRJ Partners","December 2026","Product Designer","Design enhancements completed","Figma"],
  ["Beyond Craft","December 2026","Product Designer & Web Optimization","Live website · Optimization in progress","Framer, Google PageSpeed Insights, Google Rich Results Test, JSON-LD, HTML, WebP"],
  ["Beyond Craft | Bioscan Research","December 2026","Product Designer & Creative Developer","Interactive prototype completed · Deployed on Vercel","Blender, Three.js, WebGL, GitHub, Vercel, AI-assisted development"],
  ["SR Build Tech Pvt Ltd.","Nov 2026","Product Designer & Developer","Live on domain"],
  ["Sieva | Matrack Inc. ELD App","2025","Lead UI/UX Designer","Live"],
  ["Sieva | Matrack Inc. Fuel Near Me","2026","Product Designer & Developer","Live App"],
  ["Nexus | Private Career Portal","Oct 2026","Product Designer & Developer","Live on Vercel"],
  ["Sieva | Matrack Inc. Subscription","2025","Lead UI/UX Designer","Live on portal"],
  ["Split UP | Expense Splitting App","Sep 2026","Product Designer & Developer","Live on Vercel"],
  ["Geode Fit | Diet & Fitness web App","Oct 2026","Product Designer & Developer","Live on domain"],
  ["Sieva | Family 1st","2024","Lead UI/UX Designer","Live App"],
  ["Sieva | Matrack | Driver Safety Dashboard","2025","Lead UI/UX Designer","Live Portal"],
  ["MedGlobal360","Aug 2026","Product UX Researcher & App Designer","Prototype on Vercel"],
];
const workEntries = [
  ["trj-hotel-management","TRJ Partners","Mobile hotel management","TRJ","#322e43","Simplifying hotel management through a more intuitive mobile experience.","TRJ Partners required a consistent mobile experience for managing hotel information, room configurations, property photographs and other hospitality-related details."],
  ["beyond-craft-web-optimization","Beyond Craft","Website optimization","BC","#32251f","Making a creative agency website faster, more discoverable and more accessible.","Beyond Craft's website serves as a digital introduction to its design, development and technology services."],
  ["bioscan-cerebo","Bioscan Research","CEREBO® interactive 3D web prototype","BR","#263b43","Bringing medical innovation to life through an interactive 3D web experience.","Bioscan Research is a medical technology company developing accessible, portable solutions for neurological assessment through its flagship product, CEREBO®."],
  ["sr-build-tech-portal","SR Build Tech","Internal operations portal","SR","#263b4c","An internal portal for the work behind the business","I designed and built SR Build Tech’s Business Management Portal for staff handling recurring admin work. The central design question was how to help someone find the right record, make a change, and check what went through."],
  ["sr-build-tech-website","SR Build Tech","Public website for prospective customers","SR","#3b4032","A public website that helps prospects decide whether to get in touch","I designed and built SR Build Tech’s public website around a prospective customer’s first questions: what the company does, whether it fits their needs, and how to get in touch."],
  ["matrack-eld","Matrack ELD App","Driver-facing electronic logging","ELD","#263550","Making a driver’s electronic log easier to read mid-shift","I led a 15-week redesign of Matrack’s electronic logbook for commercial drivers. The job was to make Hours-of-Service clocks, inspections and roadside records easier to understand, while restricting interaction when the truck was moving."],
  ["fuel-near-me","Fuel Near Me","Fuel price and IFTA app","FN","#39442a","One place to compare fuel prices and keep IFTA records","I redesigned Matrack’s fuel app around two recurring jobs for truckers: finding a lower-priced stop and keeping the records needed for quarterly IFTA reporting."],
  ["nexus","Nexus","Private career workspace","NX","#3b3251","A clear way into a private career portal","I designed and built Nexus for my own workday. It brings communication, job search and reusable career information into one private workspace, with a different navigation mode for each kind of work."],
  ["matrack-subscription","Matrack Subscription","Subscription review and management","MS","#274044","Spotting a GPS subscription at risk before service lapses","I led UI/UX design for Matrack’s GPS subscription dashboard. For a manager overseeing many devices, the first question is which renewal needs attention before a tracker loses service."],
  ["split-up","Split UP","Shared expenses and group settlements","SU","#4a3349","Helping a group settle up when everyone paid for something different","I designed and built Split UP for meals and trips where several people pay and not everyone shares the same expenses. The main decision was to keep equal splitting fast while making uneven splits easy to record."],
  ["geode-fit","Geode Fit","Workout, diet, and progress web app","GF","#394736","One place to follow a workout, check a diet plan, and review progress","I designed and built Geode Fit to connect workouts, food and progress around one goal. The web app gives each task its own place and uses a shared profile to keep the routine coherent."],
  ["family-1st","Family 1st","Family GPS tracking app","F1","#244359","Putting the map first in a family GPS tracker","I led the redesign of Family1st’s GPS tracker at Sieva. Behavioral data changed the brief: the map was doing the work users came for, even though the previous app gave much of the screen to a dense statistics panel."],
  ["driver-safety-dashboard","Driver Safety Dashboard","Fleet safety overview and event review","DS","#47352d","Helping fleet teams investigate what’s behind a safety trend","I led design for a dashboard that turns Matrack’s AI dashcam alerts into a fleet safety score, a risk breakdown and a short list of drivers who need a closer look."],
  ["medglobal360","MedGlobal360","Healthcare discovery and coordination prototype","MG","#2d3d55","A care journey from first search to treatment planning","I designed MedGlobal360’s prototype for people considering treatment in India. It brings provider discovery, a human coordinator and the travel and treatment journey into one experience."],
].map(([slug, name, type, mark, color, title, intro], index) => ({
  route: `${slug}-case-study`,
  name, type, mark, color, title, intro,
  details: workMetadata[index < 3 ? index : Math.max(3, index - 1)],
}));

function projectCover(project) {
  return `<svg viewBox="0 0 720 400" width="100%" height="100%" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <rect width="720" height="400" fill="${project.color}"/>
    <circle cx="360" cy="200" r="141" fill="none" stroke="#fff" opacity=".18"/>
    <circle cx="360" cy="200" r="164" fill="none" stroke="#fff" opacity=".09"/>
    <text x="360" y="215" fill="#fff" font-family="system-ui, sans-serif" font-size="96" font-weight="650" text-anchor="middle">${project.mark}</text>
    <text x="360" y="265" fill="#fff" opacity=".85" font-family="system-ui, sans-serif" font-size="20" text-anchor="middle">${escapeAttribute(project.name)}</text>
  </svg>`;
}

function work() {
  return `<main class="work-index"><h1>Work.</h1><ul class="projects">${workEntries.map(project => `
    <li class="project">
      <a class="project-link" href="/${project.route}">
        <div class="project-art" style="background:${project.color}">${projectCover(project)}</div>
        <div class="project-caption"><div><h2>${escapeAttribute(project.name)}</h2><p>${escapeAttribute(project.type)}</p></div></div>
      </a>
    </li>`).join('')}</ul><section class="work-end"><h2>Get in touch.</h2>${contacts()}</section></main>${footer()}`;
}

const projectStories = {
  'bioscan-cerebo-case-study': [
    ["The business: making medical technology more approachable","CEREBO® is designed to support healthcare professionals in assessing suspected traumatic intracranial bleeding at the point of care.\n\nThe website needed to communicate the product's purpose, its underlying technology and its clinical relevance to healthcare professionals, institutions and other potential stakeholders.\n\nThe challenge was to balance technical information with an engaging, modern digital experience.",[[4,"CEREBO® product introduction"],[4,"Clinical context and intended use"]]],
    ["The UX: guiding visitors through the product story","I structured the website around a progressive product narrative, beginning with an interactive introduction to CEREBO®.\n\nVisitors move through the company's achievements, product features, technology, clinical evidence, industries served and enquiry opportunities.\n\nThe device's working process is presented through three understandable stages:\n\n**Light In → Light Back → Result.**\n\nThe experience was designed to communicate the technology without overwhelming visitors with unnecessary technical complexity. CEREBO® is presented as complementing clinical judgement, not replacing CT scans or definitive diagnosis.",[[2,"Light In"],[2,"Light Back"],[2,"Result"]]],
    ["The look: a product-led experience powered by 3D","Rather than relying entirely on static product photography, I incorporated an interactive 3D representation of CEREBO®.\n\nUsing Blender and Three.js, I worked on creating and integrating the model into a browser-based experience with interactive rotation and scroll-driven movement.\n\nThe visual language combines clean typography, generous whitespace, translucent glass surfaces and restrained brand colours to communicate precision, innovation and credibility.\n\nThe experience was adapted for desktop, tablet and mobile devices.",[[5,"Desktop 3D hero and device rotation"],[3,"Mobile product presentation"]]],
    ["From design to development: working with AI and real-time 3D","I used an AI-assisted development workflow to translate design ideas into a functioning web prototype.\n\nBlender supported the 3D asset workflow, while Three.js and WebGL enabled real-time product visualization directly in the browser.\n\nGitHub provided version control, and Vercel enabled deployment and sharing of the working prototype for stakeholder review.\n\nThis approach allowed me to work beyond static design deliverables and explore the relationship between interface design, motion, 3D and front-end development.",[[4,"CEREBO® model in Blender"],[4,"Real-time Three.js and WebGL preview"]]],
    ["Then and now: from static product presentation to interactive storytelling","The prototype reimagines the conventional medical technology website as a cohesive, product-led experience.\n\nIt introduces an interactive device presentation, simplified product explanations, consolidated research and recognition content, responsive navigation and clearer enquiry opportunities.\n\nThe 3D model becomes part of the narrative, moving between sections as visitors explore the product rather than remaining a decorative element.",[[4,"3D device at the start of the scroll sequence"],[4,"Device position within the product narrative"]]],
    ["Where it stands","The interactive landing page prototype was completed in December 2026 and deployed on Vercel.\n\nThe design and development work incorporated multiple rounds of stakeholder feedback covering product presentation, navigation, clinical credibility, responsive behaviour and content structure.\n\nThe result is a working, shareable prototype that demonstrates how product design, 3D visualization and AI-assisted development can work together to communicate medical innovation.\n\nThis is a concept prototype, not the official production website. Conversion and clinical outcomes have not been measured.",[[4,"Completed prototype: product introduction"],[4,"Completed prototype: clinical evidence and enquiry"]]],
  ],
  'beyond-craft-web-optimization-case-study': [
    ["The business: connecting design with discoverability","An agency website needs to do more than communicate its creative capabilities. It must also perform well, appear in relevant searches and provide prospective clients with a clear path to its services.\n\nThe challenge was to improve these foundations without compromising Beyond Craft's established visual identity.",[[4,"Agency homepage and service entry points"],[4,"Service page and enquiry path"]]],
    ["The experience: improving navigation and responsiveness","I reviewed the website across desktop and mobile devices, focusing on inconsistent content, navigation and conversion opportunities.\n\nThe improvements included correcting mobile headings, removing duplicated content sections, addressing horizontal scrolling, updating service URLs and refining internal navigation links.\n\nThese changes helped provide a more consistent experience across devices.",[[4,"Mobile heading and overflow before and after"],[4,"Updated service navigation and internal links"]]],
    ["Under the hood: building a stronger SEO foundation","Beyond the visible interface, I worked on technical improvements including:\n\nThe objective was to make the website easier to navigate, interpret and index while preserving its existing design.",[[4,"Rich Results Test and structured data"],[4,"Framer page metadata and canonical URL checks"]],["Structured data and JSON-LD corrections.","Page metadata and service URL improvements.","Responsive viewport configuration.","Website language configuration.","Image and video optimization.","Internal linking and canonical URL validation.","Business entity and structured data improvements."]],
    ["Then and now: reducing unnecessary page weight","Several media assets were significantly larger than required for their displayed dimensions.\n\nI replaced oversized image assets with optimized alternatives, compressed background videos, introduced lightweight WebP posters and reduced particle animation frame rates.\n\nOne service-page optimization example reduced the page payload from approximately **24.4 MiB to 9.5 MiB — a reduction of around 61%**.\n\nThe About page was also reduced by approximately **40%, reaching 8.58 MiB**.",[[4,"Service page payload before optimization"],[4,"Service page payload after optimization"]]],
    ["Where it stands","The website remains live, with multiple technical and responsive improvements implemented.\n\nI conducted **14 PageSpeed Insights tests across seven content pages**, covering both mobile and desktop experiences.\n\nFurther optimization, structured data validation and search visibility improvements remain in progress. Some outstanding requirements depend on Framer's platform capabilities and additional business approvals.\n\nThe recorded results reflect technical performance improvements rather than confirmed increases in search rankings or organic traffic.",[[4,"Mobile PageSpeed Insights results"],[4,"Desktop PageSpeed Insights results"]]],
  ],
  'trj-hotel-management-case-study': [
    ["The business: simplifying property management","Managing hospitality information involves multiple forms, operational details and media assets. An inconsistent interface can make these everyday tasks unnecessarily complicated.\n\nThe objective was to make these interactions easier to understand while maintaining consistency across the broader product.",[[2,"Hotel information overview"],[2,"Room configuration"],[2,"Property photographs"]]],
    ["The UX: making complex forms easier to navigate","I worked on simplifying key interactions across the hotel management experience, including:\n\nThe focus was on making actions predictable, reducing unnecessary visual complexity and ensuring users always understood what to do next.",[[2,"Check-in and check-out time selection"],[2,"Property information and review"],[2,"Language selection"]],["Check-in and check-out time selection.","Property information and review forms.","Interior and exterior photo uploads.","Bulk photo selection and individual media management.","Empty states and contextual actions.","Language selection."]],
    ["The look: consistency through reusable components","The visual design was refined to create a cleaner, more premium interface.\n\nHeavy grey backgrounds were replaced with white surfaces and subtle outlines. Form labels, selected values and interactive elements received clearer visual hierarchy.\n\nI also contributed to maintaining the Figma component library so that improvements could be reused across multiple screens.",[[2,"Form field and selected value"],[2,"Dropdown component states"],[2,"Reusable Figma components"]]],
    ["Then and now: from inconsistent forms to structured interactions","The updated experience introduced a clearer distinction between labels and values, improved spacing, simplified dropdowns and more complete photo-management interactions.\n\nPreviously missing scenarios, such as bulk media selection, individual photo removal and empty photo galleries, were incorporated into the design.\n\nThese changes helped create a more complete mobile experience beyond the ideal user journey.",[[2,"Empty photo gallery"],[2,"Interior and exterior photo upload"],[2,"Bulk photo selection"],[2,"Individual photo removal"]]],
    ["Where it stands","The assigned design enhancements were completed in December 2026 in collaboration with Beyond Craft's product design team.\n\nThe resulting designs established a more consistent visual language and addressed missing interaction states across the hotel management experience.\n\nPost-launch usability and business metrics have not yet been verified.",[[2,"Final property information form"],[2,"Final check-in and check-out flow"],[2,"Final photo-management flow"]]],
  ],
  'sr-build-tech-portal-case-study': [
    ["Why the overview and the record serve different jobs","Staff need to scan several records in the overview, then concentrate on one when they open it. I used that distinction to frame the portal: **the overview helps staff choose where to work, and the detail view gives them the context to act.**",[[4,"Internal portal overview"],[4,"Work queue or record list"]]],
    ["Finding the record is part of the task","An administrative task often starts with a search for an existing record. The first view needs to give staff enough information to identify the right item. The detail view can then show the fuller context. The trade-off is how much information is useful at a glance before the overview becomes difficult to scan.",[[4,"Record list before narrowing results"],[4,"Selected record and identifying details"]]],
    ["Reading and editing have different needs","When staff open a record, they may only need to check a value. When they edit it, they need to know what can change and when that change takes effect. A useful design makes the transition clear and keeps enough context visible for the person to confirm they are updating the right record.",[[4,"Record detail before editing"],[4,"Edit form with validation state"]]],
    ["Feedback that survives the next action","Consider a staff member who saves an update and immediately moves to another record. A brief confirmation helps in the moment. The saved value in the record is what lets them check the result later. A failed save has a different job: tell them what needs attention and keep the information they already entered.",[[4,"Successful save and updated record"],[4,"Failed save with entered values retained"]]],
    ["Handling the exceptions in an everyday workflow","Routine administration usually has a straightforward path until a record is incomplete or a decision depends on someone else. Those exceptions belong in the design because they determine how much time staff spend recovering. A clear missing value or pending action gives the next person a useful starting point when the work comes back to them."],
    ["The difference between an empty list and a failed request","An empty view can mean there is no work in the current filter. A loading error means the portal could not check. Those states need different wording and different next steps. One might suggest clearing a filter. The other should offer a retry while keeping enough of the surrounding context for staff to continue.",[[4,"No results for the current filter"],[4,"Loading error and retry action"]]],
    ["How I approached an internal tool","I owned **both product design and development**. The useful way to frame the portal was as a sequence of work: locate the right record, check its context, change what needs changing, and confirm the result. That sequence helped define which information belongs in a list, which belongs in the detail view, and which only matters during editing."],
    ["What shipped","I took the internal portal from design into development. It is live on its own domain.",[[4,"Business management overview"],[4,"Record detail and edit confirmation"]]],
  ],
  'sr-build-tech-website-case-study': [
    ["A first visit to SR Build Tech","I designed and developed the public website for SR Build Tech Pvt Ltd. The website is often the first place a prospective customer can learn about the company. It needs to say what the business does in language that makes sense to someone arriving without any prior context.",[[5,"Desktop homepage and service navigation"],[3,"Mobile homepage and primary contact action"]]],
    ["From the landing page to a useful detail","Someone visiting a business website may be comparing options or checking whether the company can help with a specific need. A useful page lets that person move from a plain company overview to the detail that answers the question. Page headings carry much of that work, especially when a visitor is scanning.",[[4,"Service navigation"],[4,"Service detail page"]]],
    ["Writing for the point of contact","Once a visitor has enough context, the next step should be easy to identify. In an enquiry flow, the wording needs to make clear what the visitor can ask about and how the contact will happen. The useful information at that moment is different from the information at the top of the homepage.",[[4,"Service information"],[4,"Enquiry entry point"]]],
    ["Keeping the message intact on a phone","A narrow screen changes the order in which visitors encounter information. The heading and supporting text need to make sense in sequence. The same applies to a call to action: the visitor should have the context they need before reaching it, even when a visual that sits beside it on desktop moves below.",[[4,"Desktop content hierarchy"],[4,"Mobile heading and contact action"]]],
    ["Helping visitors arrive from different places","A company website has several entry points. Someone who arrives from search may land on an interior page without seeing the homepage. The page needs enough company context to orient them and an obvious route to related information or contact. A visitor should not have to start over to understand whether they are in the right place.",[[4,"Direct entry on a service page"],[4,"Route back to related services"]]],
    ["The link between the copy and the build","Designing and developing the site makes the content hierarchy part of the implementation. Text has to read in a sensible order at narrow widths, links need meaningful names, and contact actions must remain usable when a visitor skims the page. Those choices affect whether the design still works when the layout changes."],
    ["One path for a prospect who arrives mid-site","I handled **both the design and build**, so the order of information had to work in the browser as well as in the page design. I treated a service page as a possible first visit. It needs enough context about the company to stand on its own, an explanation of the service, and a visible next step for someone ready to get in touch."],
    ["What shipped","The website is live on its own domain. I owned its design and development as a separate project from the internal Business Management Portal.",[[2,"Desktop website"],[2,"Mobile service page"],[2,"Contact entry point"]]],
  ],
  'matrack-eld-case-study': [
    ["What support tickets could tell us","I used Jobs-to-be-Done and a Value Proposition Canvas to connect compliance tasks to drivers’ needs. Stakeholder and support sessions clarified the workflows, and recurring tickets gave us behavioral evidence of confusion. I kept driver preferences inferred from those conversations separate from regulatory requirements. Those preferences still needed direct testing."],
    ["A different screen when the truck moves","I designed driving mode to disable touch in motion. It reduces the display to oversized Hours-of-Service clocks and a fuel gauge, with alerts delivered by voice. Parked drivers can return to the full interface for tasks that need interaction.",[[4,"Parked dashboard and Hours-of-Service clocks"],[4,"Locked driving mode"]]],
    ["From a fuel percentage to a tank gauge","The gauge shows combined fuel across both tanks, estimated range and a low-DEF warning. It brings related information into one view, so the remaining fuel and its implications can be read together.",[[3,"Tank gauge and low-DEF warning"]]],
    ["Guided steps for work with consequences","Inspections, log certification and roadside handoffs need more context than a quick status check. The redesign breaks those tasks into guided flows. Clear labels for a recorded defect, a certified log or a sent transfer identify exactly what has happened.",[[2,"Inspection entry"],[2,"Log certification"],[2,"Roadside transfer confirmation"]]],
    ["Checking the record before moving on","Changing a duty status and reviewing a log have different consequences. A change is an action in the moment. A review calls for enough context to notice a gap or an unexpected entry. A good review screen makes the date, order of events, and current state easy to distinguish.",[[2,"Duty history"],[2,"Daily log review"],[2,"Certification state"]]],
    ["Recovering after an interruption","Electronic logging fits around other work, so it is useful to consider what happens when a driver leaves halfway through a task. On return, the interface needs to indicate whether the action was recorded, is still being edited, or requires attention. That is a different problem from making the initial action easy to find.",[[2,"Inspection in progress"],[2,"Recorded inspection status"]]],
    ["The constraint determined the interaction","I used **Jobs-to-be-Done and a Value Proposition Canvas** to separate requirements from design assumptions. The compliance tasks had to remain available, but they did not have to compete for attention while the truck was moving. I designed **two interaction states**: a glanceable, touch-locked driving screen, and the full parked experience for work such as inspections and certification."],
    ["What shipped","The live app covers a dense set of compliance tasks. The redesign shows how to prioritize time and status while keeping those tasks available. Direct usability sessions with drivers are still needed to test the assumptions about how they prefer to read and navigate the interface.",[[2,"Parked dashboard"],[2,"Locked driving mode"],[2,"Roadside record handoff"]]],
  ],
  'fuel-near-me-case-study': [
    ["What drivers told us","Interviews with drivers and sessions with the product manager and stakeholders showed why a station list alone was insufficient. Drivers were comparing prices in the context of a route. They also needed a way to keep receipts for quarterly reporting. The same fill-up belongs to both jobs.",[[2,"Route-area fuel prices"],[2,"Station price comparison"]]],
    ["Two ways to read the same map","Branded station pins help a driver find a particular stop. A price heat map uses green, orange and red to make price levels visible across an area before the driver opens a station. Large controls and prominent prices support quick scanning in a cab while parked.",[[4,"Branded station map"],[4,"Price heat map"]]],
    ["Capture the fill-up once","Receipts can be searched and filtered by station, fuel grade, location and time. Price and gallons remain visible because they are useful both when checking fuel spend and when working through the records needed for IFTA.",[[3,"Fuel receipt list and filters"]]],
    ["A guided estimate for quarterly IFTA","The calculator starts with the reporting quarter and base jurisdiction. The driver adds miles and gallons for each jurisdiction, then sees an estimate of tax owed or credited. Records and Help sit beside the calculator so the driver can find a past entry or see how the process works.",[[2,"Quarter and base jurisdiction"],[2,"Miles and gallons by jurisdiction"],[2,"Estimated tax result"]]],
    ["Why the receipt mattered beyond bookkeeping","Interviews exposed a connection between what looked like separate tools. Finding fuel is a decision made before the stop. A receipt is the evidence left after it. I designed the map for fast price comparison and gave receipt history a place alongside the IFTA tools. **The same fill-up supports both fuel-spend review and quarterly reporting.**",[[2,"Recorded fill-up"],[2,"Jurisdiction totals"],[2,"Quarterly records"]]],
    ["What shipped","The live app brings price comparison, receipt history and the IFTA calculator together. I also designed a new product icon combining the pump, pin and road.",[[2,"Price heat map"],[2,"Receipt history"],[2,"Quarterly IFTA estimate"]]],
  ],
  'nexus-case-study': [
    ["The cost was switching context","While working and job hunting, I kept moving between inboxes, job listings, résumés and interview notes. Each tool had a clear job, but none carried context across the full workflow. I started with my own usage and reviewed existing inboxes, résumé builders and trackers to see where those handoffs broke down.",[[4,"Career dashboard and daily tools"],[4,"Application tracker"]]],
    ["Two modes without two products","Work surfaces the inbox, writing tools, briefing and notes. Job Search surfaces the job board, résumé builder and interview coach. Dashboard, Profile and Settings stay in both, so changing modes gives the current task more space without forcing a separate setup.",[[4,"Work mode: inbox and briefing"],[4,"Job Search mode: applications and preparation"]]],
    ["One profile behind the workflow","Experience, education, certifications and projects live in one profile. The résumé builder reuses those records, which means updating an experience once can carry the corrected information forward. AI is applied to drafting and interview rehearsal, where the user can review and refine the output.",[[3,"Reusable profile"],[5,"Résumé builder"]]],
    ["A standalone workspace with a private entry","I separated Nexus from the studio site into its own Next.js app, preserving the app shell and the cloud-synced notes, tracker and preferences. The repository includes Gmail, Slack and Twilio WhatsApp integration routes, plus a server-side AI proxy. The device PIN is a convenience lock; server authentication protects the workspace and its APIs.",[[4,"Private entry screen"],[4,"Inbox with communication channels"]]],
    ["Deciding what changes when the mode changes","I kept **two workspace modes** because job hunting and daily communication need different tools visible. The profile, dashboard and settings remain shared. When I moved Nexus out of the studio site, I kept the existing app shell and cloud-synced workspace while giving the app its own Next.js deployment and server-side access protection.",[[4,"Shared profile information"],[4,"Job listing to tailored résumé flow"]]],
    ["What shipped","Nexus is deployed privately on Vercel. I owned product design and full-stack implementation. Its most concrete outcome is a workspace I can use across work and job search.",[[4,"Work mode and combined inbox"],[4,"Job Search workspace and application tracker"]]],
  ],
  'matrack-subscription-case-study': [
    ["What the visibility debate revealed","Stakeholders wanted every billing detail accessible because missing a renewal carries a real cost. I saw the same risk in a flat table: urgent rows become hard to distinguish. The compromise was to make the priority visible first and keep the full billing detail accessible below.",[[4,"Subscription priority summary"],[4,"Full device and billing table"]]],
    ["Due soon is a chance to act","Past due tells a manager something has already gone wrong. The dashboard gives upcoming renewals a prominent place alongside active and past-due totals. A manager can see the few devices that need attention before searching the full device list.",[[8,"Priority metrics above the subscription table"]]],
    ["Put the action where the issue appears","Once a manager finds a device, they can renew, change the plan, update payment details or cancel from the same console. The subscription summary and the action sit close enough that the manager can check which device and plan they are changing.",[[4,"Device and plan details"],[4,"Renewal and payment review"]]],
    ["Why it shipped in two phases","The first release gave managers a clear view of the subscriptions. The second added tools to resolve issues from that view. The sequence first made it easier to identify what needed action, then brought the action to the place where the issue appeared.",[[3,"Renewal status and confirmation"]]],
    ["Designing for a return visit","A person may come back to confirm a subscription after making a change or talking to support. That visit is easier when the summary answers what is in effect now and gives a clear route to more detail. The overview should still make sense to someone who missed the original confirmation.",[[4,"Current plan and renewal date"],[4,"Updated subscription status"]]],
    ["The compromise that made the dashboard useful","Stakeholders wanted full billing visibility. My concern was that treating every row as equally urgent would hide the handful that needed intervention. I put **upcoming and overdue renewals above the full table**, then used a **two-phase release** to keep the first delivery focused on visibility and bring renewal and payment tools into the second."],
    ["What shipped","The dashboard and subscription actions shipped in two phases. The outcome of the design debate was a live console that keeps detailed billing available while bringing time-sensitive devices to the top.",[[4,"Fleet billing dashboard"],[4,"Subscription renewal and payment controls"]]],
  ],
  'family-1st-case-study': [
    ["The usage data changed the plan","The starting assumption was that the panel needed a cleanup. Analytics and heatmaps showed attention clustering around the map, with little use of the panel. User and stakeholder sessions helped explain the behavior, and activation drop-off drew attention to a second problem: getting a new device online.",[[2,"Original data-heavy view"],[2,"Map-first tracking view"]]],
    ["Make location the main screen","The redesign gives the map and live device pin the main area and moves detailed readings into a card. Plain labels distinguish movement, low battery and last update. A timestamp still matters, but it now has a state beside it to help someone interpret what they see.",[[4,"Before: map and dense readings"],[4,"After: map-first screen with device status"]]],
    ["Guide setup through the hardware steps","Owners can scan or type the IMEI, verify and activate the device, and set up the subscription. The flow explains the first drive and the time GPS acquisition can take, so the wait has a reason and a next step.",[[2,"Scan the IMEI"],[2,"Activate the device"],[2,"First-drive guidance"]]],
    ["Getting the live pin into the build","When the pulsing pin was difficult to implement, I worked with engineering to identify where the behavior was breaking and supplied a working solution. The pin shipped. The redesign also grouped geofencing, history and reports by purpose so the primary tracking screen could stay focused.",[[3,"Live device pin and state detail"]]],
    ["Writing an uncertain state","When there is no recent update, the interface should describe what it can establish and leave room for what it cannot. A date or last-update label gives a family member evidence they can interpret. A vague warning can make it sound as though the app knows more about the situation than it does.",[[2,"Current movement state"],[2,"Last update and low battery"]]],
    ["Following the problem into implementation","The redesign was based on analytics and heatmaps that showed where people actually spent their time. That put the map, and the device pin on it, in a more important position. When the live pin was difficult to implement, I worked through the issue with engineering and supplied a working solution. **The pin shipped as part of the map-first experience.**"],
    ["What shipped","The original study reports **about 25% higher engagement** across core journeys after the redesign. I led the work with another designer and stayed involved with product and engineering through implementation.",[[2,"Shipped map and live device pin"],[2,"Device status and detail"],[2,"Guided device activation"]]],
  ],
  'driver-safety-dashboard-case-study': [
    ["Decide what the manager should see first","A manager needs a quick read on fleet risk before digging into individual alerts. I put the fleet safety score and risk totals first, then used the same risk labels and colors through the charts, cards and tables so severity stayed recognizable as users went deeper.",[[8,"Desktop overview with score, risk totals and insights rail"]]],
    ["Make the next review about a driver","The attention list turns events into a set of people a manager can follow up with. States such as training required, under review and monitoring are named in text. Plain-language insights sit beside the charts so a manager has an interpretation to check against the data.",[[4,"Drivers requiring attention"],[4,"Risk breakdown and plain-language insights"]]],
    ["Keep the event evidence within reach","Trend charts, the time-of-day heatmap and a per-driver breakdown show where patterns surface. The event table gives the more specific evidence, including location, speed and media. That detail lets a manager investigate a signal before treating it as a conclusion.",[[8,"Event evidence table with location, speed and media"]]],
    ["Design the phone around the field visit","Desktop keeps analysis and insights in view together. On mobile the same information becomes Overview, Alerts and Drivers. Each tab supports a separate check, so someone in the field can get to the relevant material without scrolling through the full desktop dashboard.",[[2,"Mobile Overview"],[2,"Mobile Alerts"],[2,"Mobile Drivers"]]],
    ["A review that another person can follow","Fleet review often leads to a conversation between people who did not see the same dashboard at the same moment. A useful detail view makes the subject, time, and relevant event easy to identify. Those details give the second person a way to reconstruct what was reviewed and ask a more precise follow-up question.",[[4,"Driver flagged for follow-up"],[4,"Underlying event evidence for review"]]],
    ["What earned a place on mobile","I designed desktop for investigation and mobile for a quicker check. Instead of compressing the desktop view, I split the phone experience into **three tabs: Overview, Alerts, and Drivers**. The same risk language carries across both. A manager can start with a signal on either device and still know which driver or event it refers to."],
    ["What shipped","The dashboard is live on the portal. My work covered the desktop and mobile designs, including the hierarchy from fleet score to driver and event evidence.",[[2,"Mobile Overview"],[2,"Mobile Alerts"],[2,"Mobile Drivers"]]],
  ],
  'split-up-case-study': [
    ["The dinner that changed the default assumption","I instrumented the React prototype and watched friends use it on real bills. People kept looking for a way to give the person who only ordered chai a smaller share. That changed what I treated as a core feature. The sessions also exposed a payer-selection bug, which I fixed before release. The sample was small and made up of friends, so these were directional findings.",[[2,"Equal dinner split"],[2,"One participant with a smaller share"]]],
    ["An equal split first, with item-level control nearby","Entering a name is enough to start. In the bill flow, the user chooses who paid and who shares the cost. Equal splitting is the default. Custom amounts and item-level allocation are available when the bill calls for them, and the amounts have to add up before the user can save.",[[2,"Amount and payer"],[2,"Participants"],[2,"Equal split"],[2,"Custom shares and total validation"]]],
    ["The tab keeps the history intact","A bill can stand alone or belong to a trip or recurring group. If someone joins an existing tab, they share future bills only. Earlier expenses stay with the people originally on them, which keeps both the group history and settlement understandable.",[[2,"Tab bill history"],[2,"Adding a new participant"]]],
    ["Several payers, one settlement view","The app adds what each person paid, subtracts their shares across the tab, and pairs people with positive and negative balances. For example, if three friends share a ₹600 dinner paid by Asha and a ₹300 ride paid by Dev, each person’s total share is ₹300. Dev has already covered his share. The remaining friend owes Asha ₹300, so the tab displays one repayment. Marking it paid updates the session; the app doesn’t move money.",[[2,"Tab with two bills"],[2,"One net repayment"],[2,"Repayment marked paid"]]],
    ["The rule I kept and the assumption I dropped","I tracked use in a React prototype and watched friends split real bills. I kept **equal split as the fast path**, but made uneven shares a core part of the flow once a real dinner surfaced the problem. I also corrected the payer-selection bug uncovered in testing. The settlement view brings together what people paid and what they owe, with the original bills still visible.",[[2,"Payer selection"],[2,"Custom amounts before validation"],[2,"Confirmed shares"]]],
    ["What shipped","The React prototype is live on Vercel. The session clears when the tab closes and no money moves through the app. I took the work from Figma research and design through implementation and the first validation round.",[[2,"Bill entry and payer selection"],[2,"Uneven split review"],[2,"Net settlement and paid state"]]],
  ],
  'geode-fit-case-study': [
    ["The first return is a better question than another login","I framed early retention around whether someone came back and completed a workout. A person who drops off during setup needs a different fix from someone who completes a first session and never returns. My early audience was small and familiar to me, so the case study treats the retention ideas as hypotheses to test more widely.",[[2,"First-workout entry"],[2,"Completed workout state"]]],
    ["Four setup steps that turn a goal into a plan","I split setup into **personal information, body metrics, dietary preference, and goal and schedule**. These inputs give the app a basis for its calorie and protein targets. Returning users who have completed setup go straight to the dashboard. I instrumented individual onboarding steps so a future review can distinguish where setup stalls from a later failure to return.",[[2,"Personal information"],[2,"Body metrics"],[2,"Dietary preference"],[2,"Goal and schedule"]]],
    ["A food library that fits everyday meals","The Diet experience supports vegetarian, non-vegetarian and eggetarian preferences and uses foods familiar to its market. This makes the plan more useful at the point of a meal choice, while the workout view can stay focused on the session at hand.",[[4,"Workout tracking"],[4,"Diet plan and food library"]]],
    ["Seven days of progress, with the streak alongside","The Progress page shows **seven days of exercises completed**, calories consumed and protein logged. It also shows the current streak and seven-day daily averages for calories and protein. The averages give users a reference point for the week, while the individual days show which entries contribute to it.",[[4,"Current streak and seven-day averages"],[4,"Exercise, calories and protein charts"]]],
    ["What I instrumented and why","I instrumented the **four onboarding steps** so setup has observable checkpoints. For retention, the useful event is a completed workout after the person returns. Tracking those behaviors separately makes it possible to investigate two different problems: a user who never finishes setup and a user who tries a workout but doesn’t establish a routine. These are measurement choices, not evidence of an improvement.",[[2,"Onboarding step indicator"],[2,"Workout completion checkpoint"]]],
    ["What shipped","The web app is live at geodefit.in. I designed and implemented it solo. The original study describes native packaging as the next phase, rather than an existing store release.",[[2,"Daily dashboard"],[2,"Workout and diet tracking"],[2,"Seven-day progress view"]]],
  ],
  'medglobal360-case-study': [
    ["Patient conversations changed the framing","I used Jobs-to-be-Done interviews and a Value Proposition Canvas to understand what made the process difficult. Patients described uncertainty about care far from home, not just trouble finding a provider. The client also confirmed a recurring concern from relatives who were left without updates.",[[2,"Treatment discovery"],[2,"Provider credentials"]]],
    ["Show what people need before they enquire","Provider and treatment screens surface accreditation, reviewer counts, experience and starting prices so patients can compare options. The guest flow asks about country, condition and timeline before it offers a quote request.",[[2,"Country and starting context"],[2,"Condition"],[2,"Travel timeline"],[2,"Quote request summary"]]],
    ["Give the coordinator a clear place in the journey","The prototype connects the coordinator to a plan that covers treatment, preliminary tests and a personalized estimate. Pricing copy explains that the coordinator confirms the final amount. Patients can ask the coordinator a question directly from that plan. Travel, appointments and documents have their own places in the journey so the patient can find what is due next.",[[2,"Treatment plan and estimate"],[2,"Coordinator conversation"],[2,"Journey timeline and documents"]]],
    ["Care Circle shows who has access and who is still pending","Care Circle gives patients a way to bring relatives into the journey. The prototype gives patients a **three-person limit** and counts pending invitations toward it. It separates active members from pending invites, so the patient can see who has joined, which invitation is outstanding, and whether another person can be added.",[[2,"Active members and pending invites"],[2,"Send a permission-based invitation"],[2,"Caregiver journey view"]]],
    ["Turning a research hypothesis into a product flow","Patient conversations pointed to fear and uncertainty around traveling for treatment. The client also described a recurring concern from family members left waiting for updates. I turned that second problem into a distinct flow with an invitation, an access state and a caregiver view. The prototype caps the circle at **three people**, including pending invites, so access stays visible to the patient.",[[2,"Invite a family member"],[2,"Invitation pending"],[2,"Caregiver journey access"]]],
    ["What the prototype demonstrates","The Vercel prototype uses sample treatment and pricing information. The client conversations supported the direction. The original study identifies patient usability sessions as the next step for the riskiest assumptions.",[[2,"Provider and treatment discovery"],[2,"Coordinator and treatment plan"],[2,"Care Circle and caregiver view"]]],
  ],
};

const projectWorkflows = {
  'bioscan-cerebo-case-study': ["","I designed and built a responsive, interactive single-page website prototype that combines product storytelling, real-time 3D visualization and clinical credibility to make complex medical technology easier to understand."],
  'beyond-craft-web-optimization-case-study': ["","Following a comprehensive SEO audit, I worked on implementing technical improvements within Framer, addressing responsive design issues, optimizing media assets and improving the website's foundation for search engine visibility."],
  'trj-hotel-management-case-study': ["","Working with Beyond Craft's product design team, I refined complex mobile forms, improved interaction patterns and contributed to a reusable component system that made the experience more intuitive and visually consistent."],
  'sr-build-tech-portal-case-study': ["The workflow: find, review, edit, confirm.","Each step has a different job, from identifying a record in a list to seeing whether the change was saved."],
  'sr-build-tech-website-case-study': ["From a first visit to a useful enquiry.","Visitors can understand what the company does, look more closely at a service, and find a way to get in touch."],
  'matrack-eld-case-study': ["Check hours, log what happened, show the record.","The app separates a glance at the remaining hours from the steps that need more attention, such as an inspection or a roadside handoff."],
  'fuel-near-me-case-study': ["Find a stop, capture the fill-up, prepare the quarterly records.","The map supports the choice at the pump. Receipts carry the details into fuel-spend review and IFTA estimation."],
  'nexus-case-study': ["Start in Work or Job Search, carry the same profile through both.","The workspace changes which tools are visible while keeping career information available for applications and interview prep."],
  'matrack-subscription-case-study': ["Spot a renewal risk, check the device, act from the same console.","The dashboard brings time-sensitive subscriptions forward and keeps the affected plan and payment details within reach."],
  'family-1st-case-study': ["Activate the tracker, find it on the map, check its state.","Guided setup gets the device ready. The map answers where it is, and the detail card shows movement, battery and last update."],
  'driver-safety-dashboard-case-study': ["Read fleet risk, identify a driver, open the evidence.","The score gives managers a starting point. Driver and event details help them decide what warrants follow-up."],
  'split-up-case-study': ["Record who paid, decide who shares the bill, settle the tab.","The flow keeps the common equal split quick, gives uneven bills room for custom shares, and brings repayments together at the end."],
  'geode-fit-case-study': ["Set a goal, follow the daily plan, review the week.","Setup personalizes the targets. The daily workout and diet views support the routine, and progress shows how the last seven days went."],
  'medglobal360-case-study': ["Explore care options, request a quote, follow the plan.","The coordinator connects discovery to travel and treatment planning. Care Circle gives invited family a way to follow along."],
};

const originalStudyPaths = {
  "matrack-eld-case-study": "matrack-eld-app",
  "fuel-near-me-case-study": "matrack-fuel-near-me",
  "nexus-case-study": "nexus",
  "matrack-subscription-case-study": "matrack-inc.",
  "split-up-case-study": "splitup",
  "geode-fit-case-study": "geode-fit",
  "family-1st-case-study": "family1st",
  "driver-safety-dashboard-case-study": "matrack-driver-safety",
  "medglobal360-case-study": "mg360"
};

const portfolioStudyStyles = `
.portfolio-study {
  --study-inset: 56px;
  --study-image-gap: 24px;
  --study-width: min(1128px, calc(100% - 2 * var(--study-inset)));
}
.portfolio-study .study-open,
.portfolio-study .study-text { padding-inline: var(--study-inset); }
.portfolio-study .study-open dl { gap: 24px; }
.portfolio-study .study-section { padding-top: 80px; }
.portfolio-study .study-open + .study-section { padding-top: 48px; }
.portfolio-study .study-open p + p,
.portfolio-study .study-text p + p { margin-top: 16px; }
.portfolio-study .study-text ul { list-style: disc; margin: 16px 0; padding-inline-start: 24px; }
.portfolio-study .study-text li + li { margin-top: 8px; }
.portfolio-study .reference-figure {
  width: var(--study-width);
  margin: clamp(48px, round(nearest, 6vw, 8px), 80px) auto 0;
  align-items: flex-start;
  gap: var(--study-image-gap);
}
.study-image-slot {
  flex: var(--slot-weight) 1 0;
  max-width: var(--slot-width);
  margin: 0;
  min-width: 0;
}
.study-image-box {
  aspect-ratio: 16 / 9;
  border: 1px dashed #a3a3a3;
  border-radius: 16px;
  background: #eee;
  color: #454545;
  display: grid;
  place-items: center;
  padding: 8px;
  text-align: center;
  font-size: 12px;
}
.portfolio-study .reference-figure[data-phone-row] .study-image-slot {
  flex: 0 1 calc((100% - 2 * var(--study-image-gap)) / 3);
  max-width: 340px;
}
.study-image-slot[data-narrow] .study-image-box { aspect-ratio: 9 / 16; }
.study-image-caption { padding-block-start: 8px; color: #555; font-size: 14px; }
.portfolio-study .study-source { width: var(--study-width); margin: 32px auto 0; }
.portfolio-study .study-source a { text-decoration: underline; }
@media (max-width: 960px) {
  .portfolio-study { --study-inset: 32px; }
}
@media (max-width: 680px) {
  .portfolio-study { --study-inset: 24px; --study-image-gap: 16px; }
  .portfolio-study .study-section { padding-top: 56px; }
  .portfolio-study .study-open + .study-section { padding-top: 32px; }
  .portfolio-study .reference-figure { margin-top: 40px; }
  .study-image-slot {
    flex: 0 1 calc((100% - var(--study-image-gap)) / 2);
    max-width: none;
  }
  .portfolio-study .reference-figure[data-phone-row] .study-image-slot {
    flex-basis: calc((100% - var(--study-image-gap)) / 2);
  }
  .study-image-slot[data-wide] { flex-basis: 100%; }
  .study-image-slot:only-child { max-width: var(--slot-width); }
  .study-image-slot:only-child[data-wide] { max-width: 100%; }
}
.optimization-results { width: var(--study-width); margin: 48px auto 0; }
.optimization-results h2, .optimization-results h3 { font-size: 20px; line-height: 1.4; font-weight: 600; }
.optimization-metrics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin: 24px 0 0; }
.optimization-metrics > div, .optimization-payload { padding: 24px; border: 1px solid #dedede; border-radius: 24px; background: #fff; }
.optimization-metrics dt, .optimization-metrics dd span, .optimization-payload p, .optimization-bars dt { color: #595959; }
.optimization-metrics dd { margin: 8px 0 0; }
.optimization-metrics strong { display: block; font-size: 32px; line-height: 1.2; }
.optimization-metrics dd span { display: block; margin-top: 8px; }
.optimization-metrics .is-reduction { color: #087339; }
.optimization-payload { margin-top: 24px; }
.optimization-payload p { margin: 16px 0 0; }
.optimization-bars { display: grid; grid-template-columns: max-content minmax(0, 1fr); align-items: center; gap: 16px; margin: 16px 0 0; }
.optimization-bars dd { margin: 0; min-width: 0; }
.optimization-bar { box-sizing: border-box; display: block; min-height: 48px; border-radius: 8px; padding: 12px 8px; font-weight: 700; white-space: nowrap; }
.optimization-bar.before { background: #9ca3af; color: #171717; }
.optimization-bar.after { width: 38.9344%; background: #087d40; color: #fff; }
@media (max-width: 560px) {
  .optimization-metrics { grid-template-columns: 1fr; }
  .optimization-metrics > div, .optimization-payload { padding: 16px; }
  .optimization-bars { column-gap: 8px; }
  .optimization-bar { font-size: 14px; }
}
`;

function studyImageGroup(images) {
  return `<figure class="reference-figure"${images.every(([size]) => size <= 3) ? ' data-phone-row' : ''}>${images.map(([size, label]) =>
    `<div class="study-image-slot" style="--slot-weight:${size};--slot-width:${size * 12.5}%"${size <= 3 ? ' data-narrow' : ''}${size >= 5 ? ' data-wide' : ''}>
      <div class="study-image-box">Image placeholder</div>
      <p class="study-image-caption">${escapeAttribute(label)}</p>
    </div>`).join('')}</figure>`;
}

function studyCopy(copy) {
  return escapeAttribute(copy).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function optimizationResults() {
  return `<section class="optimization-results" aria-labelledby="optimization-results-title">
    <h2 id="optimization-results-title">Measurable improvements</h2>
    <dl class="optimization-metrics">
      <div><dt>Service-page weight reduction</dt><dd><strong class="is-reduction">~61%</strong><span>24.4 MiB → 9.5 MiB</span></dd></div>
      <div><dt>About page weight reduction</dt><dd><strong class="is-reduction">~40%</strong><span>Reduced to 8.58 MiB</span></dd></div>
      <div><dt>Performance tests</dt><dd><strong>14</strong><span>Desktop and mobile</span></dd></div>
      <div><dt>Homepage mobile LCP example</dt><dd><strong>1.5s</strong><span>Recorded during optimization</span></dd></div>
    </dl>
    <div class="optimization-payload">
      <h3>Service-page payload: before and after</h3>
      <p>Page weight in MiB. Lower is better.</p>
      <dl class="optimization-bars">
        <dt>Before</dt><dd><span class="optimization-bar before">24.4 MiB</span></dd>
        <dt>After</dt><dd><span class="optimization-bar after">9.5 MiB</span></dd>
      </dl>
      <p>The page is still above the original target of under 3 MB.</p>
    </div>
  </section>`;
}

function portfolioStudy(project, next) {
  const source = originalStudyPaths[project.route];
  const [workflow, workflowDetail] = projectWorkflows[project.route];
  const introDetail = `<p>${workflow ? `<strong>${escapeAttribute(workflow)}</strong> ` : ''}${escapeAttribute(workflowDetail)}</p>`;
  const story = projectStories[project.route].map(([heading, copy, images, items]) => {
    const paragraphs = copy.split('\n\n').map(text => `<p>${studyCopy(text)}</p>`);
    if (items) paragraphs.splice(1, 0, `<ul>${items.map(item => `<li>${escapeAttribute(item)}</li>`).join('')}</ul>`);
    return `<section class="study-section"><div class="study-text"><h2>${escapeAttribute(heading)}</h2><div>${paragraphs.join('')}</div></div></section>${images ? studyImageGroup(images) : ''}`;
  }).join('');
  const meta = ['Client', 'Year', 'Role', 'Status', 'Tools'].slice(0, project.details.length).map((label, index) =>
    `<div><dt>${label}</dt><dd>${escapeAttribute(project.details[index])}</dd></div>`).join('');
  return `<main class="case-study portfolio-study">
    <section class="study-open"><dl>${meta}</dl><div><h1>${escapeAttribute(project.title)}</h1><p>${escapeAttribute(project.intro)}</p>${introDetail}</div></section>
    ${project.route === "beyond-craft-web-optimization-case-study" ? optimizationResults() : ""}
    ${story}
    ${source ? `<p class="study-source"><a href="https://spwork.framer.website/projects/${source}">Original project write-up</a></p>` : ''}
    <nav class="study-nav" aria-label="Case study navigation"><a class="pill primary" href="/${next.route}">Next: ${escapeAttribute(next.name)} →</a><a class="pill" href="/work">All work</a></nav>
    ${contact()}
  </main>${footer()}`;
}

const experience = [
  ['Bc','Beyond Craft', ['Lead Product Designer (Contract)','June 2026 - Present']],
  // ['Sp','Freelance', ['Product Designer','Jun 2026 to present']],
  ['S','Sieva Networks Solutions Pvt. Ltd.', ['Lead UI/UX Designer','May 2023 to May 2026']],
  ['M','Mach1 Digital Pvt. Ltd.', ['UI/UX Designer','Aug 2022 to March 2023']],
  ['H','Hav Strategy Pvt Ltd.', ['Communication Designer','Jan 2022 to Jun 2022']],
  ['N','Neurologix Technology Pvt Ltd.', ['Web Designer','May 2020 to Dec 2021']],
  ['Sp','Freelance', ['Graphics Designer','Jan 2019 - Mar 2020']],
  ['A','Agarwal Tiles Firm', ['Store Manager (Full time)','Oct 2016 - Dec 2018']],
];
const education = [
  ['M.Com','Deen Dayal Upadhyaya Gorakhpur University, Gorakhpur, Uttar Pradesh · 2016 to 2018'],
  ['B.Com','Deen Dayal Upadhyaya Gorakhpur University, Gorakhpur, Uttar Pradesh · 2013 to 2016'],
];
const certifications = [
  ['Agile Foundations', 'LinkedIn · 2026'],
  ['Human Computer Interaction', 'Interaction Design Foundation · 2026'],
  ['Artificial Interaction for Designers', 'Interaction Design Foundation · 2026'],
  ['Journey Mapping', 'Interaction Design Foundation · 2026'],
  ['UX Research', 'Google UX Design · 2023'],
  ['Wireframing', 'Google UX Design · 2023'],
  ['Ideation', 'Google UX Design · 2023'],
];
const aboutMarks = {
  'Agarwal Tiles Firm': '/media/sketches/marks/agarwal-tiles-store.svg',
  'Beyond Craft': '/media/sketches/marks/Bc%201.avif',
  Freelance: '/media/sketches/marks/freelance-sp.svg',
  'Sieva Networks Solutions Pvt. Ltd.': '/media/sketches/marks/sieva-networks.png',
  'Mach1 Digital Pvt. Ltd.': '/media/sketches/marks/mach1-digital-experience.png',
  'Hav Strategy Pvt Ltd.': '/media/sketches/marks/hav-strategy-experience.png',
  'Neurologix Technology Pvt Ltd.': '/media/sketches/marks/neurologix.png',
  LinkedIn: '/media/certifications/linkedin.png',
  'Google UX Design': '/media/certifications/google.png',
  'Interaction Design Foundation': '/media/certifications/idf.jpg',
  'Deen Dayal Upadhyaya Gorakhpur University': '/media/sketches/marks/ddug.jpeg',
  'Hair System Salons': '/media/sketches/marks/hss.svg',
  'Neudesic (an IBM Company)': '/media/sketches/marks/neudesic.png',
  'Maxc Design Studio': '/media/sketches/marks/maxc.svg',
  'DePaul University': '/media/sketches/marks/depaul.svg',
  'Acharya Nagarjuna University': '/media/sketches/marks/anu.png',
};

const socialIcons = {
  resume: '<path d="M7 3h7l4 4v14H7z M14 3v5h4 M10 12h5 M10 16h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  email: '<path d="M3 6h18v12H3z M3 7l9 7 9-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  linkedin: '<path fill="currentColor" d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3zM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5c0-1.2-.3-2-1.5-2s-1.8.9-1.8 2v5h-3V9h3v1.3a3.3 3.3 0 0 1 2.9-1.5c2.6 0 3.4 1.7 3.4 4.1z"/>',
  github: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/>',
};
const socialIcon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${socialIcons[name]}</svg>`;

function about() {
  const pairs = (heading, rows) => {
    const records = rows.map(([name, detail = '']) => {
      const image = Object.entries(aboutMarks).find(([key]) => detail.startsWith(key))?.[1];
      return `<div class="about-record">${image ? photo(image,'','about-mark') : ''}<div><strong>${name}</strong>${detail ? `<span>${detail}</span>` : ''}</div></div>`;
    }).join('');
    return `<section><h2>${heading}</h2><div class="about-pairs">${records}</div></section>`;
  };
  const skillGroup = (title, items) => `<div><h3>${title}</h3><ul role="list">${items.map(item => `<li>${item}</li>`).join('')}</ul></div>`;
  return `<main class="about-page">
    <div class="about-intro">${photo('/media/hero/saurabh-portrait.png','Saurabh Pandey','avatar')}<h1>Hi, I’m Saurabh</h1>
    <p>I’m a product designer with 6+ years of experience designing B2B SaaS, enterprise, fleet management, healthcare, and consumer products. Expert in end-to-end design, from research and prototyping to usability testing and handoff.</p>
    <p>Leverages customer insights, behavioural analytics, and data to simplify complex workflows. Skilled in building design systems, cross-functional collaboration, and using AI-assisted tools to accelerate ideation, prototyping, and frontend implementation.</p>
    <p>At Sieva Networks, I worked on multiple SaaS products, including fleet management, subscription management and data-rich analytics dashboards. I also contributed to shared design systems, mentored a designer, and collaborated closely with product and engineering teams to take experiences from discovery through implementation.</p>
    <div class="actions">
      <a class="pill primary" href="mailto:${contactEmail}?subject=Resume%20request" aria-label="Request resume by email">${socialIcon('resume')}Resume</a>
      <a class="pill" href="mailto:${contactEmail}">${socialIcon('email')}Email</a>
      <a class="pill circle" href="${linkedIn}" aria-label="LinkedIn"${external}>${socialIcon('linkedin')}</a>
      <a class="pill circle" href="${github}" aria-label="GitHub"${external}>${socialIcon('github')}</a>
    </div></div>
    <section><h2>Experience</h2><div class="experience">${experience.map(([symbol, company, ...roles]) => `<article>${aboutMarks[company] ? photo(aboutMarks[company],'','about-mark') : `<b class="monogram" aria-hidden="true">${symbol}</b>`}<div><h3>${company}</h3>${roles.map(([role,date]) => `<p><span>${role}</span><span class="experience-date">${date}</span></p>`).join('')}</div></article>`).join('')}</div></section>
    ${pairs('Education',education)}${pairs('Certifications',certifications)}
    <section><h2>Skills &amp; tools</h2>
    <div class="about-skills">
    ${skillGroup('Design', ['Product &amp; interaction design','Prototyping','Design systems','Visual design','Accessibility','Information architecture','User flows &amp; wireframing','User research &amp; synthesis','Usability testing','Journey mapping','Conversational &amp; AI design','Storytelling &amp; presenting','Metrics &amp; A/B testing','Product strategy'])}
    ${skillGroup('Code', ['Prototypes in code','HTML, CSS &amp; React','LLMs, AI agents &amp; evaluations'])}
    </div>
    <h3 class="about-tools-heading">Tools</h3><div class="about-tool-logos">${[0,1,2,6,3].map(index => toolLogos[index]).map(tool => `<span data-tool="${tool[1]}">${toolImage(tool)}</span>`).join('')}</div></section>
  </main>${footer()}`;
}

function study(p, details, projectTitle = p.title) {
  const content = reference.studies[p.id];
  const article = content?.body.length ? content.body.join('') : (p.sections || []).map(([heading, copy, art]) => `<section class="study-section"><div class="study-text"><h2>${heading}</h2><p>${copy}</p></div>${art ? `<figure class="study-art ${art}">${artwork(art)}</figure>` : ''}</section>`).join('');
  const [client, year, role, status] = details || [p.client || p.name, p.year, p.role, p.status];
  const meta = [['Client', client], ['Year', year], ['Role', role], ['Status', status], ['Scale', p.scale], ['Outcome', p.outcome]];
  const appStore = p.id === 'hss-app' ? '<a class="pill primary" href="https://apps.apple.com/us/app/hair-system-salons/id6803756152" target="_blank" rel="noopener noreferrer">View on the App Store　↗</a>' : '';
  const studyLinks = p.id === 'hss'
    ? '<div class="actions"><a class="pill primary" href="/hss-demo">Try the assistant</a><a class="pill" href="https://www.hairsystemsalons.com" target="_blank" rel="noopener noreferrer">See it on the live site ↗</a></div>'
    : p.id === 'amn-healthcare'
      ? '<div class="actions"><a class="pill" href="https://apps.apple.com/us/app/amn-passport-healthcare-jobs/id1476101853" target="_blank" rel="noopener noreferrer">Passport on the App Store ↗</a><a class="pill" href="https://www.amnhealthcare.com/technology/workforce/vendor-management-systems/" target="_blank" rel="noopener noreferrer">ShiftWise Flex ↗</a></div>'
      : '';
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const opening = p.id === 'uniquefit'
    ? `<section class="fashion-open"><h1>${p.title}</h1><div><article><h2>Project overview</h2><p>${p.intro[0]}</p><h2>Client</h2><p>${escapeAttribute(client)}</p>${photo('/media/case-studies/uniquefit/client-logo.png','Unique Fit','fashion-mark')}</article><article><h2>My role</h2><strong>${escapeAttribute(role)}</strong><p>User research, information architecture, wireframing, visual design and usability testing.</p></article><article><h2>Year</h2><p>${escapeAttribute(year)}</p>${status ? `<h2>Status</h2><p>${escapeAttribute(status)}</p>` : ''}</article></div></section>`
    : `<section class="study-open"><dl>${meta.filter(([,v]) => v).map(([key,value]) => `<div><dt>${key}</dt><dd>${escapeAttribute(value)}</dd></div>`).join('')}</dl><div><h1>${projectTitle}</h1>${content?.intro?.length ? content.intro.join('') : p.intro.map(text => `<p>${text}</p>`).join('')}${appStore}${studyLinks}</div></section>`;
  const extraPreview = p.id === '3-stripes'
    ? `<figure class="reference-figure">${photo('/media/sketches/work/stripes/jira-backlog.webp','Jira backlog used in the project')}</figure>`
    : '';
  const pauseChat = p.id === 'hss' ? '<button class="motion pill study-motion" data-study-motion aria-pressed="false">Ⅱ Pause motion</button>' : '';
  const figure = p.id === 'hss'
    ? '<figure class="study-art chat"><video src="/media/case-studies/hss/booking-flow.mp4" poster="/media/sketches/work/posters/hss-booking-flow-at.jpg" controls playsinline preload="none" aria-label="Booking flow"></video></figure>'
    : `<figure class="study-art ${p.art}">${artwork(p.art)}</figure>`;
  const locked = `<section class="locked ${p.art}"><div class="locked-art" aria-hidden="true">${artwork(p.art)}</div><form data-lock><span class="lock-label">LOCKED</span><h2>This case study is locked</h2><p>It is here for hiring teams, with a password shared on request.</p><label for="study-password">Password</label><div class="lock-field"><input id="study-password" type="password" required autocomplete="off"><button class="pill primary" type="submit">Unlock</button></div><p class="lock-message" role="status"></p><a href="${github}"${external}>Contact on GitHub</a></form></section>`;
  return `<main class="case-study" data-study="${p.id}">${opening}${p.locked ? article + locked : (content?.hasHero ? '' : figure) + pauseChat + article + extraPreview}<nav class="study-nav" aria-label="Case study navigation"><a class="pill primary" href="/${next.id}-case-study">Next: ${next.name} →</a><a class="pill" href="/work">All work</a></nav>${contact()}</main>${footer()}`;
}

export const routes = {
  '': { title: 'Saurabh Pandey — Independent portfolio study', render: home },
  work: { title: 'Work — Portfolio study', render: work },
  ...conceptRoutes,
  lorem: { title: 'Lorem — Portfolio conversation demo', render: loremPage, standalone: true },
  agents: { title: 'Portfolio dossier — Independent recreation', render: agentsPage, standalone: true },
  'hss-demo': { title: 'Tara — Sandbox demo', render: demoPage, standalone: true },
  about: { title: 'About — Portfolio study', render: about },
  ...Object.fromEntries(projects.map(project => [`${project.id}-case-study`, {
    title: `${project.name} — Portfolio study`,
    render: () => study(project),
  }])),
  ...Object.fromEntries(workEntries.map((project, index) => [project.route, {
    title: `${project.name} — ${project.type}`,
    styles: portfolioStudyStyles,
    render: () => portfolioStudy(project, workEntries[(index + 1) % workEntries.length]),
  }])),
};

export function renderPage(route, page) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="author" content="Saurabh Pandey"><meta name="robots" content="noindex"><title>${page.title}</title><link rel="icon" type="image/png" sizes="64x64" href="/media/spixelx-favicon.png"><link rel="apple-touch-icon" href="/media/spixelx-favicon.png"><link rel="preload" href="/media/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css">${page.styles ? `<style>${page.styles}</style>` : ''}<script src="/interactions.js" defer></script></head><body>${route && !page.standalone ? header(route) : ''}${page.render()}</body></html>\n`;
}

