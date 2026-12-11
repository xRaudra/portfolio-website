const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const santaRunwayEnd = .28;

function collectHeroSnow(hero) {
  const liveCanvas = hero.querySelector('canvas.hero-snow-live');
  const designCanvas = hero.querySelector('canvas.hero-snow-design');
  const layer = hero.querySelector('.hero-snow-live');
  const textSurfaces = hero.querySelectorAll(
    '.hero-content h1 > span, .hero-content > p, .identity > *, .site-header nav a:not(.social)',
  );
  const buttons = hero.querySelectorAll('.hero-content .actions .pill');
  const social = hero.querySelector('.site-header .social svg');
  const divider = hero.querySelector('.divider');
  const liveArtwork = hero.querySelector('.hero-ornament-live');
  const designArtwork = hero.querySelector('.hero-ornament-design');
  const liveSprites = [...liveArtwork.querySelectorAll('.christmas-sprite')];
  const liveOrnaments = [...liveArtwork.querySelectorAll('.hero-ornament-swing')];
  const christmasImage = new Image();
  const santa = liveArtwork.querySelector('.hero-santa');
  const santaImage = santa.querySelector('img');
  const hooves = [...santa.querySelectorAll('.hero-santa-leg')];
  const powder = [];
  let lastRunner;
  let lastHooves = [];
  const liveContext = liveCanvas.getContext('2d');
  const designContext = designCanvas.getContext('2d');
  const mask = document.createElement('canvas');
  const ink = mask.getContext('2d', { willReadFrequently: true });
  if (!liveContext || !designContext || !ink) return;

  const flakes = [...layer.children].map(element => ({
    element,
    left: parseFloat(element.style.getPropertyValue('--snow-left')) / 100,
    size: parseFloat(element.style.getPropertyValue('--snow-size')),
  }));
  const groundStep = 4;
  let width, height, ground, ledges, artLedges;
  let visible = false;
  let timer;

  function traceSurface(box, origin, maxDepth, paint) {
    mask.width = Math.max(1, Math.ceil(box.width));
    mask.height = Math.max(1, Math.ceil(box.height));
    paint();
    const pixels = ink.getImageData(0, 0, mask.width, mask.height).data;
    const surface = new Int16Array(mask.width).fill(-1);
    for (let y = 0; y < mask.height; y++) {
      for (let x = 0; x < mask.width; x++) {
        if (surface[x] < 0 && pixels[(y * mask.width + x) * 4 + 3] > 130) surface[x] = y;
      }
    }
    return {
      left: box.left - origin.left,
      top: box.top - origin.top,
      surface,
      snow: new Float32Array(mask.width),
      maxDepth,
    };
  }

  function traceText(element, origin) {
    const style = getComputedStyle(element);
    const text = element.firstChild;
    const range = document.createRange();
    const marker = document.createElement('span');
    marker.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    element.append(marker);
    range.setStart(text, text.length - 1);
    range.setEnd(text, text.length);
    const baselineOffset = marker.getBoundingClientRect().top - range.getBoundingClientRect().top;
    marker.remove();

    // Group by the rendered line so wrapped copy retains its individual letter edges.
    const lines = new Map();
    for (let index = 0; index < text.length; index++) {
      const character = text.data[index];
      if (!character.trim()) continue;
      range.setStart(text, index);
      range.setEnd(text, index + 1);
      const box = range.getBoundingClientRect();
      if (!lines.has(box.top)) lines.set(box.top, []);
      lines.get(box.top).push({ character, box });
    }
    return [...lines.values()].map(line => {
      const left = Math.floor(Math.min(...line.map(({ box }) => box.left))) - 2;
      const right = Math.ceil(Math.max(...line.map(({ box }) => box.right))) + 3;
      const top = line[0].box.top;
      const box = { left, top, width: right - left, height: line[0].box.height };
      const maxDepth = Math.min(13, parseFloat(style.fontSize) * .26);
      return traceSurface(box, origin, maxDepth, () => {
        ink.font = [style.fontStyle, style.fontWeight, style.fontSize, style.fontFamily].join(' ');
        for (const glyph of line) ink.fillText(glyph.character, glyph.box.left - left, baselineOffset);
      });
    });
  }

  function traceArtwork(origin) {
    const surfaces = [...designArtwork.querySelectorAll('.hero-ornament-swing')].map((ornament, index) => {
      // Measure the stationary copy. Move the live snow with its ornament's pivot.
      const body = ornament.querySelector(':scope > g');
      const bounds = body.getBoundingClientRect();
      const box = { left: bounds.left - 2, top: bounds.top - 2, width: bounds.width + 4, height: bounds.height + 4 };
      const frame = ornament.getScreenCTM();
      const ledge = traceSurface(box, origin, 5, () => {
        for (const shape of body.querySelectorAll('path, circle')) {
          const matrix = shape.getScreenCTM();
          ink.setTransform(matrix.a, matrix.b, matrix.c, matrix.d, matrix.e - box.left, matrix.f - box.top);
          const path = shape.matches('path') ? new Path2D(shape.getAttribute('d')) : new Path2D();
          if (shape.matches('circle')) path.arc(shape.cx.baseVal.value, shape.cy.baseVal.value, shape.r.baseVal.value, 0, Math.PI * 2);
          if (shape.getAttribute('fill') === 'currentColor') ink.fill(path);
          if (shape.getAttribute('stroke') !== 'none') {
            ink.lineWidth = Number(shape.getAttribute('stroke-width') || shape.parentElement.getAttribute('stroke-width') || .85);
            ink.stroke(path);
          }
        }
      });
      return Object.assign(ledge, { mover: liveOrnaments[index], pivotX: frame.e - origin.left, pivotY: frame.f - origin.top });
    });

    if (christmasImage.naturalWidth) {
      const cell = christmasImage.naturalWidth / 2;
      for (const [index, sprite] of [...designArtwork.querySelectorAll('.christmas-sprite')].entries()) {
        const box = sprite.getBoundingClientRect();
        const style = getComputedStyle(sprite);
        const sourceX = style.backgroundPositionX === '100%' ? cell : 0;
        const sourceY = style.backgroundPositionY === '100%' ? cell : 0;
        const [pivotX, pivotY] = style.transformOrigin.split(' ').map(parseFloat);
        const ledge = traceSurface(box, origin, 8, () => {
          ink.drawImage(christmasImage, sourceX, sourceY, cell, cell, 0, 0, box.width, box.height);
        });
        surfaces.push(Object.assign(ledge, {
          mover: liveSprites[index],
          pivotX: ledge.left + pivotX,
          pivotY: ledge.top + pivotY,
        }));
      }
    }
    if (santaImage.naturalWidth) {
      const box = { left: origin.left, top: origin.top, width: santa.offsetWidth, height: santa.offsetHeight };
      const ledge = traceSurface(box, origin, 6, () => ink.drawImage(santaImage, 0, 0, box.width, box.height));
      surfaces.push(Object.assign(ledge, { mover: santa, pivotX: 0, pivotY: 0, movesInDesign: true }));
    }
    return surfaces;
  }

  function updateArtworkPoses() {
    for (const ledge of artLedges) {
      const { mover, pivotX, pivotY } = ledge;
      const motion = new DOMMatrixReadOnly(getComputedStyle(mover).transform);
      ledge.pose = new DOMMatrix().translate(pivotX, pivotY).multiply(motion).translate(-pivotX, -pivotY);
      ledge.inversePose = ledge.pose.inverse();
    }
  }

  function measureSnow() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    if (!width || !height || reducedMotion.matches) return;
    const scale = Math.min(devicePixelRatio || 1, 2);
    for (const context of [liveContext, designContext]) {
      context.canvas.width = Math.round(width * scale);
      context.canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
    }
    ground = new Float32Array(Math.ceil(width / groundStep) + 1);
    lastRunner = undefined;
    lastHooves = [];
    powder.length = 0;
    const origin = hero.getBoundingClientRect();
    ledges = [...textSurfaces].flatMap(element => traceText(element, origin));
    for (const button of buttons) {
      const box = button.getBoundingClientRect();
      const radius = parseFloat(getComputedStyle(button).borderTopLeftRadius);
      ledges.push(traceSurface(box, origin, 8, () => {
        ink.beginPath();
        ink.roundRect(0, 0, box.width, box.height, radius);
        ink.fill();
      }));
    }
    const iconBox = social.getBoundingClientRect();
    const viewBox = social.viewBox.baseVal;
    ledges.push(traceSurface(iconBox, origin, 4, () => {
      ink.scale(iconBox.width / viewBox.width, iconBox.height / viewBox.height);
      ink.translate(-viewBox.x, -viewBox.y);
      for (const path of social.querySelectorAll('path')) ink.fill(new Path2D(path.getAttribute('d')));
    }));

    artLedges = traceArtwork(origin);
    ledges.push(...artLedges);
    updateArtworkPoses();

    for (const flake of flakes) {
      flake.element.style.visibility = '';
      flake.animation = flake.element.getAnimations()[0];
      flake.progress = undefined;
      flake.position = undefined;
      flake.landed = false;
    }
  }

  function drawSnow(context, outlined) {
    context.clearRect(0, 0, width, height);
    const maxDepth = Math.max(...ground);
    const frost = context.createLinearGradient(0, height - Math.max(1, maxDepth), 0, height);
    frost.addColorStop(0, '#ffffff');
    frost.addColorStop(.48, outlined ? '#f7f7f7c9' : '#f7f7f7');
    frost.addColorStop(1, outlined ? '#dededead' : '#e2e2e2');
    context.strokeStyle = '#4876c0';
    context.lineWidth = .85;
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(0, height + 1);
    const crestY = (depth, index) => depth
      ? height - depth + Math.min(depth * .16, .85) * (Math.sin(index * 1.7) + Math.sin(index * .61) * .4)
      : height + 1;
    ground.forEach((depth, index) => {
      const next = ground[index + 1] ?? depth;
      const y = crestY(depth, index);
      context.quadraticCurveTo(index * groundStep, y, (index + .5) * groundStep, (y + crestY(next, index + 1)) / 2);
    });
    if (outlined) context.stroke();
    context.lineTo(width, height + 1);
    context.fillStyle = frost;
    context.save();
    if (!outlined) {
      context.shadowColor = '#24242440';
      context.shadowBlur = 4;
      context.shadowOffsetY = -1;
    }
    context.fill();
    context.restore();
    if (!outlined && maxDepth > 0) {
      context.save();
      context.clip();
      const bankAccent = context.createLinearGradient(0, height - 4, 0, height);
      bankAccent.addColorStop(0, '#ff000000');
      bankAccent.addColorStop(1, '#ff000026');
      context.fillStyle = bankAccent;
      context.fillRect(0, height - 4, width, 4);
      context.restore();
    }

    for (const { left, top, surface, snow, pose, movesInDesign } of ledges) {
      context.save();
      if (pose && (!outlined || movesInDesign)) context.transform(pose.a, pose.b, pose.c, pose.d, pose.e, pose.f);
      for (let start = 0; start < snow.length; start++) {
        if (!snow[start]) continue;
        let end = start;
        while (snow[end + 1] && Math.abs(surface[end + 1] - surface[end]) < 4) end++;
        const crest = [];
        const contact = [];
        let highest = Infinity;
        let lowest = -Infinity;
        for (let column = start; column <= end; column++) {
          const y = top + surface[column];
          const depth = snow[column] * (1 + Math.sin(column * .68) * .09);
          crest.push([left + column, y - depth]);
          contact.push([left + column, y + Math.min(2.6, depth * .45)]);
          highest = Math.min(highest, y - depth);
          lowest = Math.max(lowest, y + Math.min(2.6, depth * .45));
        }
        const gradient = context.createLinearGradient(0, highest, 0, lowest);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(.5, '#f8f8f8');
        gradient.addColorStop(1, outlined ? '#d1d1d1aa' : '#c9c9c9');
        context.fillStyle = gradient;
        context.beginPath();
        context.moveTo(...crest[0]);
        crest.forEach(point => context.lineTo(...point));
        contact.reverse().forEach(point => context.lineTo(...point));
        context.closePath();
        context.save();
        if (!outlined) {
          context.shadowColor = '#26262645';
          context.shadowBlur = 2;
          context.shadowOffsetY = .7;
        }
        context.fill();
        context.restore();
        if (outlined) {
          context.stroke();
        } else {
          // Tint only the bottom three and a half pixels of the snow, following the contact contour.
          context.save();
          context.clip();
          for (let index = 0; index < contact.length - 1; index++) {
            const [x, y] = contact[index];
            const edge = (y + contact[index + 1][1]) / 2;
            const accent = context.createLinearGradient(0, edge - 3.5, 0, edge);
            accent.addColorStop(0, '#ff000000');
            accent.addColorStop(1, '#ff00002e');
            context.fillStyle = accent;
            context.fillRect(x - 1, edge - 3.5, 1, 4);
          }
          context.restore();
        }
        start = end;
      }
      context.restore();
    }
  }

  function settleFlake(flake, liveStart) {
    const { x, y } = flake.position;
    const previous = flake.previousPosition;
    if (x < liveStart || x >= width || !previous || y <= previous.y) return false;

    let hit;
    const steps = Math.ceil((y - previous.y) / 3);
    for (let step = 1; step <= steps && !hit; step++) {
      const progress = step / steps;
      const pointX = previous.x + (x - previous.x) * progress;
      const pointY = previous.y + (y - previous.y) * progress;
      if (pointX < liveStart || pointX >= width) continue;
      for (const ledge of ledges) {
        if (ledge.movesInDesign && !hero.matches('.santa-in-flight, .santa-parked')) continue;
        const point = { x: pointX, y: pointY };
        const local = ledge.inversePose ? ledge.inversePose.transformPoint(point) : point;
        const prior = ledge.inversePose ? ledge.inversePose.transformPoint(previous) : previous;
        const column = Math.floor(local.x - ledge.left);
        const edge = ledge.surface[column];
        const contact = ledge.top + edge - ledge.snow[column];
        if (edge >= 0 && prior.y < contact && local.y >= contact) {
          const worldY = ledge.pose ? ledge.pose.transformPoint({ x: local.x, y: contact }).y : contact;
          if (!hit || worldY < hit.worldY) hit = { ledge, column, worldY };
        }
      }
    }
    if (hit) {
      const { ledge, column } = hit;
      const radius = Math.ceil(flake.size * 1.45);
      for (const direction of [-1, 1]) {
        for (let distance = direction < 0 ? 0 : 1; distance <= radius; distance++) {
          const next = column + direction * distance;
          const edge = ledge.surface[next];
          if (!(edge >= 0) || (distance && Math.abs(edge - ledge.surface[next - direction]) > 3)) break;
          const contact = { x: ledge.left + next, y: ledge.top + edge };
          const worldX = ledge.pose ? ledge.pose.transformPoint(contact).x : contact.x;
          if (worldX < liveStart + 1) continue;
          const depth = (1 - distance / (radius + 1)) * flake.size * .48;
          ledge.snow[next] = Math.min(ledge.maxDepth, ledge.snow[next] + depth);
        }
      }
      return true;
    }

    const bin = Math.round(x / groundStep);
    if (y < height - ground[bin]) return false;
    // Spread each impact across a shallow, flat shelf with feathered edges.
    const radius = Math.max(10, Math.ceil(width / 95));
    const start = Math.max(Math.ceil(liveStart / groundStep) + 1, bin - radius);
    const end = Math.min(ground.length - 1, bin + radius);
    for (let column = start; column <= end; column++) {
      const shoulder = Math.min(1, (1 - Math.abs(column - bin) / radius) * 3);
      ground[column] = Math.min(11, ground[column] + shoulder * flake.size * .32);
    }
    return true;
  }

  function sweepSnow(left, right, liveStart, force) {
    const start = Math.max(Math.ceil(liveStart / groundStep) + 1, Math.floor(left / groundStep));
    const end = Math.min(ground.length - 1, Math.ceil(right / groundStep));
    let removed = 0;
    for (let column = start; column <= end; column++) {
      const depth = ground[column];
      const cut = depth * force;
      if (cut < .06) continue;
      ground[column] = Math.max(0, depth - cut - .1);
      removed += cut;
      if (column % 2 === 0 && powder.length < 80) {
        powder.push({
          x: column * groundStep,
          y: height - depth,
          vx: 22 + cut * 7 + Math.random() * 28,
          vy: -24 - cut * 7 - Math.random() * 34,
          size: Math.min(3, 1 + cut * .22),
          age: 0,
        });
      }
    }
    return removed > 0;
  }

  function clearRunway(liveStart) {
    const progress = santa.getAnimations().find(animation => animation.effect.target === santa)
      ?.effect.getComputedTiming().progress;
    if (progress == null || progress > santaRunwayEnd) {
      lastRunner = undefined;
      lastHooves = [];
      return false;
    }
    const origin = hero.getBoundingClientRect();
    const bounds = santa.getBoundingClientRect();
    const runner = bounds.left - origin.left + bounds.width * .69;
    let cleared = false;
    if (lastRunner != null && runner < lastRunner) {
      cleared = sweepSnow(runner - 2, lastRunner + 2, liveStart, .94);
    }
    lastRunner = runner;

    lastHooves = hooves.map((hoof, index) => {
      const point = new DOMPoint(Number(hoof.dataset.hoofX), Number(hoof.dataset.hoofY)).matrixTransform(hoof.getScreenCTM());
      const x = point.x - origin.left;
      const y = point.y - origin.top;
      const previous = lastHooves[index];
      const depth = ground[Math.round(x / groundStep)] || 0;
      if (previous && y > previous.y + .1 && depth > 0 && y >= height - depth - 3) {
        const struck = sweepSnow(Math.min(x, previous.x) - 3, Math.max(x, previous.x) + 3, liveStart, .67);
        cleared = cleared || struck;
      }
      return { x, y };
    });
    return cleared;
  }

  function stepPowder() {
    for (let index = powder.length - 1; index >= 0; index--) {
      const flake = powder[index];
      flake.age += .042;
      flake.vy += 210 * .042;
      flake.vx *= .94;
      flake.x += flake.vx * .042;
      flake.y += flake.vy * .042;
      if (flake.y >= height || flake.age >= .55) powder.splice(index, 1);
    }
  }

  function drawPowder() {
    liveContext.save();
    liveContext.fillStyle = '#fff';
    liveContext.shadowColor = '#3335';
    liveContext.shadowBlur = 1.7;
    for (const flake of powder) {
      liveContext.globalAlpha = Math.max(0, 1 - flake.age / .55);
      liveContext.beginPath();
      liveContext.ellipse(flake.x, flake.y, flake.size, flake.size * .7, .3, 0, Math.PI * 2);
      liveContext.fill();
    }
    liveContext.restore();
  }

  function tick() {
    if (!ground || hero.classList.contains('intro-frame')) return;
    const liveStart = parseFloat(getComputedStyle(divider).left);
    const movingSantaSnow = hero.classList.contains('santa-in-flight')
      && artLedges.some(ledge => ledge.movesInDesign && ledge.snow.some(depth => depth > 0));
    if (liveStart >= width) {
      lastRunner = undefined;
      lastHooves = [];
      if (movingSantaSnow || santa.classList.contains('snow-in-motion')) {
        updateArtworkPoses();
        drawSnow(designContext, true);
      }
      santa.classList.toggle('snow-in-motion', movingSantaSnow);
      return;
    }
    updateArtworkPoses();
    const hadPowder = powder.length > 0;
    stepPowder();
    let changed = clearRunway(liveStart);

    for (const flake of flakes) {
      const progress = flake.animation?.effect.getComputedTiming().progress;
      if (progress == null) continue;
      const previous = flake.progress;
      flake.progress = progress;
      if (previous == null || progress < previous) {
        flake.landed = false;
        flake.position = undefined;
        flake.element.style.visibility = '';
        const lane = (Math.random() - .5) * Math.min(80, width * .12);
        flake.lane = lane;
        flake.element.style.setProperty('--snow-lane', lane + 'px');
      }
      if (flake.landed) continue;
      const transform = new DOMMatrixReadOnly(getComputedStyle(flake.element).transform);
      flake.previousPosition = flake.position;
      flake.position = {
        x: flake.left * width + flake.lane + transform.m41 + flake.size / 2,
        y: -12 + transform.m42 + flake.size * .8,
      };
      if (!settleFlake(flake, liveStart)) continue;
      flake.landed = true;
      flake.element.style.visibility = 'hidden';
      changed = true;
    }
    if (changed || hadPowder || artLedges.some(ledge => ledge.snow.some(depth => depth > 0))) {
      drawSnow(liveContext, false);
      drawPowder();
    }
    if (changed || movingSantaSnow || santa.classList.contains('snow-in-motion')) drawSnow(designContext, true);
    santa.classList.toggle('snow-in-motion', movingSantaSnow);
  }

  function updateSnowTimer() {
    clearInterval(timer);
    if (visible && !document.hidden && !reducedMotion.matches) timer = setInterval(tick, 42);
  }

  new ResizeObserver(measureSnow).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateSnowTimer();
  }).observe(hero);
  document.fonts.ready.then(measureSnow);
  christmasImage.addEventListener('load', measureSnow, { once: true });
  if (!santaImage.complete) santaImage.addEventListener('load', measureSnow, { once: true });
  christmasImage.src = '/media/hero/christmas-characters.webp';
  document.addEventListener('visibilitychange', updateSnowTimer);
  reducedMotion.addEventListener('change', () => {
    measureSnow();
    updateSnowTimer();
  });
}

