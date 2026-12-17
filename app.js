(function () {
  const W = window.WIKI;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const couleur = (c) => '#' + c.slice(-6);
  const melange = (a, b, t) => {
    const p = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i + 1, i + 3), 16));
    const x = p(a), y = p(b);
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const sansCodes = (s) => String(s).replace(/§./g, '');

  // les codes de couleur de Minecraft (§l gras, §r normal, §c rouge…) → HTML
  function texte(s) {
    let out = '', ouverts = [];
    const fermer = () => { while (ouverts.length) out += ouverts.pop(); };
    String(s).split(/(§.)/).forEach((m) => {
      if (/^§.$/.test(m)) {
        const k = m[1];
        if (k === 'r') fermer();
        else if (k === 'l') { out += '<b>'; ouverts.push('</b>'); }
        else if (k === 'o') { out += '<i>'; ouverts.push('</i>'); }
        else { out += '<span class="c-' + k + '">'; ouverts.push('</span>'); }
      } else out += esc(m);
    });
    fermer();
    return out;
  }

  const nom = (id) => W.noms[id] || id.split(':')[1].replace(/_/g, ' ');
  function icone(id, cls) {
    if (!id) return '';
    if (id.startsWith('img:')) return '<img class="px" src="img/wiki/' + esc(id.slice(4)) + '.png" alt="">';
    const src = W.icones[id];
    return src ? '<img class="px ' + (cls || '') + '" src="' + src + '" alt="' + esc(nom(id)) + '" title="' + esc(nom(id)) + '">' : '';
  }
  const caseObj = (id, n, petite) => '<div class="case' + (petite ? ' petite' : '') + '">' + icone(id) + (n > 1 ? '<span class="n">' + n + '</span>' : '') + '</div>';

  // ---- navigation
  const lien = (ci, pi) => '#/' + ci + (pi === undefined ? '' : '/' + pi);
  function logo(c) {
    const col = couleur(c.c);
    return '<span class="logo" style="background:' + col + '">' + icone(c.i) + '</span>';
  }
  function menu(ci, pi) {
    $('#cats').innerHTML = W.categories.map((c, i) =>
      '<a class="cat' + (i === ci ? ' actif ouvert' : '') + '" href="' + lien(i, 0) + '">' + logo(c) + esc(c.t) + '</a>' +
      '<div class="pages">' + c.p.map((p, j) => '<a href="' + lien(i, j) + '"' + (i === ci && j === pi ? ' class="actif"' : '') + '>' + esc(p.t) + '</a>').join('') + '</div>'
    ).join('');
  }

  function accueil() {
    menu(-1);
    document.documentElement.style.setProperty('--c', '#5b4fc4');
    document.documentElement.style.setProperty('--clair', '#ada7e2');
    const carte = (titre, txt) => '<div class="tuile" style="display:block;border-top:0"><b>' + titre + '</b><span style="font-size:14px">' + txt + '</span></div>';
    $('#page').innerHTML = '<h1>Bienvenue sur le serveur</h1><div class="trait"></div>' +
      '<div class="intro">Un serveur comme la vraie vie : <b>vrai temps</b>, <b>vrai climat</b>, <b>vrais prix en euros</b>. Tout se fait avec le téléphone : <b>/menu</b>.</div>' +
      '<h2>Tes 3 premiers pas</h2><div class="accueil" style="margin-top:0">' +
      carte('1. Un métier', '/menu › Métier : tu es payé à l\'heure pendant que tu travailles.') +
      carte('2. La banque', '/menu › Banque › Déposer : ton argent liquide est à l\'abri.') +
      carte('3. Ton terrain', '/oclaims claim dans ton chunk : personne ne peut plus y casser.') + '</div>' +
      '<h2>Commandes utiles</h2><ul class="li">' +
      '<li><b>/menu</b> : tout le serveur au même endroit.</li><li><b>/help</b> : la liste des commandes.</li>' +
      '<li><b>/patchnote</b> : toutes les nouveautés.</li><li><b>/hudmetier</b> : cacher ou remettre la jauge du métier.</li>' +
      '<li><b>/register</b> puis <b>/login</b> : ton mot de passe à la première connexion.</li></ul>' +
      '<h2>Ce qui se passe tout seul</h2><ul class="li">' +
      '<li>Bulletin météo dans le chat à 11 h 50 et 19 h 50.</li><li>Les monstres sortent la nuit, de plus en plus nombreux.</li>' +
      '<li>La lune suit les vraies phases, étoiles filantes aux vraies dates.</li><li>Fêtes : Halloween, Noël, Nouvel An.</li>' +
      '<li>Les aliments frais se périment (voir Cultures et nourriture).</li></ul>' +
      '<p style="color:var(--gris)">Choisis une catégorie dans la liste à gauche pour en savoir plus.</p>';
  }

  // ---- une page du wiki, bloc par bloc (comme dans le téléphone)
  const OU = ['Établi', 'Établi, sans forme', 'Four, fumoir, feu de camp', 'Alambic', 'Appli Craft du téléphone'];
  const MACHINES = { 'Tracteur': 'minecraft:minecart', 'Charrue': 'hoteldesventes:charrue', 'Semoir': 'hoteldesventes:semoir', 'Moissonneuse': 'minecraft:wheat',
    'Remorque': 'hoteldesventes:remorque', 'Silo': 'hoteldesventes:silo', 'Fusée': 'hoteldesventes:fusee_pas_de_tir', 'Pompe à pétrole': 'hoteldesventes:pompe_petrole',
    'Rover lunaire': 'hoteldesventes:rover', 'Camion-citerne': 'hoteldesventes:baril_kerosene', 'Raffinerie': 'hoteldesventes:raffinerie',
    "Usine d'oxygène": 'hoteldesventes:usine_oxygene', 'Rover martien': 'hoteldesventes:rover' };
  const FREQ = { tc: 0, c: 1, pc: 2, r: 3 };

  function crafts(numero) {
    let h = '';
    W.crafts.forEach((g) => {
      numero++;
      h += '<h2><span class="num">' + numero + '</span>' + esc(g.t) + '</h2>';
      g.c.forEach((cr) => {
        const res = cr.r || MACHINES[cr.t] || '';
        let rec = '';
        if (cr.ou === 0) {
          rec = '<div class="recette"><div class="grille">' + cr.i.map((e) => caseObj(e[0], e[1], true)).join('') + '</div><span class="fl">➜</span>' + caseObj(cr.r, cr.n, true) + '</div>';
        } else if (cr.ou === 4) {
          rec = '<div class="garage">' + cr.i.map((e) => '<div>' + caseObj(e[0], 1, true) + '× ' + e[1] + '</div>').join('') + '</div>';
        } else {
          rec = '<div class="recette">' + cr.i.map((e) => caseObj(e[0], e[1], true)).join('<span class="plus">+</span>') + '<span class="fl">➜</span>' + caseObj(cr.r, cr.n, true) + '</div>';
        }
        h += '<div class="craft"><div class="tete"><span class="ic">' + icone(res) + '</span><div><b>' + esc(cr.t) + '</b><span class="pastille">' + OU[cr.ou] + '</span></div></div>' +
          rec + (cr.note ? '<p>' + texte(cr.note) + '</p>' : '') + '</div>';
      });
    });
    return [h, numero];
  }

  function page(ci, pi) {
    const c = W.categories[ci], p = c && c.p[pi];
    if (!p) return accueil();
    menu(ci, pi);
    const col = couleur(c.c);
    document.documentElement.style.setProperty('--c', col);
    document.documentElement.style.setProperty('--clair', melange(col, '#ffffff', 0.5));
    let h = '<div class="fil"><a href="#/">Wiki</a> › <a href="' + lien(ci, 0) + '">' + esc(c.t) + '</a></div><h1>' + esc(p.t) + '</h1><div class="trait"></div>';
    let numero = 0, liste = null, minerais = null;
    const finListes = () => {
      if (liste) { h += '</ul>'; liste = null; }
      if (minerais) { h += '</table>'; minerais = null; }
    };
    p.b.forEach((b) => {
      const t = b[0];
      if (t !== 'li' && liste) { h += '</ul>'; liste = null; }
      if (t !== 'minerai' && t !== 'entete' && minerais) { h += '</table>'; minerais = null; }
      switch (t) {
        case 'intro': h += '<div class="intro">' + texte(b[1]) + '</div>'; break;
        case 'sec': numero++; h += '<h2><span class="num">' + numero + '</span>' + texte(b[1]) + '</h2>'; break;
        case 'li': if (!liste) { h += '<ul class="li">'; liste = true; } h += '<li>' + texte(b[1]) + '</li>'; break;
        case 'etapes': h += '<ol class="etapes">' + b.slice(1).map((e) => '<li>' + texte(e) + '</li>').join('') + '</ol>'; break;
        case 'img': h += '<figure><img src="img/wiki/' + esc(b[1]) + '.png" alt="' + esc(b[2] || '') + '">' + (b[2] ? '<figcaption>' + texte(b[2]) + '</figcaption>' : '') + '</figure>'; break;
        case 'planete':
          h += '<div class="planete"><img src="img/wiki/' + esc(b[2]) + '.png" alt=""><div class="bandeau"><b>' + esc(b[1]) + '</b><span>' + esc(b[3]) + '</span></div></div>' +
            '<div class="pastilles">' + b.slice(4).map((x) => '<span class="pastille">' + esc(x) + '</span>').join('') + '</div>';
          break;
        case 'groupe': h += '<div class="groupe">' + esc(b[1]) + '</div>'; break;
        case 'fiche':
          h += '<div class="fiche"><span class="ic">' + icone(b[1]) + '</span><div><b>' + texte(b[2]) + '</b><p>' + texte(b[3]) + '</p>' +
            (b.length > 4 ? '<div class="pastilles" style="margin:4px 0 0">' + b.slice(4).map((x) => '<span class="pastille">' + esc(x) + '</span>').join('') + '</div>' : '') + '</div></div>';
          break;
        case 'astuce': case 'attention': h += '<div class="boite ' + t + '">' + texte(b[1]) + '</div>'; break;
        case 'pt': h += '<div class="pt"><span class="ic">' + icone(b[1]) + '</span><div>' + texte(b[2]) + '</div></div>'; break;
        case 'sch':
          h += '<div class="sch">' + b[1].map((e) => '<div class="el">' + caseObj(e[0]) + texte(e[1]) + '</div>').join('<span class="fl">›</span>') + '</div>';
          break;
        case 'obj': h += '<div class="obj">' + b[1].map((id) => caseObj(id)).join('') + '</div>'; break;
        case 'mods': h += W.mods.map((m) => '<div class="mod"><b>' + esc(m.n) + '</b><p>' + texte(m.d) + '</p></div>').join(''); break;
        case 'cr': { const r = crafts(numero); h += r[0]; numero = r[1]; break; }
        case 'sep': h += '<hr>'; break;
        case 'couche': h += '<div class="couche" style="background:' + couleur(b[3]) + '"><b>' + esc(b[1]) + '</b><span>' + esc(b[2]) + '</span></div>'; break;
        case 'legende':
          h += '<div class="legende">' + ['très commun', 'commun', 'peu commun', 'rare', 'absent'].map((n, k) => '<span><i class="f f' + k + '"></i> ' + n + '</span>').join('') + '</div>';
          break;
        case 'entete':
          if (!minerais) { h += '<table class="minerais">'; minerais = true; }
          h += '<tr>' + b.slice(1).map((x) => '<th>' + esc(x) + '</th>').join('') + '</tr>';
          break;
        case 'minerai':
          if (!minerais) { h += '<table class="minerais">'; minerais = true; }
          h += '<tr><td><div class="min">' + icone(b[1]) + '<div><b>' + esc(b[2]) + '</b><p>' + texte(b[6]) + '</p>' + (b[7] ? '<p class="g">' + texte(b[7]) + '</p>' : '') + '</div></div></td>' +
            [3, 4, 5].map((k) => '<td class="fr"><i class="f f' + (b[k] in FREQ ? FREQ[b[k]] : 4) + '"></i></td>').join('') + '</tr>';
          break;
      }
    });
    finListes();
    const suite = c.p[pi + 1] ? '<a class="tuile" style="margin-top:30px" href="' + lien(ci, pi + 1) + '"><div><span>Page suivante</span><b>' + esc(c.p[pi + 1].t) + ' ›</b></div></a>' : '';
    $('#page').innerHTML = h + suite;
  }

  // ---- recherche dans tout le wiki
  const INDEX = [];
  W.categories.forEach((c, ci) => c.p.forEach((p, pi) => {
    const mots = [p.t];
    p.b.forEach((b) => b.slice(1).forEach((x) => {
      if (typeof x === 'string') mots.push(x);
      else if (Array.isArray(x)) x.forEach((y) => mots.push(Array.isArray(y) ? y[1] : y));
    }));
    INDEX.push({ ci, pi, titre: p.t, cat: c.t, texte: sansCodes(mots.join(' ')).toLowerCase() });
  }));
  function recherche(q) {
    const m = q.toLowerCase().trim();
    menu(-1);
    const r = INDEX.filter((e) => e.texte.includes(m) || e.titre.toLowerCase().includes(m));
    $('#page').innerHTML = '<h1>Recherche : « ' + esc(q) + ' »</h1><div class="trait"></div>' +
      (r.length ? '<div class="resultats">' + r.map((e) => '<a href="' + lien(e.ci, e.pi) + '"><b>' + esc(e.titre) + '</b><br><span>' + esc(e.cat) + '</span></a>').join('') + '</div>'
        : '<p>Rien trouvé.</p>');
  }

  function route() {
    document.body.classList.remove('nav-ouvert');
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('/recherche/')) return recherche(h.slice(11));
    const m = h.match(/^\/(\d+)(?:\/(\d+))?$/);
    if (m) page(+m[1], +(m[2] || 0)); else accueil();
    window.scrollTo(0, 0);
  }
  $('#recherche').addEventListener('input', (e) => {
    const q = e.target.value;
    if (q.trim().length >= 2) history.replaceState(null, '', '#/recherche/' + encodeURIComponent(q)), recherche(q);
    else if (!q) location.hash = '#/';
  });
  $('#menu').addEventListener('click', () => document.body.classList.toggle('nav-ouvert'));
  window.addEventListener('hashchange', route);
  route();
})();
