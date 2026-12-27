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
  ["Beyond Craft | TRJ Partners","Dec 2026","Product Designer","Live portal · Enhancements in progress"],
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
  ["beyond-craft","Beyond Craft","Client portal","BC","#32251f","Beyond Craft and TRJ Partners","I worked on the Beyond Craft client portal as a Product Designer. The portal is live and enhancements are in progress."],
  ["sr-build-tech-portal","SR Build Tech","Business Management Portal","SR","#263b4c","Tools for business administration","I designed and developed an admin portal for SR Build Tech Pvt Ltd. It serves as the business management side of the project."],
  ["sr-build-tech-website","SR Build Tech","Website","SR","#3b4032","A public website for SR Build Tech","I designed and developed the public-facing website for SR Build Tech Pvt Ltd. The website is live on its own domain."],
  ["matrack-eld","Matrack ELD App","Electronic logging app","ELD","#263550","Electronic logging for drivers","I led UI/UX design for the Matrack ELD app at Sieva. The app supports electronic logging for drivers."],
  ["fuel-near-me","Fuel Near Me","Fuel finder app","FN","#39442a","Finding fuel nearby","I designed and developed Fuel Near Me for Sieva and Matrack. The app helps users find nearby fuel locations."],
  ["nexus","Nexus","Private Career Portal","NX","#3b3251","A private career portal","I designed and developed Nexus, a private career portal deployed on Vercel."],
  ["matrack-subscription","Matrack Subscription","Subscription portal","MS","#274044","Subscription management","I led UI/UX design for the Matrack subscription portal at Sieva. The portal supports subscription management."],
  ["split-up","Split UP","Expense Splitting App","SU","#4a3349","Splitting shared expenses","I designed and developed Split UP, an app for dividing shared expenses. It is deployed on Vercel."],
  ["geode-fit","Geode Fit","Diet & Fitness Web App","GF","#394736","Diet and fitness on the web","I designed and developed Geode Fit, a web app for diet and fitness. It is live on its own domain."],
  ["family-1st","Family 1st","Live app","F1","#244359","Family 1st app design","I led UI/UX design for the Family 1st app at Sieva in 2024."],
  ["driver-safety-dashboard","Driver Safety Dashboard","Fleet safety portal","DS","#47352d","Driver safety in fleet operations","I led UI/UX design for the Matrack Driver Safety Dashboard at Sieva. The dashboard brings driver safety information into a fleet portal."],
  ["medglobal360","MedGlobal360","Healthcare app prototype","MG","#2d3d55","Research and design for MedGlobal360","I worked on MedGlobal360 as a Product UX Researcher and App Designer. The result is a prototype hosted on Vercel."],
].map(([slug, name, type, mark, color, title, intro], index) => ({
  route: `${slug}-case-study`,
  name, type, mark, color, title, intro,
  details: workMetadata[index === 2 ? 1 : index > 2 ? index - 1 : index],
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
  "split-up-case-study": [
    [
      "When the payer changes",
      "On a trip or in a recurring group, a different person can pay each time. I designed Split UP to record individual bills and show who owes whom across the whole tab."
    ],
    [
      "From a bill to a split",
      "A bill can stand alone or go into an existing tab. The flow records who paid and who shares the bill. It starts with an equal split and checks that custom shares add up to the bill total before submission."
    ],
    [
      "When someone joins late",
      "A new participant only shares bills added after they join. Earlier expenses stay with the people who originally shared them."
    ],
    [
      "How the group settles up",
      "I built the settlement logic to compare what each person paid against what they owed across all bills. The tab shows that summary alongside the bill history and lets users mark repayments as paid."
    ],
    [
      "Where it stands",
      "Split UP is live on Vercel."
    ]
  ],
  "geode-fit-case-study": [
    [
      "The daily routine",
      "I designed and developed Geode Fit around three recurring tasks: following a workout, checking a diet plan, and looking back at progress. Each has its own area in the web app."
    ],
    [
      "Getting to the dashboard",
      "New users go through onboarding before they reach the dashboard. Returning users who have completed it go straight to their dashboard after signing in."
    ],
    [
      "Daily tasks and longer-term progress",
      "Workout and Diet give the two daily activities separate destinations. Progress has its own view so users can review activity without navigating through the current workout or meal plan."
    ],
    [
      "Where it stands",
      "Geode Fit is live at geodefit.in."
    ]
  ],
  "medglobal360-case-study": [
    [
      "Exploring care as a guest",
      "MedGlobal360 lets people explore doctors, hospitals, and treatments. The guest journey asks about country, condition, and timing before offering a quote request."
    ],
    [
      "From a quote to a treatment plan",
      "The prototype shows the proposed treatment, any tests needed beforehand, and a personalized estimate. The estimate is labeled separately from the final bill. The screen also gives people a way to ask the coordinator about the plan."
    ],
    [
      "Documents, travel, and caregivers",
      "The prototype includes separate screens for documents and travel. Care Circle gives family members and caregivers their own paths through invitations and caregiver views."
    ],
    [
      "Where it stands",
      "MedGlobal360 is a prototype on Vercel. The treatment plan illustrates the experience with sample information."
    ]
  ]
};

function portfolioStudy(project, next) {
  const story = (projectStories[project.route] || []).map(([heading, copy]) =>
    `<section class="study-section"><div class="study-text"><h2>${escapeAttribute(heading)}</h2><p>${escapeAttribute(copy)}</p></div></section>`).join('');
  const meta = ['Client', 'Year', 'Role', 'Status'].map((label, index) =>
    `<div><dt>${label}</dt><dd>${escapeAttribute(project.details[index])}</dd></div>`).join('');
  return `<main class="case-study">
    <section class="study-open"><dl>${meta}</dl><div><h1>${escapeAttribute(project.title)}</h1><p>${escapeAttribute(project.intro)}</p></div></section>
    <figure class="reference-figure" style="background:${project.color}">${projectCover(project)}</figure>
    ${story}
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
    render: () => portfolioStudy(project, workEntries[(index + 1) % workEntries.length]),
  }])),
};

export function renderPage(route, page) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="author" content="Saurabh Pandey"><meta name="robots" content="noindex"><title>${page.title}</title><link rel="icon" type="image/png" sizes="64x64" href="/media/spixelx-favicon.png"><link rel="apple-touch-icon" href="/media/spixelx-favicon.png"><link rel="preload" href="/media/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><script src="/interactions.js" defer></script></head><body>${route && !page.standalone ? header(route) : ''}${page.render()}</body></html>\n`;
}