function animateSanta(hero) {
  const sleighs = [...hero.querySelectorAll('.hero-santa')];
  const sleigh = sleighs[0];
  const image = sleigh.querySelector('img');
  const craft = hero.querySelector('.hero-content h1 > span');
  const greeting = sleigh.querySelector('.hero-santa-greeting');
  const duration = 9400;
  let ride;
  let ready = false;
  let visible = false;
  let parked = false;

  function makeRoute() {
    const bounds = hero.getBoundingClientRect();
    const label = craft.getBoundingClientRect();
    const width = sleigh.offsetWidth;
    const height = sleigh.offsetHeight;
    const center = bounds.width / 2;
    const halfWidth = width / 2;
    const halfHeight = height / 2;
    // Align the painted runner, including the transparent sprite margin, to the ground.
    const runway = bounds.height - halfHeight + height * (8 / 173) - .5;
    const left = halfWidth + 10;
    const right = bounds.width - halfWidth - 10;
    const stop = label.top - bounds.top - halfHeight - greeting.offsetHeight - 9;
    const headlineMiddle = label.top - bounds.top + label.height * .75;

    const pose = (x, y, angle = 0, scale = 1, facing = 1) =>
      `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${scale * facing}, ${scale}) translate(${-halfWidth}px, ${-halfHeight}px)`;

    // Run along the foot of the hero, then loop around the headline before parking.
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', [
      `M ${center} ${runway}`,
      `C ${center - width * .35} ${runway - 6}, ${left} ${runway - 34}, ${left} ${headlineMiddle}`,
      `C ${left} ${stop + 12}, ${center - width * .55} ${stop - 24}, ${center} ${stop - 12}`,
      `C ${center + width * .55} ${stop - 10}, ${right} ${stop + 16}, ${right} ${headlineMiddle + halfHeight}`,
      `C ${right} ${headlineMiddle + halfHeight * 2.5}, ${right - width * .12} ${stop - 10}, ${center} ${stop}`,
    ].join(' '));
    const length = path.getTotalLength();
    const ground = Array.from({ length: 21 }, (_, index) => {
      const phase = index / 20;
      const travel = phase * (2 + phase) / 3;
      const x = bounds.width + halfWidth + (center - bounds.width - halfWidth) * travel;
      return { transform: pose(x, runway), offset: phase * santaRunwayEnd };
    });
    const flight = Array.from({ length: 100 }, (_, index) => {
      const phase = (index + 1) / 100;
      const distance = length * Math.sin(phase * Math.PI / 2);
      const point = path.getPointAtLength(distance);
      const next = path.getPointAtLength(Math.min(length, distance + 5));
      const direction = next.x > point.x ? -1 : 1;
      const bank = Math.max(-10, Math.min(10, (next.y - point.y) * 2.4 * -direction));
      const scale = 1 - Math.sin(phase * Math.PI) * .17;
      return { transform: pose(point.x, point.y, bank, scale, direction), offset: santaRunwayEnd + phase * (1 - santaRunwayEnd) };
    });
    return { frames: [...ground, ...flight], landing: pose(center, stop) };
  }

  function land() {
    parked = true;
    const { landing } = makeRoute();
    for (const animation of ride ?? []) animation.cancel();
    ride = undefined;
    for (const craft of sleighs) craft.style.transform = landing;
    hero.classList.remove('santa-in-flight');
    hero.classList.add('santa-parked');
  }

  function fly(time = 0) {
    const { frames } = makeRoute();
    for (const animation of ride ?? []) animation.cancel();
    hero.classList.add('santa-in-flight');
    ride = sleighs.map(craft => craft.animate(frames, { duration, fill: 'forwards' }));
    const start = document.timeline.currentTime - time;
    for (const animation of ride) animation.startTime = start;
    ride[0].onfinish = land;
  }

  function startWhenVisible() {
    if (!ready || !visible || parked || ride || hero.classList.contains('intro-frame')) return;
    introObserver.disconnect();
    viewportObserver.disconnect();
    if (reducedMotion.matches) land();
    else fly();
  }

  const introObserver = new MutationObserver(startWhenVisible);
  introObserver.observe(hero, { attributes: true, attributeFilter: ['class'] });
  const viewportObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    startWhenVisible();
  });
  viewportObserver.observe(hero);
  image.decode().then(async () => {
    await document.fonts.ready;
    ready = true;
    startWhenVisible();
  }).catch(() => {
    introObserver.disconnect();
    viewportObserver.disconnect();
  });

  new ResizeObserver(() => {
    if (parked) land();
    else if (ride) fly(ride[0].currentTime || 0);
  }).observe(hero);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches && ride) land();
  });
}

