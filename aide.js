// Catégorie « Aide » : ajoutée après data.js (qui est régénéré depuis le mod),
// pour qu'elle ne soit pas effacée à la prochaine génération.
(function () {
  const W = window.WIKI;
  if (!W) return;

  // ---- Page « Couches » : on repart de la page Ressources (Début du jeu)
  // pour rester à jour tout seul, et on y ajoute ce qui manque.
  const debut = W.categories.find((c) => c.t === 'Début du jeu');
  const ressources = debut && debut.p.find((p) => p.t === 'Ressources');
  const blocs = ressources ? ressources.b.slice(1).map((b) => b.slice()) : [];

  // minerais ajoutés par le serveur qui manquaient au tableau de la Terre
  // (l'uranium vient de la page Le nucléaire, le sel du craft « Viande ou poisson salé »)
  const ajouts = [
    ['minerai', 'hoteldesventes:minerai_uranium', 'Uranium', 'x', 'x', 'pc',
      'Pioche en fer · entre Y −60 et Y −8', 'Minerai → combustible des centrales nucléaires (voir Énergie › Le nucléaire)'],
    ['minerai', 'hoteldesventes:sel', 'Sel', 'x', 'c', 'x',
      'Pioche en bois · entre Y 30 et Y 90, sous les déserts, les badlands, les plages et la mer', 'Sel gemme → sel, pour saler la viande et le poisson (30 jours hors du frigo)'],
  ];
  let apres = blocs.findIndex((b) => b[0] === 'minerai' && b[1] === 'hoteldesventes:minerai_bauxite');
  if (apres < 0) apres = blocs.length - 1;
  ajouts.forEach((m) => {
    if (blocs.some((b) => b[0] === 'minerai' && b[1] === m[1])) return;
    blocs.splice(++apres, 0, m);
  });

  const couches = [
    ['intro', 'Toutes les §lcouches§r et §ltous les minerais§r : ceux de Minecraft et ceux §lajoutés par le serveur§r, sur Terre, sur la Lune et sur Mars.'],
    ['sec', 'Où creuser sur Terre : le meilleur Y'],
    ['li', 'Du plus haut au plus bas. Appuie sur §lF3§r pour voir ton §lY§r.'],
    ['pt', 'minecraft:emerald_ore', '§lY 232§r : Émeraude (seulement dans les montagnes), et encore du fer'],
    ['pt', 'minecraft:coal_ore', '§lY 95§r : Charbon'],
    ['pt', 'hoteldesventes:sel', '§lY 30 à 90§r : Sel §7(ajouté)§r, sous les déserts, les badlands, les plages et la mer'],
    ['pt', 'minecraft:copper_ore', '§lY 48§r : Cuivre'],
    ['pt', 'hoteldesventes:minerai_bauxite', '§lY 40§r : Bauxite §7(ajoutée)§r, sur les parois des grottes'],
    ['pt', 'minecraft:iron_ore', '§lY 16§r : Fer'],
    ['pt', 'minecraft:lapis_ore', '§lY 0§r : Lapis-lazuli'],
    ['pt', 'minecraft:gold_ore', '§lY −16§r : Or'],
    ['pt', 'hoteldesventes:minerai_uranium', '§lY −60 à −8§r : Uranium §7(ajouté)§r'],
    ['pt', 'minecraft:diamond_ore', '§lY −59§r : Diamant et Redstone'],
  ].concat(blocs);

  // ---- Page « Énergie » : un schéma en image par énergie
  const energie = [
    ['img', 'schema-electricite'],
    ['img', 'schema-gaz'],
    ['img', 'schema-eau'],
  ];
  // ces images contiennent du texte : elles prennent toute la largeur de la page
  const style = document.createElement('style');
  style.textContent = 'figure img[src*="/schema-"] { max-width:100%; border:0; }';
  document.head.appendChild(style);

  W.categories.push({
    t: 'Aide', c: 'FF607D8B', i: 'minecraft:iron_pickaxe',
    p: [{ t: 'Couches', b: couches }, { t: 'Énergie', b: energie }],
  });
})();
