/* Séance 4 : trois démonstrations « cas réel », une à la fin de chaque chapitre.
   - wordCount   : compter les mots d'un texte avec une table de hachage
   - salesTree   : totaliser ou maximiser les ventes de 8 magasins en diviser pour régner
   - searchFull  : une recherche complète (index par hachage, classement par tri) */
(function () {
  var S = window.Sim4._S, T = S.T, playS = S.playS;

  /* ======================================================= 1. COMPTER LES MOTS ======================================================= */
  function wordCount(root) {
    var TEXT = 'le chat voit le chien et le chat dort sur le toit'.split(' '), MH = 7, W = 1000, QW = 78, CX0 = 64, CST = 200, CWD = 178, ROW0 = 108, PIT = 44, H = ROW0 + MH * PIT + 8;
    function hv(w) { var s = 0; for (var i = 0; i < w.length; i++) s += w.charCodeAt(i); return s; }
    function qx(k) { return 6 + k * 82; }
    var table = [], list = [], tabC = 0, nvC = 0, steps = [], done = {}, i;
    for (i = 0; i < MH; i++) table.push([]);
    function items(o) {
      o = o || {}; var it = [];
      TEXT.forEach(function (w, k) { it.push(T('q' + k, w, qx(k), 0, 'sm ' + (k === o.cur ? 'a hl' : (done[k] ? 'm' : '')), QW, 40)); });
      for (var r = 0; r < MH; r++) {
        var y = ROW0 + r * PIT, on = o.row === r;
        if (on) it.push({ id: 'band', html: '', x: 0, y: y - 3, w: W, h: 44, cls: 'band ' + (o.bandCls || ''), z: 0 });
        it.push(T('ix' + r, r, 0, y, 'ixc' + (on ? ' a' : ''), 52, 38));
        table[r].forEach(function (e, p) {
          var x = CX0 + p * CST;
          it.push(T('w' + e.w, e.w + ' <b style="margin-left:8px;color:var(--accent)">×' + e.c + '</b>', x, y, 'sm ' + ((o.cls && o.cls[e.w]) || ''), CWD, 38));
          it.push({ id: 'a' + e.w, html: '→', x: x + CWD, y: y, w: CST - CWD, h: 38, cls: 'glyph', z: 1 });
        });
        it.push({ id: 'n' + r, html: 'NULL', x: CX0 + table[r].length * CST, y: y, w: 70, h: 38, cls: 'glyph nul', z: 1 });
      }
      if (o.fm) it.push({ id: 'fm', html: o.fm, x: 0, y: 54, w: 860, h: 38, cls: 'cap ' + (o.fmCls || ''), z: 5 });
      return it.concat(o.extra || []);
    }
    function S1(cap, o) { steps.push({ cap: cap, items: items(o), ops: [tabC + '  ·  ' + nvC, 'comparaisons : table de hachage · liste simple'] }); }
    S1('Un texte de <b>' + TEXT.length + ' mots</b>. Problème : <b>compter combien de fois</b> apparaît chaque mot (pour classer les documents d’un moteur de recherche). Table de 7 cases vide.', { cur: -1 });
    TEXT.forEach(function (w, k) {
      var sum = hv(w), slot = sum % MH, chain = table[slot], p = -1;
      chain.forEach(function (e, q) { if (e.w === w) p = q; });
      var li = list.indexOf(w), naive = li >= 0 ? li + 1 : list.length;
      var fm = '« ' + w + ' » : ' + w.split('').map(function (c) { return c.charCodeAt(0); }).join(' + ') + ' = ' + sum + '   →   ' + sum + ' mod 7 = ' + slot;
      var ex = p < 0 ? [T('w' + w, w + ' ×1', qx(k) - 6, 0, 'sm a', QW + 12, 40)] : [];
      S1('Le mot « <b>' + w + '</b> » est haché : il va dans la <b>case ' + slot + '</b>. On ne regarde que cette case.', { cur: k, row: slot, fm: fm, extra: ex });
      tabC += p >= 0 ? p + 1 : chain.length; nvC += naive; if (li < 0) list.push(w);
      if (p >= 0) {
        chain[p].c++; var cg = {}; cg[w] = 'g'; done[k] = 1;
        S1('« ' + w + ' » est déjà dans la chaîne (trouvé en <b>' + (p + 1) + '</b> comparaison' + (p ? 's' : '') + ') : son <b>compteur</b> passe à <b>' + chain[p].c + '</b>.', { cur: -1, row: slot, cls: cg, fm: fm });
      } else {
        var coll = chain.length > 0; chain.push({ w: w, c: 1 }); var cn = {}; cn[w] = 'g'; chain.slice(0, -1).forEach(function (e) { cn[e.w] = 'o'; }); done[k] = 1;
        S1('Nouveau mot : « <b>' + w + '</b> » rejoint la case ' + slot + (coll ? ' — <b>collision</b> avec ' + chain.slice(0, -1).map(function (e) { return '« ' + e.w + ' »'; }).join(', ') + ' : il est chaîné derrière.' : ' (case vide).'), { cur: -1, row: slot, bandCls: coll ? 'o' : '', cls: cn, fm: fm });
      }
    });
    var maxw = null; table.forEach(function (c) { c.forEach(function (e) { if (!maxw || e.c > maxw.c) maxw = e; }); });
    var cf = {}; cf[maxw.w] = 'g';
    S1('Résultat : <b>' + TEXT.length + ' mots lus</b>, ' + list.length + ' mots différents, mot le plus fréquent : « <b>' + maxw.w + '</b> » (' + maxw.c + ' fois). Avec la table : <b>' + tabC + '</b> comparaisons ; avec une liste simple : <b>' + nvC + '</b>. Sur un million de mots, l’écart devient énorme.', { cur: -1, cls: cf });
    playS(root, { W: W, H: H, steps: steps, noCode: true, maxScale: 1.15, legend: [['a', 'mot lu'], ['g', 'compteur mis à jour ou nouveau mot'], ['o', 'collision : mots chaînés'], ['m', 'déjà traité']], delay: 1500, capH: 72 });
  }

  /* ======================================================= 2. DIVISER POUR RÉGNER SUR DES DONNÉES RÉELLES ======================================================= */
  function salesSteps(op) {
    var vals = [12, 7, 15, 3, 9, 14, 6, 11], cw = 116, steps = [], rowH = 82, W = 8 * cw + 16, val = [];
    function comb(a, b) { return op === 'sum' ? a + b : Math.max(a, b); }
    val[3] = vals.slice(); for (var l = 2; l >= 0; l--) { val[l] = []; for (var i = 0; i < (1 << l); i++) val[l].push(comb(val[l + 1][2 * i], val[l + 1][2 * i + 1])); }
    function items(lv, cu) {
      var it = [];
      for (var L = 0; L <= lv; L++) {
        var n = 1 << L, span = 8 >> L;
        for (var j = 0; j < n; j++) {
          var calc = L === 3 || L >= cu, txt;
          if (L === 3) txt = vals[j]; else if (L >= cu) txt = op === 'sum' ? val[L + 1][2 * j] + ' + ' + val[L + 1][2 * j + 1] + ' = <b>' + val[L][j] + '</b>' : 'max(' + val[L + 1][2 * j] + ', ' + val[L + 1][2 * j + 1] + ') = <b>' + val[L][j] + '</b>'; else txt = '?';
          var cls = L === 3 ? 'o' : (L >= cu ? 'g' : 'a');
          it.push(T('n' + L + '_' + j, txt, 8 + j * span * cw, L * rowH + 8, cls + (L === 3 ? '' : ' sm'), span * cw - 8, 62));
        }
        it.push({ id: 'lb' + L, html: ['tous les magasins', '2 groupes de 4', '4 groupes de 2', 'chaque magasin'][L], x: 0, y: L * rowH + 72, w: 300, h: 16, cls: 'lab', z: 1 });
      }
      return it;
    }
    var what = op === 'sum' ? 'le <b>total</b> des ventes' : 'la <b>meilleure vente</b>', nOps = 0;
    function S1(cap, lv, cu, par) { steps.push({ cap: cap, items: items(lv, cu), ops: [nOps, 'opérations · ' + par] }); }
    S1('Problème réel : une chaîne de <b>8 magasins</b> veut ' + what + '. Une seule machine lirait les 8 chiffres à la suite. Ici on va <b>diviser pour régner</b>.', 0, 4, 'étape 0');
    S1('<b>Diviser</b> : on coupe les 8 magasins en deux groupes de 4, confiés à deux machines.', 1, 4, 'étape 0');
    S1('On coupe encore : quatre groupes de 2.', 2, 4, 'étape 0');
    S1('Jusqu’au bout : chaque magasin est un « groupe » d’un seul, dont la réponse est <b>immédiate</b> (cas de base). Les 8 valeurs sont les ventes de chaque magasin.', 3, 4, 'étape 0');
    nOps = 4; S1('<b>Combiner</b> : les 4 groupes de 2 calculent ' + (op === 'sum' ? 'leur somme' : 'leur maximum') + ', <b>en même temps</b> sur 4 machines.', 3, 2, '1 étape en parallèle');
    nOps = 6; S1('On combine les résultats deux à deux : 2 machines, <b>en même temps</b>.', 3, 1, '2 étapes en parallèle');
    nOps = 7; S1('Dernière combinaison : ' + (op === 'sum' ? 'le total est <b>' + val[0][0] + '</b>' : 'la meilleure vente est <b>' + val[0][0] + '</b>') + '. Seulement <b>3 étapes</b> (log₂ 8) au lieu de 7 à la suite. Pour <b>1 000 000 de magasins</b> : 20 étapes au lieu d’un million.', 3, 0, '3 étapes en parallèle');
    return { steps: steps, W: W };
  }
  function salesTree(root) {
    var a = salesSteps('sum'), b = salesSteps('max');
    playS(root, { W: a.W, H: 4 * 82 + 30, steps: a.steps, scenarios: [{ label: 'Total des ventes', steps: a.steps }, { label: 'Meilleure vente (maximum)', steps: b.steps }], noCode: true, maxScale: 1.0, legend: [['o', 'ventes d’un magasin'], ['a', 'groupe à calculer'], ['g', 'groupe calculé']], delay: 1700, capH: 72 });
  }

  /* ======================================================= 3. UNE RECHERCHE COMPLÈTE ======================================================= */
  function searchFull(root) {
    var DOCS = [['arbres', 'recherche', 'recherche'], ['tas', 'file', 'priorite'], ['table', 'hachage', 'recherche'], ['tri', 'fusion', 'tri', 'rapide', 'recherche', 'recherche', 'recherche']], MH = 7, W = 1000, H = 440, steps = [];
    function hv(w) { var s = 0; for (var i = 0; i < w.length; i++) s += w.charCodeAt(i); return s; }
    var idx = []; for (var q = 0; q < MH; q++) idx.push([]);
    DOCS.forEach(function (d, di) { d.forEach(function (w) { var ch = idx[hv(w) % MH], e = null; ch.forEach(function (x) { if (x.w === w) e = x; }); if (!e) { e = { w: w, docs: {} }; ch.push(e); } e.docs[di + 1] = (e.docs[di + 1] || 0) + 1; }); });
    var query = 'recherche', qs = hv(query) % MH;
    function docCard(di, x, y, w, cls, txt) { return T('d' + (di + 1), txt || ('<span style="text-align:center;line-height:1.2"><b>doc ' + (di + 1) + '</b><br><small style="font-weight:600;font-size:16px">' + DOCS[di].slice(0, 4).join(' ') + (DOCS[di].length > 4 ? ' …' : '') + '</small></span>'), x, y, 'sm ' + (cls || ''), w, 56); }
    function idxItems(o) {
      o = o || {}; var it = [];
      for (var r = 0; r < MH; r++) {
        var y = 108 + r * 46, on = o.row === r;
        if (on) it.push({ id: 'band', html: '', x: 0, y: y - 3, w: W, h: 46, cls: 'band ' + (o.bandCls || ''), z: 0 });
        it.push(T('ix' + r, r, 0, y, 'ixc' + (on ? ' a' : ''), 52, 40));
        if (o.full) idx[r].forEach(function (e, p) {
          var x = 64 + p * 232, isQ = e.w === query, cl = (o.cls && o.cls[e.w]) || '';
          it.push(T('w' + e.w, e.w + ' <small style="margin-left:8px;color:var(--muted)">' + Object.keys(e.docs).map(function (k) { return 'd' + k; }).join(' ') + '</small>', x, y, 'sm ' + cl, 210, 40));
          it.push({ id: 'a' + e.w, html: '→', x: x + 210, y: y, w: 22, h: 40, cls: 'glyph', z: 1 });
        });
        it.push({ id: 'n' + r, html: o.full ? 'NULL' : '', x: 64 + (o.full ? idx[r].length : 0) * 232, y: y, w: 70, h: 40, cls: 'glyph nul', z: 1 });
      }
      return it;
    }
    var qbox = function (txt, cls) { return { id: 'qb', html: txt, x: 0, y: 56, w: 900, h: 40, cls: 'cap ' + (cls || ''), z: 5 }; };
    function P(cap, items, ops) { steps.push({ cap: cap, items: items, ops: ops }); }
    var docsTop = function (o) { return DOCS.map(function (d, di) { return docCard(di, di * 250, 0, 238, (o && o.cls && o.cls[di]) || ''); }); };
    P('<b>Le problème :</b> un utilisateur tape un mot ; il faut lui renvoyer, <b>très vite</b>, les documents qui le contiennent, <b>classés</b> du plus au moins pertinent. Voici 4 documents (extraits) et un index vide.', docsTop().concat(idxItems({ full: false })));
    var allWords = {}; DOCS.forEach(function (d) { d.forEach(function (w) { allWords[w] = 1; }); });
    P('<b>Indexation :</b> chaque mot est <b>haché</b> et rangé dans sa case, avec la liste des documents où il apparaît. Les mots qui tombent dans la même case sont chaînés (case 6 : 4 mots).', docsTop().concat(idxItems({ full: true })));
    P('<b>Requête :</b> l’utilisateur cherche « <b>' + query + '</b> ». On hache le mot : ' + hv(query) + ' mod 7 = <b>' + qs + '</b>. On saute directement à la case ' + qs + '.', docsTop().concat(idxItems({ full: true, row: qs }), [qbox('« ' + query + ' » : ' + hv(query) + ' mod 7 = ' + qs)]), ['1', 'case lue']);
    var cq = {}; cq[query] = 'g';
    P('Le premier mot de la chaîne est le bon : <b>trouvé en 1 comparaison</b>, sans lire les 10 autres mots de l’index. Il apparaît dans les documents <b>1</b>, <b>3</b> et <b>4</b>.', docsTop({ cls: { 0: 'g', 2: 'g', 3: 'g' } }).concat(idxItems({ full: true, row: qs, cls: cq })), ['1', 'comparaison']);
    var e = null; idx[qs].forEach(function (x) { if (x.w === query) e = x; });
    var list = [1, 3, 4].map(function (d) { return { d: d, c: e.docs[d] }; });
    function bars(order, cap, ops, cls) {
      var it = [{ id: 'bt', html: 'Résultats : documents contenant « ' + query + ' », avec le nombre d’occurrences', x: 0, y: 0, w: 900, h: 36, cls: 'cap', z: 5 }];
      order.forEach(function (r, i) { it.push(T('d' + r.d, '<b>doc ' + r.d + '</b>&nbsp; ' + r.c + ' occurrence' + (r.c > 1 ? 's' : ''), 0, 60 + i * 74, 'sm ' + ((cls && cls[r.d]) || 'a'), 150 + r.c * 190, 56)); });
      return it;
    }
    P('<b>Classement :</b> pour présenter les résultats, il faut les <b>trier</b> par nombre d’occurrences. Ordre actuel : celui des documents (1, 3, 4).', bars(list), ['3', 'résultats à trier']);
    var sorted = list.slice().sort(function (a, b) { return b.c - a.c; });
    P('<b>Tri</b> (rapide ou fusion, vus aujourd’hui) : les documents les plus pertinents <b>remontent</b>. Le document 4 (3 occurrences) passe en tête.', bars(sorted), ['3', 'résultats triés']);
    var cg = {}; cg[sorted[0].d] = 'g';
    P('<b>Résultat final :</b> doc ' + sorted.map(function (r) { return r.d; }).join(', doc ') + '. Le <b>hachage</b> a retrouvé les documents en une opération, le <b>tri</b> les a classés : c’est exactement le <b>jalon 1</b> du projet.', bars(sorted, '', [], cg), ['1', 'comparaison pour retrouver']);
    playS(root, { W: W, H: H, steps: steps, noCode: true, maxScale: 1.15, legend: [['g', 'trouvé'], ['a', 'résultat'], ['m', '']].slice(0, 2), delay: 1900, capH: 80 });
  }

  Object.assign(window.Sim4, { wordCount: wordCount, salesTree: salesTree, searchFull: searchFull });
})();