const hero = document.querySelector('[data-hero]');
if (hero) {
  collectHeroSnow(hero);
  animateSanta(hero);
  const slider = hero.querySelector('.split-input');
  const divider = hero.querySelector('.divider');
  const overlay = hero.querySelector('.measurements');
  const heroControls = hero.querySelector('.hero-controls');
  const inspect = heroControls.querySelector('[data-inspect]');
  const liveButton = heroControls.querySelector('[data-side="live"]');
  const exitLive = heroControls.querySelector('[data-live-exit]');
  const panel = hero.querySelector('.inspect-panel');
  const guides = hero.querySelector('.inspect-guides');
  const layerNames = ['Name', 'Work link', 'About link', 'LinkedIn icon', 'Heading / Display', 'Body', 'See the work', 'About'];
  const anchors = [...hero.querySelectorAll('.identity, nav a, [data-measure]')];
  let inspectionReturnSplit = 50;
  let liveReturnSplit = 50;
  let split = 50;
  let touchDrag;
  let dividerGesture;
  const intro = hero.querySelector('.intro-sheet');
  const introBoxes = intro.querySelector('.intro-boxes');
  intro.querySelector('.intro-ink').replaceChildren(
    hero.querySelector('.site-header').cloneNode(true),
    hero.querySelector('.hero-content').cloneNode(true),
  );
  const captions = ['NAME', 'NAV 01', 'NAV 02', 'ICON', 'H1', 'BODY', 'BUTTON 01', 'BUTTON 02'];
  let selected = -1;
  let hovered = null;
  let geometry = [];
  let language = 'css';
  let code = {};
  let frameWidth = 0;
  let frameHeight = 0;
  const number = value => Math.round(value);
  const dimensional = value => `${number(value)}px`;
  const item = selector => panel.querySelector(selector);
  const write = (selector, text) => { item(selector).textContent = text; };
  const identifiers = [1, 2, 2, 2, 3, 4, 5, 6];
  let introTimer;

  function finishIntro() {
    clearTimeout(introTimer);
    hero.classList.remove('intro-frame');
  }

  function setSplit(value) {
    finishIntro();
    split = Math.max(0, Math.min(100, value));
    const rounded = Math.round(split);
    if (Number(slider.value) !== rounded) slider.value = rounded;
    hero.style.setProperty('--split', split + '%');
    hero.classList.toggle('live-edge', split < .5);
  }

  function measure() {
    const origin = hero.getBoundingClientRect();
    frameWidth = hero.clientWidth;
    frameHeight = hero.clientHeight;
    geometry = anchors.map(anchor => {
      const { left, top, width, height } = anchor.getBoundingClientRect();
      return { x: left - origin.left, y: top - origin.top, width, height };
    });
    overlay.replaceChildren(...geometry.map(({ x, y, width, height }, index) => {
      const box = document.createElement('span');
      box.className = 'measure';
      box.dataset.label = String(identifiers[index]);
      box.dataset.wire = captions[index];
      box.dataset.size = `${number(width)} × ${number(height)}`;
      if (anchors[index].matches('.pill')) {
        box.classList.add('measure-pill');
        box.textContent = anchors[index].textContent;
      }
      const corners = document.createElement('i');
      corners.className = 'measure-corners';
      box.append(corners);
      Object.assign(box.style, { left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px' });
      return box;
    }));
    if (hero.classList.contains('intro-frame')) {
      if (!introBoxes.childElementCount) {
        introBoxes.replaceChildren(...geometry.map((_, index) => {
          const box = document.createElement('span');
          box.className = 'intro-box';
          box.dataset.wire = captions[index];
          box.style.setProperty('--draw-delay', `${1500 + index * 108}ms`);
          return box;
        }));
      }
      geometry.forEach(({ x, y, width, height }, index) => {
        const box = introBoxes.children[index];
        Object.assign(box.style, { left: x + 'px', top: y + 'px' });
        if (box.dataset.wire !== 'H1') Object.assign(box.style, { width: width + 'px', height: height + 'px' });
      });
      const title = geometry[4];
      for (const [name, value] of Object.entries(title)) {
        intro.style.setProperty(`--intro-title-${name}`, value + 'px');
      }
      const body = geometry[5];
      const button = geometry[6];
      const titleBottom = title.y + title.height;
      const introDistances = [];
      spacing('horizontal', title.x, titleBottom + 8, title.width, introDistances);
      spacing('vertical', Math.max(24, body.x - 18), titleBottom, body.y - titleBottom, introDistances);
      spacing('vertical', Math.max(24, button.x - 14), button.y, button.height, introDistances);
      intro.querySelector('.intro-dimensions').replaceChildren(...introDistances);
      intro.querySelector('.intro-caption').textContent = `HOME — ${hero.clientWidth} × ${hero.clientHeight}`;
    }
    for (const [axis, size] of [['x', hero.clientWidth], ['y', hero.clientHeight]]) {
      const marks = hero.querySelector('.ruler-' + axis);
      marks.replaceChildren(...Array.from({ length: Math.floor(size / 80) }, (_, index) => {
        const mark = document.createElement('i');
        const offset = (index + 1) * 80;
        mark.textContent = String(offset);
        mark.style.setProperty('--offset', offset + 'px');
        return mark;
      }));
    }
    hero.querySelector('.dimensions').textContent = `Home · ${frameWidth} × ${frameHeight}`;
    renderCanvas();
    renderPanel();
  }

  function spacing(axis, x, y, length, lines) {
    if (length < 3) return;
    const line = document.createElement('span');
    line.className = 'inspect-distance ' + axis;
    const label = document.createElement('b');
    label.textContent = number(length);
    line.append(label);
    Object.assign(line.style, { left: x + 'px', top: y + 'px', [axis === 'horizontal' ? 'width' : 'height']: length + 'px' });
    lines.push(line);
  }

  function renderCanvas() {
    const locked = hero.classList.contains('inspect');
    const outlined = locked ? selected : 4;
    [...overlay.children].forEach((box, index) => {
      box.classList.toggle('active', index === outlined);
      box.classList.toggle('hovered', locked && index === hovered && index !== outlined);
      box.dataset.layerName = layerNames[index];
    });
    const selection = geometry[outlined];
    const rulers = [hero.querySelector('.ruler-x'), hero.querySelector('.ruler-y')];
    rulers.forEach(ruler => ruler.querySelector('.ruler-selection')?.remove());
    if (selection) {
      for (const [ruler, offset, size] of [[rulers[0], selection.x, selection.width], [rulers[1], selection.y, selection.height]]) {
        const band = document.createElement('span');
        band.className = 'ruler-selection';
        band.style.setProperty('--offset', offset + 'px');
        band.style.setProperty('--length', size + 'px');
        ruler.prepend(band);
      }
    }
    const lines = [];
    const target = geometry[locked ? hovered ?? selected : 4];
    if (locked && target) {
      const { x, y, width, height } = target;
      const centerX = x + width / 2;
      const centerY = y + height / 2;
      spacing('horizontal', 0, centerY, x, lines);
      spacing('horizontal', x + width, centerY, frameWidth - x - width, lines);
      spacing('vertical', centerX, 0, y, lines);
      spacing('vertical', centerX, y + height, frameHeight - y - height, lines);
    } else if (!locked && geometry.length) {
      const [name, , , , title, body, primary, secondary] = geometry;
      const rail = Math.min(frameWidth - 15, title.x + title.width + 36);
      spacing('horizontal', 0, frameHeight - 136, name.x, lines);
      spacing('vertical', rail, 92, title.y - 92, lines);
      const titleLine = anchors[4].firstElementChild.offsetHeight;
      spacing('vertical', rail, title.y + titleLine, title.height - 2 * titleLine, lines);
      spacing('vertical', rail, title.y + title.height, body.y - title.y - title.height, lines);
      spacing('vertical', rail, body.y + body.height, primary.y - body.y - body.height, lines);
      spacing('horizontal', primary.x + primary.width, primary.y + primary.height + 12, secondary.x - primary.x - primary.width, lines);
    }
    guides.replaceChildren(...lines);
  }

  function renderValues(selector, values) {
    item(selector).replaceChildren(...values.flatMap(([label, value]) => {
      const key = document.createElement('small');
      const data = document.createElement('button');
      key.textContent = label;
      data.textContent = value;
      data.dataset.inspectValue = '';
      return [key, data];
    }));
  }

  function renderPanel() {
    const target = anchors[selected];
    const bounds = geometry[selected] ?? { x: 0, y: 0, width: frameWidth, height: frameHeight };
    const margins = ['top', 'left', 'right', 'bottom'];
    const gutter = number(geometry[0]?.x || 0);
    const style = target ? getComputedStyle(target) : null;
    const isButton = target?.matches('.pill');
    const isBody = selected === 5;
    const typography = style ? {
      size: style.fontSize, weight: isBody ? '429' : style.fontWeight, line: style.lineHeight,
      letter: selected === 4 ? '-0.045em' : isBody ? '-0.005em' : style.letterSpacing,
      align: style.textAlign,
    } : null;
    const swatch = !target ? '#FCFCFD' : '#1D1B1B';
    const color = isBody ? swatch + '9E' : swatch;
    write('[data-inspect-name]', layerNames[selected] ?? 'Home');
    write('[data-inspect-context]', target ? `${isButton ? 'Component' : 'Text'} · Home / Hero` : 'Frame · Page 1');
    write('[data-inspect-icon]', target ? isButton ? '◇' : 'T' : '#');
    write('[data-inspect-spacing]', target ? 'Padding' : 'Margin');
    write('[data-inspect-size]', `${number(bounds.width)} × ${number(bounds.height)}`);
    margins.forEach(side => {
      const value = target && isButton ? parseFloat(style.getPropertyValue('padding-' + side)) : (!target && ['left', 'right'].includes(side) ? gutter : 0);
      write(`[data-margin="${side}"]`, value || '–');
    });
    renderValues('[data-inspect-position]', [['X', number(bounds.x)], ['Y', number(bounds.y)]]);
    item('[data-inspect-grid]').hidden = Boolean(target);
    write('[data-inspect-grid]', `Layout grid
12 columns · gutter 24 · margin ${gutter}`);
    item('[data-typography]').hidden = !target;
    if (typography) {
      write('[data-inspect-font]', `Inter Tight
${Number(typography.weight) >= 550 ? 'Semibold' : 'Regular'} · ${typography.weight}`);
      renderValues('[data-inspect-type-values]', [
        ['Size', parseFloat(typography.size)], ['Line', parseFloat(typography.line)],
        ['Letter', typography.letter.endsWith('em') ? parseFloat(typography.letter) * 100 + '%' : typography.letter],
        ['Align', typography.align],
      ]);
      write('[data-inspect-sample]', target.innerText.replace(/\s+/g, ' ').trim());
    }
    write('[data-inspect-color-label]', target ? 'Text' : 'Frame fill');
    write('[data-inspect-color]', swatch);
    write('[data-inspect-opacity]', isBody ? '62%' : '100%');
    item('[data-inspect-swatch]').style.background = color;
    const size = `width: ${dimensional(bounds.width)};
height: ${dimensional(bounds.height)};`;
    code = {
      css: typography ? `${size}
font-family: "Inter Tight";
font-size: ${typography.size};
font-weight: ${typography.weight};
line-height: ${typography.line};
letter-spacing: ${typography.letter};
color: ${color};` : `${size}
background: ${color};`,
      tailwind: `w-[${dimensional(bounds.width)}] h-[${dimensional(bounds.height)}] ${typography ? `text-[${typography.size}] font-[${typography.weight}] leading-[${typography.line}] text-[${color}]` : `bg-[${color}]`}`,
    };
    write('[data-inspect-code]', code[language]);
  }

  function selectLayer(index) {
    selected = index;
    renderCanvas();
    renderPanel();
  }

  function toggleInspect(enabled) {
    finishIntro();
    if (enabled === hero.classList.contains('inspect')) return;
    hero.classList.remove('split-following');
    if (enabled) inspectionReturnSplit = split;
    hero.classList.toggle('inspect', enabled);
    panel.inert = !enabled;
    inspect.setAttribute('aria-pressed', String(enabled));
    slider.disabled = enabled;
    inspect.textContent = enabled ? 'Exit Inspect' : 'Click to inspect';
    hovered = null;
    if (enabled) selectLayer(-1);
    else renderCanvas();
    setSplit(enabled ? 100 : inspectionReturnSplit);
  }

  panel.querySelector('[data-inspect-close]').addEventListener('click', () => {
    toggleInspect(false);
    inspect.focus();
  });
  panel.querySelectorAll('[data-inspect-step]').forEach(button => {
    button.addEventListener('click', () => {
      const count = anchors.length + 1;
      selectLayer((selected + 1 + Number(button.dataset.inspectStep) + count) % count - 1);
    });
  });
  panel.querySelectorAll('[data-inspect-language]').forEach(button => {
    button.addEventListener('click', () => {
      language = button.dataset.inspectLanguage;
      panel.querySelectorAll('[data-inspect-language]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
      write('[data-inspect-code]', code[language]);
    });
  });
  panel.addEventListener('click', async event => {
    const button = event.target.closest('[data-inspect-copy], [data-inspect-value]');
    if (!button) return;
    const value = button.hasAttribute('data-inspect-copy') ? code[language] : button.textContent;
    try {
      await navigator.clipboard.writeText(value);
      write('[data-inspect-status]', 'Copied ' + value);
      button.dataset.copied = '';
      setTimeout(() => { delete button.dataset.copied; }, 1000);
    } catch {
      write('[data-inspect-status]', 'Clipboard unavailable');
    }
  });

  function setFromPointer(event) {
    const rect = hero.getBoundingClientRect();
    setSplit((event.clientX - rect.left) / rect.width * 100);
  }

  const header = hero.querySelector('.site-header');

  function overHeader(event) {
    const bounds = header.getBoundingClientRect();
    return event.clientY >= bounds.top && event.clientY < bounds.bottom;
  }

  function centerForNavigation() {
    hero.classList.add('split-following');
    setSplit(50);
  }

  function followPointer(event) {
    if (event.pointerType !== 'mouse' || hero.matches('.intro-frame, .inspect, .live-page-mode, .split-dragging')) return;
    if (overHeader(event)) {
      centerForNavigation();
      return;
    }
    const controls = inspect.getBoundingClientRect();
    if (event.clientY >= controls.top - 12 && event.clientY <= controls.bottom + 12) return;
    hero.classList.add('split-following');
    setFromPointer(event);
  }

  hero.addEventListener('pointermove', followPointer);
  hero.addEventListener('focusin', event => {
    if (!hero.matches('.inspect, .live-page-mode, .split-dragging') && event.target.matches(':focus-visible') && header.contains(event.target)) {
      centerForNavigation();
    }
  });
  hero.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || hero.matches('.intro-frame, .inspect, .live-page-mode, .split-dragging')) return;
    hero.classList.remove('split-following');
    setSplit(50);
  });
  slider.addEventListener('input', () => {
    hero.classList.remove('split-following');
    if (!hero.matches('.inspect, .live-page-mode')) setSplit(Number(slider.value));
  });
  hero.addEventListener('pointerdown', event => {
    if (event.button !== 0 || overHeader(event) || hero.matches('.intro-frame, .inspect, .live-page-mode, .live-edge')) return;
    if (event.target.closest('a, button, input, .inspect-panel')) return;
    const bounds = divider.getBoundingClientRect();
    if (Math.abs(event.clientX - bounds.left - bounds.width / 2) > 13) return;
    event.preventDefault();
    dividerGesture = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    hero.classList.add('split-dragging');
    hero.setPointerCapture(event.pointerId);
  });
  hero.addEventListener('pointermove', event => {
    if (dividerGesture?.id !== event.pointerId) return;
    const distance = Math.hypot(event.clientX - dividerGesture.x, event.clientY - dividerGesture.y);
    if (distance >= 6) dividerGesture.moved = true;
    if (!dividerGesture.moved) return;
    if (overHeader(event)) centerForNavigation();
    else setFromPointer(event);
  });
  hero.addEventListener('pointerup', event => {
    if (dividerGesture?.id !== event.pointerId) return;
    if (!dividerGesture.moved && !overHeader(event)) toggleInspect(true);
  });
  hero.addEventListener('lostpointercapture', event => {
    if (dividerGesture?.id !== event.pointerId) return;
    dividerGesture = undefined;
    hero.classList.remove('split-dragging');
  });
  heroControls.querySelector('[data-side="design"]').addEventListener('click', () => {
    toggleInspect(true);
    inspect.focus();
  });
  liveButton.addEventListener('click', () => {
    liveReturnSplit = split;
    hero.classList.remove('split-following', 'controls-at-edge');
    hero.classList.add('live-page-mode');
    slider.disabled = true;
    setSplit(0);
    exitLive.hidden = false;
    exitLive.focus();
  });
  exitLive.addEventListener('click', () => {
    hero.classList.remove('live-page-mode', 'controls-at-edge');
    slider.disabled = false;
    exitLive.hidden = true;
    setSplit(liveReturnSplit);
    liveButton.focus();
  });
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const edgeWidth = 16;
    const atEdge = event.clientX < edgeWidth || event.clientX >= document.documentElement.clientWidth - edgeWidth;
    hero.classList.toggle('controls-at-edge', atEdge);
  });
  hero.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse') hero.classList.remove('controls-at-edge');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Tab') hero.classList.remove('controls-at-edge');
  });
  inspect.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' || hero.classList.contains('inspect')) return;
    touchDrag = { id: event.pointerId, x: event.clientX, moved: false };
    inspect.setPointerCapture(event.pointerId);
  });
  inspect.addEventListener('pointermove', event => {
    if (touchDrag?.id !== event.pointerId || (!touchDrag.moved && Math.abs(event.clientX - touchDrag.x) < 6)) return;
    touchDrag.moved = true;
    hero.classList.add('split-dragging');
    setFromPointer(event);
  });
  inspect.addEventListener('pointercancel', () => { touchDrag = undefined; });
  inspect.addEventListener('lostpointercapture', () => hero.classList.remove('split-dragging'));
  inspect.addEventListener('click', () => {
    const dragged = touchDrag?.moved;
    touchDrag = undefined;
    if (!dragged) toggleInspect(!hero.classList.contains('inspect'));
  });
  function layerAt(element) {
    return anchors.findIndex(anchor => anchor.contains(element));
  }

  function onCanvas(element) {
    return !element.closest('.inspect-panel, .hero-controls, .split-input');
  }

  hero.addEventListener('pointermove', event => {
    if (!hero.classList.contains('inspect') || event.pointerType !== 'mouse') return;
    const index = onCanvas(event.target) ? layerAt(event.target) : -1;
    const next = index < 0 ? null : index;
    if (hovered === next) return;
    hovered = next;
    renderCanvas();
  });
  hero.addEventListener('pointerleave', () => {
    if (hovered === null) return;
    hovered = null;
    renderCanvas();
  });
  hero.addEventListener('click', event => {
    if (!hero.classList.contains('inspect') || !onCanvas(event.target)) return;
    event.preventDefault();
    selectLayer(layerAt(event.target));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && hero.classList.contains('inspect')) {
      toggleInspect(false);
      inspect.focus();
    }
  });
  measure();
  document.fonts.ready.then(measure);
  new ResizeObserver(measure).observe(hero);
  const navigation = performance.getEntriesByType('navigation')[0];
  const internalArrival = document.referrer.startsWith(location.origin + '/') && navigation?.type !== 'reload';
  const shouldPlayIntro = !reducedMotion.matches && !location.hash && !internalArrival;
  if (shouldPlayIntro) {
    hero.classList.add('intro-frame');
    measure();
    introTimer = setTimeout(finishIntro, 4900);
    reducedMotion.addEventListener('change', event => { if (event.matches) finishIntro(); });
  }
}

