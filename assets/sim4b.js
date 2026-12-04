/* Séance 4, démonstrations animées : des objets qui se déplacent (jetons, barres) au lieu de cases qui clignotent.
   Dépend de sim.js, sim2.js, sim3.js, sim4.js. Remplace les démonstrations de sim4.js (même nom, mêmes options). */
(function () {
  var S0 = window.Sim, h = S0.h, stepper = S0.stepper, codeBlock = S0.codeBlock, btn = S0.btn, clearOn = S0.clearOn;
  function $(s) { return typeof s === 'string' ? document.querySelector(s) : s; }

  var css = document.createElement('style');
  css.textContent = [
    '.sc4w{width:100%;position:relative}',
    '.sc4{position:absolute;left:0;top:0;transform-origin:0 0}',
    '.tk{position:absolute;left:0;top:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:700 26px var(--mono);color:var(--head);background:var(--surface);border:3px solid var(--head);border-radius:12px;white-space:nowrap;transition:transform .7s cubic-bezier(.3,.7,.2,1),opacity .45s,background .4s,border-color .4s,color .4s,width .6s,height .6s}',
    '.tk.a{border-color:var(--blue);background:var(--accent-soft)}',
    '.tk.g{border-color:var(--ok);background:var(--ok-soft);color:var(--ok)}',
    '.tk.o{border-color:var(--warn);background:var(--warn-soft)}',
    '.tk.r{border-color:var(--bad);background:var(--bad-soft);color:var(--bad)}',
    '.tk.hl{box-shadow:0 0 0 6px var(--accent-soft)}',
    '.tk.sm{font-size:21px}',
    '.tk.dim{opacity:.28}',
    '.tk.m{border-style:dashed;border-color:var(--line);background:transparent;color:var(--muted)}',
    '.tk.lab{border:0;background:none;font:600 22px var(--font);color:var(--muted);justify-content:flex-start}',
    '.tk.lab.c{justify-content:center;font:500 20px var(--mono)}',
    '.tk.cap{border:0;background:var(--panel);border-radius:12px;font:600 24px var(--font);color:var(--head);padding:0 14px;gap:.3em}',
    '.tk.cap.o{background:var(--warn-soft)}.tk.cap.g{background:var(--ok-soft);color:var(--ok)}.tk.cap.r{background:var(--bad-soft);color:var(--bad)}',
    '.tk.frame{background:none;border:3px dashed var(--line);border-radius:16px;z-index:0}',
    '.tk.frame.a{border-style:solid;border-color:var(--blue);background:rgba(61,134,199,.07)}',
    '.tk.frame.g{border-style:solid;border-color:var(--ok);background:var(--ok-soft)}',
    '.tk.frame.o{border-style:solid;border-color:var(--warn);background:rgba(224,150,30,.08)}',
    '.tk.frame.m{opacity:.45}',
    '.tk.band{background:rgba(61,134,199,.10);border:0;border-radius:10px}',
    '.tk.band.o{background:rgba(224,150,30,.16)}',
    '.tk.glyph{border:0;background:none;color:var(--muted);font:700 26px var(--mono)}',
    '.tk.glyph.nul{font:600 20px var(--mono)}',
    '.tk.ixc{background:var(--panel);border-color:var(--line);color:var(--muted);font-size:24px}',
    '.tk.ixc.a{border-color:var(--blue);color:var(--head);background:var(--accent-soft)}',
    '.tk.badge{border-radius:99px;background:var(--accent);border-color:var(--accent);color:#fff;font:800 18px var(--mono)}',
    '.tk.ptr{border:0;background:none;color:var(--accent);font:800 22px var(--mono);flex-direction:column;line-height:1.1}',
    '.tk.flo{justify-content:space-between;padding:0 8px;gap:8px;font-size:21px}',
    '.tk.flo span{background:var(--surface);border:2px solid var(--blue);border-radius:8px;padding:2px 8px}',
    '.tk.bar{align-items:flex-start;padding-top:6px;border-radius:10px 10px 4px 4px;background:var(--accent-soft);border-color:var(--blue)}',
    '.tk.bar.g{background:var(--ok-soft);border-color:var(--ok)}',
    '.tk.bar.o{background:var(--warn-soft);border-color:var(--warn);color:var(--head)}',
    '.tk.bar.n{background:var(--panel);border-color:var(--line);color:var(--head)}',
    '.tk.hline{border:0;border-top:4px dashed var(--warn);background:none;border-radius:0;z-index:1}',
    '.tk.vline{border:0;border-left:4px dashed var(--ok);background:none;border-radius:0;z-index:1}',
    '.sc4leg{display:flex;gap:22px;flex-wrap:wrap;margin:6px 0 2px;font:600 21px var(--font);color:var(--muted)}',
    '.sc4leg span{display:inline-flex;align-items:center;gap:8px}',
    '.sc4leg i{display:inline-block;width:24px;height:24px;border-radius:7px;border:3px solid var(--head);background:var(--surface)}',
    '.sc4leg i.a{border-color:var(--blue);background:var(--accent-soft)}.sc4leg i.g{border-color:var(--ok);background:var(--ok-soft)}.sc4leg i.o{border-color:var(--warn);background:var(--warn-soft)}.sc4leg i.r{border-color:var(--bad);background:var(--bad-soft)}.sc4leg i.m{border-style:dashed;border-color:var(--line);background:none}',
    '.sim.s4 .cap4{font-size:24px;line-height:1.32;min-height:64px;margin-top:6px;color:var(--fg)}',
    '.sim.s4 .cap4 b{color:var(--head)}',
    '.sim.s4 .t3-row{min-height:44px;gap:8px}.sim.s4 .t3-box{font-size:22px;padding:0 10px}.sim.s4 .t3-row .lab{min-width:120px;font-size:22px}',
    '.sim.s4 .ops{font-size:28px}.sim.s4 .ops small{font-size:22px}',
    '.fn4 .tiles{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start;margin:8px 0}',
    '.fn4 .tile{display:flex;flex-direction:column;align-items:center;animation:fn4in .5s ease-out both}',
    '.fn4 .tile b{font:700 40px var(--mono);color:var(--head);background:var(--surface);border:3px solid var(--head);border-radius:12px;width:62px;height:62px;display:grid;place-items:center}',
    '.fn4 .tile em{font:600 26px var(--mono);font-style:normal;color:var(--accent);margin-top:6px}',
    '.fn4 .pl{align-self:center;font:700 34px var(--mono);color:var(--muted);margin:0 -2px}',
    '.fn4 .res{font:700 34px var(--mono);color:var(--head);margin:10px 0}',
    '.fn4 .res u{text-decoration:none;color:var(--accent);font-size:44px}',
    '@keyframes fn4in{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}'
  ].join('\n');
  document.head.appendChild(css);

  /* ============ moteur : des jetons repérés par un identifiant, qui glissent d'une position à l'autre ============ */
  function Scene(W, H, maxS) {
    var wrap = h('div', { class: 'sc4w' }), box = h('div', { class: 'sc4', style: 'width:' + W + 'px;height:' + H + 'px' }), nodes = {};
    wrap.appendChild(box);
    function fit() { var cw = wrap.clientWidth; if (!cw) return; var s = Math.min(maxS || 1, cw / W); box.style.transform = 'scale(' + s + ')'; wrap.style.height = Math.round(H * s) + 'px'; }
    if (window.ResizeObserver) new ResizeObserver(fit).observe(wrap);
    window.addEventListener('resize', fit); setTimeout(fit, 0); setTimeout(fit, 400);
    function show(items) {
      var seen = {};
      items.forEach(function (it) {
        seen[it.id] = 1; var el = nodes[it.id], fresh = !el;
        if (!el) { el = nodes[it.id] = h('div', { class: 'tk' }); box.appendChild(el); el.style.opacity = 0; el.style.transform = 'translate(' + it.x + 'px,' + it.y + 'px)'; }
        el.className = 'tk ' + (it.cls || '');
        el.style.width = (it.w || 72) + 'px'; el.style.height = (it.h || 72) + 'px';
        el.style.transform = 'translate(' + it.x + 'px,' + it.y + 'px)';
        el.style.zIndex = it.z != null ? it.z : 2;
        if (el._html !== it.html) { el.innerHTML = it.html == null ? '' : it.html; el._html = it.html; }
        if (fresh) { requestAnimationFrame(function () { requestAnimationFrame(function () { el.style.opacity = ''; }); }); } else el.style.opacity = '';
      });
      Object.keys(nodes).forEach(function (id) { if (!seen[id]) { var e = nodes[id]; delete nodes[id]; e.style.opacity = 0; setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 480); } });
    }
    return { el: wrap, show: show, fit: fit };
  }
  function T(id, text, x, y, cls, w, hh) { return { id: id, html: text == null ? '' : String(text), x: x, y: y, cls: cls || '', w: w || 72, h: hh || 72 }; }
  function legend(rows) { return h('div', { class: 'sc4leg' }, rows.map(function (r) { return h('span', null, h('i', { class: r[0] }), r[1]); })); }
  function boxRow(label, items, o) {
    o = o || {}; var row = h('div', { class: 't3-row' }, h('span', { class: 'lab' }, label));
    if (!items.length) row.appendChild(h('span', { class: 't3-box mt' }, o.empty || '—'));
    items.forEach(function (x, i) { row.appendChild(h('span', { class: 't3-box' + (o.hl === i ? ' hl' : '') }, String(x))); });
    return row;
  }
  /* lecteur : étapes { line, cap, items, vars, stack, ops } */
  function playS(root, cfg) {
    root = $(root); root.classList.add('sim', 's4', 'a4');
    var steps = cfg.steps, cb, codeHold = h('div'), scene = Scene(cfg.W, cfg.H, cfg.noCode ? cfg.maxScale : Math.min(cfg.maxScale || 1, 1)), extra = h('div'), opsEl = h('div', { class: 'ops' }), cap = h('div', { class: 'cap4', style: cfg.capH ? 'min-height:' + cfg.capH + 'px' : '' });
    function setCode(lines) { cb = codeBlock(lines); cb.el.classList.add('sm'); cb.el.style.fontSize = (cfg.codeSize || 21) + 'px'; codeHold.innerHTML = ''; codeHold.appendChild(cb.el); }
    if (!cfg.noCode) setCode(cfg.code);
    function render(k) {
      var st = steps[k]; scene.show(st.items);
      if (cb) cb.lines.forEach(function (l, i) { l.classList.toggle('hl', i === st.line); });
      cap.innerHTML = st.cap || ''; extra.innerHTML = '';
      if (st.vars) extra.appendChild(boxRow(cfg.varsLabel || 'Variables', st.vars, { empty: '—' }));
      if (st.stack) { var sk = st.stack.length > 3 ? ['… +' + (st.stack.length - 3)].concat(st.stack.slice(-3)) : st.stack; extra.appendChild(boxRow((cfg.stackLabel || 'Pile d’appels') + (st.stack.length > 3 ? ' (' + st.stack.length + ')' : ''), sk, { empty: 'vide', hl: sk.length - 1 })); }
      if (st.ops) { opsEl.innerHTML = ''; opsEl.append(String(st.ops[0]), h('small', null, st.ops[1])); } else opsEl.innerHTML = '';
    }
    var sp = stepper(function () { return steps.length; }, render, { delay: cfg.delay || 1700, noSpeed: true });
    var scen = h('div', { class: 'row', style: 'margin-bottom:10px;gap:10px' });
    if (cfg.scenarios) cfg.scenarios.forEach(function (sc, i) {
      var b = btn(sc.label, function () { clearOn(scen); b.classList.add('on'); steps = sc.steps; if (!cfg.noCode) setCode(sc.code || cfg.code); sp.reset(); }, 'sm' + (i === 0 ? ' on' : '')); scen.appendChild(b);
    });
    var right = h('div', { class: 'col', style: 'gap:8px;min-width:0' }, scene.el, h('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap' }, cfg.legend ? legend(cfg.legend) : h('span'), opsEl), extra, cap);
    var body = cfg.noCode ? right : h('div', { class: 'mb-side', style: 'grid-template-columns:' + (cfg.codeW || 640) + 'px minmax(0,1fr)' }, codeHold, right);
    root.append(cfg.scenarios ? scen : '', body, sp.el);
    sp.go(0); setTimeout(function () { scene.fit(); }, 50);
    return { go: sp.go };
  }

  /* ================================================================== HACHAGE : chaînage ================================================================== */
  var M = 7, KEYS = [12, 25, 19, 7, 33, 14];
  var DEF1 = '#define M 7   // taille';
  var CODE_CINS = [DEF1, '', 'void inserer(Cell *table[], int cle) {', '    int i = cle % M;', '    Cell *c = malloc(sizeof(Cell));', '    c->cle = cle;', '    c->suivant = table[i];', '    table[i] = c;', '}'];
  var CODE_CSRCH = [DEF1, '', 'Cell *chercher(Cell *table[], int cle) {', '    Cell *c = table[cle % M];', '    while (c != NULL && c->cle != cle)', '        c = c->suivant;', '    return c;', '}'];
  var CW = 64, CHT = 40, PITCH = 46, ROW0 = 70, CX0 = 74, CSTEP = 96, CWID = 700;
  function cpy(t) { return t.map(function (c) { return c.slice(); }); }
  function chainItems(table, o) {
    o = o || {}; var items = [], r;
    for (r = 0; r < M; r++) {
      var y = ROW0 + r * PITCH, on = o.hlRow === r, dim = o.hlRow != null && !on;
      if (on) items.push({ id: 'band', cls: 'band ' + (o.bandCls || ''), x: 0, y: y - 3, w: CWID, h: CHT + 6, html: '', z: 0 });
      items.push(T('ix' + r, r, 0, y, 'ixc' + (on ? ' a' : ''), 52, CHT));
      table[r].forEach(function (v, p) {
        var x = CX0 + p * CSTEP, cls = ((o.cls && o.cls[v]) || '') + (dim ? ' dim' : '');
        items.push(T('c' + v, v, x, y, cls, CW, CHT));
        items.push({ id: 'a' + v, html: '→', x: x + CW, y: y, w: CSTEP - CW, h: CHT, cls: 'glyph' + (dim ? ' dim' : ''), z: 1 });
      });
      items.push({ id: 'n' + r, html: 'NULL', x: CX0 + table[r].length * CSTEP, y: y, w: 70, h: CHT, cls: 'glyph nul' + (dim ? ' dim' : '') + ((o.nulHl === r) ? ' o' : ''), z: 1 });
    }
    return items.concat(o.extra || []);
  }
  function chainCell(k, cle, suiv, cls) { return { id: 'c' + k, html: '<span>cle = ' + cle + '</span><span>suivant = ' + suiv + '</span>', x: 330, y: 6, w: 360, h: 46, cls: 'a flo ' + (cls || ''), z: 4 }; }
  function chainIns(code) {
    var t = []; for (var q = 0; q < M; q++) t.push([]); var steps = [];
    function S(line, cap, o, vars) { o = o || {}; steps.push({ line: line, cap: cap, items: chainItems(cpy(t), o), vars: code ? vars : undefined }); }
    S(code ? 2 : 0, 'Une table de <b>' + M + ' cases</b>, toutes vides (<b>NULL</b>). Chaque case contiendra une <b>chaîne</b> de clés.', {});
    KEYS.forEach(function (k) {
      var i = k % M, was = t[i].slice(), fm = { id: 'fm', html: '<b>' + k + '</b> mod ' + M + ' = <b>' + i + '</b>', x: 160, y: 6, w: 150, h: 46, cls: 'cap' };
      var param = { id: 'param', html: 'cle = ' + k, x: 0, y: 6, w: 150, h: 46, cls: 'o' }, keyTok = { id: 'c' + k, html: 'clé ' + k, x: 0, y: 6, w: 150, h: 46, cls: 'a', z: 4 };
      if (code) S(2, 'Appel <b>inserer(table, ' + k + ')</b> : le paramètre <b>cle</b> vaut ' + k + '.', { extra: [param] }, ['cle = ' + k]);
      S(code ? 3 : 0 + 1, 'L’adresse de <b>' + k + '</b> est <b>' + k + ' mod ' + M + ' = ' + i + '</b> : on ira dans la <b>case ' + i + '</b>. Les autres cases sont ignorées.', { hlRow: i, extra: code ? [param, fm] : [keyTok, fm] }, ['cle = ' + k, 'i = ' + i]);
      if (code) {
        S(4, '<b>malloc</b> réserve une cellule (en haut à droite). Elle existe, mais ses champs sont encore vides (?).', { hlRow: i, extra: [param, fm, chainCell(k, '?', '?')] }, ['i = ' + i, 'c = nouvelle cellule']);
        S(5, '<b>c->cle = ' + k + '</b> : on range la clé dans la cellule.', { hlRow: i, extra: [param, fm, chainCell(k, k, '?')] }, ['i = ' + i, 'c->cle = ' + k]);
        var cl2 = {}; if (was.length) cl2[was[0]] = 'a';
        S(6, '<b>c->suivant = table[' + i + ']</b> : la cellule pointe vers ' + (was.length ? 'l’ancienne tête de chaîne, <b>' + was[0] + '</b> (en bleu).' : '<b>NULL</b> : la case était vide.'), { hlRow: i, cls: cl2, extra: [param, fm, chainCell(k, k, was.length ? was[0] : 'NULL')] }, ['i = ' + i, 'c->suivant = ' + (was.length ? was[0] : 'NULL')]);
      } else if (was.length) {
        var cl1 = {}; cl1[was[0]] = 'o';
        S(1, '<b>Collision</b> : la case ' + i + ' contient déjà ' + was.join(', ') + '. On ne l’efface pas, on <b>chaîne</b>.', { hlRow: i, bandCls: 'o', cls: cl1, extra: [keyTok, fm] });
      }
      t[i].unshift(k);
      var cg = {}; cg[k] = 'g';
      S(code ? 7 : 2, (code ? '<b>table[' + i + '] = c</b> : ' : '') + '<b>' + k + '</b> devient la <b>tête</b> de la chaîne de la case ' + i + (was.length ? ' ; les autres cellules reculent d’un cran.' : '.'), { hlRow: i, cls: cg }, ['i = ' + i]);
    });
    var longest = Math.max.apply(null, t.map(function (c) { return c.length; }));
    S(code ? 8 : 2, KEYS.length + ' clés dans ' + M + ' cases : <b>α = ' + KEYS.length + ' / ' + M + ' ≈ 0,86</b>. Plus longue chaîne : <b>' + longest + '</b>.', {});
    return { steps: steps, table: t };
  }
  function chainSearch(t, k, code) {
    var steps = [], i = k % M, ch = t[i], cnt = 0;
    function S(line, cap, o, vars) { o = o || {}; o.hlRow = i; steps.push({ line: line, cap: cap, items: chainItems(cpy(t), o), vars: code ? vars : undefined, ops: [cnt, 'comparaisons'] }); }
    var param = { id: 'param', html: 'cle = ' + k, x: 0, y: 6, w: 150, h: 46, cls: 'o' };
    var fm = { id: 'fm', html: '<b>' + k + '</b> mod ' + M + ' = <b>' + i + '</b>', x: 160, y: 6, w: 150, h: 46, cls: 'cap' };
    function badge(p) { return { id: 'bd', html: 'c', x: CX0 + p * CSTEP - 12, y: ROW0 + i * PITCH - 14, w: 26, h: 26, cls: 'badge', z: 6 }; }
    function bubble(txt, cls) { return { id: 'bub', html: txt, x: 330, y: 6, w: 360, h: 46, cls: 'cap ' + (cls || '') }; }
    if (code) { var tmp = steps.length; steps.push({ line: 2, cap: 'Appel <b>chercher(table, ' + k + ')</b> : le paramètre <b>cle</b> vaut ' + k + '.', items: chainItems(cpy(t), { extra: [param] }), vars: ['cle = ' + k], ops: [0, 'comparaisons'] }); }
    S(code ? 3 : 0, 'Adresse : <b>' + k + ' mod ' + M + ' = ' + i + '</b>. On ne regarde <b>que la case ' + i + '</b>' + (ch.length ? ', en partant de sa première cellule (<b>c</b>).' : ' : elle est vide.'), { extra: (code ? [param] : []).concat([fm], ch.length ? [badge(0)] : []) }, ['cle = ' + k, 'c = ' + (ch.length ? ch[0] : 'NULL')]);
    for (var p = 0; p < ch.length; p++) {
      cnt++; var hit = ch[p] === k, c1 = {}; c1[ch[p]] = hit ? 'g' : 'a';
      S(code ? 4 : 1, '<b>' + ch[p] + (hit ? ' = ' : ' ≠ ') + k + ' ?</b> ' + (hit ? 'Oui : <b>trouvé</b>.' : 'Non : ce n’est pas lui.'), { cls: c1, extra: [bubble(ch[p] + (hit ? ' = ' : ' ≠ ') + k + ' ?  ' + (hit ? 'oui !' : 'non'), hit ? 'g' : ''), badge(p)] }, ['cle = ' + k, 'c->cle = ' + ch[p]]);
      if (hit) { S(code ? 6 : 1, '<b>return c</b> : la cellule est renvoyée après <b>' + cnt + '</b> comparaison' + (cnt > 1 ? 's' : '') + '.', { cls: c1, extra: [badge(p)] }, ['résultat = cellule ' + k]); return steps; }
      var c2 = {}; c2[ch[p]] = 'm';
      S(code ? 5 : 1, 'On passe à la cellule suivante' + (p + 1 < ch.length ? ' (<b>' + ch[p + 1] + '</b>).' : ' : c’est <b>NULL</b>, la chaîne est finie.'), { cls: c2, nulHl: p + 1 < ch.length ? null : i, extra: [{ id: 'bd', html: 'c', x: CX0 + (p + 1) * CSTEP - 12, y: ROW0 + i * PITCH - 14, w: 26, h: 26, cls: 'badge', z: 6 }] }, ['cle = ' + k, 'c = ' + (p + 1 < ch.length ? ch[p + 1] : 'NULL')]);
    }
    S(code ? 4 : 1, ch.length ? 'La chaîne est épuisée : <b>' + k + '</b> n’y est pas.' : 'La case est vide : <b>' + k + '</b> n’y est pas.', { nulHl: i, extra: [bubble('NULL : absent', 'o')] }, ['c = NULL']);
    S(code ? 6 : 1, '<b>return c</b> renvoie <b>NULL</b> : absent, après seulement <b>' + cnt + '</b> comparaison' + (cnt > 1 ? 's' : '') + ' (la table contient ' + KEYS.length + ' clés).', { nulHl: i }, ['résultat = NULL']);
    return steps;
  }
  function hashChain(root, o) {
    o = o || {}; var code = !o.noCode, ins = chainIns(code), t = ins.table;
    var sc = [{ label: 'Insérer 12, 25, 19, 7, 33, 14', steps: ins.steps, code: CODE_CINS }, { label: 'Chercher 12 (au fond de la chaîne)', steps: chainSearch(t, 12, code), code: CODE_CSRCH }, { label: 'Chercher 21 (absent)', steps: chainSearch(t, 21, code), code: CODE_CSRCH }, { label: 'Chercher 25', steps: chainSearch(t, 25, code), code: CODE_CSRCH }];
    playS(root, { W: CWID, H: ROW0 + M * PITCH + 4, maxScale: 1.2, steps: sc[0].steps, scenarios: sc, code: sc[0].code, noCode: !code, codeW: 700, legend: [['a', 'clé ou cellule examinée'], ['g', 'nouvelle ou trouvée'], ['o', 'collision'], ['m', 'déjà vue']], delay: 1800 });
  }

  /* ================================================================== HACHAGE : sondage linéaire ================================================================== */
  var CODE_OINS = [DEF1, '#define VIDE -1   // case libre', '', 'void inserer(int t[], int cle) {', '    int i = cle % M;', '    while (t[i] != VIDE)', '        i = (i + 1) % M;', '    t[i] = cle;', '}'];
  var CODE_OSRCH = [DEF1, '#define VIDE -1   // case libre', '', 'int chercher(int t[], int cle) {', '    int i = cle % M;', '    while (t[i] != VIDE) {', '        if (t[i] == cle) return i;', '        i = (i + 1) % M;', '    }', '    return -1;', '}'];
  var OW = 640, OX = 20, OSTEP = 88, OSY = 150;
  function oX(i) { return OX + i * OSTEP; }
  function openItems(t, o) {
    o = o || {}; var items = [], i;
    for (i = 0; i < M; i++) {
      items.push(T('s' + i, '', oX(i), OSY, 'm' + ((o.slotCls && o.slotCls[i]) || '' ? ' ' + o.slotCls[i] : ''), 72, 72));
      items.push({ id: 'x' + i, html: i, x: oX(i), y: OSY + 78, w: 72, h: 30, cls: 'lab c', z: 1 });
      if (t[i] === 'x') items.push(T('tomb' + i, '†', oX(i), OSY, 'm', 72, 72)); else if (t[i] != null) items.push(T('k' + t[i], t[i], oX(i), OSY, ((o.cls && o.cls[t[i]]) || ''), 72, 72));
    }
    return items.concat(o.extra || []);
  }
  function hover(id, text, i, cls) { return T(id, text, oX(i), 44, cls || 'a', 72, 72); }
  function openIns(code) {
    var t = []; for (var q = 0; q < M; q++) t.push(null); var steps = [];
    function S(line, cap, o, vars) { steps.push({ line: line, cap: cap, items: openItems(t, o), vars: code ? vars : undefined }); }
    function bub(txt, cls) { return { id: 'bub', html: txt, x: OX, y: 0, w: 600, h: 38, cls: 'cap ' + (cls || '') }; }
    S(code ? 3 : 0, 'Une table de <b>' + M + ' cases</b> vides. <b>Une seule clé par case</b> : en cas de collision, on cherche une autre case.', {});
    KEYS.forEach(function (k) {
      var i = k % M, probes = 0, key = 'k' + k;
      if (code) S(3, 'Appel <b>inserer(t, ' + k + ')</b> : le paramètre <b>cle</b> vaut ' + k + '.', { extra: [bub('cle = ' + k, 'o')] }, ['cle = ' + k]);
      S(code ? 4 : 1, '<b>' + k + ' mod ' + M + ' = ' + i + '</b> : la clé se présente devant la <b>case ' + i + '</b>.', { extra: [hover(key, k, i), bub(k + ' mod ' + M + ' = ' + i)] }, ['cle = ' + k, 'i = ' + i]);
      for (;;) {
        var occ = t[i] != null, sc = {}; sc[i] = occ ? 'r' : 'g';
        if (code) S(5, 'Test <b>t[' + i + '] != VIDE</b> : la case ' + i + (occ ? ' contient <b>' + t[i] + '</b> : <b>vrai</b>, on entre dans la boucle.' : ' est <b>vide</b> : <b>faux</b>, on sort de la boucle.'), { slotCls: sc, cls: occ ? { [t[i]]: 'r' } : {}, extra: [hover(key, k, i), bub('t[' + i + '] != VIDE ?  ' + (occ ? 'oui, occupée' : 'non, libre'), occ ? 'r' : 'g')] }, ['cle = ' + k, 'i = ' + i, 't[i] != VIDE : ' + (occ ? 'vrai' : 'faux')]);
        else if (occ) S(1, 'La case ' + i + ' contient déjà <b>' + t[i] + '</b> : <b>collision</b>. La clé tente la case suivante.', { slotCls: sc, cls: { [t[i]]: 'r' }, extra: [hover(key, k, i, 'a'), bub('case ' + i + ' occupée par ' + t[i], 'r')] });
        if (!occ) break;
        probes++; var nx = (i + 1) % M;
        S(code ? 6 : 1, '<b>i = (i + 1) % M</b> = ' + nx + ' : la clé avance d’une case' + (nx === 0 ? ' (fin du tableau : retour à la case 0).' : '.'), { extra: [hover(key, k, nx), bub('on essaie la case ' + nx)] }, ['cle = ' + k, 'i = ' + nx]);
        i = nx;
      }
      t[i] = k;
      var cg = {}; cg[k] = 'g';
      S(code ? 7 : 2, '<b>' + (code ? 't[' + i + '] = ' + k + '</b> : ' : k + '</b> se range dans la case ' + i + ' : ') + (probes ? probes + ' case' + (probes > 1 ? 's' : '') + ' occupée' + (probes > 1 ? 's' : '') + ' rencontrée' + (probes > 1 ? 's' : '') + '.' : 'case libre du premier coup.'), { cls: cg }, ['i = ' + i]);
    });
    S(code ? 8 : 2, 'Les clés d’une même zone forment des <b>paquets</b> de cases occupées : plus la table se remplit, plus les recherches s’allongent (α ≈ 0,86).', {});
    return { steps: steps, t: t };
  }
  function openSearch(t, k, code) {
    var steps = [], i = k % M, cnt = 0;
    function S(line, cap, o, vars) { steps.push({ line: line, cap: cap, items: openItems(t, o), vars: code ? vars : undefined, ops: [cnt, 'cases lues'] }); }
    function bub(txt, cls) { return { id: 'bub', html: txt, x: OX, y: 0, w: 600, h: 38, cls: 'cap ' + (cls || '') }; }
    if (code) S(3, 'Appel <b>chercher(t, ' + k + ')</b> : le paramètre <b>cle</b> vaut ' + k + '.', { extra: [bub('cle = ' + k, 'o')] }, ['cle = ' + k]);
    S(code ? 4 : 0, '<b>' + k + ' mod ' + M + ' = ' + i + '</b> : on commence à la <b>case ' + i + '</b>.', { extra: [hover('q', k + ' ?', i, 'o'), bub(k + ' mod ' + M + ' = ' + i)] }, ['cle = ' + k, 'i = ' + i]);
    for (;;) {
      var occ = t[i] != null;
      if (code) S(5, 'Test <b>t[' + i + '] != VIDE</b> : ' + (occ ? 'la case contient <b>' + t[i] + '</b> : vrai.' : 'la case est <b>vide</b> : faux, on sort de la boucle. ' + k + ' est <b>absent</b>.'), { slotCls: (function () { var c = {}; c[i] = occ ? '' : 'o'; return c; })(), extra: [hover('q', k + ' ?', i, 'o'), bub('t[' + i + '] != VIDE ?  ' + (occ ? 'oui' : 'non, case vide'), occ ? '' : 'o')] }, ['cle = ' + k, 'i = ' + i, 't[i] != VIDE : ' + (occ ? 'vrai' : 'faux')]);
      if (!occ) break;
      cnt++; var hit = t[i] === k, cc = {}; cc[t[i]] = hit ? 'g' : 'a';
      S(code ? 6 : 1, '<b>t[' + i + '] = ' + t[i] + '</b> ' + (hit ? '= ' + k + ' : <b>trouvé</b> !' : '≠ ' + k + ' : pas lui. La clé a pu être <b>poussée plus loin</b>.'), { cls: cc, extra: [hover('q', hit ? '✓' : k + ' ?', i, hit ? 'g' : 'o'), bub(t[i] + (hit ? ' = ' : ' ≠ ') + k + ' ?  ' + (hit ? 'oui' : 'non'), hit ? 'g' : '')] }, ['cle = ' + k, 'i = ' + i]);
      if (hit) { S(code ? 6 : 1, '<b>return i</b> : l’indice <b>' + i + '</b>, après <b>' + cnt + '</b> case' + (cnt > 1 ? 's' : '') + ' lue' + (cnt > 1 ? 's' : '') + '.', { cls: cc, extra: [hover('q', '✓', i, 'g')] }, ['résultat = ' + i]); return steps; }
      var nx = (i + 1) % M;
      S(code ? 7 : 1, 'On avance : <b>i = (i + 1) % M</b> = ' + nx + '.', { extra: [hover('q', k + ' ?', nx, 'o'), bub('case suivante : ' + nx)] }, ['cle = ' + k, 'i = ' + nx]);
      i = nx;
    }
    cnt++;
    S(code ? 9 : 1, '<b>return -1</b> : une case <b>vide</b> arrête la recherche. <b>' + k + ' est absent</b> (' + cnt + ' cases lues).', { slotCls: (function () { var c = {}; c[i] = 'o'; return c; })(), extra: [hover('q', '∅', i, 'o'), bub('case vide : absent', 'o')] }, ['résultat = -1']);
    return steps;
  }
  function hashOpen(root, o) {
    o = o || {}; var code = !o.noCode, ins = openIns(code), t = ins.t;
    var sc = [{ label: 'Insérer 12, 25, 19, 7, 33, 14', steps: ins.steps, code: CODE_OINS }, { label: 'Chercher 33 (présent)', steps: openSearch(t, 33, code), code: CODE_OSRCH }, { label: 'Chercher 21 (absent)', steps: openSearch(t, 21, code), code: CODE_OSRCH }];
    playS(root, { W: OW, H: 262, maxScale: 1.3, steps: sc[0].steps, scenarios: sc, code: sc[0].code, noCode: !code, codeW: 700, legend: [['a', 'clé qui se présente'], ['r', 'case occupée : on avance'], ['g', 'rangée ou trouvée'], ['o', 'recherchée ou case vide']], delay: 1800 });
  }

  /* ================================================================== FUSION ================================================================== */
  var CODE_FUS = ['void fusionner(int t[], int tmp[], int g, int m, int d) {', '    int i = g, j = m + 1, k = g;', '    while (i <= m && j <= d) {', '        if (t[i] <= t[j]) tmp[k++] = t[i++];', '        else              tmp[k++] = t[j++];', '    }', '    while (i <= m) tmp[k++] = t[i++];', '    while (j <= d) tmp[k++] = t[j++];', '    for (k = g; k <= d; k++) t[k] = tmp[k];', '}'];
  function fusionScene(code) {
    var vals = [3, 7, 9, 2, 5, 8], n = 6, m = 2, steps = [], where = {}, cmp = 0, i = 0, j = 3, k = 0, copied = 0, back = {};
    vals.forEach(function (v, ix) { where['t' + ix] = { row: 'T', idx: ix }; });
    function xT(ix) { return 24 + ix * 88 + (ix > m ? 34 : 0); }
    function xM(ix) { return 24 + ix * 88; }
    var YT = 74, YM = 262;
    function items(o) {
      o = o || {}; var it = [];
      it.push({ id: 'l1', html: 't : deux moitiés déjà triées', x: 24, y: 28, w: 420, h: 30, cls: 'lab' });
      it.push({ id: 'l2', html: 'tmp : le résultat se construit ici', x: 24, y: 216, w: 460, h: 30, cls: 'lab' });
      for (var s = 0; s < n; s++) it.push(T('slot' + s, '', xM(s), YM, 'm', 72, 72));
      vals.forEach(function (v, ix) {
        var id = 't' + ix, w = where[id], cls = ix <= m ? 'a' : 'o';
        if (w.row === 'T') it.push(T(id, v, xT(w.idx), YT, cls + (o.hl && o.hl.indexOf(id) >= 0 ? ' hl' : '')));
        else {
          it.push(T('gh' + id, '', xT(ix), YT, 'm', 72, 72));
          it.push(T(id, v, w.row === 'TMP' ? xM(w.idx) : xT(w.idx), w.row === 'TMP' ? YM : YT, (w.row === 'TMP' ? 'g' : 'g') + (o.hl && o.hl.indexOf(id) >= 0 ? ' hl' : '')));
        }
      });
      if (back) Object.keys(back).forEach(function (id) { var ix = +id.slice(1); });
      if (o.ptr !== false) {
        if (i <= m) it.push({ id: 'pi', html: '▲<br>i', x: xT(where['t' + i] && where['t' + i].row === 'T' ? i : i) + 18, y: YT + 76, w: 36, h: 56, cls: 'ptr' });
        if (j <= n - 1) it.push({ id: 'pj', html: '▲<br>j', x: xT(j) + 18, y: YT + 76, w: 36, h: 56, cls: 'ptr' });
        if (k <= n - 1) it.push({ id: 'pk', html: '▲<br>k', x: xM(k) + 18, y: YM + 76, w: 36, h: 56, cls: 'ptr' });
      }
      if (o.bub) it.push({ id: 'bub', html: o.bub, x: 24, y: 0, w: 600, h: 34, cls: 'cap ' + (o.bubCls || '') });
      return it;
    }
    function S(line, cap, o, vars) { steps.push({ line: line, cap: cap, items: items(o), vars: code ? (vars || ['i = ' + i, 'j = ' + j, 'k = ' + k]) : undefined, ops: [cmp, 'comparaisons'] }); }
    if (code) S(0, 'Appel <b>fusionner(t, tmp, 0, 2, 5)</b> : deux moitiés triées, <b>t[0..2]</b> (bleu) et <b>t[3..5]</b> (orange).', { ptr: false }, ['g = 0', 'm = 2', 'd = 5']);
    S(code ? 1 : 0, 'On ne regarde que le <b>premier élément non utilisé</b> de chaque moitié : <b>i</b> pour la gauche, <b>j</b> pour la droite. Le résultat se remplit en <b>k</b>.', {});
    while (i <= m && j <= n - 1) {
      var a = 't' + i, b = 't' + j, left = vals[i] <= vals[j];
      if (code) S(2, 'Test <b>i ≤ m et j ≤ d</b> : il reste des éléments des deux côtés : vrai, on entre dans la boucle.', { hl: [a, b], bub: 'i ≤ m  et  j ≤ d ?   oui, on continue', bubCls: 'g' });
      cmp++;
      S(code ? 3 : 0 + 0, '<b>' + vals[i] + (left ? ' ≤ ' : ' > ') + vals[j] + ' ?</b> Le plus petit est <b>' + (left ? vals[i] : vals[j]) + '</b> : il part dans le résultat.', { hl: [a, b], bub: vals[i] + (left ? ' ≤ ' : ' > ') + vals[j] + ' ?   →   ' + (left ? vals[i] : vals[j]) + ' passe en premier' });
      var win = left ? a : b; where[win] = { row: 'TMP', idx: k }; if (left) i++; else j++; k++;
      S(left ? 3 : 4, (code ? '<b>tmp[' + (k - 1) + '] = ' + vals[+win.slice(1)] + '</b>, puis <b>' + (left ? 'i' : 'j') + '++</b> et <b>k++</b> : ' : '') + '<b>' + vals[+win.slice(1)] + '</b> glisse dans le résultat ; on avance dans la moitié ' + (left ? 'gauche' : 'droite') + '.', {});
    }
    if (code) S(2, 'Test : ' + (i > m ? 'la moitié gauche est vide' : 'la moitié droite est vide') + ', donc <b>faux</b> : on sort de la boucle.', { bub: 'i ≤ m  et  j ≤ d ?   non, on s’arrête', bubCls: 'o' });
    if (i <= m) { while (i <= m) { var idl = 't' + i; where[idl] = { row: 'TMP', idx: k }; i++; k++; S(6, 'La moitié droite est vide : on <b>recopie</b> ' + vals[+idl.slice(1)] + ' sans comparer.', {}); } } else if (code) S(6, 'Test <b>i ≤ m</b> : faux, la moitié gauche est vide, rien à recopier.', { bub: 'i ≤ m ?   non : rien à recopier', bubCls: 'o' });
    if (j <= n - 1) { while (j <= n - 1) { var idr = 't' + j; where[idr] = { row: 'TMP', idx: k }; j++; k++; S(7, 'La moitié gauche est vide : on <b>recopie</b> ' + vals[+idr.slice(1)] + ' sans comparer.', {}); } } else if (code) S(7, 'Test <b>j ≤ d</b> : faux, la moitié droite est vide, rien à recopier.', { bub: 'j ≤ d ?   non : rien à recopier', bubCls: 'o' });
    var order = Object.keys(where).sort(function (x, y) { return where[x].idx - where[y].idx; });
    if (!code) {
      order.forEach(function (id) { var idx = where[id].idx; where[id] = { row: 'BACK', idx: idx }; });
      S(0, 'On <b>recopie</b> le résultat dans le tableau d’origine : tout est <b>trié</b>. Fusionner 6 éléments : <b>' + cmp + ' comparaisons</b>, au plus n − 1.', { ptr: false });
    } else {
      order.forEach(function (id, z) { var idx = where[id].idx; where[id] = { row: 'BACK', idx: idx }; S(8, '<b>t[' + idx + '] = tmp[' + idx + ']</b> : le résultat remonte dans le tableau d’origine.' + (z === order.length - 1 ? ' <b>Terminé</b> : ' + cmp + ' comparaisons, au plus n − 1, donc Θ(n).' : ''), { ptr: false, hl: [id] }, ['k = ' + idx]); });
    }
    return steps;
  }
  function mergeCode(root, o) {
    o = o || {}; var code = !o.noCode;
    playS(root, { W: 640, H: 396, maxScale: 1.3, steps: fusionScene(code), code: CODE_FUS, noCode: !code, codeW: 800, legend: [['a', 'moitié gauche'], ['o', 'moitié droite'], ['g', 'déjà placé dans le résultat'], ['m', 'place laissée vide']], delay: 1600 });
  }

  /* ================================================================== TRI FUSION : l'arbre des appels ================================================================== */
  var CODE_MS = ['void tri_fusion(int t[], int tmp[], int g, int d) {', '    if (g >= d) return;', '    int m = (g + d) / 2;', '    tri_fusion(t, tmp, g, m);', '    tri_fusion(t, tmp, m + 1, d);', '    fusionner(t, tmp, g, m, d);', '}'];
  function msortScene(vals, code) {
    var n = vals.length, cw = 104, GAP = 44, RH = 96, steps = [], stack = [], cmp = 0;
    var splits = {}; (function b(g, d, dep) { if (g >= d) return; var m = (g + d) >> 1; (splits[dep] = splits[dep] || []).push(m + 1); b(g, m, dep + 1); b(m + 1, d, dep + 1); })(0, n - 1, 0);
    function offs(ix, depth) { var c = 0; for (var q = 0; q < depth; q++) (splits[q] || []).forEach(function (p) { if (p <= ix) c++; }); return c * GAP; }
    function X(ix, depth) { return 22 + ix * cw + offs(ix, depth); }
    var tk = {}; vals.forEach(function (v, ix) { tk['e' + ix] = { v: v, depth: 0, idx: ix, sorted: false, cur: false }; });
    var frames = {};
    function items(o) {
      o = o || {}; var it = [];
      Object.keys(frames).forEach(function (key) {
        var f = frames[key], x0 = X(f.g, f.dep) - 9, x1 = X(f.d, f.dep) + 78 + 9;
        it.push({ id: 'f' + key, html: '', x: x0, y: f.dep * RH + 6, w: x1 - x0, h: 84, cls: 'frame ' + f.st, z: 0 });
      });
      Object.keys(tk).forEach(function (id) { var t = tk[id]; it.push(T(id, t.v, X(t.idx, t.depth), t.depth * RH + 16, t.sorted ? 'g' : (t.cur ? 'a' : ''), 78, 64)); });
      if (o.split) it.push({ id: 'sp', html: '', x: o.split.x, y: o.split.y, w: 4, h: 76, cls: 'vline', z: 3 });
      return it;
    }
    function tokensIn(g, d) { return Object.keys(tk).filter(function (id) { var ix = tk[id].idx; return ix >= g && ix <= d; }); }
    function S(line, cap, o, vars) { steps.push({ line: line, cap: cap, items: items(o), stack: code ? stack.slice() : undefined, vars: code ? vars : undefined, ops: [cmp, 'comparaisons'] }); }
    function setCur(g, d, on) { tokensIn(g, d).forEach(function (id) { tk[id].cur = on; }); }
    function rec(g, d, dep, why) {
      var key = g + '_' + d; frames[key] = { g: g, d: d, dep: dep, st: 'a' };
      stack.push('tri_fusion(' + g + ', ' + d + ')');
      setCur(g, d, true);
      S(0, why + ' Les cases <b>' + g + ' à ' + d + '</b> (' + (d - g + 1) + ' élément' + (d > g ? 's' : '') + ').', {}, ['g = ' + g, 'd = ' + d]);
      if (g >= d) { frames[key].st = 'g'; tk['e' + tokensIn(g, d).map(function (x) { return +x.slice(1); })[0]]; tokensIn(g, d).forEach(function (id) { tk[id].sorted = true; tk[id].cur = false; }); if (code) stack.pop(); S(1, 'Un seul élément : il est <b>déjà trié</b>. On ne coupe plus (<b>cas de base</b>) et on remonte.', {}, ['g = ' + g, 'd = ' + d]); if (!code) stack.pop(); return; }
      var m = (g + d) >> 1;
      S(2, 'On <b>coupe au milieu</b> : cases ' + g + ' à ' + m + ' à gauche, ' + (m + 1) + ' à ' + d + ' à droite.', { split: { x: X(m + 1, dep) - 15, y: dep * RH + 10 } }, ['g = ' + g, 'm = ' + m, 'd = ' + d]);
      var ids = tokensIn(g, d); ids.forEach(function (id) { tk[id].depth = dep + 1; }); frames[key].st = 'm';
      S(3, 'Les deux moitiés <b>descendent d’un niveau</b>. On confie d’abord la <b>gauche</b> à un nouvel appel.', {}, ['g = ' + g, 'm = ' + m, 'd = ' + d]);
      rec(g, m, dep + 1, 'On trie la <b>moitié gauche</b>.');
      setCur(g, d, false);
      if (code) S(4, 'La gauche est triée. Appel suivant : la <b>moitié droite</b>.', {}, ['g = ' + g, 'm = ' + m, 'd = ' + d]);
      rec(m + 1, d, dep + 1, 'La gauche est triée. On trie la <b>moitié droite</b>.');
      var cur = tokensIn(g, d).sort(function (a, b) { return tk[a].v - tk[b].v; }), before = tokensIn(g, d);
      var A = vals.length; cur.forEach(function (id, r) { tk[id].idx = g + r; tk[id].depth = dep; tk[id].sorted = true; });
      // coût de la fusion : comparaisons au plus (d-g)
      cmp += d - g;
      frames[key].st = 'g';
      Object.keys(frames).forEach(function (k2) { var f2 = frames[k2]; if (f2.dep > dep && f2.g >= g && f2.d <= d) f2.st = 'm'; });
      S(5, '<b>Fusion</b> : les éléments des deux moitiés <b>remontent</b> et se rangent dans l’ordre : cases ' + g + ' à ' + d + ' triées.', {}, ['g = ' + g, 'm = ' + m, 'd = ' + d]);
      if (code) { stack.pop(); S(6, 'Fin de l’appel <b>tri_fusion(' + g + ', ' + d + ')</b> : on retourne à l’appelant.', {}, ['g = ' + g, 'd = ' + d]); } else stack.pop();
    }
    rec(0, n - 1, 0, 'Appel initial sur tout le tableau.');
    S(0, 'Tableau <b>trié</b>. Chaque niveau recolle au plus <b>n</b> éléments, et il y a environ <b>log₂ n</b> niveaux : <b>Θ(n log n)</b>.', {}, []);
    return steps;
  }
  function msort(root, o) {
    o = o || {}; var code = !o.noCode;
    playS(root, { W: 820, H: 404, maxScale: 1.35, steps: msortScene([5, 2, 8, 1, 9, 3], code), code: CODE_MS, noCode: !code, codeW: 720, legend: [['a', 'morceau en cours'], ['g', 'trié'], ['m', 'trace des appels déjà faits']], varsLabel: 'Variables de l’appel', delay: 1500 });
  }

  /* ================================================================== BARRES : partition et tri rapide ================================================================== */
  var CODE_PART = ['int partitionner(int t[], int g, int d) {', '    int pivot = t[d];', '    int i = g;', '    for (int j = g; j < d; j++) {', '        if (t[j] < pivot) {', '            echanger(&t[i], &t[j]);', '            i++;', '        }', '    }', '    echanger(&t[i], &t[d]);', '    return i;', '}'];
  var BW = 74, BP = 96, BU = 30, BB = 330;
  function bx(ix) { return 26 + ix * BP; }
  function barItem(v, ix, cls, extra) { var hh = v * BU; return { id: 'b' + v, html: v, x: bx(ix), y: BB - hh, w: BW, h: hh, cls: 'bar ' + (cls || '') + (extra || '') }; }
  function partScene(code, vals0) {
    var t = (vals0 || [7, 2, 9, 4, 3, 8, 5]).slice(), n = t.length, d = n - 1, pv = t[d], i = 0, cmp = 0, steps = [];
    function items(o) {
      o = o || {}; var it = [];
      if (i > 0 && o.zone !== false) it.push({ id: 'zone', html: '', x: bx(0) - 8, y: 40, w: i * BP + 2, h: BB - 36, cls: 'frame g', z: 0 });
      if (i > 0 && o.zone !== false) it.push({ id: 'zlab', html: 'plus petits', x: bx(0) - 4, y: 46, w: Math.max(i * BP, 140), h: 26, cls: 'lab' });
      t.forEach(function (v, ix) { var c = v === pv ? 'o' : (ix < i ? 'g' : (o.j === ix ? '' : 'n')); if (o.j === ix && v !== pv) c = ''; it.push(barItem(v, ix, c, o.j === ix && v !== pv ? ' hl' : '')); });
      if (o.pline !== false) { it.push({ id: 'pl', html: '', x: bx(0) - 14, y: BB - pv * BU - 2, w: n * BP + 4, h: 4, cls: 'hline' }); it.push({ id: 'pll', html: 'pivot = ' + pv, x: bx(n - 1) - 130, y: BB - pv * BU - 36, w: 120, h: 28, cls: 'lab', z: 4 }); }
      if (o.ptr !== false) { it.push({ id: 'pi', html: '▲<br>i', x: bx(i) + BW / 2 - 18, y: BB + 6, w: 36, h: 56, cls: 'ptr' }); if (o.j != null && o.j < d) it.push({ id: 'pj', html: '▲<br>j', x: bx(o.j) + BW / 2 - 18, y: BB + 62, w: 36, h: 56, cls: 'ptr' }); }
      if (o.bub) it.push({ id: 'bub', html: o.bub, x: 26, y: 0, w: 520, h: 34, cls: 'cap ' + (o.bubCls || ''), z: 5 });
      return it;
    }
    function S(line, cap, o, vars) { o = o || {}; steps.push({ line: line, cap: cap, items: items(o), vars: code ? vars : undefined, ops: [cmp, 'comparaisons'] }); }
    if (code) S(0, 'Appel <b>partitionner(t, g, d)</b> avec <b>g = 0</b>, <b>d = ' + d + '</b> : on partitionne tout le tableau.', { ptr: false, pline: false }, ['g = 0', 'd = ' + d]);
    S(code ? 1 : 0, 'On choisit un <b>pivot</b> : le <b>dernier</b> élément, <b>' + pv + '</b> (en orange). La <b>ligne pointillée</b> marque sa hauteur : ce qui est plus bas va à gauche.', { ptr: false }, ['pivot = ' + pv]);
    S(code ? 2 : 0, 'La <b>frontière</b> <b>i</b> est au début : la zone des « plus petits » est vide pour l’instant.', {}, ['pivot = ' + pv, 'i = ' + i]);
    for (var j = 0; j < d; j++) {
      if (code) S(3, '<b>for</b> : <b>j = ' + j + '</b>. On examine la barre de hauteur <b>' + t[j] + '</b>.', { j: j }, ['pivot = ' + pv, 'i = ' + i, 'j = ' + j]);
      cmp++;
      var small = t[j] < pv;
      S(code ? 4 : 1, '<b>' + t[j] + (small ? ' < ' : ' ≥ ') + pv + ' ?</b> ' + (small ? 'Plus basse que la ligne : elle doit passer à <b>gauche</b>.' : 'Plus haute : elle reste à <b>droite</b>.'), { j: j, bub: t[j] + (small ? ' < ' : ' ≥ ') + pv + ' ?   ' + (small ? 'oui → zone de gauche' : 'non → reste à droite'), bubCls: small ? 'g' : '' }, ['pivot = ' + pv, 'i = ' + i, 'j = ' + j]);
      if (small) {
        var tmp = t[i]; t[i] = t[j]; t[j] = tmp;
        S(code ? 5 : 1, (i === j ? 'Elle est déjà à la frontière : l’échange ne déplace rien.' : '<b>Échange</b> : les deux barres changent de place.'), { j: j }, ['pivot = ' + pv, 'i = ' + i, 'j = ' + j]);
        i++;
        S(code ? 6 : 1, 'La zone verte <b>grandit</b> d’une barre : <b>i = ' + i + '</b>.', { j: j }, ['pivot = ' + pv, 'i = ' + i, 'j = ' + j]);
      }
    }
    if (code) S(3, '<b>j = ' + d + '</b> : la condition <b>j &lt; d</b> est fausse, la boucle se termine.', { ptr: true }, ['pivot = ' + pv, 'i = ' + i]);
    var tmp2 = t[i]; t[i] = t[d]; t[d] = tmp2;
    S(code ? 9 : 2, 'Le <b>pivot</b> se glisse à la frontière : il est à sa <b>place définitive</b>. À gauche, que des plus petits ; à droite, que des plus grands.', { pline: false, j: null }, ['pivot = ' + pv, 'i = ' + i]);
    S(code ? 10 : 2, '<b>return ' + i + '</b> : la position du pivot. Un seul parcours : <b>' + cmp + '</b> comparaisons (n − 1).', { pline: false }, ['résultat = ' + i]);
    return steps;
  }
  function partition(root, o) {
    o = o || {}; var code = !o.noCode;
    playS(root, { W: 740, H: BB + 116, maxScale: 1.05, steps: partScene(code), code: CODE_PART, noCode: !code, codeW: 600, legend: [['o', 'pivot'], ['g', 'plus petits que le pivot'], ['a', 'barre examinée']], delay: 1500 });
  }

  var CODE_QS = ['void tri_rapide(int t[], int g, int d) {', '    if (g >= d) return;', '    int p = partitionner(t, g, d);', '    tri_rapide(t, g, p - 1);', '    tri_rapide(t, p + 1, d);', '}'];
  function qsScene(vals, code) {
    var t = vals.slice(), n = t.length, steps = [], stack = [], done = {}, cmp = 0, maxDepth = 0;
    function items(o) {
      o = o || {}; var it = [];
      if (o.rg) it.push({ id: 'rg', html: '', x: bx(o.rg[0]) - 8, y: 40, w: (o.rg[1] - o.rg[0]) * BP + BW + 16, h: BB - 34, cls: 'frame a', z: 0 });
      if (o.lft) it.push({ id: 'lf', html: 'plus petits', x: bx(o.lft[0]) - 4, y: 14, w: 150, h: 26, cls: 'lab', z: 4 });
      if (o.rgt) it.push({ id: 'rt', html: 'plus grands', x: bx(o.rgt[0]) - 4, y: 14, w: 150, h: 26, cls: 'lab', z: 4 });
      t.forEach(function (v, ix) {
        var c = o.pivot === v ? 'o' : (done[v] ? 'g' : ((o.rg && ix >= o.rg[0] && ix <= o.rg[1]) ? '' : 'n dim'));
        if (!o.rg && !done[v] && o.pivot !== v) c = 'n';
        it.push(barItem(v, ix, c, ''));
      });
      if (o.pline != null) { it.push({ id: 'pl', html: '', x: bx(0) - 14, y: BB - o.pline * BU - 2, w: n * BP + 4, h: 4, cls: 'hline' }); }
      if (o.bub) it.push({ id: 'bub', html: o.bub, x: 26, y: 0, w: 560, h: 34, cls: 'cap ' + (o.bubCls || ''), z: 5 });
      return it;
    }
    function S(line, cap, o, vars) { o = o || {}; steps.push({ line: line, cap: cap, items: items(o), stack: code ? stack.slice() : undefined, vars: code ? vars : undefined, ops: [cmp, 'comparaisons'] }); }
    function nm(g, d) { return 'tri_rapide(' + g + ', ' + d + ')'; }
    function part(g, d) { var pv = t[d], i = g; for (var j = g; j < d; j++) { cmp++; if (t[j] < pv) { var x = t[i]; t[i] = t[j]; t[j] = x; i++; } } var y = t[i]; t[i] = t[d]; t[d] = y; return i; }
    function rec(g, d, why) {
      stack.push(nm(g, d)); if (stack.length > maxDepth) maxDepth = stack.length;
      S(0, why + (g <= d ? ' Cases <b>' + g + ' à ' + d + '</b>.' : ' Morceau <b>vide</b>.'), g <= d ? { rg: [g, d] } : {}, ['g = ' + g, 'd = ' + d]);
      if (g >= d) { if (g === d) done[t[g]] = 1; if (code) stack.pop(); S(1, g === d ? 'Une seule barre : elle est <b>déjà à sa place</b>.' : 'Rien à trier ici : on remonte.', g === d ? { rg: [g, d] } : {}, ['g = ' + g, 'd = ' + d]); if (!code) stack.pop(); return; }
      var pv = t[d];
      S(code ? 1 : 0, 'Le <b>pivot</b> est la dernière barre du morceau : <b>' + pv + '</b>.', { rg: [g, d], pivot: pv, pline: pv }, ['g = ' + g, 'd = ' + d]);
      var p = part(g, d); done[pv] = 1;
      S(2, '<b>Partition</b> : les barres plus basses que le pivot passent à sa gauche, les plus hautes à sa droite. Le pivot est à sa <b>place définitive</b> (case ' + p + ').', { rg: [g, d], pivot: pv, lft: p > g ? [g] : null, rgt: p < d ? [p + 1] : null }, ['g = ' + g, 'd = ' + d, 'p = ' + p]);
      if (code) S(3, 'Appel <b>tri_rapide(t, ' + g + ', ' + (p - 1) + ')</b> : on trie la partie <b>gauche</b>' + (p - 1 < g ? ' (vide).' : '.'), { rg: p - 1 >= g ? [g, p - 1] : null }, ['g = ' + g, 'd = ' + d, 'p = ' + p]);
      rec(g, p - 1, 'On trie la partie <b>gauche</b> (les plus petits).');
      if (code) S(4, 'Appel <b>tri_rapide(t, ' + (p + 1) + ', ' + d + ')</b> : on trie la partie <b>droite</b>' + (p + 1 > d ? ' (vide).' : '.'), { rg: p + 1 <= d ? [p + 1, d] : null }, ['g = ' + g, 'd = ' + d, 'p = ' + p]);
      rec(p + 1, d, 'On trie la partie <b>droite</b> (les plus grands).');
      stack.pop();
    }
    rec(0, n - 1, 'Appel initial.');
    S(0, '<b>Trié.</b> ' + cmp + ' comparaisons pour n = ' + n + ' ; la pile est montée jusqu’à <b>' + maxDepth + '</b> appels. ' + (maxDepth >= n ? '<b>Découpages très déséquilibrés : un côté est toujours vide, le coût est de l’ordre de n².</b>' : 'Découpages équilibrés : coût de l’ordre de <b>n log n</b>.'), {}, []);
    return steps;
  }
  function qsort(root, o) {
    o = o || {}; var code = !o.noCode;
    var sc = [{ label: 'Tableau quelconque', steps: qsScene([7, 2, 9, 4, 3, 8, 5], code) }, { label: 'Déjà trié (le piège)', steps: qsScene([1, 2, 3, 4, 5, 6, 7], code) }, { label: 'Un bon hasard', steps: qsScene([2, 1, 3, 6, 5, 7, 4], code) }];
    playS(root, { W: 740, H: BB + 24, maxScale: 1.2, steps: sc[0].steps, scenarios: sc, code: CODE_QS, noCode: !code, codeW: 620, legend: [['o', 'pivot'], ['g', 'à sa place définitive'], ['a', 'morceau en cours']], varsLabel: 'Variables de l’appel', delay: 1500 });
  }

  /* ================================================================== FONCTION DE HACHAGE : de la lettre à la case ================================================================== */
  function hashFn(root) {
    root = $(root); root.classList.add('sim', 'fn4', 'a4');
    var m = 7, inp = h('input', { class: 'inp', style: 'width:230px;font:700 28px var(--mono);padding:4px 12px;border:3px solid var(--line);border-radius:10px;background:var(--surface);color:var(--head)', value: 'algo', maxlength: 9, 'aria-label': 'Mot' });
    var chips = h('div', { class: 'row', style: 'gap:10px;flex-wrap:wrap' }), out = h('div');
    ['algo', 'file', 'table', 'graphe', 'code', 'rabat', 'INPT', 'arbre'].forEach(function (w) { chips.appendChild(btn(w, function () { inp.value = w; draw(); }, 'sm')); });
    function draw() {
      var s = inp.value || '', codes = s.split('').map(function (c) { return c.charCodeAt(0); }), total = codes.reduce(function (a, b) { return a + b; }, 0), r = total % m, q = Math.floor(total / m);
      out.innerHTML = '';
      var tiles = h('div', { class: 'tiles' }); s.split('').forEach(function (c, i) { if (i) tiles.appendChild(h('span', { class: 'pl' }, '+')); tiles.appendChild(h('div', { class: 'tile', style: 'animation-delay:' + i * 90 + 'ms' }, h('b', null, c), h('em', null, codes[i]))); });
      out.append(h('div', { class: 'small', style: 'margin-top:4px' }, '① Chaque lettre devient un nombre (son code)'), tiles,
        h('div', { class: 'small' }, '② On additionne les codes'), h('div', { class: 'res' }, (codes.join(' + ') || '0') + ' = ' + total),
        h('div', { class: 'small' }, '③ On divise par ' + m + ' : le reste donne la case'), h('div', { class: 'res' }, total + ' = ' + q + ' × ' + m + ' + ', h('u', null, String(r))));
      var row = h('div', { class: 'arr', style: '--cw:76px;padding-bottom:0;margin-top:4px' });
      for (var i = 0; i < m; i++) row.appendChild(h('div', { class: 'ac' + (i === r ? ' found' : '') }, h('div', { class: 'cell', style: i === r ? 'font-size:24px' : '' }, i === r ? s : ''), h('div', { class: 'idx' }, i)));
      out.append(h('div', { class: 'small' }, '④ Le mot est rangé dans la case ' + r), row);
    }
    inp.addEventListener('input', draw);
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 6px' }, h('label', { style: 'font-size:26px' }, 'Mot : ', inp), chips), out);
    draw();
  }

  /* ================================================================== LES DÉFAUTS DE LA SOMME : des tours de mots ================================================================== */
  function hashBad(root) {
    root = $(root); root.classList.add('sim', 's4', 'a4');
    var WORDS = ['algo', 'arbre', 'tas', 'tri', 'rit', 'pile', 'liste', 'tableau', 'file', 'table', 'graphe', 'code', 'rabat', 'INPT', 'hash', 'noeud', 'cle', 'racine'], m = 7, mode = 'sum';
    function hs(s) { var x = 0; for (var i = 0; i < s.length; i++) x += s.charCodeAt(i); return x % m; }
    function hp(s) { var x = 0; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % m; return x; }
    var PW = 118, CHH = 34, W = 7 * PW + 20, H = 8 * (CHH + 4) + 54, sc = Scene(W, H, 1.2), cap = h('div', { class: 'cap4' }), modes = h('div', { class: 'row', style: 'gap:10px;margin-bottom:8px' });
    var b1 = btn('Somme des lettres', function () { mode = 'sum'; clearOn(modes); b1.classList.add('on'); draw(); }, 'sm on'), b2 = btn('Fonction qui tient compte de l’ordre', function () { mode = 'ord'; clearOn(modes); b2.classList.add('on'); draw(); }, 'sm');
    modes.append(b1, b2);
    root.append(modes, h('div', { class: 'small', style: 'margin-bottom:4px' }, '18 mots rangés dans une table de 7 cases : chaque mot tombe dans sa case et s’empile.'), sc.el, legend([['r', 'les anagrammes « tri » et « rit » dans la même case'], ['g', 'anagrammes séparés']]), cap);
    function draw() {
      var f = mode === 'sum' ? hs : hp, cols = []; for (var i = 0; i < m; i++) cols.push([]);
      WORDS.forEach(function (w) { cols[f(w)].push(w); });
      var it = [], mx = 0, empt = 0, same = f('tri') === f('rit');
      cols.forEach(function (c, ci) {
        mx = Math.max(mx, c.length); if (!c.length) empt++;
        it.push({ id: 'ix' + ci, html: ci, x: ci * PW + 10, y: H - 40, w: PW - 12, h: 34, cls: 'lab c' });
        c.forEach(function (w, k) { var cls = (w === 'tri' || w === 'rit') ? (same ? 'r' : 'g') : 'a'; it.push(T(w, w, ci * PW + 10, H - 46 - (k + 1) * (CHH + 4), cls + ' sm', PW - 12, CHH)); });
      });
      sc.show(it);
      var tall = 0; cols.forEach(function (c, ci) { if (c.length === mx) tall = ci; });
      cap.innerHTML = (mode === 'sum' ? '<b>Somme des lettres</b> : ' : '<b>Fonction qui tient compte de l’ordre</b> : ') + 'la tour la plus haute a <b>' + mx + '</b> mots sur 18 (case ' + tall + '), <b>' + empt + '</b> case' + (empt > 1 ? 's' : '') + ' vide' + (empt > 1 ? 's' : '') + '. « tri » et « rit » ' + (same ? 'tombent <b>toujours</b> au même endroit.' : 'sont maintenant dans des cases <b>différentes</b>.') + (mode === 'sum' ? ' Une seule case encombrée : <b>on retrouve presque une liste</b>.' : ' La répartition est plus régulière.');
    }
    draw(); setTimeout(function () { sc.fit(); }, 60);
  }


  /* ================================================================== PARADOXE DES ANNIVERSAIRES : une grille de cases ================================================================== */
  function birthday(root) {
    root = $(root); root.classList.add('sim', 's4', 'a4');
    var n = 23, m = 365, draw0 = 1;
    var sn = h('input', { type: 'range', min: 2, max: 80, value: n, 'aria-label': 'n' }), lab = h('span', { class: 'mono', style: 'font:700 30px var(--mono);color:var(--accent)' });
    var sm = h('select', { 'aria-label': 'm', style: 'font-size:24px' }, h('option', { value: 365, selected: true }, 'm = 365 (jours de l’année)'), h('option', { value: 1000 }, 'm = 1 000 cases'), h('option', { value: 10000 }, 'm = 10 000 cases'));
    var again = btn('Nouveau tirage au hasard', function () { draw0++; draw(); }, 'pri sm');
    var cv = h('canvas', { width: 1000, height: 300, style: 'width:100%;max-width:1000px;border:2px solid var(--line);border-radius:12px;background:var(--surface)' });
    var bar = h('div', { class: 'bar4 w', style: 'height:30px;border-radius:8px;background:var(--warn);transition:width .4s;width:0' }), txt = h('div', { class: 'cap4' });
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 10px' }, h('label', null, 'n clés = ', sn, ' ', lab), sm, again), cv,
      h('div', { style: 'margin:10px 0 4px;font:700 22px var(--font);color:var(--head)' }, 'Probabilité d’au moins une collision'), h('div', { style: 'background:var(--panel);border-radius:8px;border:2px solid var(--line);padding:3px' }, bar), txt);
    function p(nn, mm) { var q = 1; for (var i = 0; i < nn; i++) q *= (1 - i / mm); return 1 - q; }
    function draw() {
      n = +sn.value; m = +sm.value; lab.textContent = n;
      var cols = m === 365 ? 30 : (m === 1000 ? 50 : 100), rows = Math.ceil(m / cols), cell = Math.floor(1000 / cols), g = cell > 12 ? 3 : 1, H = rows * cell + 4;
      cv.height = H; var c = cv.getContext('2d'); c.clearRect(0, 0, 1000, H);
      var cs = getComputedStyle(root), line = cs.getPropertyValue('--line').trim() || '#d6e0ea', blue = cs.getPropertyValue('--blue').trim() || '#3d86c7', bad = cs.getPropertyValue('--bad').trim() || '#c0392b';
      for (var i = 0; i < m; i++) { c.fillStyle = line; c.fillRect((i % cols) * cell + 2, Math.floor(i / cols) * cell + 2, cell - g, cell - g); }
      var seed = 777 + draw0 * 7919; function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed; }
      var cnt = {}, coll = 0; for (var k = 0; k < n; k++) { var x = rnd() % m; cnt[x] = (cnt[x] || 0) + 1; if (cnt[x] > 1) coll++; }
      Object.keys(cnt).forEach(function (x) { x = +x; c.fillStyle = cnt[x] > 1 ? bad : blue; var xx = (x % cols) * cell + 2, yy = Math.floor(x / cols) * cell + 2; c.fillRect(xx, yy, cell - g, cell - g); if (cnt[x] > 1) { c.strokeStyle = bad; c.lineWidth = 3; c.strokeRect(xx - 3, yy - 3, cell - g + 6, cell - g + 6); } });
      var pr = p(n, m); bar.style.width = (pr * 100).toFixed(1) + '%';
      txt.innerHTML = 'Chaque case est un jour (ou une case de table). <b>' + n + '</b> clés tombent au hasard : en <span style="color:var(--blue)"><b>bleu</b></span> les cases occupées, en <span style="color:var(--bad)"><b>rouge</b></span> les <b>collisions</b>. Ce tirage : <b>' + (coll ? coll + ' collision' + (coll > 1 ? 's' : '') : 'aucune collision') + '</b>. Sur <b>tous</b> les tirages possibles : <b class="mono">' + (pr * 100).toFixed(1).replace('.', ',') + ' %</b> de chances d’en avoir au moins une.';
    }
    sn.addEventListener('input', draw); sm.addEventListener('change', draw); draw();
  }

  /* ================================================================== COÛT SELON LE FACTEUR DE CHARGE : deux tables côte à côte ================================================================== */
  function hashLoad(root) {
    root = $(root); root.classList.add('sim', 's4', 'a4');
    var MM = 101;
    var sl = h('input', { type: 'range', min: 10, max: 95, value: 50, 'aria-label': 'Facteur de charge' }), lab = h('span', { class: 'mono', style: 'font:700 30px var(--mono);color:var(--accent)' });
    var out = h('div');
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 8px' }, h('label', null, 'Facteur de charge α = ', sl, ' ', lab)), out);
    var seed; function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed; }
    function build(alpha, sd) { seed = sd; var n = Math.round(alpha * MM), ch = [], op = [], keys = [], i; for (i = 0; i < MM; i++) { ch.push([]); op.push(null); } for (i = 0; i < n; i++) { var k = rnd(); keys.push(k); ch[k % MM].unshift(k); var s2 = k % MM; while (op[s2] != null) s2 = (s2 + 1) % MM; op[s2] = k; } return { ch: ch, op: op, keys: keys, n: n }; }
    function measure(alpha) {
      var tr = 40, cu = 0, ou = 0, cs = 0, os = 0;
      for (var z = 0; z < tr; z++) {
        var b = build(alpha, 1234 + z * 7919), tot = 0, tot2 = 0, i;
        b.keys.forEach(function (k2) { tot += b.ch[k2 % MM].indexOf(k2) + 1; var s2 = k2 % MM, c = 1; while (b.op[s2] !== k2) { s2 = (s2 + 1) % MM; c++; } tot2 += c; });
        cs += tot / b.n; os += tot2 / b.n;
        var u1 = 0, u2 = 0; for (i = 0; i < MM; i++) { u1 += b.ch[i].length; var s3 = i, c3 = 1; while (b.op[s3] != null) { s3 = (s3 + 1) % MM; c3++; } u2 += c3; } cu += u1 / MM; ou += u2 / MM;
      }
      return { cs: cs / tr, os: os / tr, cu: cu / tr, ou: ou / tr };
    }
    function f(x) { return x.toFixed(2).replace('.', ','); }
    function strip(label, cells) {
      return '<div style="font:700 22px var(--font);color:var(--head);margin:8px 0 3px">' + label + '</div><div style="display:grid;grid-template-columns:repeat(' + MM + ',1fr);gap:2px">' + cells.map(function (c) { return '<span style="height:44px;border-radius:5px;background:' + c + '"></span>'; }).join('') + '</div>';
    }
    function draw() {
      var al = +sl.value / 100; lab.textContent = al.toFixed(2).replace('.', ',');
      var b = build(al, 1234), r = measure(al), thC = 1 + al / 2, thO = .5 * (1 + 1 / (1 - al)), thCu = al, thOu = .5 * (1 + 1 / ((1 - al) * (1 - al)));
      var cc = b.ch.map(function (c) { return c.length === 0 ? 'var(--panel)' : c.length === 1 ? 'var(--blue)' : c.length === 2 ? 'var(--warn)' : 'var(--bad)'; }), oc = b.op.map(function (v) { return v == null ? 'var(--panel)' : 'var(--blue)'; });
      var mx = Math.max(10, r.ou * 1.05);
      function row(name, v, cls) { return '<div style="display:grid;grid-template-columns:260px 1fr 80px;gap:14px;align-items:center;margin:5px 0"><span style="font-size:24px">' + name + '</span><div style="background:var(--panel);border-radius:8px;border:2px solid var(--line);padding:3px"><div class="bar4 ' + cls + '" style="width:' + Math.min(100, v / mx * 100).toFixed(1) + '%"></div></div><b class="mono" style="font-size:26px">' + f(v) + '</b></div>'; }
      out.innerHTML = strip('Chaînage : une case = une chaîne <small style="font-weight:600;color:var(--muted)">(vide · 1 clé · 2 clés · 3 ou plus)</small>', cc) + strip('Sondage linéaire : une case = une clé <small style="font-weight:600;color:var(--muted)">(les clés forment des paquets)</small>', oc) +
        '<div class="alab" style="font:700 22px var(--font);color:var(--head);margin:14px 0 2px">Cases lues en moyenne pour chercher une clé <u>présente</u></div>' + row('Chaînage', r.cs, 'g') + row('Sondage linéaire', r.os, 'w') +
        '<div class="alab" style="font:700 22px var(--font);color:var(--head);margin:8px 0 2px">… une clé <u>absente</u></div>' + row('Chaînage', r.cu + 1, 'g') + row('Sondage linéaire', r.ou, 'w') +
        '<div class="cap4" style="margin-top:6px">Table de ' + MM + ' cases, ' + b.n + ' clés (moyennes sur 40 tirages). Formules : chaînage ≈ ' + f(thC) + ' et ' + f(1 + thCu) + ' ; sondage ≈ ' + f(thO) + ' et ' + f(thOu) + '.' + (al > .8 ? ' <b>Au-delà de 0,8 les paquets se touchent : le sondage s’effondre.</b>' : '') + '</div>';
    }
    sl.addEventListener('input', draw); draw();
  }

  /* ================================================================== BAC À SABLE : la table qui bouge ================================================================== */
  function hashPlay(root) {
    root = $(root); root.classList.add('sim', 's4', 'a4');
    var mode = 'chain', ch = [], op = [];
    var scC = Scene(CWID, ROW0 + M * PITCH + 4, 1.0), scO = Scene(OW, 262, 1.1);
    var inp = h('input', { type: 'number', value: 33, min: 0, max: 999, 'aria-label': 'Clé', style: 'font:700 28px var(--mono);width:130px;padding:4px 12px;border:3px solid var(--line);border-radius:10px;background:var(--surface);color:var(--head)' });
    var msg = h('div', { class: 'cap4', style: 'min-height:84px' }), info = h('div', { class: 'ops', style: 'font-size:28px' }), modes = h('div', { class: 'row', style: 'gap:10px;margin-bottom:8px' });
    function reset() { ch = []; op = []; for (var i = 0; i < M; i++) { ch.push([]); op.push(null); } }
    function say(t) { msg.innerHTML = t; }
    var b1 = btn('Chaînage', function () { setMode('chain', b1); }, 'sm on'), b2 = btn('Sondage linéaire', function () { setMode('open', b2); }, 'sm'); modes.append(b1, b2);
    function setMode(x, b) { mode = x; clearOn(modes); b.classList.add('on'); reset(); say('Table vide. Choisissez une clé et insérez-la.'); draw(); }
    function count() { return mode === 'chain' ? ch.reduce(function (s2, c) { return s2 + c.length; }, 0) : op.filter(function (x) { return x != null && x !== 'x'; }).length; }
    function draw(o) {
      o = o || {};
      scC.el.style.display = mode === 'chain' ? '' : 'none'; scO.el.style.display = mode === 'open' ? '' : 'none';
      if (mode === 'chain') { scC.show(chainItems(cpy(ch), { hlRow: o.row, bandCls: o.bandCls, cls: o.cls })); scC.fit(); }
      else { scO.show(openItems(op.slice(), { slotCls: o.slotCls, cls: o.cls })); scO.fit(); }
      var n = count(); info.textContent = 'α = ' + n + ' / ' + M + ' = ' + (n / M).toFixed(2).replace('.', ',');
    }
    function key() { var k = parseInt(inp.value, 10); return isNaN(k) ? null : k; }
    function find(k) {
      var i = k % M, c = 0;
      if (mode === 'chain') { for (var p = 0; p < ch[i].length; p++) { c++; if (ch[i][p] === k) return { found: true, row: i, c: c }; } return { found: false, row: i, c: c }; }
      var s2 = i; while (c < M && op[s2] != null) { c++; if (op[s2] === k) return { found: true, slot: s2, c: c }; s2 = (s2 + 1) % M; }
      return { found: false, slot: s2, c: c };
    }
    function one(a, b) { var o = {}; o[a] = b; return o; }
    function ins(k) {
      var r = find(k);
      if (r.found) { say('<b>' + k + '</b> est déjà dans la table (' + r.c + ' comparaison' + (r.c > 1 ? 's' : '') + ').'); draw({ row: r.row, cls: one(k, 'g'), slotCls: r.slot != null ? one(r.slot, 'g') : null }); return; }
      var i = k % M;
      if (mode === 'chain') { var was = ch[i].length; ch[i].unshift(k); say('<b>' + k + ' mod ' + M + ' = ' + i + '</b> : <b>' + k + '</b> devient la tête de la chaîne de la case ' + i + (was ? ' (<b>collision</b> avec ' + was + ' autre' + (was > 1 ? 's' : '') + ', les autres reculent).' : ' (case vide).')); draw({ row: i, cls: one(k, 'g') }); return; }
      var s2 = i, pr = 0; while (op[s2] != null && op[s2] !== 'x' && pr < M) { s2 = (s2 + 1) % M; pr++; }
      if (pr >= M) { say('<b>Table pleine</b> : plus aucune case libre. Il faudrait l’agrandir.'); return; }
      op[s2] = k; say('<b>' + k + ' mod ' + M + ' = ' + i + '</b> : ' + (pr ? 'la case ' + i + ' est occupée, la clé avance de <b>' + pr + '</b> case' + (pr > 1 ? 's' : '') + ' et se range en case ' + s2 + '.' : 'case libre, rangée en case ' + s2 + '.')); draw({ cls: one(k, 'g') });
    }
    function sea(k) {
      var r = find(k);
      say(r.found ? '<b>' + k + '</b> trouvé en <b>' + r.c + '</b> comparaison' + (r.c > 1 ? 's' : '') + '.' : '<b>' + k + '</b> absent : ' + (mode === 'chain' ? 'chaîne de la case ' + r.row + ' parcourue en entier (' + r.c + ' comparaison' + (r.c > 1 ? 's' : '') + ').' : 'arrêt sur une case vide après ' + r.c + ' case' + (r.c > 1 ? 's' : '') + ' lue' + (r.c > 1 ? 's' : '') + '.'));
      draw({ row: mode === 'chain' ? r.row : null, bandCls: r.found ? '' : 'o', cls: r.found ? one(k, 'g') : {}, slotCls: mode === 'open' ? one(r.slot, r.found ? 'g' : 'o') : null });
    }
    function del(k) {
      var r = find(k);
      if (!r.found) { say('<b>' + k + '</b> n’est pas dans la table : rien à supprimer.'); draw({ row: mode === 'chain' ? r.row : null }); return; }
      if (mode === 'chain') { ch[r.row].splice(ch[r.row].indexOf(k), 1); say('<b>' + k + '</b> est retiré de sa chaîne. Les autres cellules ne bougent pas, elles se referment.'); draw({ row: r.row }); }
      else { op[r.slot] = 'x'; say('<b>' + k + '</b> est remplacé par une <b>pierre tombale †</b>, et non par une case vide : une case vide couperait les chemins de sondage et on ne retrouverait plus les clés placées derrière.'); draw({}); }
    }
    function rand() { reset(); var seed = Date.now() % 1000; for (var z = 0; z < 5; z++) { seed = (seed * 37 + 11) % 997; var k = seed % 100; if (!find(k).found) { var i = k % M; if (mode === 'chain') ch[i].unshift(k); else { var s2 = i; while (op[s2] != null) s2 = (s2 + 1) % M; op[s2] = k; } } } say('Table remplie avec 5 clés au hasard.'); draw({}); }
    var ctl = h('div', { class: 'ctl', style: 'margin:6px 0' }, h('label', { style: 'font-size:26px' }, 'Clé : ', inp), btn('Insérer', function () { var k = key(); if (k != null) ins(k); }, 'pri'), btn('Chercher', function () { var k = key(); if (k != null) sea(k); }), btn('Supprimer', function () { var k = key(); if (k != null) del(k); }), btn('Remplir', rand), btn('Vider', function () { reset(); say('Table vidée.'); draw({}); }));
    root.append(modes, ctl, scC.el, scO.el, info, msg);
    reset(); say('Table vide. Insérez par exemple 12, 19, 33 : ils tombent tous dans la case 5.'); draw({}); setTimeout(function () { scC.fit(); scO.fit(); }, 80);
  }

  Object.assign(window.Sim4, { _S: { Scene: Scene, T: T, playS: playS, legend: legend }, birthday: birthday, hashLoad: hashLoad, hashPlay: hashPlay, hashChain: hashChain, hashOpen: hashOpen, mergeCode: mergeCode, msort: msort, partition: partition, qsort: qsort, hashFn: hashFn, hashBad: hashBad });
})();
