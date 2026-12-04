/* Simulations de la séance 4 : hachage, tri fusion, tri rapide.
   Dépend de sim.js (window.Sim), sim2.js, sim3.js (styles .t3-row et .t3-box). */
(function () {
  var S0 = window.Sim, h = S0.h, stepper = S0.stepper, codeBlock = S0.codeBlock, btn = S0.btn, clearOn = S0.clearOn;
  function $(s) { return typeof s === 'string' ? document.querySelector(s) : s; }

  var css = document.createElement('style');
  css.textContent = [
    '.a4 .pl4{font:700 22px var(--mono);color:var(--accent);text-align:center;min-height:52px;white-space:pre;line-height:1.1;margin-top:2px}',
    '.a4 .arr{padding-bottom:0}',
    '.a4 .alab{font:700 24px var(--font);color:var(--head);margin:6px 0 2px}',
    '.a4 .hrow{display:flex;align-items:center;gap:8px;margin:3px 0;min-height:46px}',
    '.a4 .hix{width:52px;height:46px;display:grid;place-items:center;border:3px solid var(--line);border-radius:10px;font:700 24px var(--mono);color:var(--muted);background:var(--panel);flex:none;transition:all .3s}',
    '.a4 .hix.hl{border-color:var(--blue);background:var(--accent-soft);color:var(--head)}',
    '.a4 .hcell{border:3px solid var(--head);border-radius:10px;background:var(--surface);font:700 24px var(--mono);color:var(--head);padding:1px 12px;min-width:52px;text-align:center;transition:all .3s}',
    '.a4 .hcell.hl{border-color:var(--blue);background:var(--accent-soft)}',
    '.a4 .hcell.ok{border-color:var(--ok);background:var(--ok-soft);color:var(--ok)}',
    '.a4 .hcell.new{border-color:var(--ok);background:var(--ok-soft);color:var(--ok);animation:a4pop .5s ease-out}',
    '.a4 .hcell.bad{border-color:var(--bad);background:var(--bad-soft);color:var(--bad)}',
    '@keyframes a4pop{from{opacity:0}to{opacity:1}}',
    '.a4 .hn{color:var(--muted);font:700 26px var(--mono)}',
    '.a4 .hnull{color:var(--muted);font:600 24px var(--mono)}',
    '.a4 .big4{font:700 34px var(--mono);color:var(--head)}',
    '.a4 .ops{font-size:28px}.a4 .ops small{font-size:22px}',
    '.a4 .t3-row{min-height:44px;gap:8px}.a4 .t3-box{font-size:22px;padding:0 10px}.a4 .t3-row .lab{min-width:120px;font-size:22px}',
    '.a4 .tbl4{border-collapse:collapse;font-size:26px}.a4 .tbl4 td,.a4 .tbl4 th{padding:5px 14px;border-bottom:2px solid var(--line);text-align:center}',
    '.a4 .bar4{height:30px;border-radius:8px;background:var(--blue);transition:width .4s;min-width:3px}',
    '.a4 .bar4.w{background:var(--warn)}.a4 .bar4.g{background:var(--ok)}.a4 .bar4.r{background:var(--bad)}',
    '.a4 .inp{font:700 28px var(--mono);width:150px;padding:4px 12px;border:3px solid var(--line);border-radius:10px;background:var(--surface);color:var(--head)}'
  ].join('\n');
  document.head.appendChild(css);

  function boxRow(label, items, o) {
    o = o || {};
    var row = h('div', { class: 't3-row' }, h('span', { class: 'lab' }, label));
    if (!items.length) row.appendChild(h('span', { class: 't3-box mt' }, o.empty || '—'));
    items.forEach(function (x, i) { row.appendChild(h('span', { class: 't3-box' + (o.hl === i ? ' hl' : '') + (o.ok ? ' ok' : '') }, String(x))); });
    return row;
  }

  /* ---------- dessin d'un tableau (avec pointeurs empilés sous les cases) ---------- */
  function drawArr(host, o) {
    var cw = o.cw || 70, ptrs = o.ptrs || {}, cls = o.cls || {};
    var w = h('div', { class: 'arr', style: '--cw:' + cw + 'px' });
    o.values.forEach(function (v, i) {
      var names = Object.keys(ptrs).filter(function (n) { return ptrs[n] === i; }).join(' ');
      w.appendChild(h('div', { class: 'ac ' + (cls[i] || '') }, h('div', { class: 'cell' }, String(v)), h('div', { class: 'idx' }, (o.idx0 || 0) + i), h('div', { class: 'pl4' }, names ? '▲\n' + names : '')));
    });
    host.appendChild(w);
  }
  function drawArrays(host, st, cfg) {
    host.innerHTML = '';
    st.arrs.forEach(function (a) {
      if (a.label) host.appendChild(h('div', { class: 'alab' }, a.label));
      var d = h('div'); host.appendChild(d);
      drawArr(d, { values: a.values, cls: a.cls, ptrs: a.ptrs, cw: a.cw || cfg.cw || 70, idx0: a.idx0 });
    });
  }
  /* table de hachage à chaînage : st.table = [[v,...],...] ; st.cls = { 'i': 'hl', 'i:p': 'ok'|'hl'|'new'|'bad' } */
  function drawChain(host, st) {
    host.innerHTML = '';
    if (st.cell !== undefined) {
      var c = st.cell, cc = c || { cle: '?', suivant: '?' };
      var fr = h('div', { class: 'hrow', style: 'min-height:50px;margin-bottom:8px' + (c ? '' : ';visibility:hidden') });
      fr.appendChild(h('span', { class: 'hix', style: 'width:auto;padding:0 14px;border-color:var(--blue);color:var(--head)' }, 'c'));
      fr.appendChild(h('span', { class: 'hn' }, '▸'));
      fr.appendChild(h('span', { class: 'hcell ' + (cc.cls || '') }, 'cle = ' + cc.cle));
      fr.appendChild(h('span', { class: 'hcell ' + (cc.cls || '') }, 'suivant = ' + cc.suivant));
      host.appendChild(fr);
    }
    st.table.forEach(function (ch, i) {
      var row = h('div', { class: 'hrow' }, h('span', { class: 'hix' + (st.cls && st.cls[i] === 'hl' ? ' hl' : '') }, String(i)));
      if (!ch.length) row.appendChild(h('span', { class: 'hnull' }, 'NULL'));
      else {
        ch.forEach(function (v, p) {
          row.appendChild(h('span', { class: 'hn' }, p ? '→' : '▸'));
          row.appendChild(h('span', { class: 'hcell ' + ((st.cls && st.cls[i + ':' + p]) || '') }, String(v)));
        });
        row.appendChild(h('span', { class: 'hn' }, '→')); row.appendChild(h('span', { class: 'hnull' }, 'NULL'));
      }
      host.appendChild(row);
    });
  }
  /* ---------- lecteur générique ----------
     steps : [{ line, note, arrs | table, vars:[txt], stack:[txt], ops:[n,label] }] */
  function playG(root, cfg) {
    root = $(root); root.classList.add('sim', 'a4');
    var steps = cfg.steps, cb, codeHold = h('div');
    var vis = h('div', { style: 'min-height:' + (cfg.visH || 200) + 'px' }), extra = h('div'), opsEl = h('div', { class: 'ops' });
    var note = h('div', { class: 'note', style: 'font-size:' + (cfg.noteSize || 24) + 'px;min-height:' + (cfg.noteH || 100) + 'px' });
    function setCode(lines) { cb = codeBlock(lines); cb.el.classList.add('sm'); cb.el.style.fontSize = (cfg.codeSize || 22) + 'px'; codeHold.innerHTML = ''; codeHold.appendChild(cb.el); }
    if (!cfg.noCode) setCode(cfg.code);
    function render(k) {
      var st = steps[k];
      if (st.table) drawChain(vis, st); else drawArrays(vis, st, cfg);
      if (cb) cb.lines.forEach(function (l, i) { l.classList.toggle('hl', i === st.line); });
      note.innerHTML = st.note || '';
      extra.innerHTML = '';
      if (st.vars) extra.appendChild(boxRow(cfg.varsLabel || 'Variables', st.vars, { empty: '—' }));
      if (st.stack) { var sk = st.stack.length > 3 ? ['… +' + (st.stack.length - 3)].concat(st.stack.slice(-3)) : st.stack; extra.appendChild(boxRow((cfg.stackLabel || 'Pile d’appels') + (st.stack.length > 3 ? ' (' + st.stack.length + ')' : ''), sk, { empty: 'vide', hl: sk.length - 1 })); }
      if (st.ops) { opsEl.innerHTML = ''; opsEl.append(String(st.ops[0]), h('small', null, st.ops[1])); } else opsEl.innerHTML = '';
    }
    var sp = stepper(function () { return steps.length; }, render, { delay: cfg.delay || 1500, noSpeed: true });
    var scen = h('div', { class: 'row', style: 'margin-bottom:10px;gap:10px' });
    if (cfg.scenarios) cfg.scenarios.forEach(function (sc, i) {
      var b = btn(sc.label, function () { clearOn(scen); b.classList.add('on'); steps = sc.steps; if (!cfg.noCode) setCode(sc.code || cfg.code); sp.reset(); }, 'sm' + (i === 0 ? ' on' : '')); scen.appendChild(b);
    });
    var right = h('div', { class: 'col', style: 'gap:10px;min-width:0' }, vis, extra, opsEl, note);
    var body = cfg.noCode ? right : h('div', { class: 'mb-side', style: 'grid-template-columns:' + (cfg.codeW || 640) + 'px minmax(0,1fr)' }, codeHold, right);
    root.append(cfg.scenarios ? scen : '', body, sp.el);
    sp.go(0);
    return { go: sp.go };
  }

  /* ============================ HACHAGE ============================ */
  var M = 7, KEYS = [12, 25, 19, 7, 33, 14];
  function shiftSteps(steps, k) { steps.forEach(function (st) { st.line += k; }); return steps; }
  function copyT(t) { return t.map(function (c) { return c.slice(); }); }

  /* ----- chaînage : insertion ----- */
  function chainInsSteps(concept) {
    var t = []; for (var q = 0; q < M; q++) t.push([]);
    var steps = [];
    function S(o) { o.table = copyT(t); if (!concept && o.cell === undefined) o.cell = null; steps.push(o); }
    S({ line: 0, note: concept ? 'Une table de <b>' + M + ' cases</b>, toutes vides. Chaque case contiendra une <b>chaîne</b> (une liste) des clés qui y tombent.' : 'La table est un tableau de <b>' + M + ' pointeurs</b>, tous à <b>NULL</b> : chaque case est une liste chaînée vide.', cls: {}, vars: [] });
    KEYS.forEach(function (k) {
      var i = k % M, was = t[i].slice(), hl = {}; hl[i] = 'hl';
      if (!concept) S({ line: 0, note: 'Appel <b>inserer(table, ' + k + ')</b> : le paramètre <b>cle</b> vaut <b>' + k + '</b>.', cls: {}, vars: ['cle = ' + k] });
      S({ line: 1, note: concept ? 'On veut ranger <b>' + k + '</b>. Adresse : <b>' + k + ' mod ' + M + ' = ' + i + '</b>. Sa case est la <b>case ' + i + '</b>.' : '<b>i = ' + k + ' % ' + M + '</b> donne <b>' + i + '</b> : le nouvel élément ira dans la case ' + i + '.', cls: hl, vars: ['cle = ' + k, 'i = ' + i] });
      if (!concept) {
        S({ line: 2, note: '<b>malloc</b> réserve la mémoire d’une cellule (en haut). Elle existe, mais ses champs ne sont pas encore remplis : on ne sait pas ce qu’ils contiennent (?).', cls: hl, vars: ['cle = ' + k, 'i = ' + i, 'c = nouvelle cellule'], cell: { cle: '?', suivant: '?', cls: 'hl' } });
        S({ line: 3, note: '<b>c->cle = ' + k + '</b> : on range la clé dans la cellule.', cls: hl, vars: ['cle = ' + k, 'i = ' + i, 'c->cle = ' + k], cell: { cle: k, suivant: '?', cls: 'hl' } });
        var c2 = {}; c2[i] = 'hl'; if (was.length) c2[i + ':0'] = 'hl';
        S({ line: 4, note: '<b>c->suivant = table[' + i + ']</b> : ' + (was.length ? 'la cellule pointe vers l’ancienne tête de la chaîne, <b>' + was[0] + '</b> (en bleu).' : 'la case ' + i + ' vaut <b>NULL</b> : la cellule ne pointe vers rien.'), cls: c2, vars: ['i = ' + i, 'c->suivant = ' + (was.length ? was[0] : 'NULL')], cell: { cle: k, suivant: was.length ? was[0] : 'NULL', cls: 'hl' } });
      }
      t[i].unshift(k);
      var cl = {}; cl[i] = 'hl'; cl[i + ':0'] = 'new';
      S({ line: 5, note: concept ? (was.length ? '<b>Collision</b> : la case ' + i + ' contenait déjà ' + was.join(', ') + '. On ne l’écrase pas : <b>' + k + '</b> se place en <b>tête de la chaîne</b>.' : 'La case était vide : <b>' + k + '</b> y est placé.') : '<b>table[' + i + '] = c</b> : la case pointe maintenant vers la nouvelle cellule, qui devient la tête (en vert).' + (was.length ? ' C’est une <b>collision</b>, résolue par la chaîne.' : ''), cls: cl, vars: ['i = ' + i] });
    });
    var longest = Math.max.apply(null, t.map(function (c) { return c.length; }));
    S({ line: 6, note: KEYS.length + ' clés dans ' + M + ' cases : <b>facteur de charge α = ' + KEYS.length + ' / ' + M + ' ≈ ' + (KEYS.length / M).toFixed(2).replace('.', ',') + '</b>. La plus longue chaîne a <b>' + longest + '</b> éléments. Chaque insertion a coûté le <b>même</b> petit nombre d’opérations.', cls: {}, vars: [] });
    return { steps: steps, table: t };
  }
  function chainSearchSteps(t, k, concept) {
    var steps = [], i = k % M, ch = t[i], cnt = 0;
    function S(o) { o.table = copyT(t); if (!concept) o.cell = null; steps.push(o); }
    function slot(extra) { var c = {}; c[i] = 'hl'; Object.keys(extra || {}).forEach(function (x) { c[x] = extra[x]; }); return c; }
    if (!concept) S({ line: 0, note: 'Appel <b>chercher(table, ' + k + ')</b> : le paramètre <b>cle</b> vaut <b>' + k + '</b>.', cls: {}, vars: ['cle = ' + k], ops: [0, 'comparaisons'] });
    var h0 = {}; if (ch.length) h0[i + ':0'] = 'hl';
    S({ line: 1, note: concept ? 'On cherche <b>' + k + '</b>. Adresse : <b>' + k + ' mod ' + M + ' = ' + i + '</b>. On ne regarde <b>que la case ' + i + '</b> : les ' + (M - 1) + ' autres cases sont ignorées.' : '<b>c = table[' + k + ' % ' + M + ']</b> = table[' + i + '] : <b>c</b> désigne la tête de la chaîne de la case ' + i + (ch.length ? ' (<b>' + ch[0] + '</b>).' : ', qui est <b>NULL</b>.'), cls: slot(h0), vars: ['cle = ' + k, 'c = ' + (ch.length ? 'cellule(' + ch[0] + ')' : 'NULL')], ops: [0, 'comparaisons'] });
    for (var p = 0; p < ch.length; p++) {
      cnt++;
      var hit = ch[p] === k, cur = {}; cur[i + ':' + p] = hit ? 'ok' : 'hl';
      S({ line: 2, note: concept ? '<b>' + ch[p] + (hit ? ' = ' : ' ≠ ') + k + '</b> ' + (hit ? ': trouvé ! La recherche s’arrête.' : ': ce n’est pas lui, on passe au suivant de la chaîne.') : 'Test <b>c != NULL && c->cle != cle</b> : c n’est pas NULL, et <b>' + ch[p] + (hit ? ' = ' : ' ≠ ') + k + '</b> ' + (hit ? ': la deuxième condition est <b>fausse</b>, on sort de la boucle : la clé est trouvée.' : ': les deux conditions sont <b>vraies</b>, on entre dans la boucle.'), cls: slot(cur), vars: ['cle = ' + k, 'c->cle = ' + ch[p]], ops: [cnt, 'comparaisons'] });
      if (hit) { S({ line: 4, note: '<b>return c</b> : on renvoie la cellule trouvée. Coût : <b>' + cnt + '</b> comparaison' + (cnt > 1 ? 's' : '') + ', quelle que soit la taille de la table.', cls: slot(cur), vars: ['résultat = cellule(' + k + ')'], ops: [cnt, 'comparaisons'] }); return steps; }
      var c2 = {}; c2[i + ':' + p] = 'bad'; if (p + 1 < ch.length) c2[i + ':' + (p + 1)] = 'hl';
      S({ line: 3, note: '<b>c = c->suivant</b> : on avance dans la chaîne' + (p + 1 < ch.length ? ', vers <b>' + ch[p + 1] + '</b>.' : ' : on arrive à <b>NULL</b>.'), cls: slot(c2), vars: ['cle = ' + k, 'c = ' + (p + 1 < ch.length ? 'cellule(' + ch[p + 1] + ')' : 'NULL')], ops: [cnt, 'comparaisons'] });
    }
    S({ line: 2, note: concept ? (ch.length ? 'On a parcouru toute la chaîne sans trouver ' + k + '.' : 'La case ' + i + ' est vide : rien à parcourir.') : 'Test <b>c != NULL && …</b> : <b>c == NULL</b>, la première condition est <b>fausse</b> : on sort de la boucle' + (ch.length ? ' après avoir parcouru toute la chaîne.' : ' sans y être entré.'), cls: slot(), vars: ['c = NULL'], ops: [cnt, 'comparaisons'] });
    S({ line: 4, note: '<b>return c</b> renvoie <b>NULL</b> : <b>' + k + '</b> est absent. On n’a lu que <b>' + cnt + '</b> cellule' + (cnt > 1 ? 's' : '') + ', alors que la table en contient ' + KEYS.length + '.', cls: slot(), vars: ['résultat = NULL'], ops: [cnt, 'comparaisons'] });
    return steps;
  }
  var CODE_CINS = ['void inserer(Cell *table[], int cle) {', '    int i = cle % M;', '    Cell *c = malloc(sizeof(Cell));', '    c->cle = cle;', '    c->suivant = table[i];', '    table[i] = c;', '}'];
  var CODE_CSRCH = ['Cell *chercher(Cell *table[], int cle) {', '    Cell *c = table[cle % M];', '    while (c != NULL && c->cle != cle)', '        c = c->suivant;', '    return c;', '}'];
  function hashChain(root, o) {
    o = o || {}; var cn = !!o.noCode, ins = chainInsSteps(cn), t = ins.table;
    var sc = [{ label: 'Insérer 12, 25, 19, 7, 33, 14', steps: ins.steps, code: CODE_CINS }, { label: 'Chercher 12 (au fond de la chaîne)', steps: chainSearchSteps(t, 12, cn), code: CODE_CSRCH }, { label: 'Chercher 21 (absent)', steps: chainSearchSteps(t, 21, cn), code: CODE_CSRCH }, { label: 'Chercher 25', steps: chainSearchSteps(t, 25, cn), code: CODE_CSRCH }];
    sc.forEach(function (x) { shiftSteps(x.steps, 2); x.code = ['#define M 7   // taille de la table', ''].concat(x.code); });
    playG(root, { code: sc[0].code, steps: sc[0].steps, scenarios: sc, noCode: cn, codeW: 700, codeSize: 22, delay: 1400, visH: 430, noteH: 90 });
  }

  /* ----- sondage linéaire ----- */
  function openArr(t, cls, ptrs) { return [{ label: 'Table t (· = case vide)', values: t.map(function (v) { return v == null ? '·' : v === 'x' ? '†' : v; }), cls: cls || {}, ptrs: ptrs || {}, cw: 72 }]; }
  function openInsSteps(concept) {
    var t = []; for (var q = 0; q < M; q++) t.push(null);
    var steps = [];
    function S(o) { steps.push(o); }
    function one(i, c) { var o = {}; o[i] = c; return o; }
    S({ line: 0, note: concept ? 'Une table de <b>' + M + ' cases</b> vides. Ici <b>une seule clé par case</b> : s’il y a collision, on cherche une autre case libre.' : 'Le tableau <b>t</b> a ' + M + ' cases, toutes à <b>VIDE</b>. Une seule clé par case.', arrs: openArr(t) });
    KEYS.forEach(function (k) {
      var i = k % M, probes = 0;
      if (!concept) S({ line: 0, note: 'Appel <b>inserer(t, ' + k + ')</b> : le paramètre <b>cle</b> vaut <b>' + k + '</b>.', arrs: openArr(t), vars: ['cle = ' + k] });
      S({ line: 1, note: concept ? 'On range <b>' + k + '</b>. Adresse de départ : <b>' + k + ' mod ' + M + ' = ' + i + '</b>.' : '<b>i = ' + k + ' % ' + M + '</b> = ' + i + ' : case de départ.', arrs: openArr(t, one(i, 'cur'), { i: i }), vars: ['cle = ' + k, 'i = ' + i] });
      for (;;) {
        var occ = t[i] != null;
        if (concept) { if (occ) S({ line: 2, note: 'La case ' + i + ' contient <b>' + t[i] + '</b> : elle est <b>occupée</b>. <b>Collision</b> : on essaie la case suivante.', arrs: openArr(t, one(i, 'bad'), { i: i }), vars: ['cle = ' + k, 'i = ' + i] }); }
        else S({ line: 2, note: 'Test <b>t[' + i + '] != VIDE</b> : la case ' + i + (occ ? ' contient <b>' + t[i] + '</b>, le test est <b>vrai</b> : on entre dans la boucle.' : ' est <b>vide</b>, le test est <b>faux</b> : on sort de la boucle.'), arrs: openArr(t, one(i, occ ? 'bad' : 'cur'), { i: i }), vars: ['cle = ' + k, 'i = ' + i, 't[i] != VIDE : ' + (occ ? 'vrai' : 'faux')] });
        if (!occ) break;
        probes++;
        var nx = (i + 1) % M;
        S({ line: 3, note: concept ? 'On avance d’une case : <b>' + nx + '</b>' + (nx === 0 ? ' (après la dernière case, on revient à 0 : la table est <b>circulaire</b>).' : '.') : '<b>i = (i + 1) % M</b> = ' + nx + (nx === 0 ? ' : on revient au début du tableau.' : '.'), arrs: openArr(t, one(nx, 'cur'), { i: nx }), vars: ['cle = ' + k, 'i = ' + nx] });
        i = nx;
      }
      t[i] = k;
      S({ line: 4, note: (concept ? 'La case ' + i + ' est vide : on y range <b>' + k + '</b>' : '<b>t[' + i + '] = ' + k + '</b> : on range la clé dans la case libre') + (probes ? ' après <b>' + probes + '</b> case' + (probes > 1 ? 's' : '') + ' occupée' + (probes > 1 ? 's' : '') + ' rencontrée' + (probes > 1 ? 's' : '') + '.' : ' tout de suite.'), arrs: openArr(t, one(i, 'found'), { i: i }), vars: ['i = ' + i] });
    });
    S({ line: 5, note: 'Les clés qui tombent dans la même zone forment des <b>paquets</b> de cases occupées : plus la table se remplit, plus les paquets grossissent et plus les <b>recherches s’allongent</b>. Ici α = ' + KEYS.length + ' / ' + M + ' ≈ ' + (KEYS.length / M).toFixed(2).replace('.', ',') + '.', arrs: openArr(t, {}, {}) });
    return { steps: steps, t: t };
  }
  function openSearchSteps(t, k, concept) {
    var steps = [], i = k % M, cnt = 0;
    function one(x, c) { var o = {}; o[x] = c; return o; }
    if (!concept) steps.push({ line: 0, note: 'Appel <b>chercher(t, ' + k + ')</b> : le paramètre <b>cle</b> vaut <b>' + k + '</b>.', arrs: openArr(t), vars: ['cle = ' + k], ops: [0, 'cases lues'] });
    steps.push({ line: 1, note: concept ? 'On cherche <b>' + k + '</b>. On part de sa case : <b>' + k + ' mod ' + M + ' = ' + i + '</b>.' : '<b>i = ' + k + ' % ' + M + '</b> = ' + i + ' : case de départ.', arrs: openArr(t, one(i, 'cur'), { i: i }), vars: ['cle = ' + k, 'i = ' + i], ops: [0, 'cases lues'] });
    for (;;) {
      var occ = t[i] != null;
      if (!concept) steps.push({ line: 2, note: 'Test <b>t[' + i + '] != VIDE</b> : la case ' + i + (occ ? ' contient <b>' + t[i] + '</b>, le test est <b>vrai</b> : on entre dans la boucle.' : ' est <b>vide</b>, le test est <b>faux</b> : on sort de la boucle. Si ' + k + ' était dans la table, il aurait été placé au plus tard ici : il est donc <b>absent</b>.'), arrs: openArr(t, one(i, occ ? 'cur' : 'acc'), { i: i }), vars: ['cle = ' + k, 'i = ' + i, 't[i] != VIDE : ' + (occ ? 'vrai' : 'faux')], ops: [cnt + (occ ? 0 : 1), 'cases lues'] });
      if (!occ) break;
      cnt++;
      var hit = t[i] === k;
      steps.push({ line: 3, note: (concept ? '' : 'Test <b>t[i] == cle</b> : ') + '<b>t[' + i + '] = ' + t[i] + '</b> ' + (hit ? '= ' + k + ' : <b>trouvé</b> à la case ' + i + '.' : '≠ ' + k + ' : ce n’est pas lui, mais la case est occupée : <b>il a pu être poussé plus loin</b>.'), arrs: openArr(t, one(i, hit ? 'found' : 'bad'), { i: i }), vars: ['cle = ' + k, 'i = ' + i], ops: [cnt, 'cases lues'] });
      if (hit) { steps.push({ line: 3, note: '<b>return i</b> : l’indice <b>' + i + '</b> est renvoyé après <b>' + cnt + '</b> case' + (cnt > 1 ? 's' : '') + ' lue' + (cnt > 1 ? 's' : '') + '.', arrs: openArr(t, one(i, 'found'), { i: i }), vars: ['résultat = ' + i], ops: [cnt, 'cases lues'] }); return steps; }
      var nx = (i + 1) % M;
      steps.push({ line: 4, note: concept ? 'On avance d’une case : <b>' + nx + '</b>.' : '<b>i = (i + 1) % M</b> = ' + nx + ' : on passe à la case suivante.', arrs: openArr(t, one(nx, 'cur'), { i: nx }), vars: ['cle = ' + k, 'i = ' + nx], ops: [cnt, 'cases lues'] });
      i = nx;
    }
    if (concept) steps.push({ line: 2, note: 'La case ' + i + ' est <b>vide</b> : si ' + k + ' était dans la table, il aurait été placé au plus tard ici. Donc <b>' + k + ' est absent</b>.', arrs: openArr(t, one(i, 'acc'), { i: i }), vars: ['cle = ' + k, 'i = ' + i], ops: [cnt + 1, 'cases lues'] });
    steps.push({ line: 6, note: '<b>return -1</b> : absent, après avoir lu <b>' + cnt + '</b> case' + (cnt > 1 ? 's' : '') + ' occupée' + (cnt > 1 ? 's' : '') + ' puis une case vide : <b>' + (cnt + 1) + '</b> cases lues. La case vide est le <b>signal d’arrêt</b>.', arrs: openArr(t, one(i, 'acc'), { i: i }), vars: ['résultat = -1'], ops: [cnt + 1, 'cases lues'] });
    return steps;
  }
  var CODE_OINS = ['void inserer(int t[], int cle) {', '    int i = cle % M;', '    while (t[i] != VIDE)', '        i = (i + 1) % M;', '    t[i] = cle;', '}'];
  var CODE_OSRCH = ['int chercher(int t[], int cle) {', '    int i = cle % M;', '    while (t[i] != VIDE) {', '        if (t[i] == cle) return i;', '        i = (i + 1) % M;', '    }', '    return -1;   // case vide : absent', '}'];
  function hashOpen(root, o) {
    o = o || {}; var cn = !!o.noCode, ins = openInsSteps(cn), t = ins.t;
    var sc = [{ label: 'Insérer 12, 25, 19, 7, 33, 14', steps: ins.steps, code: CODE_OINS }, { label: 'Chercher 33 (présent)', steps: openSearchSteps(t, 33, cn), code: CODE_OSRCH }, { label: 'Chercher 21 (absent)', steps: openSearchSteps(t, 21, cn), code: CODE_OSRCH }];
    sc.forEach(function (x) { shiftSteps(x.steps, 3); x.code = ['#define M 7      // taille de la table', '#define VIDE -1   // case libre', ''].concat(x.code); });
    playG(root, { code: sc[0].code, steps: sc[0].steps, scenarios: sc, noCode: cn, codeW: 700, codeSize: 22, delay: 1400, visH: 190, noteH: 84, cw: 72 });
  }

  /* ----- fonction de hachage sur des mots ----- */
  function hashFn(root) {
    root = $(root); root.classList.add('sim', 'a4');
    var m = 7, word = 'algo', inp = h('input', { class: 'inp', style: 'width:230px', value: word, maxlength: 12, 'aria-label': 'Mot' });
    var chips = h('div', { class: 'row', style: 'gap:10px;flex-wrap:wrap' });
    var out = h('div'), tab = h('div');
    ['algo', 'file', 'table', 'graphe', 'code', 'rabat', 'INPT', 'arbre'].forEach(function (w) { chips.appendChild(btn(w, function () { inp.value = w; draw(); }, 'sm')); });
    function hv(s) { var sum = 0; for (var i = 0; i < s.length; i++) sum += s.charCodeAt(i); return sum; }
    function draw() {
      var s = inp.value || ''; var total = hv(s), a = total % m;
      var tr = '<tr><th>lettre</th>' + s.split('').map(function (c) { return '<td class="mono"><b>' + c + '</b></td>'; }).join('') + '</tr><tr><th>code</th>' + s.split('').map(function (c) { return '<td class="mono">' + c.charCodeAt(0) + '</td>'; }).join('') + '</tr>';
      out.innerHTML = '<table class="tbl4">' + tr + '</table><div style="font-size:30px;margin-top:14px">Somme des codes : <b class="mono">' + (s.split('').map(function (c) { return c.charCodeAt(0); }).join(' + ') || '0') + ' = ' + total + '</b></div><div style="font-size:32px;margin-top:8px"><span class="mono">h("' + s + '") = ' + total + ' mod ' + m + ' = </span><b class="mono" style="color:var(--accent);font-size:40px">' + a + '</b></div>';
      tab.innerHTML = '';
      var row = h('div', { class: 'arr', style: '--cw:84px;padding-bottom:0' });
      for (var i = 0; i < m; i++) row.appendChild(h('div', { class: 'ac' + (i === a ? ' found' : '') }, h('div', { class: 'cell' }, i === a ? s : ''), h('div', { class: 'idx' }, i)));
      tab.appendChild(row);
    }
    inp.addEventListener('input', draw);
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 14px' }, h('label', { style: 'font-size:26px' }, 'Mot : ', inp), chips), out, h('div', { class: 'alab', style: 'margin-top:18px' }, 'La table (7 cases) : le mot est rangé à l’adresse calculée'), tab);
    draw();
  }

  /* ----- les défauts de la somme des lettres : répartition de 18 mots ----- */
  function hashBad(root) {
    root = $(root); root.classList.add('sim', 'a4');
    var WORDS = ['algo', 'arbre', 'tas', 'tri', 'rit', 'pile', 'liste', 'tableau', 'file', 'table', 'graphe', 'code', 'rabat', 'INPT', 'hash', 'noeud', 'cle', 'racine'], m = 7, mode = 'sum';
    function hs(s) { var x = 0; for (var i = 0; i < s.length; i++) x += s.charCodeAt(i); return x % m; }
    function hp(s) { var x = 0; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % m; return x; }
    var modes = h('div', { class: 'row', style: 'gap:10px;margin-bottom:10px' }), out = h('div'), msg = h('div', { class: 'note', style: 'font-size:27px;min-height:96px;margin-top:10px' });
    var b1 = btn('Somme des lettres', function () { mode = 'sum'; clearOn(modes); b1.classList.add('on'); draw(); }, 'sm on'), b2 = btn('Fonction qui tient compte de l’ordre', function () { mode = 'ord'; clearOn(modes); b2.classList.add('on'); draw(); }, 'sm');
    modes.append(b1, b2);
    root.append(modes, h('div', { class: 'small', style: 'margin-bottom:6px' }, '18 mots rangés dans une table de 7 cases. « tri » et « rit » sont des anagrammes.'), out, msg);
    function draw() {
      var f = mode === 'sum' ? hs : hp, slots = []; for (var i = 0; i < m; i++) slots.push([]);
      WORDS.forEach(function (w) { slots[f(w)].push(w); });
      var mx = Math.max.apply(null, slots.map(function (s) { return s.length; })), empt = slots.filter(function (s) { return !s.length; }).length;
      var same = f('tri') === f('rit');
      out.innerHTML = '';
      slots.forEach(function (s, i) {
        var row = h('div', { class: 'hrow', style: 'min-height:44px;flex-wrap:wrap' }, h('span', { class: 'hix' + (s.length === mx ? ' hl' : ''), style: 'height:44px' }, String(i)));
        if (!s.length) row.appendChild(h('span', { class: 'hnull' }, 'vide'));
        s.forEach(function (w) { row.appendChild(h('span', { class: 'hcell' + ((w === 'tri' || w === 'rit') ? (same ? ' bad' : ' ok') : ''), style: 'font-size:23px;padding:1px 12px' }, w)); });
        out.appendChild(row);
      });
      msg.innerHTML = (mode === 'sum' ? '<b>Somme des lettres</b> : ' : '<b>Fonction qui tient compte de l’ordre</b> (<span class="mono">h = (…(c₀ × 31 + c₁) × 31 + c₂ …) mod 7</span>) : ') + 'la case la plus remplie contient <b>' + mx + '</b> mots sur 18, <b>' + empt + '</b> case' + (empt > 1 ? 's' : '') + ' vide' + (empt > 1 ? 's' : '') + '. « tri » et « rit » ' + (same ? 'tombent <b>toujours</b> dans la même case.' : 'sont dans des cases <b>différentes</b>.') + (mode === 'sum' ? ' Près de la moitié des mots est dans la même case : <b>on a recréé une liste</b>.' : ' La répartition est plus régulière.');
    }
    draw();
  }

  /* ----- paradoxe des anniversaires ----- */
  function birthday(root) {
    root = $(root); root.classList.add('sim', 'a4');
    var n = 23, m = 365;
    var sn = h('input', { type: 'range', min: 2, max: 80, value: n, 'aria-label': 'n' }), lab = h('span', { class: 'mono', style: 'font:700 30px var(--mono);color:var(--accent)' });
    var sm = h('select', { 'aria-label': 'm', style: 'font-size:24px' }, h('option', { value: 365, selected: true }, 'm = 365 (jours de l’année)'), h('option', { value: 1000 }, 'm = 1 000 cases'), h('option', { value: 100000 }, 'm = 100 000 cases'));
    var bar = h('div', { class: 'bar4 w', style: 'width:0' }), txt = h('div', { style: 'font-size:30px;margin-top:14px;line-height:1.5' });
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 14px' }, h('label', null, 'n = ', sn, ' ', lab), sm),
      h('div', { class: 'alab' }, 'Probabilité qu’au moins deux clés tombent dans la même case'), h('div', { style: 'background:var(--panel);border-radius:8px;border:2px solid var(--line);padding:3px' }, bar), txt);
    function p(nn, mm) { var q = 1; for (var i = 0; i < nn; i++) q *= (1 - i / mm); return 1 - q; }
    function draw() {
      n = +sn.value; m = +sm.value; var pr = p(n, m);
      lab.textContent = n; bar.style.width = (pr * 100).toFixed(1) + '%'; bar.className = 'bar4 ' + (pr > .5 ? 'r' : 'w');
      txt.innerHTML = '<b>' + n + '</b> clés réparties au hasard dans <b>' + m.toLocaleString('fr-FR') + '</b> cases : probabilité d’une collision = <b class="mono">' + (pr * 100).toFixed(1).replace('.', ',') + ' %</b>.' + (pr > .5 ? '<br><b>Plus d’une chance sur deux</b>, alors que la table est presque vide (' + (n / m * 100 < 1 ? 'moins de 1 %' : (n / m * 100).toFixed(0) + ' %') + ' des cases).' : '<br>Encore faible, mais elle augmente très vite avec n.');
    }
    sn.addEventListener('input', draw); sm.addEventListener('change', draw); draw();
  }

  /* ----- coût selon le facteur de charge (simulation réelle) ----- */
  function hashLoad(root) {
    root = $(root); root.classList.add('sim', 'a4');
    var MM = 101, a = 0.5;
    var sl = h('input', { type: 'range', min: 10, max: 95, value: 50, 'aria-label': 'Facteur de charge' }), lab = h('span', { class: 'mono', style: 'font:700 30px var(--mono);color:var(--accent)' });
    var out = h('div');
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 12px' }, h('label', null, 'Facteur de charge α = ', sl, ' ', lab)), out);
    var seed;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed; }
    function measure(alpha) {
      var tr = 40, n = Math.round(alpha * MM), cu = 0, ou = 0, cs = 0, os = 0;
      for (var z = 0; z < tr; z++) {
        seed = 1234 + z * 7919;
        var ch = [], op = [], i; for (i = 0; i < MM; i++) { ch.push([]); op.push(null); }
        var keys = [];
        for (i = 0; i < n; i++) {
          var k = rnd(); keys.push(k); ch[k % MM].unshift(k);
          var s = k % MM; while (op[s] != null) s = (s + 1) % MM; op[s] = k;
        }
        var tot = 0, tot2 = 0;
        keys.forEach(function (k2) { tot += ch[k2 % MM].indexOf(k2) + 1; var s2 = k2 % MM, c = 1; while (op[s2] !== k2) { s2 = (s2 + 1) % MM; c++; } tot2 += c; });
        cs += tot / n; os += tot2 / n;
        var u1 = 0, u2 = 0;
        for (i = 0; i < MM; i++) { u1 += ch[i].length; var s3 = i, c3 = 1; while (op[s3] != null) { s3 = (s3 + 1) % MM; c3++; } u2 += c3; }
        cu += u1 / MM; ou += u2 / MM;
      }
      return { cs: cs / tr, os: os / tr, cu: cu / tr, ou: ou / tr };
    }
    function f(x) { return x.toFixed(2).replace('.', ','); }
    function draw() {
      var al = +sl.value / 100; lab.textContent = al.toFixed(2).replace('.', ',');
      var r = measure(al), thC = 1 + al / 2, thO = .5 * (1 + 1 / (1 - al)), thCu = al, thOu = .5 * (1 + 1 / ((1 - al) * (1 - al)));
      var mx = Math.max(10, r.ou * 1.05);
      function row(name, v, cls) { return '<div style="display:grid;grid-template-columns:330px 1fr 90px;gap:14px;align-items:center;margin:7px 0"><span style="font-size:26px">' + name + '</span><div style="background:var(--panel);border-radius:8px;border:2px solid var(--line);padding:3px"><div class="bar4 ' + cls + '" style="width:' + Math.min(100, v / mx * 100).toFixed(1) + '%"></div></div><b class="mono" style="font-size:28px">' + f(v) + '</b></div>'; }
      out.innerHTML = '<div class="alab">Recherche d’une clé <u>présente</u> : nombre moyen de cases lues</div>' + row('Chaînage', r.cs, 'g') + row('Sondage linéaire', r.os, 'w') +
        '<div class="alab" style="margin-top:12px">Recherche d’une clé <u>absente</u> : nombre moyen de cases lues</div>' + row('Chaînage', r.cu + 1, 'g') + row('Sondage linéaire', r.ou, 'w') +
        '<div class="note" style="font-size:26px;margin-top:12px">Table de ' + MM + ' cases, ' + Math.round(al * MM) + ' clés au hasard (moyenne de 40 essais). Formules : chaînage ≈ ' + f(thC) + ' (présente) et ' + f(1 + thCu) + ' (absente) ; sondage ≈ ' + f(thO) + ' et ' + f(thOu) + '.' + (al > .8 ? ' <b>Au-delà de 0,8 le sondage linéaire s’effondre.</b>' : '') + '</div>';
    }
    sl.addEventListener('input', draw); draw();
  }

  /* ----- bac à sable : table de hachage ----- */
  function hashPlay(root) {
    root = $(root); root.classList.add('sim', 'a4');
    var mode = 'chain', m = 7, ch, op;
    var inp = h('input', { class: 'inp', type: 'number', value: 33, min: 0, max: 999, 'aria-label': 'Clé' });
    var msg = h('div', { class: 'note', style: 'font-size:27px;min-height:92px;margin-top:10px' }), vis = h('div', { style: 'min-height:300px' }), info = h('div', { class: 'ops', style: 'font-size:30px' });
    var modes = h('div', { class: 'row', style: 'gap:10px;margin-bottom:10px' });
    function reset() { ch = []; op = []; for (var i = 0; i < m; i++) { ch.push([]); op.push(null); } }
    function setMode(x, b) { mode = x; clearOn(modes); b.classList.add('on'); reset(); say('Table vide. Choisissez une clé et insérez-la.'); draw(); }
    var b1 = btn('Chaînage', function () { setMode('chain', b1); }, 'sm on'), b2 = btn('Sondage linéaire', function () { setMode('open', b2); }, 'sm');
    modes.append(b1, b2);
    function say(t, hl) { msg.innerHTML = t; }
    function count() { return mode === 'chain' ? ch.reduce(function (s, c) { return s + c.length; }, 0) : op.filter(function (x) { return x != null && x !== 'x'; }).length; }
    function draw(hl) {
      hl = hl || {};
      if (mode === 'chain') { var cls = {}; if (hl.slot != null) cls[hl.slot] = 'hl'; if (hl.item) cls[hl.item] = hl.kind || 'ok'; vis.innerHTML = ''; drawChain(vis, { table: ch, cls: cls }); }
      else { vis.innerHTML = ''; var c2 = {}; if (hl.slot != null) c2[hl.slot] = hl.kind === 'bad' ? 'bad' : 'found'; drawArr(vis, { values: op.map(function (v) { return v == null ? '·' : v === 'x' ? '†' : v; }), cls: c2, ptrs: {}, cw: 72 }); }
      var n = count(); info.textContent = 'α = ' + n + ' / ' + m + ' = ' + (n / m).toFixed(2).replace('.', ',');
    }
    function key() { var k = parseInt(inp.value, 10); return isNaN(k) ? null : k; }
    function doSearch(k) {
      var i = k % m, c = 0;
      if (mode === 'chain') { for (var p = 0; p < ch[i].length; p++) { c++; if (ch[i][p] === k) return { found: true, slot: i, item: i + ':' + p, c: c }; } return { found: false, slot: i, c: c }; }
      var s = i; while (c < m && op[s] != null) { c++; if (op[s] === k) return { found: true, slot: s, c: c }; s = (s + 1) % m; }
      return { found: false, slot: s, c: c };
    }
    function ins(k) {
      var r = doSearch(k); if (r.found) { say('<b>' + k + '</b> est déjà dans la table (' + r.c + ' comparaison' + (r.c > 1 ? 's' : '') + ').'); draw(r); return; }
      var i = k % m;
      if (mode === 'chain') { var was = ch[i].length; ch[i].unshift(k); say('<b>' + k + ' mod ' + m + ' = ' + i + '</b> : placé en tête de la chaîne de la case ' + i + (was ? ' (<b>collision</b> avec ' + was + ' autre' + (was > 1 ? 's' : '') + ').' : ' (case vide).')); draw({ slot: i, item: i + ':0', kind: 'new' }); return; }
      var s = i, pr = 0; while (op[s] != null && op[s] !== 'x' && pr < m) { s = (s + 1) % m; pr++; }
      if (pr >= m) { say('<b>Table pleine</b> : plus aucune case libre. Il faudrait l’agrandir.'); return; }
      op[s] = k; say('<b>' + k + ' mod ' + m + ' = ' + i + '</b> : ' + (pr ? 'la case ' + i + ' est occupée, on avance de <b>' + pr + '</b> case' + (pr > 1 ? 's' : '') + ' : rangé en case ' + s + '.' : 'case libre, rangé en case ' + s + '.')); draw({ slot: s });
    }
    function sea(k) {
      var r = doSearch(k); say(r.found ? '<b>' + k + '</b> trouvé en <b>' + r.c + '</b> comparaison' + (r.c > 1 ? 's' : '') + '.' : '<b>' + k + '</b> absent : ' + (mode === 'chain' ? 'chaîne de la case ' + r.slot + ' parcourue en entier (' + r.c + ' comparaison' + (r.c > 1 ? 's' : '') + ').' : 'arrêt sur une case vide après ' + r.c + ' case' + (r.c > 1 ? 's' : '') + ' lue' + (r.c > 1 ? 's' : '') + '.')); draw(r.found ? r : { slot: r.slot, kind: 'bad' });
    }
    function del(k) {
      var r = doSearch(k); if (!r.found) { say('<b>' + k + '</b> n’est pas dans la table : rien à supprimer.'); draw({ slot: r.slot, kind: 'bad' }); return; }
      if (mode === 'chain') { ch[r.slot].splice(+r.item.split(':')[1], 1); say('<b>' + k + '</b> est retiré de sa chaîne. Les autres éléments ne bougent pas.'); draw({ slot: r.slot }); }
      else { op[r.slot] = 'x'; say('<b>' + k + '</b> est remplacé par une <b>pierre tombale †</b>, et non par une case vide : une case vide couperait les chaînes de sondage et on ne retrouverait plus les clés placées derrière.'); draw({ slot: r.slot }); }
    }
    function rand() { reset(); var seed = Date.now() % 1000; for (var z = 0; z < 5; z++) { seed = (seed * 37 + 11) % 997; var k = seed % 100; if (!doSearch(k).found) { var i = k % m; if (mode === 'chain') ch[i].unshift(k); else { var s = i; while (op[s] != null) s = (s + 1) % m; op[s] = k; } } } say('Table remplie avec 5 clés au hasard.'); draw(); }
    var ctl = h('div', { class: 'ctl', style: 'margin:6px 0' }, h('label', { style: 'font-size:26px' }, 'Clé : ', inp),
      btn('Insérer', function () { var k = key(); if (k != null) ins(k); }, 'pri'), btn('Chercher', function () { var k = key(); if (k != null) sea(k); }), btn('Supprimer', function () { var k = key(); if (k != null) del(k); }),
      btn('Remplir', rand), btn('Vider', function () { reset(); say('Table vidée.'); draw(); }));
    root.append(modes, ctl, vis, info, msg);
    reset(); say('Table vide. Insérez par exemple 12, 19, 33 (ils tombent tous dans la case 5).'); draw();
  }

  /* ----- mini moteur de recherche (aperçu du projet pilote) ----- */
  function miniSearch(root) {
    root = $(root); root.classList.add('sim', 'a4');
    var DOCS = ['les arbres binaires de recherche', 'le tas et la file de priorité', 'tables de hachage et hachage', 'recherche rapide : recherche dans une table', 'le tri fusion et le tri rapide', 'arbres et tas'];
    var STOP = { le: 1, la: 1, les: 1, de: 1, et: 1, dans: 1, une: 1, un: 1, ':': 1 }, MS = 11;
    function hv(s) { var x = 0; for (var i = 0; i < s.length; i++) x += s.charCodeAt(i); return x % MS; }
    var idx = []; for (var q = 0; q < MS; q++) idx.push([]);
    DOCS.forEach(function (d, di) { d.split(/\s+/).forEach(function (w) { if (STOP[w]) return; var sl = idx[hv(w)], e = null; sl.forEach(function (x) { if (x.w === w) e = x; }); if (!e) { e = { w: w, docs: {} }; sl.push(e); } e.docs[di] = (e.docs[di] || 0) + 1; }); });
    var inp = h('input', { class: 'inp', style: 'width:260px', value: 'recherche', 'aria-label': 'Mot recherché' });
    var chips = h('div', { class: 'row', style: 'gap:10px;flex-wrap:wrap;margin-top:8px' }), left = h('div'), right = h('div');
    ['recherche', 'arbres', 'tas', 'tri', 'hachage', 'graphe'].forEach(function (w) { chips.appendChild(btn(w, function () { inp.value = w; draw(); }, 'sm')); });
    function draw() {
      var w = (inp.value || '').trim().toLowerCase(), slot = w ? hv(w) : -1, cmp = 0, hit = null;
      if (w) idx[slot].forEach(function (e) { if (!hit) { cmp++; if (e.w === w) hit = e; } });
      left.innerHTML = '<div class="alab">Index : mot → documents (hachage sur ' + MS + ' cases)</div>';
      idx.forEach(function (sl, i) {
        var row = h('div', { class: 'hrow', style: 'min-height:34px;margin:2px 0;flex-wrap:wrap' }, h('span', { class: 'hix' + (i === slot ? ' hl' : ''), style: 'height:34px;width:46px;font-size:22px' }, String(i)));
        if (!sl.length) row.appendChild(h('span', { class: 'hnull', style: 'font-size:20px' }, '·'));
        sl.forEach(function (e, p) { row.appendChild(h('span', { class: 'hcell' + (hit && e === hit ? ' ok' : (i === slot ? ' hl' : '')), style: 'font-size:20px;padding:1px 10px' }, e.w)); });
        left.appendChild(row);
      });
      right.innerHTML = '';
      if (!w) return;
      var html = '<div style="font-size:29px;line-height:1.5"><span class="mono">h("' + w + '") = ' + (function () { var x = 0; for (var i = 0; i < w.length; i++) x += w.charCodeAt(i); return x + ' mod ' + MS + ' = '; })() + '<b>' + slot + '</b></span><br>Cases lues dans l’index : <b>' + cmp + '</b>.</div>';
      if (!hit) html += '<div class="callout" style="margin-top:12px;font-size:27px">Aucun document ne contient « ' + w + ' ».</div>';
      else {
        var res = Object.keys(hit.docs).map(function (d) { return { d: +d, n: hit.docs[d] }; }).sort(function (a, b) { return b.n - a.n || a.d - b.d; });
        html += '<div class="alab" style="margin-top:12px">Résultats triés par nombre d’occurrences</div>' + res.map(function (r) { return '<div class="panel" style="margin:6px 0;padding:8px 18px;font-size:26px"><b class="mono">doc ' + (r.d + 1) + '</b> · ' + DOCS[r.d] + ' <span class="small">(' + r.n + ' fois)</span></div>'; }).join('');
      }
      right.innerHTML = html;
    }
    inp.addEventListener('input', draw);
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 10px;display:block' }, h('label', { style: 'font-size:26px' }, 'Mot recherché : ', inp), chips),
      h('div', { style: 'display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:34px;align-items:start' }, left, right));
    draw();
  }

  /* ============================ TRIS ============================ */
  function cl(g, d, done, extra) {
    var c = {}; for (var i = 0; i < 40; i++) { if (done && done[i]) c[i] = 'found'; else if (i >= g && i <= d) c[i] = 'cur'; else c[i] = 'out'; }
    Object.keys(extra || {}).forEach(function (k) { c[k] = extra[k]; });
    return c;
  }

  /* ----- fusion de deux moitiés triées ----- */
  var CODE_FUS = ['void fusionner(int t[], int tmp[], int g, int m, int d) {', '    int i = g, j = m + 1, k = g;', '    while (i <= m && j <= d) {', '        if (t[i] <= t[j]) tmp[k++] = t[i++];', '        else              tmp[k++] = t[j++];', '    }', '    while (i <= m) tmp[k++] = t[i++];', '    while (j <= d) tmp[k++] = t[j++];', '    for (k = g; k <= d; k++) t[k] = tmp[k];', '}'];
  function fusionSteps(concept) {
    var t = [3, 7, 9, 2, 5, 8], g = 0, m = 2, d = 5, tmp = [null, null, null, null, null, null], i = g, j = m + 1, k = g, cmp = 0, steps = [];
    function tv() { return tmp.map(function (v) { return v == null ? '·' : v; }); }
    function snap(line, note, cT, cTmp, o) {
      o = o || {};
      var ptrs = {}; if (!o.noPtr) { if (i <= m) ptrs.i = i; if (j <= d) ptrs.j = j; }
      steps.push({ line: line, note: note, arrs: [{ label: 't : moitié gauche triée | moitié droite triée', values: t.slice(), cls: cT, ptrs: ptrs, cw: 70 }, { label: 'tmp : le résultat se construit ici', values: tv(), cls: cTmp, ptrs: (!o.noPtr && k <= d) ? { k: k } : {}, cw: 70 }], vars: concept ? undefined : (o.vars || ['i = ' + i, 'j = ' + j, 'k = ' + k]), ops: [cmp, 'comparaisons'] });
    }
    function clT() { var c = {}; for (var x = 0; x < t.length; x++) { c[x] = x < i && x <= m ? 'done' : (x >= m + 1 && x < j ? 'done' : ''); } return c; }
    if (!concept) snap(0, 'Appel <b>fusionner(t, tmp, g, m, d)</b> avec <b>g = 0</b>, <b>m = 2</b>, <b>d = 5</b> : la moitié gauche est <b>t[0..2]</b>, la moitié droite <b>t[3..5]</b>, toutes deux déjà triées.', (function () { var c = {}; for (var x = 0; x < 6; x++) c[x] = x <= m ? 'cur' : 'acc'; return c; })(), {}, { noPtr: true, vars: ['g = 0', 'm = 2', 'd = 5'] });
    snap(1, concept ? 'Deux moitiés <b>déjà triées</b> : (3 7 9) et (2 5 8). On les fusionne dans un tableau de travail <b>tmp</b>, en ne regardant que le <b>premier</b> élément non utilisé de chaque moitié.' : '<b>i = g</b> parcourt la moitié gauche, <b>j = m + 1</b> la moitié droite, <b>k</b> remplit le tableau <b>tmp</b>.', clT(), {});
    while (i <= m && j <= d) {
      var cT = clT(); cT[i] = 'cur'; cT[j] = 'cur';
      if (!concept) snap(2, 'Test <b>i ≤ m et j ≤ d</b> : ' + i + ' ≤ ' + m + ' et ' + j + ' ≤ ' + d + ' : <b>vrai</b>, il reste des éléments dans les deux moitiés, on entre dans la boucle.', cT, {});
      cmp++;
      var left = t[i] <= t[j];
      snap(3, '<b>' + t[i] + (left ? ' ≤ ' : ' > ') + t[j] + '</b> : le plus petit des deux est <b>' + (left ? t[i] : t[j]) + '</b>. ' + (concept ? 'Il passe dans le résultat.' : (left ? 'Le test <b>t[i] <= t[j]</b> est vrai : on exécute la ligne du dessus.' : 'Le test <b>t[i] <= t[j]</b> est faux : on exécute le <b>else</b>.')), cT, {});
      var v = left ? t[i] : t[j]; tmp[k] = v; if (left) i++; else j++; k++;
      var c2 = {}; c2[k - 1] = 'found';
      snap(left ? 3 : 4, (concept ? '<b>' + v + '</b> est placé dans le résultat. ' : '<b>tmp[' + (k - 1) + '] = ' + v + '</b>, puis <b>' + (left ? 'i' : 'j') + '++</b> et <b>k++</b> : ') + 'on avance dans la moitié ' + (left ? 'gauche' : 'droite') + '.', clT(), c2);
    }
    if (!concept) snap(2, 'Test <b>i ≤ m et j ≤ d</b> : ' + (i > m ? i + ' ≤ ' + m + ' est faux' : j + ' ≤ ' + d + ' est faux') + ' : une moitié est épuisée, on sort de la boucle.', clT(), {});
    if (i <= m) {
      while (i <= m) { var vv = t[i]; tmp[k] = vv; i++; k++; var c3 = {}; c3[k - 1] = 'found'; snap(6, 'La moitié droite est épuisée : on recopie <b>' + vv + '</b> sans comparer.' + (concept ? '' : ' (<b>tmp[' + (k - 1) + '] = t[' + (i - 1) + ']</b>)'), clT(), c3); }
    } else if (!concept) snap(6, 'Test <b>i ≤ m</b> : faux, la moitié gauche est épuisée : <b>rien à recopier</b>.', clT(), {});
    if (j <= d) {
      while (j <= d) { var vv2 = t[j]; tmp[k] = vv2; j++; k++; var c4 = {}; c4[k - 1] = 'found'; snap(7, 'La moitié gauche est épuisée : on recopie <b>' + vv2 + '</b> sans comparer.' + (concept ? '' : ' (<b>tmp[' + (k - 1) + '] = t[' + (j - 1) + ']</b>)'), clT(), c4); }
    } else if (!concept) snap(7, 'Test <b>j ≤ d</b> : faux, la moitié droite est épuisée : <b>rien à recopier</b>.', clT(), {});
    var copied = {};
    if (concept) {
      for (var z2 = g; z2 <= d; z2++) { t[z2] = tmp[z2]; copied[z2] = 'found'; }
      steps.push({ line: 8, note: 'On <b>recopie</b> le résultat dans le tableau d’origine. Fusionner 6 éléments a demandé <b>' + cmp + '</b> comparaisons : au plus <b>n − 1</b>, donc un coût proportionnel à <b>n</b>.', arrs: [{ label: 't (trié sur g..d)', values: t.slice(), cls: copied, cw: 70 }, { label: 'tmp', values: tv(), cls: {}, cw: 70 }], ops: [cmp, 'comparaisons'] });
    } else {
      for (var z = g; z <= d; z++) {
        t[z] = tmp[z]; copied[z] = 'found';
        steps.push({ line: 8, note: '<b>k = ' + z + '</b> : <b>t[' + z + '] = tmp[' + z + ']</b> = ' + tmp[z] + '. On recopie le résultat dans le tableau d’origine.' + (z === d ? ' <b>Terminé</b> : ' + (d - g + 1) + ' éléments fusionnés en ' + cmp + ' comparaisons : au plus <b>n − 1</b>, donc Θ(n).' : ''), arrs: [{ label: 't (en cours de mise à jour)', values: t.slice(), cls: Object.assign({}, copied), cw: 70 }, { label: 'tmp', values: tv(), cls: (function () { var c = {}; c[z] = 'cur'; return c; })(), cw: 70 }], vars: ['k = ' + z], ops: [cmp, 'comparaisons'] });
      }
    }
    return steps;
  }
  function mergeCode(root, o) {
    o = o || {}; var cn = !!o.noCode;
    playG(root, { code: CODE_FUS, steps: fusionSteps(cn), noCode: cn, codeW: 800, codeSize: 21, delay: 1300, visH: 330, noteH: 90, cw: 70 });
  }

  /* ----- tri fusion récursif ----- */
  var CODE_MS = ['void tri_fusion(int t[], int tmp[], int g, int d) {', '    if (g >= d) return;', '    int m = (g + d) / 2;', '    tri_fusion(t, tmp, g, m);', '    tri_fusion(t, tmp, m + 1, d);', '    fusionner(t, tmp, g, m, d);', '}'];
  function msortSteps(vals, concept) {
    var t = vals.slice(), n = t.length, steps = [], stack = [], done = {}, cmp = 0;
    function snap(line, note, g, d, vars, extra) {
      steps.push({ line: line, note: note, arrs: [{ label: 't', values: t.slice(), cls: cl(g, d, done, extra), cw: 70 }], stack: stack.slice(), vars: vars, ops: [cmp, 'comparaisons'] });
    }
    function nm(g, d) { return (concept ? 'trier' : 'tri_fusion') + '(' + g + ', ' + d + ')'; }
    function rng(a, b, c) { var o = {}; for (var x = a; x <= b; x++) o[x] = c; return o; }
    function merge(g, m, d) {
      var A = t.slice(g, m + 1), B = t.slice(m + 1, d + 1), out = [], i = 0, j = 0;
      while (i < A.length && j < B.length) { cmp++; out.push(A[i] <= B[j] ? A[i++] : B[j++]); }
      while (i < A.length) out.push(A[i++]); while (j < B.length) out.push(B[j++]);
      for (var x = 0; x < out.length; x++) t[g + x] = out[x];
    }
    function rec(g, d, why) {
      stack.push(nm(g, d));
      snap(0, why + ' On s’occupe des cases <b>' + g + ' à ' + d + '</b> (' + (d - g + 1) + ' élément' + (d > g ? 's' : '') + ').', g, d, ['g = ' + g, 'd = ' + d]);
      if (g >= d) { done[g] = 1; if (!concept) stack.pop(); snap(1, concept ? 'Un seul élément : il est <b>déjà trié</b>. On ne divise plus (<b>cas de base</b>) et on remonte.' : '<b>g ≥ d</b> : ' + g + ' ≥ ' + d + ', un seul élément, déjà trié. <b>return</b> : cas de base, l’appel se termine.', g, d, ['g = ' + g, 'd = ' + d]); if (concept) stack.pop(); return; }
      var m = Math.floor((g + d) / 2);
      snap(2, concept ? 'On coupe au milieu : à gauche les cases ' + g + ' à ' + m + ', à droite ' + (m + 1) + ' à ' + d + '.' : '<b>m = (' + g + ' + ' + d + ') / 2 = ' + m + '</b> : milieu de l’intervalle.', g, d, ['g = ' + g, 'm = ' + m, 'd = ' + d]);
      if (!concept) snap(3, 'Appel <b>tri_fusion(t, tmp, ' + g + ', ' + m + ')</b> : on confie la <b>moitié gauche</b> (en orange) à un nouvel appel.', g, d, ['g = ' + g, 'm = ' + m, 'd = ' + d], rng(g, m, 'acc'));
      rec(g, m, 'On trie d’abord la <b>moitié gauche</b>.');
      if (!concept) snap(4, 'La moitié gauche est triée. Appel <b>tri_fusion(t, tmp, ' + (m + 1) + ', ' + d + ')</b> : on confie la <b>moitié droite</b> (en orange) à un nouvel appel.', g, d, ['g = ' + g, 'm = ' + m, 'd = ' + d], rng(m + 1, d, 'acc'));
      rec(m + 1, d, 'La gauche est triée. On trie la <b>moitié droite</b>.');
      merge(g, m, d); for (var x = g; x <= d; x++) done[x] = 1;
      snap(5, concept ? 'Les deux moitiés sont triées : on les <b>fusionne</b>. Les cases ' + g + ' à ' + d + ' sont maintenant triées.' : '<b>fusionner(t, tmp, ' + g + ', ' + m + ', ' + d + ')</b> : les deux moitiés triées deviennent un seul intervalle trié.', g, d, ['g = ' + g, 'm = ' + m, 'd = ' + d]);
      if (!concept) { stack.pop(); snap(6, 'Fin de l’appel <b>tri_fusion(' + g + ', ' + d + ')</b> : on retourne à l’appelant, avec les cases <b>' + g + ' à ' + d + '</b> triées.', g, d, ['g = ' + g, 'd = ' + d]); } else stack.pop();
    }
    rec(0, n - 1, 'Appel initial sur tout le tableau.');
    steps.push({ line: 0, note: 'Tableau trié. Chaque niveau de la récursion a fait au plus <b>n</b> comparaisons de fusion, et il y a environ <b>log₂ n</b> niveaux : <b>Θ(n log n)</b>. Total ici : <b>' + cmp + '</b> comparaisons pour n = ' + n + '.', arrs: [{ label: 't', values: t.slice(), cls: cl(0, n - 1, (function () { var o = {}; for (var x = 0; x < n; x++) o[x] = 1; return o; })()), cw: 70 }], stack: [], ops: [cmp, 'comparaisons'] });
    return steps;
  }
  function msort(root, o) {
    o = o || {}; var cn = !!o.noCode;
    playG(root, { code: CODE_MS, steps: msortSteps([5, 2, 8, 1, 9, 3], cn), noCode: cn, codeW: 720, codeSize: 21, delay: 1100, visH: 170, noteH: 84, cw: 70, varsLabel: 'Variables de l’appel', stackLabel: cn ? 'Appels en cours' : 'Pile d’appels' });
  }

  /* ----- tri rapide : partition ----- */
  var CODE_PART = ['int partitionner(int t[], int g, int d) {', '    int pivot = t[d];', '    int i = g;', '    for (int j = g; j < d; j++) {', '        if (t[j] < pivot) {', '            echanger(&t[i], &t[j]);', '            i++;', '        }', '    }', '    echanger(&t[i], &t[d]);', '    return i;', '}'];
  function partSteps(concept, vals0) {
    var t = (vals0 || [7, 2, 9, 4, 3, 8, 5]).slice(), g = 0, d = t.length - 1, pv = t[d], i = g, cmp = 0, steps = [];
    function snap(line, note, j, extra, o) {
      o = o || {};
      var c = {}; for (var x = 0; x < t.length; x++) c[x] = x < i ? 'found' : '';
      c[d] = 'acc'; if (j != null && j < d) c[j] = 'cur'; Object.keys(extra || {}).forEach(function (k) { c[k] = extra[k]; });
      var ptrs = {}; if (!o.noPtr) { ptrs.i = i; if (j != null && j < d) ptrs.j = j; }
      steps.push({ line: line, note: note, arrs: [{ label: 't', values: t.slice(), cls: c, ptrs: ptrs, cw: 72 }], vars: o.vars || (concept ? ['pivot = ' + pv] : ['pivot = ' + pv, 'i = ' + i, 'j = ' + (j == null || j >= d ? '—' : j)]), ops: [cmp, 'comparaisons'] });
    }
    if (!concept) snap(0, 'Appel <b>partitionner(t, g, d)</b> avec <b>g = ' + g + '</b> et <b>d = ' + d + '</b> : on partitionne les cases ' + g + ' à ' + d + '.', null, {}, { noPtr: true, vars: ['g = ' + g, 'd = ' + d] });
    snap(1, concept ? 'On choisit un <b>pivot</b> : ici le <b>dernier</b> élément, <b>' + pv + '</b> (en orange). But : mettre à gauche tout ce qui est <b>plus petit</b>, à droite tout ce qui est <b>plus grand</b>.' : '<b>pivot = t[d] = ' + pv + '</b> : on retient le dernier élément (orange).', null, {}, concept ? { noPtr: true } : { noPtr: true, vars: ['pivot = ' + pv] });
    snap(2, concept ? 'La zone verte, à gauche, contiendra les éléments plus petits que le pivot. Elle est vide pour l’instant.' : '<b>i = g = ' + g + '</b> : frontière de la zone des « petits » (verte). Elle est vide.', null, {});
    for (var j = g; j < d; j++) {
      if (!concept) snap(3, '<b>for</b> : <b>j = ' + j + '</b>. On va examiner l’élément <b>t[' + j + '] = ' + t[j] + '</b>.', j, {});
      cmp++;
      var small = t[j] < pv;
      snap(4, '<b>' + t[j] + (small ? ' < ' : ' ≥ ') + pv + '</b> ' + (small ? ': plus petit que le pivot, il doit rejoindre la zone verte.' : ': pas plus petit, il reste à droite de la frontière.'), j, {});
      if (small) {
        var tmp = t[i]; t[i] = t[j]; t[j] = tmp;
        snap(5, (concept ? 'On <b>échange</b> ' : '<b>echanger(&t[' + i + '], &t[' + j + '])</b> : on échange ') + 'les cases ' + i + ' et ' + j + ' pour ranger <b>' + t[i] + '</b> tout de suite après la zone verte.', j, (function () { var o = {}; o[i] = 'found'; return o; })());
        i++;
        snap(6, concept ? 'La zone verte grandit d’une case.' : '<b>i++</b> : la zone des petits grandit d’une case (i = ' + i + ').', j, {});
      }
    }
    if (!concept) snap(3, '<b>j = ' + d + '</b> : j a atteint d, la condition <b>j &lt; d</b> est fausse : la boucle se termine.', null, {});
    var tmp2 = t[i]; t[i] = t[d]; t[d] = tmp2;
    var c2 = {}; for (var x = 0; x < t.length; x++) c2[x] = x < i ? 'found' : ''; c2[i] = 'acc';
    steps.push({ line: 9, note: (concept ? 'Dernière étape : le pivot <b>' + pv + '</b> est échangé avec la première case de la zone de droite. ' : '<b>echanger(&t[i], &t[d])</b> : le pivot vient se placer à la frontière. ') + 'Il est à sa <b>place définitive</b> (case ' + i + ') : tout ce qui est à gauche est plus petit, tout ce qui est à droite est plus grand.', arrs: [{ label: 't', values: t.slice(), cls: c2, ptrs: { i: i }, cw: 72 }], vars: concept ? ['pivot = ' + pv] : ['pivot = ' + pv, 'i = ' + i], ops: [cmp, 'comparaisons'] });
    steps.push({ line: 10, note: concept ? 'Le tableau est <b>partitionné</b> en <b>' + (cmp) + '</b> comparaisons, c’est-à-dire <b>n − 1</b> : un seul parcours. Il reste à trier chaque côté, séparément.' : '<b>return i</b> renvoie ' + i + ' : la position du pivot. Coût : <b>n − 1</b> comparaisons, un seul parcours du tableau.', arrs: [{ label: 't', values: t.slice(), cls: c2, ptrs: { i: i }, cw: 72 }], vars: ['résultat = ' + i], ops: [cmp, 'comparaisons'] });
    return steps;
  }
  function partition(root, o) {
    o = o || {}; var cn = !!o.noCode;
    playG(root, { code: CODE_PART, steps: partSteps(cn), noCode: cn, codeW: 600, codeSize: 21, delay: 1200, visH: 150, noteH: 90, cw: 72 });
  }

  /* ----- tri rapide récursif ----- */
  var CODE_QS = ['void tri_rapide(int t[], int g, int d) {', '    if (g >= d) return;', '    int p = partitionner(t, g, d);', '    tri_rapide(t, g, p - 1);', '    tri_rapide(t, p + 1, d);', '}'];
  function qsSteps(vals, concept) {
    var t = vals.slice(), n = t.length, steps = [], stack = [], done = {}, cmp = 0, maxDepth = 0;
    function snap(line, note, g, d, vars, extra) {
      steps.push({ line: line, note: note, arrs: [{ label: 't', values: t.slice(), cls: cl(g, d, done, extra), cw: 70 }], stack: stack.slice(), vars: vars, ops: [cmp, 'comparaisons'] });
    }
    function nm(g, d) { return (concept ? 'trier' : 'tri_rapide') + '(' + g + ', ' + d + ')'; }
    function rng(a, b, c) { var o = {}; for (var x = a; x <= b; x++) o[x] = c; return o; }
    function part(g, d) { var pv = t[d], i = g; for (var j = g; j < d; j++) { cmp++; if (t[j] < pv) { var x = t[i]; t[i] = t[j]; t[j] = x; i++; } } var y = t[i]; t[i] = t[d]; t[d] = y; return i; }
    function rec(g, d, why) {
      stack.push(nm(g, d)); if (stack.length > maxDepth) maxDepth = stack.length;
      snap(0, why + (g <= d ? ' Cases <b>' + g + ' à ' + d + '</b> (' + (d - g + 1) + ' élément' + (d > g ? 's' : '') + ').' : ' Intervalle <b>vide</b>.'), g, d, ['g = ' + g, 'd = ' + d]);
      if (g >= d) { if (g === d) done[g] = 1; if (!concept) stack.pop(); snap(1, g === d ? (concept ? 'Un seul élément : il est à sa place.' : '<b>g ≥ d</b> : un seul élément, déjà à sa place. <b>return</b>.') : (concept ? 'Rien à trier ici, on remonte.' : '<b>g > d</b> : intervalle vide. <b>return</b>.'), g, d, ['g = ' + g, 'd = ' + d]); if (concept) stack.pop(); return; }
      var pv = t[d], p = part(g, d); done[p] = 1;
      var ex = {}; ex[p] = 'acc';
      snap(2, (concept ? 'Pivot <b>' + pv + '</b> : on partitionne. ' : '<b>partitionner</b> avec le pivot <b>' + pv + '</b>. ') + 'Il se range en case <b>' + p + '</b>, <b>définitivement</b> : ' + (p - g) + ' plus petit' + (p - g > 1 ? 's' : '') + ' à gauche, ' + (d - p) + ' plus grand' + (d - p > 1 ? 's' : '') + ' à droite.', g, d, ['g = ' + g, 'd = ' + d, 'p = ' + p], ex);
      if (!concept) snap(3, 'Appel <b>tri_rapide(t, ' + g + ', ' + (p - 1) + ')</b> : on confie la <b>partie gauche</b> (en orange) à un nouvel appel' + (p - 1 < g ? ' : elle est <b>vide</b>.' : '.'), g, d, ['g = ' + g, 'd = ' + d, 'p = ' + p], rng(g, p - 1, 'acc'));
      rec(g, p - 1, 'On trie la <b>partie gauche</b> (les plus petits).');
      if (!concept) snap(4, 'Appel <b>tri_rapide(t, ' + (p + 1) + ', ' + d + ')</b> : on confie la <b>partie droite</b> (en orange) à un nouvel appel' + (p + 1 > d ? ' : elle est <b>vide</b>.' : '.'), g, d, ['g = ' + g, 'd = ' + d, 'p = ' + p], rng(p + 1, d, 'acc'));
      rec(p + 1, d, 'On trie la <b>partie droite</b> (les plus grands).');
      stack.pop();
    }
    rec(0, n - 1, 'Appel initial.');
    var all = {}; for (var x = 0; x < n; x++) all[x] = 1;
    steps.push({ line: 0, note: 'Trié. <b>' + cmp + '</b> comparaisons pour n = ' + n + ', et la pile d’appels est montée jusqu’à <b>' + maxDepth + '</b> appels. ' + (maxDepth >= n ? '<b>Les découpages étaient très déséquilibrés : tout le travail est de l’ordre de n².</b>' : 'Les découpages étaient assez équilibrés : coût de l’ordre de <b>n log n</b>.'), arrs: [{ label: 't', values: t.slice(), cls: cl(0, n - 1, all), cw: 70 }], stack: [], ops: [cmp, 'comparaisons'] });
    return steps;
  }
  function qsort(root, o) {
    o = o || {}; var cn = !!o.noCode;
    var sc = [{ label: 'Tableau quelconque', steps: qsSteps([7, 2, 9, 4, 3, 8, 5], cn) }, { label: 'Déjà trié (le piège)', steps: qsSteps([1, 2, 3, 4, 5, 6, 7], cn) }, { label: 'Un bon hasard', steps: qsSteps([2, 1, 3, 6, 5, 7, 4], cn) }];
    playG(root, { code: CODE_QS, steps: sc[0].steps, scenarios: sc, noCode: cn, codeW: 620, codeSize: 22, delay: 1000, visH: 170, noteH: 90, cw: 70, varsLabel: 'Variables de l’appel', stackLabel: cn ? 'Appels en cours' : 'Pile d’appels' });
  }

  /* ----- comparaison réelle des tris ----- */
  function sortCompare(root) {
    root = $(root); root.classList.add('sim', 'a4');
    var n = 64, kind = 'random', seed;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed; }
    function data() { seed = 4242; var a = [], i; for (i = 0; i < n; i++) a.push(i); if (kind === 'random') { for (i = n - 1; i > 0; i--) { var j = rnd() % (i + 1), x = a[i]; a[i] = a[j]; a[j] = x; } } else if (kind === 'reverse') a.reverse(); return a; }
    function insertion(a) { var c = 0; for (var i = 1; i < a.length; i++) { var v = a[i], j = i - 1; while (j >= 0) { c++; if (a[j] > v) { a[j + 1] = a[j]; j--; } else break; } a[j + 1] = v; } return c; }
    function heap(a) {
      var c = 0, N = a.length;
      function down(i, nn) { for (;;) { var l = 2 * i + 1, r = l + 1, s = i; if (l < nn) { c++; if (a[l] > a[s]) s = l; } if (r < nn) { c++; if (a[r] > a[s]) s = r; } if (s === i) return; var t = a[i]; a[i] = a[s]; a[s] = t; i = s; } }
      for (var i = Math.floor(N / 2) - 1; i >= 0; i--) down(i, N);
      for (var e = N - 1; e > 0; e--) { var t = a[0]; a[0] = a[e]; a[e] = t; down(0, e); }
      return c;
    }
    function merge(a) { var c = 0; function ms(l, r) { if (r - l < 1) return; var m = (l + r) >> 1; ms(l, m); ms(m + 1, r); var A = a.slice(l, m + 1), B = a.slice(m + 1, r + 1), i = 0, j = 0, k = l; while (i < A.length && j < B.length) { c++; a[k++] = A[i] <= B[j] ? A[i++] : B[j++]; } while (i < A.length) a[k++] = A[i++]; while (j < B.length) a[k++] = B[j++]; } ms(0, a.length - 1); return c; }
    function quick(a, mid) { var c = 0; function qs(g, d) { while (g < d) { if (mid) { var m = (g + d) >> 1, x = a[m]; a[m] = a[d]; a[d] = x; } var pv = a[d], i = g; for (var j = g; j < d; j++) { c++; if (a[j] < pv) { var y = a[i]; a[i] = a[j]; a[j] = y; i++; } } var z = a[i]; a[i] = a[d]; a[d] = z; if (i - g < d - i) { qs(g, i - 1); g = i + 1; } else { qs(i + 1, d); d = i - 1; } } } qs(0, a.length - 1); return c; }
    var sn = h('input', { type: 'range', min: 8, max: 512, step: 8, value: n, 'aria-label': 'n' }), lab = h('span', { class: 'mono', style: 'font:700 30px var(--mono);color:var(--accent)' });
    var sel = h('select', { 'aria-label': 'Données', style: 'font-size:24px' }, h('option', { value: 'random', selected: true }, 'Ordre quelconque'), h('option', { value: 'sorted' }, 'Déjà trié'), h('option', { value: 'reverse' }, 'Trié à l’envers'));
    var out = h('div');
    root.append(h('div', { class: 'ctl', style: 'margin:0 0 10px' }, h('label', null, 'n = ', sn, ' ', lab), sel), out);
    function draw() {
      n = +sn.value; kind = sel.value; lab.textContent = n;
      var res = [['Tri par insertion', insertion(data()), 'r'], ['Tri par tas', heap(data()), 'w'], ['Tri fusion', merge(data()), 'g'], ['Tri rapide, pivot = dernier', quick(data(), false), 'r'], ['Tri rapide, pivot = milieu', quick(data(), true), 'g']];
      var mx = Math.max.apply(null, res.map(function (r) { return r[1]; }));
      out.innerHTML = res.map(function (r) { return '<div style="display:grid;grid-template-columns:350px 1fr 130px;gap:14px;align-items:center;margin:8px 0"><span style="font-size:26px">' + r[0] + '</span><div style="background:var(--panel);border-radius:8px;border:2px solid var(--line);padding:3px"><div class="bar4 ' + (r[1] === mx && mx > 4 * res[2][1] ? 'r' : (r[2] === 'r' ? 'w' : 'g')) + '" style="width:' + Math.max(.5, r[1] / mx * 100).toFixed(1) + '%"></div></div><b class="mono" style="font-size:28px;text-align:right">' + r[1].toLocaleString('fr-FR') + '</b></div>'; }).join('') +
        '<div class="note" style="font-size:26px;margin-top:10px">Nombre de <b>comparaisons</b> pour n = ' + n + '. Repères : <b>n log₂ n ≈ ' + Math.round(n * Math.log(n) / Math.LN2).toLocaleString('fr-FR') + '</b> et <b>n² / 2 ≈ ' + Math.round(n * n / 2).toLocaleString('fr-FR') + '</b>.</div>';
    }
    sn.addEventListener('input', draw); sel.addEventListener('change', draw); draw();
  }

  /* tableau statique (figures) : Sim4.arr('#id', { values, cls, ptrs, cw }) */
  function arr(root, o) { root = $(root); root.classList.add('a4'); root.innerHTML = ''; drawArr(root, o); }
  /* table à chaînage statique : Sim4.chain('#id', { table, cls }) */
  function chain(root, o) { root = $(root); root.classList.add('a4'); drawChain(root, o); }

  window.Sim4 = { hashBad: hashBad, arr: arr, chain: chain, hashChain: hashChain, hashOpen: hashOpen, hashFn: hashFn, birthday: birthday, hashLoad: hashLoad, hashPlay: hashPlay, miniSearch: miniSearch, mergeCode: mergeCode, msort: msort, partition: partition, qsort: qsort, sortCompare: sortCompare };
})();