const gallery = document.querySelector('.wall');
if (gallery) {
  const control = document.querySelector('[data-motion]');
  let paused = reducedMotion.matches;
  let visible = false;
  let dragStart;
  let previousTime = 0;
  let scrollPosition = 0;
  let frame;

  function tick(time) {
    if (paused || !visible) {
      previousTime = 0;
      frame = undefined;
      return;
    }
    if (previousTime && !dragStart && !gallery.matches(':hover, :focus-within')) {
      const width = gallery.querySelector('.wall-group').offsetWidth + 10;
      scrollPosition = (scrollPosition + Math.min(time - previousTime, 40) * .050) % width;
      gallery.scrollLeft = scrollPosition;
    }
    previousTime = time;
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    control.setAttribute('aria-pressed', String(paused));
    document.querySelector('.home-main').classList.toggle('motion-paused', paused);
    control.textContent = paused ? '▶  Play motion' : 'Ⅱ  Pause motion';
    if (!frame && !paused && visible) frame = requestAnimationFrame(tick);
  }

  reducedMotion.addEventListener('change', event => {
    paused = event.matches;
    updateMotion();
  });
  control.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    control.classList.toggle('motion-visible', visible);
    updateMotion();
  }).observe(gallery);
  gallery.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragStart = { x: event.clientX, left: gallery.scrollLeft };
    gallery.setPointerCapture(event.pointerId);
    gallery.classList.add('dragging');
  });
  gallery.addEventListener('pointermove', event => {
    if (dragStart) gallery.scrollLeft = dragStart.left + dragStart.x - event.clientX;
  });
  gallery.addEventListener('lostpointercapture', () => {
    dragStart = undefined;
    gallery.classList.remove('dragging');
    scrollPosition = gallery.scrollLeft;
  });
  gallery.addEventListener('scroll', () => {
    if (paused || gallery.matches(':hover, :focus-within')) scrollPosition = gallery.scrollLeft;
  }, { passive: true });
  updateMotion();
}

