const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];

// Keep the choice in the URL so a regular visit always starts without résumé links.
if (new URLSearchParams(location.search).get('resume') === '1') {
  for (const template of all('template[data-resume]')) template.replaceWith(template.content);
  for (const link of document.links) {
    if (link.getAttribute('href').startsWith('#')) continue;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !url.pathname.endsWith('.html')) continue;
    url.searchParams.set('resume', '1');
    link.href = url.href;
  }
}

const reduced = matchMedia('(prefers-reduced-motion:reduce)'),
  fine = matchMedia('(hover:hover) and (pointer:fine)');
const menu = $('#menu'),
  toggle = $('#toggle');
toggle.onclick = () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
};
menu.onclick = (e) => {
  if (e.target !== menu || e.clientX < menu.getBoundingClientRect().left) menu.close();
};
menu.onclose = () => toggle.setAttribute('aria-expanded', 'false');
const preview = $('#preview'),
  track = preview.firstElementChild,
  rows = all('.project');
let active = null,
  px = 0,
  py = 0,
  fx = 0,
  fy = 0,
  frame;
function follow() {
  const speed = reduced.matches ? 1 : 0.23;
  fx += (px - fx) * speed;
  fy += (py - fy) * speed;
  preview.style.translate = fx + 'px ' + fy + 'px';
  frame = Math.abs(fx - px) + Math.abs(fy - py) > 0.25 ? requestAnimationFrame(follow) : 0;
}
function hide() {
  active = null;
  preview.classList.remove('live');
}
function point(x, y) {
  const half = preview.offsetWidth / 2;
  px = Math.min(innerWidth - half - 8, Math.max(x, half + 8));
  py = Math.min(innerHeight - half - 8, Math.max(y, half + 8));
  if (!active) {
    fx = px;
    fy = py;
  }
  if (!frame) follow();
}
rows.forEach((row, i) => {
  const tile = row.querySelector('.tile').cloneNode(true);
  tile.style.background = row.style.getPropertyValue('--tint');
  track.append(tile);
  row.addEventListener('pointermove', (e) => {
    if (!fine.matches || innerWidth < 800 || row.closest('.grid') || e.pointerType === 'touch')
      return;
    point(e.clientX, e.clientY);
    if (active === row) return;
    track.style.transition = active ? '' : 'none';
    track.style.transform = 'translateY(-' + i * 100 + '%)';
    active = row;
    preview.classList.add('live');
  });
  row.onpointerleave = (e) => {
    if (!e.relatedTarget?.closest?.('.project')) hide();
  };
  row.onclick = hide;
});
window.addEventListener('blur', hide);
document.addEventListener('pointermove', (e) => {
  if (active && !e.target.closest('.project')) hide();
});
const stage = $('#projects');
const filters = all('.filters button:not(.layout)'),
  layout = $('.layout');
