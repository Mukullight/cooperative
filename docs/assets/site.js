// mobile menu
(() => {
  const btn = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
})();

// home: search over every row in the table. Rows marked data-extra only show up in results.
(() => {
  const input = document.getElementById('find');
  if (!input) return;
  const list = document.getElementById('find-rows');
  const title = document.getElementById('find-title');
  const none = document.getElementById('find-none');
  const rows = [...list.children].map(el => ({ el, text: [...el.querySelectorAll('span, h3, p')].map(x => x.textContent).join(' ').toLowerCase() }));
  const run = () => {
    // each word matches from the start of a word, and a plural finds its singular
    const terms = input.value.toLowerCase().split(/\s+/).filter(Boolean)
      .map(t => (t.length > 3 ? t.replace(/s$/, '') : t).replace(/[^\w\s]/g, '\\$&'))
      .map(t => new RegExp(`(^|[^a-z0-9])${t}`));
    let n = 0;
    rows.forEach(r => {
      const hit = terms.length > 0 && terms.every(t => t.test(r.text));
      r.el.classList.toggle('hit', hit);
      if (hit) n++;
    });
    list.classList.toggle('searching', terms.length > 0);
    none.hidden = !terms.length || n > 0;
    title.textContent = terms.length ? `${n} ${n === 1 ? 'result' : 'results'}` : title.dataset.default;
  };
  input.addEventListener('input', run);
  input.form.addEventListener('submit', e => e.preventDefault());
  input.form.addEventListener('reset', () => setTimeout(() => { run(); input.focus(); }));
  run();
})();

// home: the RAG engine diagram. A packet rides the arrows once when the diagram
// comes into view (a document into the index, then a query out to an answer);
// hovering a stage or a note traces it.
(() => {
  const fig = document.querySelector('.rag');
  if (!fig) return;
  const svg = fig.querySelector('svg');
  const notes = [...document.querySelectorAll('.rag-notes li')];
  const stages = [...svg.querySelectorAll('.st')];
  const route = JSON.parse(svg.dataset.route);
  const pkt = svg.querySelector('.pkt');
  const stage = k => svg.querySelector(`.st[data-node="${k}"]`);
  const timers = [];
  const later = (ms, f) => timers.push(setTimeout(f, ms));
  const place = s => { pkt.style.transform = `translate(${s.x}px, ${s.y}px)`; };
  const jump = s => {
    pkt.style.transition = 'none'; place(s); pkt.dataset.form = s.form;
    pkt.getBoundingClientRect();
    pkt.style.transition = '';
  };
  const unlight = () => svg.querySelectorAll('.flow.on').forEach(e => e.classList.remove('on'));

  const reset = () => {
    timers.splice(0).forEach(clearTimeout);
    fig.classList.add('run');
    svg.querySelectorAll('.in, .past, .now, .live, .on').forEach(el => el.classList.remove('in', 'past', 'now', 'live', 'on'));
    jump(route[0]);
  };
  const play = () => {
    reset();
    let t = 80;
    route.forEach((s, i) => {
      const g = s.node && stage(s.node);
      const start = t;
      if (i === 0) later(start, () => pkt.classList.add('live'));
      else if (s.jump) {
        later(start, () => { unlight(); pkt.classList.remove('live'); });
        later(start + 280, () => { jump(s); pkt.classList.add('live'); });
      } else {
        later(start, () => {
          unlight();
          pkt.dataset.form = s.form;
          if (s.e) svg.querySelector(`.flow[data-e="${s.e}"]`).classList.add('on');
          place(s);
        });
      }
      const arrive = start + (i === 0 || s.jump ? 280 : 500);
      if (g) later(arrive, () => { g.classList.remove('past'); g.classList.add('now'); });
      if (s.show) later(arrive + 120, () => svg.querySelectorAll(`[data-at="${s.show}"]`).forEach(el => el.classList.add('in')));
      t += s.ms || 760;
      if (g) later(t - 40, () => { g.classList.remove('now'); g.classList.add('past'); });
    });
    later(t, () => { unlight(); pkt.classList.remove('live'); });
    later(t + 300, () => fig.classList.remove('run'));
  };

  // hover: a stage lights its note, a note lights its stages
  const trace = k => {
    const on = k != null;
    fig.classList.toggle('trace', on);
    notes[0].parentElement.classList.toggle('trace', on);
    stages.forEach(g => g.classList.toggle('lit', g.dataset.note === k));
    notes.forEach(li => li.classList.toggle('lit', li.dataset.note === k));
  };
  [...stages, ...notes].forEach(el => {
    el.addEventListener('mouseenter', () => trace(el.dataset.note));
    el.addEventListener('mouseleave', () => trace(null));
  });

  const replay = fig.querySelector('.rag-replay');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { replay.hidden = true; return; }
  replay.addEventListener('click', play);
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(en => { if (en[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: .35 });
  io.observe(svg);
})();

// home: the training and architecture drawings play once when they come into view
(() => {
  const figs = document.querySelectorAll('.build');
  if (!figs.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.replace('wait', 'play');
    io.unobserve(en.target);
  }), { threshold: .4 });
  figs.forEach(f => { f.classList.add('wait'); io.observe(f); });
})();