const workVideos = document.querySelectorAll('.project video');
if (workVideos.length) {
  const playback = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.isIntersecting && !reducedMotion.matches && !video.closest('.project').hasAttribute('data-paused')) {
        video.play().catch(() => {});
      } else video.pause();
    }
  }, { threshold: .3 });
  workVideos.forEach(video => playback.observe(video));
}

document.querySelectorAll('.scene-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const project = button.closest('.project');
    const paused = project.toggleAttribute('data-paused');
    const video = project.querySelector('video');
    if (video) {
      if (paused) video.pause();
      else video.play().catch(() => {});
    }
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Play preview motion' : 'Pause preview motion');
    button.textContent = paused ? '▶' : 'Ⅱ';
  });
});

document.querySelectorAll('[data-lock]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('input').value = '';
    form.querySelector('.lock-message').textContent = 'Only the public preview is available in this recreation.';
  });
});

const demo = document.querySelector('[data-demo]');
if (demo) {
  const log = demo.querySelector('.demo-log');
  const form = demo.querySelector('form');
  const input = form.querySelector('input');
  const send = form.querySelector('button');
  const reopen = demo.querySelector('.demo-reopen');
  const initialContent = log.innerHTML;
  const services = ['Free Consultation', 'Hair System Service', 'Hair System Service + Color'];
  let stage = 'menu';

  function message(text, outgoing = false) {
    const bubble = document.createElement('p');
    bubble.className = outgoing ? 'bubble outgoing' : 'bubble';
    bubble.textContent = text;
    log.append(bubble);
    log.scrollTop = log.scrollHeight;
  }

  function choices(labels) {
    const row = document.createElement('div');
    row.className = 'demo-choices';
    for (const label of labels) {
      const button = document.createElement('button');
      button.textContent = label;
      row.append(button);
    }
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }

  function reply(text) {
    const normalized = text.toLowerCase();
    log.querySelectorAll('.demo-choices').forEach(row => row.remove());
    message(text, true);
    if (normalized === 'start over') {
      stage = 'menu';
      log.innerHTML = initialContent;
    } else if (stage === 'code') {
      if (normalized === '482916') {
        stage = 'menu';
        message('Demo code accepted. There are no appointments for this sample account.');
        choices(['Book appointment','Start over']);
      } else {
        message('Enter the on-screen demo code: 482916.');
        choices(['Start over']);
      }
    } else if (normalized.includes('my bookings') || normalized === 'log in') {
      stage = 'code';
      message('Enter the sample verification code 482916. No email is needed for this demo.');
      choices(['Start over']);
    } else if (normalized === 'book appointment' || normalized.includes('services') || normalized === 'book a visit') {
      stage = 'service';
      message('Choose a service to see the booking flow.');
      choices(services);
    } else if (services.includes(text)) {
      stage = 'time';
      message('Choose a sample time for ' + text + '.');
      choices(['10:30 AM','1:00 PM','3:30 PM','Start over']);
    } else if (stage === 'time' && /^(10:30 AM|1:00 PM|3:30 PM)$/.test(text)) {
      stage = 'review';
      message('Sample appointment time: ' + text + '. Review your selection before continuing.');
      choices(['Confirm demo booking','Start over']);
    } else if (stage === 'review' && normalized === 'confirm demo booking') {
      stage = 'menu';
      message('You completed the sample flow. No appointment was created.');
      choices(['Start over']);
    } else if (normalized.includes('location') || normalized.includes('hours') || normalized.includes('contact')) {
      message('Hair System Salons is in Huntington Beach, California. For current hours and contact information, visit hairsystemsalons.com.');
      choices(['Book appointment','Start over']);
    } else {
      message('A stylist can help with questions about choosing or wearing a hair system. Try a free consultation in the sample booking flow.');
      choices(['Book appointment','Our services','Start over']);
    }
  }

  log.addEventListener('click', event => {
    if (event.target.matches('button')) reply(event.target.textContent.trim());
  });
  input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value.trim()) reply(input.value.trim());
    input.value = '';
    send.disabled = true;
  });
  demo.querySelector('[data-demo-login]').addEventListener('click', () => reply('Log in'));
  demo.querySelector('[data-demo-close]').addEventListener('click', () => {
    demo.classList.add('closed');
    reopen.hidden = false;
    reopen.focus();
  });
  reopen.addEventListener('click', () => {
    demo.classList.remove('closed');
    reopen.hidden = true;
    input.focus();
  });
}