if (layout) {
  function applyView(group, grid) {
    hide();
    stage.classList.toggle('grid', grid);
    layout.textContent = grid ? 'List view' : 'Grid view';
    layout.setAttribute('aria-pressed', grid);
    filters.forEach((b) => b.setAttribute('aria-pressed', b.textContent === group));
    rows.forEach((row) => (row.hidden = group !== 'All' && row.dataset.group !== group));
  }
  const saved = history.state?.portfolio;
  if (saved && filters.some((b) => b.textContent === saved.group))
    applyView(saved.group, saved.grid);
  for (const button of [...filters, layout])
    button.onclick = () => {
      const group =
        button === layout
          ? filters.find((b) => b.getAttribute('aria-pressed') === 'true').textContent
          : button.textContent;
      const grid = stage.classList.contains('grid') !== (button === layout);
      applyView(group, grid);
      history.replaceState({ ...history.state, portfolio: { group, grid } }, '');
      if (!reduced.matches)
        rows
          .filter((r) => !r.hidden)
          .forEach((row, i) =>
            row.animate(
              [
                { opacity: 0, translate: '0 20px' },
                { opacity: 1, translate: '0 0' },
              ],
              { duration: 350, delay: i * 25, fill: 'backwards' },
            ),
          );
    };
}
const zoom = $('#zoom');
all('.enlarge').forEach(
  (btn) =>
    (btn.onclick = () => {
      const img = btn.firstElementChild;
      zoom.querySelector('img')?.remove();
      zoom.append(img.cloneNode());
      zoom.showModal();
    }),
);
zoom.onclick = () => zoom.close();
const clock = $('time');
function tick() {
  clock.textContent = new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
  });
}
if (clock) {
  tick();
  setInterval(tick, 10000);
}
if ($('form')) {
  $('.copy').onclick = async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText($('.email').textContent);
      btn.textContent = 'Email copied';
    } catch {
      window.getSelection().selectAllChildren($('.email'));
      btn.textContent = 'Email selected';
    }
  };
  $('form').onsubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    location.href =
      'mailto:rahulxdadwal@gmail.com?subject=' +
      encodeURIComponent(f.subject) +
      '&body=' +
      encodeURIComponent(f.message + '\n\n' + f.person + '\n' + f.email);
  };
}
const intro = $('.home .portrait .lead');
if (intro)
  intro.innerHTML = intro.textContent
    .split(' ')
    .map((w) => '<span>' + w + '</span>')
    .join(' ');
const words = all('.home .portrait .lead span');
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    }),
  { rootMargin: '0px 0px 2% 0px' },
);
all('article,.bio,.statement,.steps,.profile section h2,.case h2,.case .enlarge').forEach(
  (el) => {
    el.classList.add('reveal');
    observer.observe(el);
  },
);
const clamp = (v) => Math.max(0, Math.min(1, v));
const art = $('.sculpture'),
  nameRail = $('header h1'),
  gallery = $('.gallery'),
  footer = $('footer'),
  showcase = $('.showcase'),
  meter = $('#meter');
let last = 0,
  scheduled = false;
