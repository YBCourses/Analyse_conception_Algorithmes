/* Séance 5, démonstrations animées : glouton et programmation dynamique.
   Dépend de sim.js, sim2.js, sim3.js, sim4.js, sim4b.js (moteur de jetons Sim4._S). Chaque démonstration : (racine, { noCode }). */
(function () {
  var S4 = window.Sim4 && window.Sim4._S;
  if (!S4) return;
  var T = S4.T;
  var css5 = document.createElement('style');
  css5.textContent = '.sim.s5 .code .ln .no{font-size:18px;line-height:1.5}.sim.s5 .code{padding:14px 0}';
  document.head.appendChild(css5);
  function P(root, cfg) { $(root).classList.add('s5'); return S4.playS(root, cfg); }
  function $(s) { return typeof s === 'string' ? document.querySelector(s) : s; }
  function plural(n, w) { return n + ' ' + w + (n > 1 ? 's' : ''); }
  function tw(x) { return String(x).replace('-', '−'); }

  /* ================================================================== RENDU DE MONNAIE (glouton) ================================================================== */
  var COINS = [20, 10, 5, 2, 1];
  var CODE_COINS = ['#define N 5   // types de pièces', 'int pieces[N] = {20, 10, 5, 2, 1};   // ordre décroissant', '', 'int rendre(int somme) {', '    int nb = 0;', '    for (int i = 0; i < N; i++)', '        while (somme >= pieces[i]) {', '            somme -= pieces[i];', '            nb++;', '        }', '    return nb;', '}'];
  function coinSteps(total, code) {
    var steps = [], rem = total, nb = 0, given = [], i;
    function chipX(k) { return 20 + k * 150; }
    function items(o) {
      o = o || {}; var it = [];
      COINS.forEach(function (p, k) {
        var cur = o.i === k;
        it.push({ id: 'sl' + k, html: '', x: chipX(k), y: 36, w: 118, h: 92, cls: 'frame' + (cur ? ' a' : ' m'), z: 0 });
        it.push(T('sup' + k, p, chipX(k) + 21, 44, cur ? 'a' : '', 76, 76));
        it.push({ id: 'ix' + k, html: 'pieces[' + k + ']', x: chipX(k), y: 130, w: 118, h: 26, cls: 'lab c', z: 1 });
      });
      it.push({ id: 'lc', html: 'pièces rendues', x: 290, y: 170, w: 220, h: 26, cls: 'lab', z: 1 });
      it.push({ id: 'caisse', html: '', x: 290, y: 198, w: 470, h: 92, cls: 'frame' + (o.done ? ' g' : ''), z: 0 });
      it.push(T('rest', 'somme = <b>' + rem + '</b>', 20, 206, 'cap o', 250, 56));
      given.forEach(function (p, k) { it.push(T('p' + k, p, 300 + k * 90, 206, 'g' + (o.done ? ' hl' : ''), 76, 76)); });
      if (o.pend != null) it.push(T('p' + given.length, COINS[o.pend], chipX(o.pend) + 21, 44, 'a hl', 76, 76));
      if (o.pend != null) { var last = it.pop(); last.z = 4; it.push(last); }
      return it;
    }
    function ops() { return [nb, nb > 1 ? 'pièces' : 'pièce']; }
    function S(line, cap, o, vars) { steps.push({ line: line, cap: cap, items: items(o), vars: code ? vars : undefined, ops: ops() }); }
    function V(k) { var v = ['somme = ' + rem, 'nb = ' + nb]; if (k != null) v.push('i = ' + k); return v; }
    if (code) { S(3, 'Appel <b>rendre(' + total + ')</b> : le paramètre <b>somme</b> vaut ' + total + '.', {}, V()); S(4, '<b>nb = 0</b> : aucune pièce rendue pour l’instant.', {}, V()); }
    else S(0, 'Rendre <b>' + total + '</b> avec les pièces 20, 10, 5, 2, 1. Règle : toujours la <b>plus grande pièce</b> qui rentre.', {});
    for (i = 0; i < COINS.length; i++) {
      var p = COINS[i];
      if (!code && rem === 0) break;
      if (code) S(5, '<b>i = ' + i + '</b> : on essaie <b>pieces[' + i + '] = ' + p + '</b>.', { i: i }, V(i));
      while (rem >= p) {
        S(code ? 6 : 0, code ? '<b>somme ≥ pieces[i]</b> ? ' + rem + ' ≥ ' + p + ' : oui, la pièce ' + p + ' rentre.' : 'Il reste ' + rem + ' ≥ ' + p + ' : on rend une pièce de <b>' + p + '</b>.', { i: i, pend: i }, V(i));
        rem -= p; given.push(p);
        if (code) { S(7, '<b>somme -= pieces[i]</b> : la pièce ' + p + ' part dans la caisse, il reste <b>' + rem + '</b>.', { i: i }, V(i)); nb++; S(8, '<b>nb++</b> : ' + plural(nb, 'pièce') + ' rendue' + (nb > 1 ? 's' : '') + '.', { i: i }, V(i)); }
        else { nb++; S(0, 'Pièce de <b>' + p + '</b> rendue. Reste <b>' + rem + '</b>.', { i: i }); }
      }
      if (code) S(6, '<b>somme ≥ pieces[i]</b> ? ' + rem + ' ≥ ' + p + ' : non. On sort du <b>while</b>.', { i: i }, V(i));
      else if (rem > 0) S(0, 'Reste ' + rem + ' &lt; ' + p + ' : trop grande, on passe à la pièce suivante.', { i: i }, V(i));
    }
    if (code) S(5, '<b>i = ' + COINS.length + '</b> : <b>i &lt; N</b> est faux, la boucle <b>for</b> s’arrête.', {}, V(COINS.length));
    S(code ? 10 : 0, (code ? '<b>return nb</b> : ' : '') + total + ' = ' + given.join(' + ') + ' : <b>' + plural(nb, 'pièce') + '</b>.', { done: true }, V());
    return steps;
  }
  function coins(root, o) {
    o = o || {}; var code = !o.noCode;
    var sc = [{ label: 'Rendre 37', steps: coinSteps(37, code), code: CODE_COINS }, { label: 'Rendre 48', steps: coinSteps(48, code), code: CODE_COINS }];
    P(root, { W: 780, H: 296, maxScale: 1.1, steps: sc[0].steps, scenarios: sc, code: CODE_COINS, noCode: !code, codeW: 760, legend: [['a', 'pièce examinée'], ['g', 'pièce rendue']], varsLabel: 'Variables', delay: 1300 });
  }

  /* ================================================================== quand le glouton échoue : monnaie {4,3,1} ================================================================== */
  function coinsFail(root) {
    var steps = [];
    function chip(v, k, cls) { return T('s' + v, v, 170 + k * 100, 36, cls || '', 76, 76); }
    function base(o) {
      o = o || {}; var it = [];
      it.push({ id: 'ls', html: 'pièces', x: 20, y: 52, w: 140, h: 40, cls: 'lab', z: 1 });
      [4, 3, 1].forEach(function (v, k) { it.push(chip(v, k, (o.red === v ? 'r' : '') + (o.cur === v ? ' a' : ''))); });
      it.push({ id: 'la', html: 'Glouton', x: 20, y: 156, w: 140, h: 40, cls: 'lab', z: 1 });
      it.push({ id: 'lb', html: 'Mieux', x: 20, y: 256, w: 140, h: 40, cls: 'lab', z: 1 });
      it.push(T('rest', 'reste = <b>' + (o.rest == null ? 6 : o.rest) + '</b>', 520, 36, 'cap o', 190, 56));
      var g = o.glou || []; g.forEach(function (v, k) { it.push(T('ga' + k, v, 170 + k * 90, 140, (o.bad ? 'r' : 'g'), 76, 76)); });
      if (o.glou) it.push(T('ca', plural(g.length, 'pièce'), 520, 148, 'cap' + (o.bad ? ' r' : ' o'), 190, 56));
      (o.best || []).forEach(function (v, k) { it.push(T('gb' + k, v, 170 + k * 90, 240, 'g hl', 76, 76)); });
      if (o.best) it.push(T('cb', plural(o.best.length, 'pièce'), 520, 248, 'cap g', 190, 56));
      return it;
    }
    function S(cap, o, ops) { steps.push({ cap: cap, items: base(o), ops: ops }); }
    S('Pièces <b>4, 3 et 1</b>. On doit rendre <b>6</b>. Le glouton prend toujours la <b>plus grande pièce</b> possible.', {});
    S('La plus grande pièce est <b>4</b> : on la prend. Il reste <b>2</b>.', { cur: 4, rest: 2, glou: [4] }, [1, 'pièce']);
    S('<b>3</b> est plus grande que le reste (2) : impossible, on passe à <b>1</b>.', { red: 3, rest: 2, glou: [4] }, [1, 'pièce']);
    S('Pièce <b>1</b> : il reste 1.', { cur: 1, rest: 1, glou: [4, 1] }, [2, 'pièces']);
    S('Pièce <b>1</b> encore : reste 0. Le glouton rend <b>4 + 1 + 1 = 3 pièces</b>.', { cur: 1, rest: 0, glou: [4, 1, 1] }, [3, 'pièces']);
    S('Pourtant <b>3 + 3 = 6</b> suffit, avec seulement <b>2 pièces</b>. Le glouton a été <b>trompé</b>.', { rest: 0, glou: [4, 1, 1], bad: true, best: [3, 3] }, [3, 'pièces contre 2']);
    S('Le choix « la plus grande pièce » semblait sûr, mais il a <b>fermé la meilleure solution</b>. Un glouton n’est pas toujours optimal.', { rest: 0, glou: [4, 1, 1], bad: true, best: [3, 3] }, [3, 'pièces contre 2']);
    P(root, { W: 720, H: 330, maxScale: 1.1, steps: steps, noCode: true, legend: [['g', 'pièce rendue'], ['r', 'pièce refusée ou solution ratée']], delay: 1800 });
  }

  /* ================================================================== quand le glouton échoue : sac à dos ================================================================== */
  function knapFail(root) {
    var steps = [], K = 12;
    var OBJ = { A: { kg: 10, eur: 60, x: 20 }, B: { kg: 20, eur: 100, x: 160 }, C: { kg: 30, eur: 120, x: 420 } };
    function tok(id, cls, x, y) { var ob = OBJ[id]; return T(id, '<span style="font-size:19px;line-height:1.15">' + id + ' · ' + ob.kg + ' kg<br>' + ob.eur + ' €</span>', x, y, cls, ob.kg * K, 70); }
    function sc(o) {
      o = o || {}; var it = [];
      it.push({ id: 'bag', html: '', x: 100, y: 196, w: 600, h: 94, cls: 'frame' + (o.full ? ' g' : ' a'), z: 0 });
      it.push({ id: 'lbag', html: 'Sac : 50 kg', x: 100, y: 162, w: 300, h: 30, cls: 'lab', z: 1 });
      var inbag = o.bag || [], off = 0;
      ['A', 'B', 'C'].forEach(function (id) {
        var k = inbag.indexOf(id), ob = OBJ[id];
        if (k >= 0) { var x = 100 + 0; var s = 0; for (var q = 0; q < k; q++) s += OBJ[inbag[q]].kg * K; it.push(tok(id, o.cls && o.cls[id] || 'a', x + s + 0, 208)); }
        else it.push(tok(id, (o.cls && o.cls[id]) || (o.away && o.away.indexOf(id) >= 0 ? 'm' : ''), ob.x, 30));
        it.push({ id: 'r' + id, html: (o.noratio || k >= 0) ? '' : (id === 'A' ? '6' : id === 'B' ? '5' : '4') + ' €/kg', x: ob.x, y: 104, w: ob.kg * K, h: 26, cls: 'lab c', z: 1 });
      });
      if (o.free) it.push({ id: 'free', html: o.free + ' kg libres', x: 100 + (50 - o.free) * K, y: 208, w: o.free * K, h: 70, cls: 'm', z: 1 });
      return it;
    }
    function S(cap, o, ops) { steps.push({ cap: cap, items: sc(o), ops: ops }); }
    S('Un sac de <b>50 kg</b>. Le glouton classe les objets par <b>valeur au kilo</b> : A, puis B, puis C.', {});
    S('<b>A</b> (6 €/kg) rentre : il reste 40 kg.', { bag: ['A'] }, [60, '€ dans le sac']);
    S('<b>B</b> (5 €/kg) rentre aussi : il reste 20 kg. Total <b>160 €</b>.', { bag: ['A', 'B'] }, [160, '€ dans le sac']);
    S('<b>C</b> pèse 30 kg : il ne rentre plus. Le glouton s’arrête à <b>160 €</b>, avec 20 kg perdus.', { bag: ['A', 'B'], cls: { C: 'r' }, free: 20 }, [160, '€ dans le sac']);
    S('Mieux : <b>B + C</b> remplissent le sac exactement et valent <b>220 €</b>. A était un mauvais premier choix.', { bag: ['B', 'C'], cls: { B: 'g', C: 'g' }, away: ['A'], full: true }, [220, '€ dans le sac']);
    S('Un choix local (le meilleur rapport) peut <b>empêcher</b> la meilleure solution. Il faut parfois <b>essayer plusieurs choix</b>.', { bag: ['B', 'C'], cls: { B: 'g', C: 'g' }, away: ['A'], full: true }, [220, '€ dans le sac']);
    P(root, { W: 800, H: 300, maxScale: 1.25, steps: steps, noCode: true, legend: [['a', 'dans le sac (glouton)'], ['g', 'meilleure solution'], ['r', 'ne rentre pas']], delay: 1900 });
  }

  /* ================================================================== arbres d'appels : fibonacci ================================================================== */
  var CODE_FIBN = ['int fib(int n) {', '    if (n <= 1) return n;', '    return fib(n - 1) + fib(n - 2);', '}'];
  var CODE_FIBM = ['#define MAX 50', 'long memo[MAX];   // rempli de -1 au départ', '', 'long fib(int n) {', '    if (n <= 1) return n;', '    if (memo[n] != -1) return memo[n];', '    memo[n] = fib(n - 1) + fib(n - 2);', '    return memo[n];', '}'];
  function edge(id, x1, y1, x2, y2) {
    var x = Math.min(x1, x2), w = Math.max(2, Math.abs(x2 - x1)), hh = y2 - y1, d = x2 < x1 ? 'M' + w + ' 0 L0 ' + hh : 'M0 0 L' + w + ' ' + hh;
    return { id: id, html: '<svg width="' + w + '" height="' + hh + '" viewBox="0 0 ' + w + ' ' + hh + '" style="display:block;overflow:visible"><path d="' + d + '" style="stroke:var(--muted);stroke-width:3;fill:none"/></svg>', x: x, y: y1, w: w, h: hh, cls: 'glyph', z: 1 };
  }
  function treeScene(n, memoMode, code) {
    var NW = 88, NH = 50, PITCH = 72, SLOT = memoMode ? 104 : 96, X0 = 4, nodes = [], cache = {}, slot = 0;
    function mk(m, depth, par) {
      var nd = { id: nodes.length, n: m, depth: depth, par: par, ch: [], val: null, vis: false, done: false, hit: false, dup: false };
      nodes.push(nd);
      if (m <= 1) { nd.leaf = true; nd.val = m; return nd; }
      if (memoMode && cache[m] !== undefined) { nd.hit = true; nd.val = cache[m]; return nd; }
      nd.ch.push(mk(m - 1, depth + 1, nd)); nd.ch.push(mk(m - 2, depth + 1, nd));
      nd.val = nd.ch[0].val + nd.ch[1].val; if (memoMode) cache[m] = nd.val;
      return nd;
    }
    var root = mk(n, 0, null);
    (function place(nd) { if (!nd.ch.length) { nd.cx = X0 + slot * SLOT + SLOT / 2; slot++; } else { nd.ch.forEach(place); nd.cx = (nd.ch[0].cx + nd.ch[1].cx) / 2; } })(root);
    var H0 = 4;
    var seen = {}, distinct = 0, calls = 0, steps = [], stack = [], memoVals = {}, memoLook = null;
    var MX = X0 + slot * SLOT + 40;
    function nodeItems() {
      var it = [];
      nodes.forEach(function (nd) {
        if (!nd.vis) return;
        if (nd.par && nd.par.vis) it.push(edge('e' + nd.id, nd.par.cx, H0 + nd.par.depth * PITCH + NH, nd.cx, H0 + nd.depth * PITCH));
        var cls = nd.dup || nd.hit ? 'o' : (nd.done ? 'g' : 'a');
        if (!nd.done && !nd.dup && !nd.hit) cls = 'a hl';
        var txt = nd.done ? 'fib(' + nd.n + ')<br>= ' + nd.val + (nd.hit ? ' ✓' : '') : 'fib(' + nd.n + ')';
        it.push(T('n' + nd.id, '<span style="font-size:18px;line-height:1.1">' + txt + '</span>', nd.cx - NW / 2, H0 + nd.depth * PITCH, 'sm ' + cls, NW, NH));
      });
      return it;
    }
    function memoItems() {
      if (!memoMode) return [];
      var it = [{ id: 'mh', html: 'memo', x: MX, y: 0, w: 150, h: 28, cls: 'lab', z: 1 }];
      for (var k = 0; k <= n; k++) {
        var has = memoVals[k] !== undefined;
        it.push({ id: 'mi' + k, html: '[' + k + ']', x: MX, y: 34 + k * 52, w: 46, h: 44, cls: 'lab c', z: 1 });
        it.push(T('mc' + k, has ? memoVals[k] : '−1', MX + 52, 34 + k * 52, (has ? 'g' : 'm') + (memoLook === k ? ' a hl' : ''), 96, 44));
      }
      return it;
    }
    var RET = memoMode ? { call: 3, base: 4, cache: 5, comp: 6, ret: 7 } : { call: 0, base: 1, comp: 2, ret: 2 };
    function S(line, cap, vars, flag) {
      if (flag === 'c' && !code) return;
      var ops = memoMode ? [calls, 'appels (naïf : ' + (2 * fibv(n + 1) - 1) + ')'] : [calls, 'appels · ' + distinct + ' valeur' + (distinct > 1 ? 's' : '') + ' différente' + (distinct > 1 ? 's' : '')];
      steps.push({ line: line, cap: cap, items: nodeItems().concat(memoItems()), stack: code ? stack.slice() : undefined, vars: code ? vars : undefined, ops: ops });
    }
    function fibv(k) { var a = 0, b = 1; for (var q = 0; q < k; q++) { var t = a + b; a = b; b = t; } return a; }
    function V(nd) { return ['n = ' + nd.n]; }
    function walk(nd) {
      nd.vis = true; calls++;
      if (!seen[nd.n]) { seen[nd.n] = 1; distinct++; } else if (!memoMode) nd.dup = true;
      stack.push('fib(' + nd.n + ')');
      var cm = !code && (nd.leaf || nd.hit);
      if (cm) { nd.done = true; stack.pop(); }
      var why = nd.leaf ? ' : cas de base, la valeur est <b>' + nd.n + '</b>.' : nd.hit ? ' : déjà dans le cache, on lit <b>' + nd.val + '</b> sans rien recalculer.' : nd.dup ? ' : <b>déjà calculé</b> plus haut, on le refait quand même.' : '.';
      S(RET.call, 'Appel <b>fib(' + nd.n + ')</b>' + (code ? (nd.dup ? ' : un travail déjà fait plus haut.' : '.') : why), V(nd));
      if (nd.leaf) { if (code) { nd.done = true; stack.pop(); S(RET.base, '<b>n ≤ 1</b> : on renvoie <b>' + nd.n + '</b> (cas de base).', V(nd), 'c'); } return; }
      S(RET.base, '<b>n = ' + nd.n + ' &gt; 1</b> : on ne s’arrête pas.', V(nd), 'c');
      if (memoMode) {
        memoLook = nd.n;
        if (nd.hit) { nd.done = true; stack.pop(); S(RET.cache, '<b>memo[' + nd.n + '] = ' + nd.val + '</b>, différent de −1 : on renvoie <b>' + nd.val + '</b> sans recalculer.', V(nd), 'c'); memoLook = null; return; }
        S(RET.cache, '<b>memo[' + nd.n + '] = −1</b> : pas encore calculé, il faut le faire.', V(nd), 'c'); memoLook = null;
      }
      walk(nd.ch[0]);
      S(RET.comp, '<b>fib(' + (nd.n - 1) + ') = ' + nd.ch[0].val + '</b>. On lance maintenant <b>fib(' + (nd.n - 2) + ')</b>.', V(nd), 'c');
      walk(nd.ch[1]);
      if (memoMode) {
        memoVals[nd.n] = nd.val;
        S(RET.comp, '<b>memo[' + nd.n + '] = ' + nd.ch[0].val + ' + ' + nd.ch[1].val + ' = ' + nd.val + '</b> : la valeur est rangée dans le cache.', V(nd), 'c');
        nd.done = true; stack.pop();
        S(RET.ret, code ? '<b>return memo[' + nd.n + ']</b> : on renvoie <b>' + nd.val + '</b>.' : '<b>fib(' + nd.n + ') = ' + nd.val + '</b> : rangé dans le cache, puis renvoyé.', V(nd));
      } else {
        nd.done = true; stack.pop();
        S(RET.ret, code ? '<b>return fib(' + (nd.n - 1) + ') + fib(' + (nd.n - 2) + ')</b> = ' + nd.ch[0].val + ' + ' + nd.ch[1].val + ' = <b>' + nd.val + '</b>.' : '<b>fib(' + nd.n + ') = ' + nd.ch[0].val + ' + ' + nd.ch[1].val + ' = ' + nd.val + '</b>.', V(nd));
      }
    }
    S(code ? RET.call : RET.call, 'Calculons <b>fib(' + n + ')</b>' + (memoMode ? ' avec un <b>cache</b>' : ' par la définition récursive') + '. L’arbre montre chaque appel.', []);
    steps[0].items = memoItems();
    walk(root);
    if (memoMode) S(RET.ret, '<b>fib(' + n + ') = ' + root.val + '</b> en <b>' + calls + ' appels</b> au lieu de ' + (2 * fibv(n + 1) - 1) + ' : chaque valeur n’est calculée qu’<b>une fois</b>, soit Θ(n) appels.', []);
    else S(RET.ret, '<b>' + calls + ' appels</b> pour seulement <b>' + distinct + ' valeurs différentes</b> : ' + (calls - distinct) + ' appels refont un travail déjà fait (orange). Pour fib(30) : plus de 2,6 millions d’appels.', []);
    return { steps: steps, W: memoMode ? MX + 52 + 96 + 6 : X0 + slot * SLOT + 8, H: H0 + (memoMode ? n - 1 : n - 1) * PITCH + NH + 6, root: root, calls: calls, distinct: distinct };
  }
  function fibTree(root, o) {
    o = o || {}; var code = !o.noCode, sc = treeScene(5, false, code);
    P(root, { W: sc.W, H: sc.H, maxScale: 1.15, steps: sc.steps, code: CODE_FIBN, noCode: !code, codeW: 640, legend: [['a', 'appel en cours'], ['g', 'terminé : valeur renvoyée'], ['o', 'déjà calculé plus haut']], varsLabel: 'Variable de l’appel', delay: 1100 });
  }
  function fibMemo(root, o) {
    o = o || {}; var code = !o.noCode, sc = treeScene(6, true, code);
    P(root, { W: sc.W, H: Math.max(sc.H, 34 + 7 * 52), maxScale: 1.05, steps: sc.steps, code: CODE_FIBM, noCode: !code, codeW: 720, legend: [['a', 'appel en cours'], ['g', 'calculé et rangé dans memo'], ['o', 'lu dans le cache']], varsLabel: 'Variable de l’appel', delay: 1100 });
  }

  /* ================================================================== tabulation ================================================================== */
  var CODE_TAB = ['#define MAX 50', '', 'long fib(int n) {', '    long t[MAX];', '    t[0] = 0;', '    t[1] = 1;', '    for (int i = 2; i <= n; i++)', '        t[i] = t[i - 1] + t[i - 2];', '    return t[n];', '}'];
  function tabSteps(n, code) {
    var steps = [], vals = [], CX = 20, CP = 80, WDT = 840, adds = 0, i;
    var shown = 0, reads = [], write = -1, ptr = null, calc = null;
    function items() {
      var it = [];
      for (var k = 0; k <= n; k++) {
        it.push({ id: 'ix' + k, html: 't[' + k + ']', x: CX + k * CP, y: 56, w: 72, h: 26, cls: 'lab c', z: 1 });
        if (k < shown) it.push(T('v' + k, vals[k], CX + k * CP, 88, (reads.indexOf(k) >= 0 ? 'a hl' : (k === write ? 'g hl' : '')), 72, 72));
        else it.push(T('s' + k, '', CX + k * CP, 88, 'm', 72, 72));
      }
      if (ptr != null) it.push({ id: 'ptr', html: 'i<br>▲', x: CX + ptr * CP, y: 166, w: 72, h: 60, cls: 'ptr', z: 2 });
      if (calc) it.push(T('calc', calc.t, Math.max(0, Math.min(WDT - 200, CX + calc.at * CP + 36 - 100)), 0, 'cap g', 200, 48));
      return it;
    }
    function S(line, cap, vars, flag) { if (flag === 'c' && !code) return; steps.push({ line: line, cap: cap, items: items(), vars: code ? vars : undefined, ops: [adds, 'addition' + (adds > 1 ? 's' : '') + ' (naïf : ' + naiveCalls(n) + ' appels)'] }); }
    function naiveCalls(m) { var a = 0, b = 1; for (var q = 0; q < m + 1; q++) { var t = a + b; a = b; b = t; } return 2 * a - 1; }
    var nv = ['n = ' + n];
    S(2, 'Appel <b>fib(' + n + ')</b> : on va remplir le tableau <b>de gauche à droite</b>, sans aucune récursion.', nv, 'c');
    S(3, '<b>long t[MAX]</b> : un tableau de travail (on n’en montre que les ' + (n + 1) + ' premières cases, vides pour l’instant).', nv, 'c');
    vals[0] = 0; shown = 1; write = 0;
    S(4, '<b>t[0] = 0</b> : premier cas de base.', nv);
    vals[1] = 1; shown = 2; write = 1;
    S(5, '<b>t[1] = 1</b> : second cas de base.', nv);
    for (i = 2; i <= n; i++) {
      ptr = i; reads = []; write = -1; calc = null;
      S(6, '<b>i = ' + i + '</b> : on va calculer <b>t[' + i + ']</b>.', ['n = ' + n, 'i = ' + i], 'c');
      vals[i] = vals[i - 1] + vals[i - 2]; shown = i + 1; reads = [i - 1, i - 2]; write = i; adds++;
      calc = { at: i, t: vals[i - 1] + ' + ' + vals[i - 2] + ' = ' + vals[i] };
      S(7, '<b>t[' + i + '] = t[' + (i - 1) + '] + t[' + (i - 2) + ']</b> = ' + vals[i - 1] + ' + ' + vals[i - 2] + ' = <b>' + vals[i] + '</b>. On relit deux cases déjà remplies.', ['n = ' + n, 'i = ' + i]);
    }
    reads = []; write = -1; calc = null; ptr = null;
    S(6, '<b>i = ' + (n + 1) + '</b> : <b>i ≤ n</b> est faux, la boucle s’arrête.', ['n = ' + n, 'i = ' + (n + 1)], 'c');
    write = n;
    S(8, '<b>return t[' + n + ']</b> : <b>fib(' + n + ') = ' + vals[n] + '</b>, en seulement <b>' + adds + ' additions</b>. Chaque case est calculée une fois : Θ(n).', nv);
    return steps;
  }
  function fibTab(root, o) {
    o = o || {}; var code = !o.noCode;
    P(root, { W: 840, H: 232, maxScale: 1.3, steps: tabSteps(9, code), code: CODE_TAB, noCode: !code, codeW: 720, legend: [['a', 'cases lues'], ['g', 'case écrite']], varsLabel: 'Variables', delay: 1200 });
  }

  /* ================================================================== sac à dos 0/1 par programmation dynamique ================================================================== */
  var KW = [1, 3, 4, 5], KV = [1, 4, 5, 7], KN = 4, KCAP = 7;
  var VT = (function () { var t = [], i, w; for (i = 0; i <= KN; i++) { t.push([]); for (w = 0; w <= KCAP; w++) { var v = i === 0 ? 0 : t[i - 1][w]; if (i > 0 && KW[i - 1] <= w) v = Math.max(v, KV[i - 1] + t[i - 1][w - KW[i - 1]]); t[i].push(v); } } return t; })();
  var SETS = (function () { var s = [], i, w; for (i = 0; i <= KN; i++) { s.push([]); for (w = 0; w <= KCAP; w++) s[i].push(i === 0 ? [] : (VT[i][w] === VT[i - 1][w] ? s[i - 1][w] : s[i - 1][w - KW[i - 1]].concat([i]))); } return s; })();
  var KCODE = ['#define N 4      // nombre d’objets', '#define CAP 7    // capacité du sac', 'int poids[N]  = {1, 3, 4, 5};', 'int valeur[N] = {1, 4, 5, 7};', 'int V[N + 1][CAP + 1] = {0};   // ligne 0 : zéros', '', 'for (int i = 1; i <= N; i++)', '    for (int w = 0; w <= CAP; w++) {', '        V[i][w] = V[i-1][w];   // laisser l’objet', '        if (poids[i-1] <= w) {   // il tient ?', '            int avec = valeur[i-1] + V[i-1][w - poids[i-1]];', '            if (avec > V[i][w]) V[i][w] = avec;', '        }', '    }'];
  var KCODE_TB = ['#define N 4', '#define CAP 7', 'int poids[N] = {1, 3, 4, 5};', '// V : le tableau rempli à l’étape précédente', '', 'int w = CAP;', 'for (int i = N; i >= 1; i--)', '    if (V[i][w] != V[i-1][w]) {   // objet i pris ?', '        printf("objet %d\\n", i);', '        w -= poids[i-1];', '    }'];
  var KX0 = 156, KP = 68, KY0 = 44, KRP = 62, KPX = 716, MU = 34, KW_ = 980;
  var COL_LAISSER = 'var(--warn)', COL_PRENDRE = 'var(--blue)', COL_OK = 'var(--ok)';
  function kcell(i, w) { return { x: KX0 + w * KP, y: KY0 + i * KRP }; }
  function busArrow(id, xs, ys, xe, ye, col) {
    var x0 = Math.min(xs, xe) - 8, w = Math.abs(xe - xs) + 16, hh = ye - ys + 1, rs = xs - x0, re = xe - x0, gy = (ye - ys) / 2;
    var svg = '<svg width="' + w + '" height="' + hh + '" viewBox="0 0 ' + w + ' ' + hh + '" style="display:block;overflow:visible"><path d="M' + rs + ' 0 V' + gy + ' H' + re + ' V' + (hh - 7) + '" style="stroke:' + col + ';stroke-width:4;fill:none"/><polygon points="' + (re - 7) + ',' + (hh - 10) + ' ' + (re + 7) + ',' + (hh - 10) + ' ' + re + ',' + hh + '" style="fill:' + col + '"/></svg>';
    return { id: id, html: svg, x: x0, y: ys, w: w, h: hh, cls: 'glyph', z: 6 };
  }
  function straightArrow(id, x1, y1, x2, y2, col) {
    var pad = 8, x0 = Math.min(x1, x2) - pad, y0 = Math.min(y1, y2) - pad, w = Math.abs(x2 - x1) + 2 * pad, hh = Math.abs(y2 - y1) + 2 * pad;
    var ax = x1 - x0, ay = y1 - y0, bx = x2 - x0, by = y2 - y0, dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, px = -uy, py = ux, tx = bx - ux * 10, ty = by - uy * 10;
    var svg = '<svg width="' + w + '" height="' + hh + '" viewBox="0 0 ' + w + ' ' + hh + '" style="display:block;overflow:visible"><line x1="' + ax + '" y1="' + ay + '" x2="' + tx + '" y2="' + ty + '" style="stroke:' + col + ';stroke-width:4"/><polygon points="' + bx + ',' + by + ' ' + (tx + px * 6) + ',' + (ty + py * 6) + ' ' + (tx - px * 6) + ',' + (ty - py * 6) + '" style="fill:' + col + '"/></svg>';
    return { id: id, html: svg, x: x0, y: y0, w: w, h: hh, cls: 'glyph', z: 6 };
  }
  function sp(txt, size, left) { return '<span style="display:block;white-space:normal;text-align:' + (left ? 'left' : 'center') + ';font-size:' + (size || 18) + 'px;line-height:1.28">' + txt + '</span>'; }
  var cL = function (t) { return '<b style="color:' + COL_LAISSER + '">' + t + '</b>'; }, cP = function (t) { return '<b style="color:' + COL_PRENDRE + '">' + t + '</b>'; };
  function miniBag(o) {
    var it = [], mb = o.mb; if (!mb) return it;
    it.push({ id: 'mbl', html: mb.label || 'sac de ' + mb.cap + ' kg', x: KPX, y: 232, w: 262, h: 26, cls: 'lab', z: 1 });
    it.push({ id: 'mbf', html: '', x: KPX, y: 262, w: mb.cap * MU + 8, h: 56, cls: 'frame' + (mb.cls ? ' ' + mb.cls : ' m'), z: 0 });
    var off = 4;
    mb.items.forEach(function (k) {
      var wt = KW[k - 1] * MU - 4, html = sp('n°' + k + (KW[k - 1] >= 3 ? '<br>' + KV[k - 1] + ' €' : ''), 15);
      if (mb.fly === k) it.push(T('mb' + k, 'n°' + k, kcell(mb.flyAt.i, mb.flyAt.w).x, kcell(mb.flyAt.i, mb.flyAt.w).y, 'g hl', 64, 48));
      else { it.push(T('mb' + k, html, KPX + off, 266, 'sm ' + (mb.itemCls || 'a'), wt, 48)); off += KW[k - 1] * MU; }
    });
    return it;
  }
  function knapItems(st, o) {
    o = o || {}; var it = [], i, w;
    it.push({ id: 'hd', html: sp('sac de w kg →', 17), x: 0, y: 4, w: KX0 - 8, h: 32, cls: 'lab', z: 1 });
    for (w = 0; w <= KCAP; w++) it.push({ id: 'wh' + w, html: w + ' kg', x: KX0 + w * KP, y: 4, w: 64, h: 32, cls: 'lab c', z: 1 });
    for (i = 0; i <= KN; i++) {
      var lab = i === 0 ? '<b>i = 0</b> · aucun objet' : '<b>i = ' + i + '</b> · objet ' + i + '<br>' + KW[i - 1] + ' kg · ' + KV[i - 1] + ' €';
      it.push({ id: 'rl' + i, html: sp(lab, 16, true), x: 0, y: KY0 + i * KRP, w: KX0 - 8, h: 48, cls: 'lab' + (o.pick && o.pick.indexOf(i) >= 0 ? ' g' : '') + (o.rowOn === i ? ' a' : ''), z: 1 });
      for (w = 0; w <= KCAP; w++) {
        var c = kcell(i, w), key = i + '_' + w;
        if (st[i][w] != null) it.push(T('v' + key, st[i][w], c.x, c.y, (o.cls && o.cls[key]) || '', 64, 48)); else it.push(T('p' + key, '', c.x, c.y, 'm', 64, 48));
      }
    }
    (o.frames || []).forEach(function (f) { var c = kcell(f.i, f.w); it.push({ id: 'fr' + f.id, html: '', x: c.x - 5, y: c.y - 5, w: 74, h: 58, cls: 'frame ' + f.cls, z: 3 }); });
    (o.arrows || []).forEach(function (a) { var s = kcell(a.i, a.w), c = kcell(o.cur.i, o.cur.w); it.push(busArrow('ar' + a.id, s.x + 32, s.y + 48, c.x + 32 + (a.dx || 0), c.y, a.col)); });
    it.push({ id: 'leg', html: sp('<b>ligne i</b> : les i premiers objets<br><b>colonne w</b> : sac de w kg<br><b>case</b> : meilleure valeur possible', 15, true), x: KPX, y: 0, w: 262, h: 84, cls: 'cap', z: 1 });
    if (o.sent) it.push(T('sent', sp(o.sent, 18), KPX, 94, 'cap' + (o.sentCls ? ' ' + o.sentCls : ''), 262, Math.min(o.sentH || 128, 130)));
    return it.concat(miniBag(o));
  }
  function emptyState() { var st = [], i, w; for (i = 0; i <= KN; i++) { st.push([]); for (w = 0; w <= KCAP; w++) st[i].push(null); } return st; }
  function knapFill(code, rows) {
    var steps = [], st = emptyState(), i, w;
    function S(line, cap, o, vars) { steps.push({ line: line, cap: cap, items: knapItems(st, o), vars: code ? vars : undefined }); }
    function preload(upto) { for (var a = 0; a <= upto; a++) for (var b = 0; b <= KCAP; b++) st[a][b] = VT[a][b]; }
    if (rows[0] === 1) {
      if (code) { for (w = 0; w <= KCAP; w++) st[0][w] = 0; S(4, 'Le tableau <b>V</b> démarre à 0. Ligne 0 : <b>aucun objet</b>, donc valeur 0.', { sent: 'Sans aucun objet, le sac vaut <b>0</b>, quelle que soit sa taille.', sentH: 90 }, []); }
      else {
        S(0, 'La table <b>V</b> : une case par couple (objets disponibles, taille du sac). On la remplit ligne par ligne.', { sent: 'Chaque case se calcule à partir de cases déjà remplies : celles de la ligne du <b>dessus</b>.', sentH: 100 });
        for (w = 0; w <= KCAP; w++) st[0][w] = 0; for (i = 1; i <= KN; i++) st[i][0] = 0;
        S(0, '<b>Ligne 0</b> (aucun objet) et <b>colonne 0</b> (sac de 0 kg) : on ne peut rien mettre, valeur <b>0</b>.', { sent: 'Aucun objet, ou un sac de 0 kg : valeur <b>0</b>.', sentH: 80 });
      }
    } else preload(rows[0] - 1);
    rows.forEach(function (ri) {
      var kg = KW[ri - 1], val = KV[ri - 1], nm = 'Objet ' + ri + ' (' + kg + ' kg, ' + val + ' €)';
      if (code) S(6, '<b>i = ' + ri + '</b> : on ajoute l’<b>objet ' + ri + '</b> (' + kg + ' kg, ' + val + ' €).', { rowOn: ri, sent: 'Ligne ' + ri + ' : on dispose des <b>' + ri + ' premiers objets</b>.', sentH: 80 }, ['i = ' + ri]);
      for (w = (code ? 0 : 1); w <= KCAP; w++) {
        var cur = { i: ri, w: w }, sans = VT[ri - 1][w], tient = kg <= w, rest = w - kg, avecv = tient ? val + VT[ri - 1][w - kg] : null, win = tient && avecv > sans, fin = win ? avecv : sans, key = ri + '_' + w;
        var fL = { id: 'up', i: ri - 1, w: w, cls: 'o' }, fP = tient ? { id: 'dg', i: ri - 1, w: rest, cls: 'a' } : null;
        var aL = { id: 'L', i: ri - 1, w: w, col: COL_LAISSER, dx: -14 }, aP = tient ? { id: 'P', i: ri - 1, w: rest, col: COL_PRENDRE, dx: 14 } : null;
        var vs = ['i = ' + ri, 'w = ' + w], hlc = function (c) { var m = {}; m[key] = 'hl' + (c ? ' ' + c : ''); return m; };
        var capw = { cap: w, items: [], cls: 'a', label: 'sac optimal de la case (' + w + ' kg)' };
        var head = nm + ', sac de ' + w + ' kg : ';
        if (!code) {
          st[ri][w] = fin;
          var sent = tient ? head + 'le ' + cL('laisser') + ' donne <b>' + sans + '</b> ; le ' + cP('prendre') + ' donne ' + val + ' + V(' + (ri - 1) + ', ' + rest + ') = ' + val + ' + ' + VT[ri - 1][rest] + ' = <b>' + avecv + '</b>. On garde <b>' + fin + '</b>.' : head + '<b>trop lourd</b> (' + kg + ' kg &gt; ' + w + ' kg). On recopie le dessus : <b>' + sans + '</b>.';
          S(0, tient ? 'Case <b>(' + ri + ', ' + w + ')</b> : on compare « laisser » et « prendre » l’objet, et on garde le <b>meilleur</b>.' : 'Case <b>(' + ri + ', ' + w + ')</b> : l’objet est <b>trop lourd</b>, on recopie le dessus.', { frames: [fL].concat(fP ? [fP] : []), arrows: [aL].concat(aP ? [aP] : []), cur: cur, rowOn: ri, cls: hlc(win ? 'a' : 'o'), sent: sent, sentCls: tient ? '' : 'r', sentH: 150, mb: { cap: w, items: SETS[ri][w], cls: 'g', label: 'sac optimal de la case (' + w + ' kg)' } });
          continue;
        }
        S(7, '<b>w = ' + w + '</b> : on remplit la case <b>V[' + ri + '][' + w + ']</b>.', { frames: [], cur: cur, rowOn: ri, cls: hlc(), sent: head + 'on cherche la meilleure valeur.', sentH: 100, mb: capw }, vs);
        st[ri][w] = sans;
        S(8, cL('Laisser') + ' l’objet : <b>V[' + ri + '][' + w + '] = V[' + (ri - 1) + '][' + w + ']</b> = ' + sans + ' (on recopie la case du dessus).', { frames: [fL], arrows: [aL], cur: cur, rowOn: ri, cls: hlc('o'), sent: cL('Laisser') + ' l’objet ' + ri + ' : même valeur que sans lui, <b>' + sans + '</b>.', sentH: 100, mb: { cap: w, items: SETS[ri - 1][w], cls: 'o', itemCls: 'o', label: 'sac si on laisse l’objet' } }, vs);
        if (!tient) { S(9, '<b>poids[' + (ri - 1) + '] = ' + kg + ' ≤ ' + w + '</b> ? Non : <b>trop lourd</b>, on recopie le dessus.', { frames: [fL], arrows: [aL], cur: cur, rowOn: ri, cls: hlc(), sent: '<b>Trop lourd</b> : l’objet pèse ' + kg + ' kg, le sac ' + w + ' kg. On garde la case du dessus : <b>' + sans + '</b>.', sentCls: 'r', sentH: 110, mb: { cap: w, items: SETS[ri - 1][w], cls: 'o', itemCls: 'o' } }, vs); continue; }
        S(9, '<b>poids[' + (ri - 1) + '] = ' + kg + ' ≤ ' + w + '</b> ? Oui : l’objet tient, on peut aussi essayer de le <b>prendre</b>.', { frames: [fL], arrows: [aL], cur: cur, rowOn: ri, cls: hlc('o'), sent: 'L’objet pèse ' + kg + ' kg ≤ ' + w + ' kg : il <b>tient</b>. Essayons de le ' + cP('prendre') + '.', sentH: 100, mb: { cap: w, items: SETS[ri - 1][w], cls: 'o', itemCls: 'o' } }, vs);
        vs = vs.concat(['avec = ' + avecv]);
        S(10, cP('Prendre') + ' l’objet : <b>avec = ' + val + ' + V[' + (ri - 1) + '][' + rest + ']</b> = ' + val + ' + ' + VT[ri - 1][rest] + ' = <b>' + avecv + '</b>.', { frames: [fL, fP], arrows: [aL, aP], cur: cur, rowOn: ri, cls: hlc('o'), sent: cL('Laisser') + ' : <b>' + sans + '</b><br>' + cP('Prendre') + ' : ' + val + ' € de l’objet + V(' + (ri - 1) + ', ' + rest + ') = ' + val + ' + ' + VT[ri - 1][rest] + ' = <b>' + avecv + '</b>', sentH: 120, mb: { cap: w, items: SETS[ri - 1][rest].concat([ri]), cls: 'a', label: 'sac si on prend l’objet' } }, vs);
        st[ri][w] = fin;
        S(11, win ? '<b>avec &gt; V[i][w]</b> : ' + avecv + ' &gt; ' + sans + '. On <b>prend</b> l’objet : <b>V[' + ri + '][' + w + '] = ' + avecv + '</b>.' : '<b>avec &gt; V[i][w]</b> : ' + avecv + ' &gt; ' + sans + ' est faux. On garde <b>' + sans + '</b> : on laisse l’objet.', { frames: [fL, fP], arrows: [aL, aP], cur: cur, rowOn: ri, cls: hlc(win ? 'a' : 'o'), sent: cL('Laisser') + ' : ' + sans + ' · ' + cP('Prendre') + ' : ' + avecv + '<br>On garde le plus grand : <b>' + fin + '</b>.', sentH: 110, mb: { cap: w, items: SETS[ri][w], cls: 'g', label: 'sac optimal de la case' } }, vs);
      }
      if (code) S(6, 'La <b>ligne ' + ri + '</b> est complète : on passe à l’objet suivant' + (ri < KN ? ' (i = ' + (ri + 1) + ').' : ', il n’y en a plus.'), { rowOn: ri, sent: 'Ligne ' + ri + ' terminée.', sentH: 70 }, ['i = ' + ri]);
    });
    return steps;
  }
  function knapBack(code) {
    var steps = [], st = VT.map(function (r) { return r.slice(); }), pick = [], inBag = [], w = KCAP, i, path = {}, tw0 = 0, tv0 = 0, fly = null, flyAt = null;
    function S(line, cap, o, vars) { steps.push({ line: line, cap: cap, items: knapItems(st, Object.assign({ pick: pick.slice(), cls: path, mb: { cap: KCAP, items: inBag.concat(fly ? [fly] : []), fly: fly, flyAt: flyAt, cls: 'g', label: 'sac final (' + KCAP + ' kg)' } }, o)), vars: code ? vars : undefined }); }
    var cur = function (ii, ww) { return { id: 'cur', i: ii, w: ww, cls: 'a' }; };
    S(code ? 5 : 0, (code ? '<b>w = CAP</b> = ' + KCAP : 'Le tableau est rempli : <b>V[' + KN + '][' + KCAP + '] = ' + VT[KN][KCAP] + '</b>') + '. On remonte pour retrouver <b>quels objets</b> sont dans le sac.', { frames: [cur(KN, w)], sent: 'La case <b>(' + KN + ', ' + KCAP + ')</b> = <b>' + VT[KN][KCAP] + '</b> est la réponse. Quels objets la forment ?', sentH: 100 }, ['w = ' + w]);
    for (i = KN; i >= 1; i--) {
      var a = VT[i][w], b = VT[i - 1][w], took = a !== b;
      if (code) S(6, '<b>i = ' + i + '</b> : on regarde l’objet ' + i + '.', { frames: [cur(i, w)], sent: 'Objet ' + i + ' (' + KW[i - 1] + ' kg, ' + KV[i - 1] + ' €), il reste <b>' + w + ' kg</b>.', sentH: 90 }, ['i = ' + i, 'w = ' + w]);
      S(code ? 7 : 0, '<b>V[' + i + '][' + w + '] = ' + a + '</b> et <b>V[' + (i - 1) + '][' + w + '] = ' + b + '</b> : ' + (took ? 'différents, donc l’objet ' + i + ' a été <b>pris</b>.' : 'égaux, donc l’objet ' + i + ' n’est <b>pas pris</b>.'), { frames: [cur(i, w), { id: 'up', i: i - 1, w: w, cls: 'o' }], sent: took ? 'Avec l’objet ' + i + ' : <b>' + a + '</b>. Sans lui : <b>' + b + '</b>. La valeur a augmenté : il est <b>dans le sac</b>.' : 'Avec ou sans l’objet ' + i + ' : <b>' + a + '</b>. Il ne sert à rien : on le <b>laisse</b>.', sentH: 120 }, ['i = ' + i, 'w = ' + w]);
      if (took) {
        pick.push(i); path[i + '_' + w] = 'g'; tw0 += KW[i - 1]; tv0 += KV[i - 1]; fly = i; flyAt = { i: i, w: w };
        S(code ? 8 : 0, (code ? '<b>printf</b> : ' : '') + '<b>objet ' + i + '</b> choisi (' + KW[i - 1] + ' kg, ' + KV[i - 1] + ' €).', { frames: [cur(i, w)], sent: 'L’<b>objet ' + i + '</b> part dans le sac.', sentH: 70 }, ['i = ' + i, 'w = ' + w]);
        inBag.push(i); fly = null; flyAt = null; w -= KW[i - 1];
        S(code ? 9 : 0, (code ? '<b>w -= poids[' + (i - 1) + ']</b> : ' : '') + 'il reste <b>' + w + ' kg</b> pour les objets précédents.', { frames: [cur(i - 1, w)], sent: 'Dans le sac : objet ' + i + ' (' + KW[i - 1] + ' kg). Il reste <b>' + w + ' kg</b> pour les objets 1 à ' + (i - 1) + '.', sentH: 100 }, ['i = ' + i, 'w = ' + w]);
      }
    }
    if (code) S(6, '<b>i = 0</b> : <b>i ≥ 1</b> est faux, la boucle s’arrête.', { sent: 'Plus d’objet à examiner.', sentH: 60 }, ['i = 0', 'w = ' + w]);
    S(code ? 6 : 0, 'Objets <b>' + pick.slice().reverse().join(' et ') + '</b> : poids ' + tw0 + ' kg, valeur <b>' + tv0 + ' €</b>, soit exactement <b>V[' + KN + '][' + KCAP + ']</b>.', { sent: 'Sac final : objets <b>' + pick.slice().reverse().join(' et ') + '</b>, ' + tw0 + ' kg, <b>' + tv0 + ' €</b>.', sentCls: 'g', sentH: 90 }, ['w = ' + w]);
    return steps;
  }
  var KLEG = [['o', 'laisser l’objet (case du dessus)'], ['a', 'le prendre (case décalée)'], ['g', 'choisi']];
  function knap(root, o) {
    o = o || {}; var code = !o.noCode, sc;
    if (code) {
      sc = [1, 2, 3, 4].map(function (r) { return { label: 'Objet ' + r, steps: knapFill(true, [r]), code: KCODE }; });
      sc.push({ label: 'Retour en arrière', steps: knapBack(true), code: KCODE_TB });
      P(root, { W: KW_, H: 346, maxScale: 1.0, steps: sc[0].steps, scenarios: sc, code: KCODE, codeW: 780, codeSize: 19, legend: KLEG, varsLabel: 'Variables', delay: 1100 });
    } else {
      var all = knapFill(false, [1, 2, 3, 4]).concat(knapBack(false));
      P(root, { W: KW_, H: 346, maxScale: 1.05, steps: all, noCode: true, legend: KLEG, delay: 1000 });
    }
  }

  /* ---- intuition : « le dernier objet est-il dans le sac ? » ---- */
  function knapIdea(root) {
    var steps = [], U = 70, BX = 214, BY = 196, kgs = KW;
    function stock(k) { return 10 + (k - 1) * 224; }
    function objTok(k, where, cls) {
      var txt = sp('<b>objet ' + k + '</b><br>' + KW[k - 1] + ' kg · ' + KV[k - 1] + ' €', 19);
      if (where === 'stock') return T('o' + k, txt, stock(k), 12, 'sm ' + (cls || ''), 200, 64);
      return T('o' + k, sp('<b>' + k + '</b>' + (KW[k - 1] >= 3 ? '<br>' + KV[k - 1] + ' €' : ''), 17), where.x, BY + 6, 'sm ' + (cls || ''), KW[k - 1] * U - 6, 64);
    }
    function sc(o) {
      o = o || {}; var it = [], k, off = 0;
      for (k = 1; k <= 4; k++) it.push({ id: 'sl' + k, html: '', x: stock(k) - 4, y: 8, w: 208, h: 72, cls: 'frame m', z: 0 });
      it.push({ id: 'bagl', html: 'Sac : 7 kg', x: BX, y: BY - 34, w: 200, h: 28, cls: 'lab', z: 1 });
      it.push({ id: 'bag', html: '', x: BX, y: BY, w: 7 * U, h: 76, cls: 'frame ' + (o.bagCls || 'a'), z: 0 });
      var inb = o.bag || [];
      for (k = 1; k <= 4; k++) {
        var ix = inb.indexOf(k), cls = (o.cls && o.cls[k]) || '';
        if (ix >= 0) { var x = BX + 3; for (var q = 0; q < ix; q++) x += KW[inb[q] - 1] * U; it.push(objTok(k, { x: x }, cls)); } else it.push(objTok(k, 'stock', cls));
      }
      if (o.free) it.push({ id: 'free', html: sp(o.free + ' kg libre' + (o.free > 1 ? 's' : ''), o.free > 1 ? 17 : 12), x: BX + 3 + o.freeAt * U, y: BY + 6, w: o.free * U - 6, h: 64, cls: 'm', z: 1 });
      if (o.q) it.push(T('q', sp(o.q, 20), BX, 104, 'cap o', 7 * U, 44));
      (o.res || []).forEach(function (r, k) { it.push(T('res' + k, sp(r.t, 15), 716, 130 + k * 92, 'cap ' + (r.cls || ''), 262, 80)); });
      return it;
    }
    function S(cap, o) { steps.push({ cap: cap, items: sc(o) }); }
    var A = VT[3][7], B = KV[3] + VT[3][KW[3] > 7 ? 0 : 7 - KW[3]];
    S('Un sac de <b>7 kg</b> et quatre objets. Lequel ranger pour gagner le plus ?', {});
    S('On raisonne <b>objet par objet</b>. Question : le <b>dernier objet (4)</b> est-il dans le meilleur sac ?', { cls: { 4: 'a hl' }, q: 'L’objet 4 est-il dans le meilleur sac ?' });
    S('<b>Monde A</b> : on ne prend pas l’objet 4. Reste le même problème avec les <b>objets 1 à 3</b> et 7 kg : le meilleur sac vaut <b>' + A + ' €</b>.', { cls: { 1: 'a', 2: 'g', 3: 'g', 4: 'm' }, bag: SETS[3][7], bagCls: 'g', res: [{ t: '<b>A · sans l’objet 4</b><br>meilleur(1–3, 7 kg) = ' + A + ' €', cls: 'o' }] });
    var rest = 7 - KW[3];
    S('<b>Monde B</b> : on prend l’objet 4 (' + KW[3] + ' kg, ' + KV[3] + ' €). Il reste <b>' + rest + ' kg</b> pour les objets 1 à 3 : le meilleur sac de ' + rest + ' kg vaut ' + VT[3][rest] + ' €.', { cls: { 1: 'g', 2: 'a', 3: 'a', 4: 'g' }, bag: [4].concat(SETS[3][rest]), free: 7 - KW[3] - KW[SETS[3][rest][0] - 1], freeAt: KW[3] + KW[SETS[3][rest][0] - 1], bagCls: 'a', res: [{ t: '<b>A · sans l’objet 4</b><br>' + A + ' €', cls: 'o' }, { t: '<b>B · avec l’objet 4</b><br>' + KV[3] + ' + meilleur(1–3, ' + rest + ' kg) = ' + KV[3] + ' + ' + VT[3][rest] + ' = ' + B + ' €', cls: '' }] });
    S('On <b>compare</b> les deux mondes et on garde le plus grand : <b>' + Math.max(A, B) + ' €</b> (objets ' + (A >= B ? SETS[3][7] : [4].concat(SETS[3][rest])).join(' et ') + ').', { cls: { 2: 'g', 3: 'g', 4: 'm', 1: 'm' }, bag: SETS[4][7], bagCls: 'g', res: [{ t: '<b>A · sans l’objet 4</b><br>' + A + ' €', cls: A >= B ? 'g' : 'm' }, { t: '<b>B · avec l’objet 4</b><br>' + B + ' €', cls: A >= B ? 'm' : 'g' }] });
    /* arbre des sous-problèmes, puis table */
    var NODES = [['V47', 'V(4, 7)', 4, 7, 400, 10, null], ['V37', 'V(3, 7)', 3, 7, 250, 110, 'V47'], ['V32', 'V(3, 2)', 3, 2, 560, 110, 'V47'], ['V27', 'V(2, 7)', 2, 7, 150, 210, 'V37'], ['V23', 'V(2, 3)', 2, 3, 350, 210, 'V37'], ['V22', 'V(2, 2)', 2, 2, 560, 210, 'V32']];
    function tree(o) {
      o = o || {}; var it = [];
      NODES.forEach(function (n) {
        var par = NODES.filter(function (p) { return p[0] === n[6]; })[0];
        if (par && !o.grid) it.push(edge('te' + n[0], par[4] + 55, par[5] + 50, n[4] + 55, n[5]));
        if (o.grid) { var gx = 190 + n[3] * 58, gy = 52 + n[2] * 46; it.push(T('t' + n[0], VT[n[2]][n[3]], gx, gy, 'hl', 52, 40)); }
        else it.push(T('t' + n[0], sp(n[1], 19), n[4], n[5], 'sm ' + (n[0] === 'V47' ? 'a' : ''), 110, 50));
      });
      if (o.grid) {
        for (var w = 0; w <= 7; w++) it.push({ id: 'gw' + w, html: w + ' kg', x: 190 + w * 58, y: 12, w: 52, h: 30, cls: 'lab c', z: 1 });
        for (var i = 0; i <= 4; i++) {
          it.push({ id: 'gi' + i, html: sp(i === 0 ? 'aucun objet' : i === 1 ? 'objet 1' : 'objets 1 à ' + i, 16), x: 20, y: 52 + i * 46, w: 160, h: 40, cls: 'lab', z: 1 });
          for (w = 0; w <= 7; w++) if (!NODES.some(function (n) { return n[2] === i && n[3] === w; })) it.push(T('gc' + i + '_' + w, '', 190 + w * 58, 52 + i * 46, 'm', 52, 40));
        }
      }
      return it;
    }
    steps.push({ cap: 'Ces petits problèmes (objets 1 à 3, avec 7 kg ou 2 kg…) se résolvent <b>de la même façon</b> : en regardant leur dernier objet. Même question, un objet de moins.', items: tree() });
    steps.push({ cap: 'Chaque réponse est utile plusieurs fois : on la <b>range dans une table</b> V(i, w) : ligne = objets disponibles, colonne = taille du sac. On voit ensuite comment la remplir.', items: tree({ grid: true }) });
    P(root, { W: 980, H: 330, maxScale: 1.1, steps: steps, noCode: true, legend: [['o', 'laisser l’objet 4'], ['a', 'le prendre'], ['g', 'dans le meilleur sac']], delay: 2000 });
  }

  /* ================================================================== distance d'édition ================================================================== */
  function lev(a, b) {
    var D = [], i, j;
    for (i = 0; i <= a.length; i++) { D.push([]); for (j = 0; j <= b.length; j++) D[i].push(i === 0 ? j : j === 0 ? i : Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))); }
    return D;
  }
  var DICO = ['chien', 'rein', 'chaine', 'chat', 'cheval'];   /* par fréquence d’usage décroissante */
  var ECOL = { del: 'var(--warn)', ins: 'var(--blue)', sub: 'var(--ok)' };
  var eDot = function (c) { return '<i style="display:inline-block;width:14px;height:14px;border-radius:4px;background:' + c + ';margin-right:8px;vertical-align:-1px"></i>'; };
  function editSteps(a, b) {
    var D = lev(a, b), n = a.length, m = b.length, steps = [], shown = [], i, j, path = {}, EX0 = 70, EP = 80, EY0 = 44, ERP = 64, PX = 590, SX = PX + 74, SP = 50;
    for (i = 0; i <= n; i++) { shown.push([]); for (j = 0; j <= m; j++) shown[i].push(false); }
    function pre(w, k) { return k ? '« ' + w.slice(0, k) + ' »' : 'mot vide'; }
    function cellPos(ii, jj) { return { x: EX0 + jj * EP, y: EY0 + ii * ERP }; }
    function items(o) {
      o = o || {}; var it = [], ii, jj, k;
      for (jj = 0; jj <= m; jj++) it.push({ id: 'ch' + jj, html: jj === 0 ? '∅' : b[jj - 1], x: EX0 + jj * EP, y: 0, w: 58, h: 38, cls: 'lab c', z: 1 });
      for (ii = 0; ii <= n; ii++) {
        it.push({ id: 'rl' + ii, html: ii === 0 ? '∅' : a[ii - 1], x: 0, y: EY0 + ii * ERP, w: 58, h: 44, cls: 'lab c', z: 1 });
        for (jj = 0; jj <= m; jj++) {
          var p = cellPos(ii, jj), key = ii + '_' + jj, cls = (o.cls && o.cls[key]) || path[key] || '';
          if (shown[ii][jj]) it.push(T('v' + key, D[ii][jj], p.x, p.y, cls, 58, 44)); else it.push(T('p' + key, '', p.x, p.y, 'm', 58, 44));
        }
      }
      (o.frames || []).forEach(function (f) { var p = cellPos(f.i, f.j); it.push({ id: 'fr' + f.id, html: '', x: p.x - 5, y: p.y - 5, w: 68, h: 54, cls: 'frame ' + f.cls, z: 3 }); });
      if (o.cur) {
        var c = cellPos(o.cur.i, o.cur.j), u = cellPos(o.cur.i - 1, o.cur.j), l = cellPos(o.cur.i, o.cur.j - 1), d = cellPos(o.cur.i - 1, o.cur.j - 1);
        it.push(straightArrow('au', u.x + 29, u.y + 44, c.x + 29, c.y, ECOL.del));
        it.push(straightArrow('al', l.x + 58, l.y + 22, c.x, c.y + 22, ECOL.ins));
        it.push(straightArrow('ad', d.x + 58, d.y + 44, c.x, c.y, ECOL.sub));
      }
      it.push({ id: 'leg', html: sp('<b>ligne</b> : début du mot tapé<br><b>colonne</b> : début du mot voulu<br><b>case</b> : distance entre ces deux débuts', 16, true), x: PX, y: 0, w: 370, h: 74, cls: 'cap', z: 1 });
      if (o.rank) { o.rank.forEach(function (r, kk) { it.push(T('rk' + kk, '<b>' + r.w + '</b> · ' + r.d + (r.d === 1 ? ' modif.' : ' modifs'), PX, 90 + kk * 62, 'cap' + (kk === 0 ? ' g' : ''), 370, 52)); }); return it; }
      if (o.strip) {
        var st = o.strip;
        it.push({ id: 'l1', html: sp('tapé', 17), x: PX, y: 92, w: 70, h: 42, cls: 'lab', z: 1 });
        it.push({ id: 'l2', html: sp('voulu', 17), x: PX, y: 142, w: 70, h: 42, cls: 'lab', z: 1 });
        st.top.forEach(function (t, kk) { it.push(T(t.id, t.ch, SX + kk * SP, 92, t.cls || '', 44, 42)); });
        for (k = 0; k < m; k++) it.push(T('bw' + k, b[k], SX + k * SP, 142, (st.botOn != null ? (k < st.botOn ? 'a' : 'dim') : (st.botCls || '')), 44, 42));
        if (st.sent) it.push(T('psent', sp(st.sent, 17), PX, 190, 'cap' + (st.sentCls ? ' ' + st.sentCls : ''), 370, 62));
      }
      if (o.opts) o.opts.forEach(function (p, kk) { it.push(T('pn' + kk, sp(eDot(p.col) + p.t, 17), PX, 262 + kk * 52, 'cap' + (p.hl ? ' hl' : ''), 370, 46)); });
      if (o.say) it.push(T('say', sp(o.say, 18), PX, 252, 'cap' + (o.sayCls ? ' ' + o.sayCls : ''), 370, 100));
      return it;
    }
    function S(cap, o) { steps.push({ cap: cap, items: items(o) }); }
    function topAll(cls) { return a.split('').map(function (ch, k) { return { id: 'ta' + k, ch: ch, cls: cls || '' }; }); }
    S('Mot tapé : <b>« ' + a + ' »</b>. Quel mot voulait-on écrire ? On cherche le <b>plus petit nombre de retouches</b> (supprimer, insérer, remplacer une lettre) pour arriver à « ' + b + ' ».', { strip: { top: topAll(), botCls: '', sent: 'Table : on compare les <b>débuts</b> des deux mots.', sentCls: '' } });
    for (j = 0; j <= m; j++) shown[0][j] = true; for (i = 0; i <= n; i++) shown[i][0] = true;
    S('<b>Bords</b> : d’un mot <b>vide</b> à « ' + b + ' », il faut autant d’<b>insertions</b> que de lettres (ligne 0). Dans l’autre sens : autant de <b>suppressions</b> (colonne 0).', { strip: { top: topAll(), botCls: '', sent: 'Mot vide ⇄ mot de k lettres : <b>k retouches</b>.' } });
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      var sup = D[i - 1][j] + 1, ins = D[i][j - 1] + 1, same = a[i - 1] === b[j - 1], sub = D[i - 1][j - 1] + (same ? 0 : 1), best = Math.min(sup, ins, sub);
      var cl = {}; cl[i + '_' + j] = 'hl'; shown[i][j] = true;
      var top = a.split('').map(function (ch, k) { return { id: 'ta' + k, ch: ch, cls: k < i ? 'a' : 'dim' }; });
      S('Case <b>(' + i + ', ' + j + ')</b> : distance entre ' + pre(a, i) + ' et ' + pre(b, j) + '. On regarde leur <b>dernière lettre</b> : trois façons d’y arriver, on garde la <b>moins chère</b> : <b>' + best + '</b>.', {
        cur: { i: i, j: j }, cls: cl, frames: [{ id: 'su', i: i - 1, j: j, cls: 'o' }, { id: 'in', i: i, j: j - 1, cls: 'a' }, { id: 'sb', i: i - 1, j: j - 1, cls: 'g' }],
        strip: { top: top, botOn: j, sent: 'dernières lettres : « ' + a[i - 1] + ' » et « ' + b[j - 1] + ' »<br>' + pre(a, i) + ' → ' + pre(b, j) + ' : distance <b>' + best + '</b>' },
        opts: [{ col: ECOL.del, t: 'supprimer « ' + a[i - 1] + ' » : ' + D[i - 1][j] + ' + 1 = <b>' + sup + '</b>', hl: sup === best }, { col: ECOL.ins, t: 'insérer « ' + b[j - 1] + ' » : ' + D[i][j - 1] + ' + 1 = <b>' + ins + '</b>', hl: ins === best }, { col: ECOL.sub, t: same ? 'lettres identiques « ' + a[i - 1] + ' » : garder : ' + D[i - 1][j - 1] + ' + 0 = <b>' + sub + '</b>' : 'remplacer « ' + a[i - 1] + ' » par « ' + b[j - 1] + ' » : ' + D[i - 1][j - 1] + ' + 1 = <b>' + sub + '</b>', hl: sub === best }]
      });
    }
    S('Le tableau est rempli. <b>La case en bas à droite : ' + D[n][m] + '</b> retouches au minimum. Reste à retrouver <b>lesquelles</b>, en remontant.', { frames: [{ id: 'cur', i: n, j: m, cls: 'a' }], strip: { top: topAll(), botCls: '', sent: 'Distance « ' + a + ' » → « ' + b + ' » : <b>' + D[n][m] + '</b>.' } });
    var cur = a.split('').map(function (ch, k) { return { id: 'ta' + k, ch: ch, cls: '' }; }), ni = 0; i = n; j = m;
    while (i > 0 || j > 0) {
      var op, pi = i, pj = j;
      if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { op = a[i - 1] === b[j - 1] ? 'same' : 'sub'; pi = i - 1; pj = j - 1; }
      else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { op = 'del'; pi = i - 1; }
      else { op = 'ins'; pj = j - 1; }
      var key = i + '_' + j, txt;
      path[key] = op === 'del' ? 'o' : op === 'ins' ? 'a' : 'g';
      if (op === 'same') { cur[i - 1].cls = 'g'; txt = '« ' + a[i - 1] + ' » = « ' + b[j - 1] + ' » : <b>rien à changer</b>.'; }
      else if (op === 'sub') { txt = '<b>remplacer</b> « ' + a[i - 1] + ' » par « ' + b[j - 1] + ' » (+1).'; cur[i - 1] = { id: cur[i - 1].id, ch: b[j - 1], cls: 'g hl' }; }
      else if (op === 'del') { txt = '<b>supprimer</b> « ' + a[i - 1] + ' » (+1).'; cur.splice(i - 1, 1); }
      else { txt = '<b>insérer</b> « ' + b[j - 1] + ' » (+1).'; cur.splice(i, 0, { id: 'ni' + (ni++), ch: b[j - 1], cls: 'a hl' }); }
      S('Retour en arrière, case (' + i + ', ' + j + ') : ' + txt, { frames: [{ id: 'cur', i: i, j: j, cls: 'a' }], strip: { top: cur.map(function (t) { return { id: t.id, ch: t.ch, cls: t.cls }; }), botCls: '', sent: txt }, say: 'Le mot tapé <b>se transforme</b> : on applique chaque retouche du chemin.', sayCls: '' });
      i = pi; j = pj;
    }
    S('Deux lettres remplacées : <b>distance d’édition = ' + D[n][m] + '</b> entre « ' + a + ' » et « ' + b + ' ». Le mot tapé est devenu le mot voulu.', { strip: { top: cur.map(function (t) { return { id: t.id, ch: t.ch, cls: 'g' }; }), botCls: 'g', sent: '« ' + a + ' » → « ' + cur.map(function (t) { return t.ch; }).join('') + ' » en <b>' + D[n][m] + '</b> retouches.', sentCls: 'g' } });
    var rank = DICO.map(function (w) { return { w: w, d: lev(a, w)[a.length][w.length] }; }).sort(function (x, y) { return x.d - y.d; }).slice(0, 5);
    S('Le correcteur calcule cette distance avec <b>chaque mot du dictionnaire</b> et classe les plus proches. Plusieurs mots sont à distance ' + rank[0].d + ' : on propose d’abord le plus <b>courant</b>, <b>« ' + rank[0].w + ' »</b>.', { rank: rank });
    return steps;
  }
  function edit(root) {
    P(root, { W: 980, H: 420, maxScale: 1.05, steps: editSteps('chein', 'chien'), noCode: true, legend: [['o', 'supprimer (case du dessus)'], ['a', 'insérer (case de gauche)'], ['g', 'remplacer ou garder (diagonale)']], delay: 1100 });
  }

  /* ---- intuition : trois retouches élémentaires ---- */
  function editIdea(root) {
    var X0 = 150, PW = 84;
    function word(list, y, pfx) { return list.map(function (t, k) { return T(pfx + t.id, t.ch, X0 + k * PW, y, t.cls || '', 72, 72); }); }
    function scene(typed, target, o) {
      o = o || {}; var it = [];
      it.push({ id: 'l1', html: 'mot tapé', x: 0, y: 40, w: 140, h: 36, cls: 'lab', z: 1 });
      it.push({ id: 'l2', html: 'mot voulu', x: 0, y: 172, w: 140, h: 36, cls: 'lab', z: 1 });
      it = it.concat(word(typed, 30, 'w'));
      target.forEach(function (ch, k) { it.push(T('tg' + k, ch, X0 + k * PW, 162, o.done ? 'g' : 'm', 72, 72)); });
      if (o.op) it.push(T('op', sp(o.op.t, 22), 150, 256, 'cap ' + (o.op.cls || ''), 420, 48));
      return it;
    }
    function mk(w) { return w.split('').map(function (ch, k) { return { id: 'a' + k, ch: ch, cls: '' }; }); }
    function run(src, dst, ops, finalMsg) {
      var steps = [], cur = mk(src), tgt = dst.split(''), n = 0, ni = 0;
      function S(cap, o) { steps.push({ cap: cap, items: scene(cur.map(function (t) { return { id: t.id, ch: t.ch, cls: t.cls }; }), tgt, o), ops: [n, 'opération' + (n > 1 ? 's' : '')] }); }
      S('Mot tapé « <b>' + src + '</b> », mot voulu « <b>' + dst + '</b> ». Trois retouches permises : <b>supprimer</b>, <b>insérer</b>, <b>remplacer</b> une lettre. Chacune compte pour <b>1</b>.', {});
      ops.forEach(function (op) {
        cur.forEach(function (t) { t.cls = ''; }); n++;
        var txt;
        if (op[0] === 'del') { var gone = cur[op[1]].ch; cur.splice(op[1], 1); txt = '<b>supprimer</b> « ' + gone + ' »'; S('Opération ' + n + ' : ' + txt + '. La lettre disparaît, les suivantes reculent.', { op: { t: txt, cls: 'o' } }); }
        else if (op[0] === 'ins') { cur.splice(op[1], 0, { id: 'n' + (ni++), ch: op[2], cls: 'a hl' }); txt = '<b>insérer</b> « ' + op[2] + ' »'; S('Opération ' + n + ' : ' + txt + '. Une lettre apparaît, les suivantes avancent.', { op: { t: txt, cls: '' } }); }
        else { var was = cur[op[1]].ch; cur[op[1]] = { id: cur[op[1]].id, ch: op[2], cls: 'g hl' }; txt = '<b>remplacer</b> « ' + was + ' » par « ' + op[2] + ' »'; S('Opération ' + n + ' : ' + txt + '. La lettre change, rien ne bouge.', { op: { t: txt, cls: 'g' } }); }
      });
      cur.forEach(function (t) { t.cls = 'g'; });
      S(finalMsg, { done: true, op: { t: 'distance = <b>plus petit</b> nombre d’opérations', cls: 'g' } });
      return steps;
    }
    var sc = [
      { label: 'Sans réfléchir : 6', steps: run('chein', 'chien', [['del', 4], ['del', 3], ['del', 2], ['ins', 2, 'i'], ['ins', 3, 'e'], ['ins', 4, 'n']], '« chien » obtenu en <b>6</b> opérations. Ça marche, mais on peut <b>faire mieux</b>.') },
      { label: 'La meilleure : 2', steps: run('chein', 'chien', [['sub', 2, 'i'], ['sub', 3, 'e']], '« chien » obtenu en <b>2</b> opérations : la <b>distance d’édition</b> est <b>2</b>, le plus petit nombre possible.') },
      { label: 'Autre mot : chat → chats', steps: run('chat', 'chats', [['ins', 4, 's']], '« chats » en <b>1</b> opération : la distance entre « chat » et « chats » est <b>1</b>.') }
    ];
    P(root, { W: 700, H: 322, maxScale: 1.2, steps: sc[0].steps, scenarios: sc, noCode: true, legend: [['o', 'supprimer'], ['a', 'insérer'], ['g', 'remplacer']], delay: 1500 });
  }

  /* ---- pourquoi une table de débuts de mots : l'arbre des questions ---- */
  function editRec(root) {
    var A = 'ab', B = 'ca', DX = 4, SLOT = 106, NW = 100, NH = 52, Y0 = 100, PITCH = 94, nodes = [], slot = 0, seen = {}, asked = 0, distinct = 0, steps = [];
    var D = lev(A, B);
    function qs(i, j) { return (i ? A.slice(0, i) : '∅') + ' → ' + (j ? B.slice(0, j) : '∅'); }
    function mk(i, j, depth, par, op) {
      var nd = { id: nodes.length, i: i, j: j, depth: depth, par: par, op: op, ch: [], vis: false, val: null, showVal: false, dup: false, path: false, hl: false };
      nodes.push(nd);
      if (i === 0 || j === 0) { nd.base = true; nd.val = i + j; return nd; }
      var x = A[i - 1], y = B[j - 1];
      if (x === y) { nd.ch.push(mk(i - 1, j - 1, depth + 1, nd, { t: 'same', txt: '= ' + x, cost: 0 })); nd.val = nd.ch[0].val; }
      else {
        nd.ch.push(mk(i - 1, j, depth + 1, nd, { t: 'del', txt: '− ' + x, cost: 1 }));
        nd.ch.push(mk(i, j - 1, depth + 1, nd, { t: 'ins', txt: '+ ' + y, cost: 1 }));
        nd.ch.push(mk(i - 1, j - 1, depth + 1, nd, { t: 'sub', txt: x + ' → ' + y, cost: 1 }));
        nd.val = 1 + Math.min(nd.ch[0].val, nd.ch[1].val, nd.ch[2].val);
      }
      return nd;
    }
    var rootN = mk(A.length, B.length, 0, null, null);
    (function place(nd) { if (!nd.ch.length) { nd.cx = DX + slot * SLOT + SLOT / 2; slot++; } else { nd.ch.forEach(place); nd.cx = (nd.ch[0].cx + nd.ch[nd.ch.length - 1].cx) / 2; } })(rootN);
    var W = DX + slot * SLOT + 6, maxD = Math.max.apply(null, nodes.map(function (n) { return n.depth; })), H = Y0 + maxD * PITCH + NH + 6;
    var OPCOL = { del: 'var(--warn)', ins: 'var(--blue)', sub: 'var(--ok)', same: 'var(--muted)' }, OPSAY = { del: 'supprimer', ins: 'insérer', sub: 'remplacer', same: 'garder' };
    function colEdge(id, x1, y1, x2, y2, col, thick) {
      var x = Math.min(x1, x2), w = Math.max(2, Math.abs(x2 - x1)), hh = y2 - y1, d = x2 < x1 ? 'M' + w + ' 0 L0 ' + hh : 'M0 0 L' + w + ' ' + hh;
      return { id: id, html: '<svg width="' + w + '" height="' + hh + '" viewBox="0 0 ' + w + ' ' + hh + '" style="display:block;overflow:visible"><path d="' + d + '" style="stroke:' + col + ';stroke-width:' + (thick ? 5 : 3) + ';fill:none"/></svg>', x: x, y: y1, w: w, h: hh, cls: 'glyph', z: 1 };
    }
    function nodeHtml(nd) {
      var a = nd.i ? A.slice(0, nd.i - 1) + '<u><b>' + A[nd.i - 1] + '</b></u>' : '∅', b = nd.j ? B.slice(0, nd.j - 1) + '<u><b>' + B[nd.j - 1] + '</b></u>' : '∅';
      var t = nd.base ? qs(nd.i, nd.j) : a + ' → ' + b;
      return sp(t + (nd.showVal ? '<br><b>= ' + nd.val + '</b>' : ''), 18);
    }
    var mode = { phase: 'A', words: 'plain' };
    function wordItems(o) {
      var it = [], k;
      it.push({ id: 'l1', html: 'mot tapé', x: 0, y: 12, w: 120, h: 36, cls: 'lab', z: 1 });
      it.push({ id: 'l2', html: 'mot voulu', x: 420, y: 12, w: 130, h: 36, cls: 'lab', z: 1 });
      for (k = 0; k < A.length; k++) it.push(T('wa' + k, A[k], 130 + k * 56, 4, (o.lastHl && k === A.length - 1) ? 'a hl' : '', 50, 50));
      for (k = 0; k < B.length; k++) it.push(T('wb' + k, B[k], 560 + k * 56, 4, (o.lastHl && k === B.length - 1) ? 'a hl' : '', 50, 50));
      if (o.lastHl) it.push({ id: 'lastl', html: 'dernière lettre', x: 250, y: 60, w: 300, h: 28, cls: 'lab c', z: 1 });
      return it;
    }
    function treeItems(o) {
      var it = [];
      nodes.forEach(function (nd) {
        if (!nd.vis) return;
        var y = Y0 + nd.depth * PITCH;
        if (nd.par) {
          var py = Y0 + nd.par.depth * PITCH + NH, col = nd.path ? 'var(--ok)' : OPCOL[nd.op.t];
          it.push(colEdge('e' + nd.id, nd.par.cx, py, nd.cx, y, col, nd.path));
          var mx = (nd.par.cx + nd.cx) / 2, my = (py + y) / 2;
          var lb = T('lb' + nd.id, '<span style="font-size:15px;color:' + (nd.op.t === 'same' ? 'var(--muted)' : OPCOL[nd.op.t]) + ';font-weight:800">' + nd.op.txt + '</span>', mx - 30, my - 12, 'cap', 60, 24); lb.z = 5; it.push(lb);
        }
        var cls = nd.path ? 'g hl' : nd.dup ? 'o' : (nd.hl ? 'a hl' : '');
        it.push(T('n' + nd.id, nodeHtml(nd), nd.cx - NW / 2, y, 'sm ' + cls, NW, NH));
      });
      return it;
    }
    function S(cap, o) {
      o = o || {};
      steps.push({ cap: cap, items: wordItems(o).concat(o.extra || []).concat(treeItems(o)), ops: [asked, 'questions posées · ' + distinct + ' différentes'] });
    }
    S('Combien de retouches pour passer de « <b>' + A + '</b> » à « <b>' + B + '</b> » ? Astuce : regarder la <b>dernière lettre</b> de chaque mot.', { lastHl: true });
    var pills = [['del', 'supprimer', '« ' + A[1] + ' » (dernière lettre du mot tapé)', qs(1, 2)], ['ins', 'insérer', '« ' + B[1] + ' » au bout du mot tapé', qs(2, 1)], ['sub', 'remplacer', '« ' + A[1] + ' » par « ' + B[1] + ' »', qs(1, 1)]];
    var ex = pills.map(function (p, k) { return T('pl' + k, sp('<b style="color:' + OPCOL[p[0]] + '">' + p[1] + '</b> ' + p[2] + '<br>+ 1 · il reste : <b>' + p[3] + '</b> ?', 17), 20 + k * 320, 120, 'cap', 300, 96); });
    S('Dernières lettres <b>différentes</b> (« ' + A[1] + ' » ≠ « ' + B[1] + ' ») : <b>trois possibilités</b>. Chacune coûte 1 et laisse une question plus petite, sur des <b>débuts de mots</b>.', { lastHl: true, extra: ex });
    S('Dernières lettres <b>identiques</b> : coût 0. On les retire toutes les deux et il reste la question sur les débuts. Si un mot est <b>vide</b> : on insère ou supprime toutes les lettres de l’autre.', { lastHl: true, extra: [T('id1', sp('<b>identiques</b> : coût 0, on retire les deux lettres', 17), 20, 120, 'cap', 300, 70), T('id2', sp('<b>un mot vide</b> : autant de retouches que de lettres de l’autre', 17), 340, 120, 'cap', 300, 70)] });
    /* expansion dans l'ordre de la récursion */
    (function walk(nd) {
      nd.vis = true; asked++; var key = nd.i + ',' + nd.j; if (seen[key]) nd.dup = true; else { seen[key] = 1; distinct++; }
      var cap;
      if (!nd.par) cap = 'Question de départ : « ' + qs(nd.i, nd.j) + ' » ?';
      else if (nd.op.t === 'same') cap = 'Dernières lettres identiques (« ' + A[nd.par.i - 1] + ' » = « ' + B[nd.par.j - 1] + ' ») : coût 0, on les retire. Question : « ' + qs(nd.i, nd.j) + ' » ?';
      else cap = '<b>' + OPSAY[nd.op.t] + '</b> (coût 1). Question : « ' + qs(nd.i, nd.j) + ' » ?';
      if (nd.dup) cap += ' <b>Déjà posée</b> plus haut !';
      if (nd.base && !nd.dup) cap += ' Un mot est vide.';
      nd.hl = true; S(cap, {}); nd.hl = false;
      nd.ch.forEach(walk);
    })(rootN);
    nodes.forEach(function (n) { n.hl = false; });
    /* les réponses remontent, niveau par niveau */
    var depths = []; for (var d = maxD; d >= 0; d--) depths.push(d);
    depths.forEach(function (d) {
      nodes.forEach(function (n) { if (n.depth === d || (d === maxD && n.base)) { n.showVal = true; n.hl = true; } });
      var rule = d === maxD ? '<b>Cas de base</b> : un mot vide, la distance est le nombre de lettres de l’autre (0 si les deux sont vides).' : d === 0 ? '<b>Racine</b> : 1 + le plus petit des trois résultats : distance = <b>' + rootN.val + '</b>.' : 'Chaque question prend <b>0</b> (lettres identiques) ou <b>1 + le plus petit</b> des trois résultats de dessous.';
      S(rule, {});
      nodes.forEach(function (n) { n.hl = false; });
    });
    /* meilleur chemin */
    (function mark(nd) { nd.path = true; if (!nd.ch.length) return; var best = nd.ch.reduce(function (b, c) { return (c.op.cost + c.val < b.op.cost + b.val) ? c : b; }, nd.ch[0]); mark(best); })(rootN);
    S('Le <b>meilleur chemin</b> (en vert) donne la réponse : <b>distance(« ' + A + ' », « ' + B + ' ») = ' + rootN.val + '</b>.', {});
    S('<b>Les mêmes questions reviennent</b> (en orange : « déjà posée »), comme fib(3) dans l’arbre de Fibonacci : ' + asked + ' questions posées pour seulement ' + distinct + ' différentes. On les range dans une <b>table</b> de débuts de mots : c’est la démo suivante.', {});
    P(root, { W: W, H: H, maxScale: 1.05, steps: steps, noCode: true, legend: [['a', 'question en cours'], ['o', 'déjà posée'], ['g', 'meilleur chemin']], delay: 1100 });
    return { A: A, B: B, dist: rootN.val, asked: asked, distinct: distinct, W: W, H: H };
  }

  /* ================================================================== cas réel : réserver une salle ================================================================== */
  var REQ = [['A', 11, 13], ['B', 4, 8], ['C', 10, 18], ['D', 8, 11], ['E', 3, 9], ['F', 7, 10], ['G', 1, 3], ['H', 12, 14], ['I', 13, 15]].map(function (r) { return { n: r[0], s: r[1], e: r[2], d: r[2] - r[1] }; });
  function hh(u) { var hr = 8 + Math.floor(u / 2); return hr + ' h' + (u % 2 ? ' 30' : ''); }
  function roomSteps(mode) {
    var UW = 36, LX = 160, RP = 40, RY0 = 40, steps = [], label = { end: 'fin', start: 'début', len: 'durée' }[mode];
    var order0 = REQ.slice();
    var sorted = REQ.slice().sort(function (x, y) { return mode === 'end' ? x.e - y.e : mode === 'start' ? x.s - y.s : (x.d - y.d || x.s - y.s); });
    var rowOf = {}, status = {}, last = null, cnt = 0, mk = null;
    order0.forEach(function (r, k) { rowOf[r.n] = k; });
    function items(o) {
      o = o || {}; var it = [], u, k;
      for (u = 0; u < 20; u += 4) it.push({ id: 'bd' + u, html: '', x: LX + u * UW, y: RY0 - 6, w: 2 * UW, h: REQ.length * RP + 6, cls: 'band', z: 0 });
      for (u = 0; u <= 20; u += 2) it.push({ id: 'ax' + u, html: (8 + u / 2) + ' h', x: LX + u * UW - 30, y: 0, w: 60, h: 28, cls: 'lab c', z: 1 });
      REQ.forEach(function (r) {
        var st = status[r.n], cls = st === 'ok' ? 'g' : st === 'no' ? 'm' : st === 'bad' ? 'r' : '';
        if (o.cur === r.n && !st) cls = 'a hl';
        if (o.cur === r.n && st === 'ok') cls = 'g hl';
        var y = RY0 + rowOf[r.n] * RP;
        it.push({ id: 'lab' + r.n, html: '<span style="font-size:19px">' + r.n + ' · ' + hh(r.s) + ' – ' + hh(r.e) + '</span>', x: 0, y: y, w: 156, h: 34, cls: 'lab' + (st === 'no' ? ' dim' : ''), z: 1 });
        it.push(T('b' + r.n, r.n, LX + r.s * UW, y, 'sm ' + cls, r.d * UW, 34));
      });
      if (mk != null) it.push({ id: 'mk', html: '', x: LX + mk * UW - 2, y: RY0 - 6, w: 4, h: REQ.length * RP + 6, cls: 'vline', z: 4 });
      return it;
    }
    function S(cap, o) { steps.push({ cap: cap, items: items(o), ops: [cnt, 'réservation' + (cnt > 1 ? 's' : '') + ' acceptée' + (cnt > 1 ? 's' : '')] }); }
    S('Neuf demandes pour <b>une seule salle</b>, de 8 h à 18 h. On veut accepter le <b>plus de réservations</b> possible, sans chevauchement.', {});
    sorted.forEach(function (r, k) { rowOf[r.n] = k; });
    var rule = mode === 'end' ? 'l’heure de <b>fin</b> la plus tôt' : mode === 'start' ? 'l’heure de <b>début</b> la plus tôt' : 'la <b>durée</b> la plus courte';
    S('Règle gloutonne : on traite les demandes dans l’ordre de ' + rule + ', et on accepte chacune si elle ne chevauche pas les acceptées.', {});
    sorted.forEach(function (r) {
      var ok = last == null || r.s >= last;
      if (ok) { status[r.n] = 'ok'; last = r.e; mk = r.e; cnt++; S('<b>' + r.n + '</b> (' + hh(r.s) + ' – ' + hh(r.e) + ') ne chevauche rien : <b>acceptée</b>.', { cur: r.n }); }
      else { status[r.n] = 'bad'; S('<b>' + r.n + '</b> (' + hh(r.s) + ' – ' + hh(r.e) + ') commence avant la fin de la dernière acceptée (' + hh(last) + ') : <b>refusée</b>.', { cur: r.n }); status[r.n] = 'no'; }
    });
    var verdict = mode === 'end' ? '<b>' + cnt + ' réservations</b> : c’est le <b>maximum possible</b>. Pour ce problème, ce choix glouton est <b>optimal</b>.' : '<b>' + cnt + ' réservations</b> seulement : on pouvait en placer <b>' + OPT + '</b>. Ce choix glouton est <b>mauvais</b>.';
    S(verdict, {});
    return steps;
  }
  var OPT = (function () { var best = 0, N = REQ.length, m, i; for (m = 0; m < 1 << N; m++) { var s = []; for (i = 0; i < N; i++) if (m >> i & 1) s.push(REQ[i]); s.sort(function (a, b) { return a.s - b.s; }); var ok = true; for (i = 1; i < s.length; i++) if (s[i].s < s[i - 1].e) ok = false; if (ok) best = Math.max(best, s.length); } return best; })();
  function rooms(root) {
    var sc = [{ label: 'Fin la plus tôt', steps: roomSteps('end') }, { label: 'Début le plus tôt', steps: roomSteps('start') }, { label: 'La plus courte', steps: roomSteps('len') }];
    P(root, { W: 940, H: REQ.length * 40 + 50, maxScale: 1.0, steps: sc[0].steps, scenarios: sc, noCode: true, legend: [['a', 'demande examinée'], ['g', 'acceptée'], ['r', 'refusée (chevauche)']], delay: 1300 });
  }

  window.Sim5 = { coins: coins, coinsFail: coinsFail, knapFail: knapFail, fibTree: fibTree, fibMemo: fibMemo, fibTab: fibTab, knap: knap, knapIdea: knapIdea, edit: edit, editIdea: editIdea, editRec: editRec, rooms: rooms, _d: { SETS: SETS, VT: VT, REQ: REQ, OPT: OPT, lev: lev, DICO: DICO } };
})();