document.querySelectorAll('[data-concept]').forEach(prototype => {
  const steps = [...prototype.querySelectorAll('[data-concept-step]')];
  const panels = [...prototype.querySelectorAll('[data-concept-panel]')];
  const prev = prototype.querySelector('[data-concept-prev]');
  const next = prototype.querySelector('[data-concept-next]');
  let current = 0;

  function show(index) {
    current = index;
    steps.forEach((button, step) => button.setAttribute('aria-pressed', String(step === current)));
    panels.forEach((panel, step) => { panel.hidden = step !== current; });
    prev.disabled = current === 0;
    next.textContent = current === steps.length - 1 ? 'Restart' : 'Next →';
  }

  steps.forEach((button, index) => button.addEventListener('click', () => show(index)));
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show((current + 1) % steps.length));
  prototype.querySelector('[data-threshold]')?.addEventListener('change', event => {
    const years = Number(event.target.value);
    const count = {2:128,3:106,5:72}[years];
    prototype.querySelector('[data-impact]').textContent = `${years} years required · ${count} sample applicants eligible.`;
  });
});

const lorem = document.querySelector('[data-lorem]');
if (lorem) {
  const launch = lorem.querySelector('.lorem-launch');
  const dialog = lorem.querySelector('.lorem-dialog');
  const form = dialog.querySelector('form');
  const input = form.querySelector('input');
  const history = dialog.querySelector('.lorem-history');
  const speak = dialog.querySelector('[data-speak]');
  speak.hidden = !('speechSynthesis' in window);

  function respond(question) {
    const text = question.toLowerCase();
    let answer = 'I can answer sample questions about this portfolio. Ask about work, tools, or experience.';
    if (/work|built|project|case stud/.test(text)) {
      answer = 'The portfolio includes an iOS booking app and an AI booking assistant for Hair System Salons, plus enterprise design work. Browse the Work page for the case studies.';
    } else if (/tools|code|software/.test(text)) {
      answer = 'The About page lists Figma, React, HTML and CSS, prototyping, research and design systems.';
    } else if (/experience|education|background/.test(text)) {
      answer = 'Saurabh studied human-computer interaction at DePaul and has worked in product design across healthcare, enterprise software and e-commerce.';
    } else if (/this|lorem|voice/.test(text)) {
      answer = 'This is an independent recreation with local responses. The original Lorem is a live conversational portfolio.';
    }
    for (const value of [question, answer]) {
      const line = document.createElement('p');
      line.textContent = value;
      history.append(line);
    }
    history.scrollTop = history.scrollHeight;
    if (speak.getAttribute('aria-pressed') === 'true') {
      speechSynthesis.cancel();
      speechSynthesis.speak(new SpeechSynthesisUtterance(answer));
    }
  }

  launch.querySelector('button').addEventListener('click', () => {
    launch.hidden = true;
    dialog.hidden = false;
    input.focus();
  });
  dialog.querySelector('[data-stop-lorem]').addEventListener('click', () => {
    window.speechSynthesis?.cancel();
    dialog.hidden = true;
    launch.hidden = false;
    launch.querySelector('button').focus();
  });
  speak.addEventListener('click', () => {
    const enabled = speak.getAttribute('aria-pressed') !== 'true';
    speak.setAttribute('aria-pressed', String(enabled));
    speak.textContent = enabled ? 'Mute replies' : 'Read replies aloud';
    if (!enabled) speechSynthesis.cancel();
  });
  dialog.querySelectorAll('.demo-choices button').forEach(button => button.addEventListener('click', () => respond(button.textContent)));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value.trim()) respond(input.value.trim());
    input.value = '';
  });
}