function render() {
  scheduled = false;
  const y = Math.max(0, scrollY),
    h = innerHeight;
  toggle.disabled = y <= h * 0.48;
  toggle.classList.toggle('show', !toggle.disabled);
  if (active && last !== y) {
    const next = document.elementFromPoint(px, py)?.closest('.project');
    if (!next) hide();
    else if (next !== active) {
      track.style.transition = '';
      track.style.transform = 'translateY(-' + rows.indexOf(next) * 100 + '%)';
      active = next;
    }
  }
  last = y;
  meter.style.transform =
    'scaleX(' + clamp(y / Math.max(1, document.documentElement.scrollHeight - h)) + ')';
  if (reduced.matches) return;
  if (art) {
    const progress = clamp(y / h);
    art.style.translate = '0 ' + progress * 24 + 'svh';
    art.style.rotate = progress * 26 + 'deg';
    nameRail.style.translate = -progress * 42 + 'vw 0';

    const t = clamp((h - intro.getBoundingClientRect().top) / (h * 0.48));
    words.forEach((w, i) => (w.style.opacity = 0.2 + 0.8 * clamp(t * words.length - i)));
    const rect = gallery.getBoundingClientRect();
    if (rect.top < h && rect.bottom > 0) {
      const f = clamp((h - rect.top) / (h + rect.height));
      [...gallery.children].forEach(
        (el, i) =>
          (el.style.translate =
            -(i ? 1 - f : f) * Math.max(0, el.offsetWidth - innerWidth) + 'px 0'),
      );
    }
  }
  if (showcase) {
    const rect = showcase.getBoundingClientRect();
    showcase.querySelector('img').style.transform =
      'translateY(' + ((rect.top + rect.height / 2 - h / 2) / h) * 9 + '%)';
  }
  if (footer) {
    const progress = clamp(
      (h - footer.getBoundingClientRect().top) / Math.min(h, footer.offsetHeight),
    );
    footer.style.setProperty('--lift', -14 * (1 - progress) + 'vh');
    footer.style.setProperty('--arc', 7 * (1 - progress) + 'vw');
  }
}
function queue() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(render);
  }
}
['scroll', 'resize', 'load', 'pageshow'].forEach((event) =>
  window.addEventListener(event, queue, { passive: true }),
);
reduced.addEventListener('change', () => {
  if (reduced.matches) {
    hide();
    all('.circle,nav a,.sculpture,header h1,.strip').forEach((el) =>
      el.style.removeProperty('translate'),
    );
    art?.style.removeProperty('rotate');
    words.forEach((w) => w.style.removeProperty('opacity'));
    showcase?.querySelector('img').style.removeProperty('transform');
    footer?.style.removeProperty('--lift');
    footer?.style.removeProperty('--arc');
  }
  render();
});
render();
all('.circle,nav a').forEach((el) => {
  el.onpointermove = (e) => {
    if (!fine.matches || reduced.matches) return;
    const r = el.getBoundingClientRect();
    el.style.translate =
      (e.clientX - r.left - r.width / 2) * 0.22 +
      'px ' +
      (e.clientY - r.top - r.height / 2) * 0.25 +
      'px';
  };
  el.onpointerleave = () => (el.style.translate = '');
});
all('.steps button').forEach(
  (button) =>
    (button.onclick = () => {
      all('.steps button').forEach((b) => b.setAttribute('aria-pressed', b === button));
      const note = $('.note');
      note.textContent = button.dataset.note;
      if (!reduced.matches)
        note.animate(
          [
            { opacity: 0, translate: '0 10px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 280 },
        );
    }),
);

// A torus knot traced by rings. The projection responds to pointer position.
function drawKnot(canvas) {
  const ctx = canvas.getContext('2d');
  let spin = 0,
    tilt = 0,
    aim = 0,
    raf,
    previous = 0;
  function paint() {
    ctx.clearRect(0, 0, 600, 600);
    const points = [];
    for (let j = 0; j < 224; j++) {
      const t = (j * Math.PI) / 112;
      const a = 2 * t + spin,
        r = 139 + 59 * Math.cos(3 * t);
      const x = r * Math.cos(a),
        y = r * Math.sin(a),
        z = 77 * Math.sin(3 * t);
      const v = tilt + 0.43;
      points.push([
        300 + x,
        300 + y * Math.cos(v) - z * Math.sin(v),
        z * Math.cos(v) + y * Math.sin(v),
      ]);
    }
    points
      .map(([x, y, z], i) => {
        const next = points[(i + 1) % points.length];
        const dx = next[0] - x,
          dy = next[1] - y,
          dz = next[2] - z;
        return { x, y, z, angle: Math.atan2(dy, dx), width: Math.abs(dz) / Math.hypot(dx, dy, dz) };
      })
      .sort((a, b) => a.z - b.z)
      .forEach(({ x, y, z, angle, width }) => {
        ctx.beginPath();
        ctx.ellipse(x, y, 62 * width, 62, angle, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244,245,255,.14)';
        ctx.fill();
        ctx.strokeStyle = 'hsl(235,85%,' + (58 - z * 0.102) + '%)';
        ctx.lineWidth = 2.1;
        ctx.stroke();
      });
  }
  function frame(now) {
    if (now - previous > 32) {
      spin += 0.004;
      tilt += (aim - tilt) * 0.09;
      paint();
      previous = now;
    }
    raf = requestAnimationFrame(frame);
  }
  canvas.width = canvas.height = 600;
  paint();
  canvas.onpointermove = (e) => {
    aim = (e.offsetY / canvas.clientHeight - 0.5) * 1.8;
  };
  canvas.onpointerleave = () => (aim = 0);
  let visible = false;
  function sync() {
    cancelAnimationFrame(raf);
    if (visible && !reduced.matches) raf = requestAnimationFrame(frame);
  }
  reduced.addEventListener('change', sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
}
if ($('#knot')) drawKnot($('#knot'));