const studyMotion = document.querySelector('[data-study-motion]');
if (studyMotion) {
  studyMotion.addEventListener('click', () => {
    const paused = studyMotion.previousElementSibling.toggleAttribute('data-paused');
    studyMotion.setAttribute('aria-pressed', String(paused));
    studyMotion.textContent = paused ? '▶ Play motion' : 'Ⅱ Pause motion';
  });
}

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting-for-viewport');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -32px' });
  document.querySelectorAll('.about-page section, .study-section .study-art').forEach(section => {
    if (section.getBoundingClientRect().top <= innerHeight) return;
    section.classList.add('waiting-for-viewport');
    reveal.observe(section);
  });
}

if (hero && 'IntersectionObserver' in window) {
  const scenes = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('scene-visible', entry.isIntersecting);
      if (entry.isIntersecting) entry.target.classList.remove('waiting-for-viewport');
    }
  }, { threshold: .15 });

  document.querySelectorAll('.skill, .testimonials figure, .home-main .contact > *').forEach(element => {
    if (!reducedMotion.matches && !element.matches('.skill')) {
      element.classList.add('waiting-for-viewport');
    }
    scenes.observe(element);
  });
}

const wordmark = document.querySelector('.footer-wordmark');
if (wordmark) {
  const letters = [...wordmark.children];
  const footer = wordmark.closest('footer');
  const contact = document.querySelector('.home-main .contact');
  const sizes = letters.map(() => 1);
  let glyphs = [];
  let radius = 1;
  let pointer = null;
  let frame = 0;
  let lastTime = 0;

  function paint() {
    let anchorShift = 0;
    let runningShift = 0;
    glyphs.forEach(({ left, width }, index) => {
      const stretch = width * (sizes[index] - 1);
      if (pointer !== null) anchorShift += stretch * Math.max(0, Math.min(1, (pointer - left) / width));
    });
    glyphs.forEach(({ width }, index) => {
      letters[index].style.transform = `translateX(${(runningShift - anchorShift).toFixed(2)}px) scale(${sizes[index].toFixed(4)})`;
      runningShift += width * (sizes[index] - 1);
    });
  }

  function animate(time) {
    const weight = 1 - Math.exp(-Math.min(time - lastTime || 16, 64) / 90);
    lastTime = time;
    let moving = false;
    glyphs.forEach(({ left, width }, index) => {
      const distance = pointer === null ? Infinity : Math.abs(left + width / 2 - pointer);
      const goal = distance < radius ? 1 + .42 * (.5 + .5 * Math.cos(Math.PI * distance / radius)) : 1;
      const remaining = goal - sizes[index];
      sizes[index] = Math.abs(remaining) < .0005 ? goal : sizes[index] + remaining * weight;
      moving ||= sizes[index] !== goal;
    });
    paint();
    frame = moving ? requestAnimationFrame(animate) : 0;
  }

  function updatePointer(value) {
    pointer = value;
    if (frame || reducedMotion.matches) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(animate);
  }

  function measureWordmark() {
    for (const letter of letters) letter.style.transform = '';
    glyphs = letters.map(letter => ({ left: letter.getBoundingClientRect().left, width: letter.offsetWidth }));
    radius = 1.15 * parseFloat(getComputedStyle(wordmark).fontSize);
    paint();
  }

  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const rect = wordmark.getBoundingClientRect();
    const overWordmark = event.clientY >= rect.top - 40 && event.clientY <= rect.bottom;
    updatePointer(overWordmark && event.clientY >= contact.getBoundingClientRect().bottom ? event.clientX : null);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => updatePointer(null));
  window.addEventListener('scroll', () => { if (pointer !== null) updatePointer(null); }, { passive: true });
  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    cancelAnimationFrame(frame);
    frame = 0;
    pointer = null;
    sizes.fill(1);
    for (const letter of letters) letter.style.transform = '';
  });
  new ResizeObserver(measureWordmark).observe(footer);
  document.fonts.ready.then(measureWordmark);
}
