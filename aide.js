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

  // ---- Page « Énergie » : un schéma par circuit
  const H = (n) => 'hoteldesventes:' + n;
  const energie = [
    ['intro', 'Le §lschéma de chaque circuit§r : quoi relier à quoi, dans l\'ordre. Les explications complètes sont dans la catégorie §lÉnergie§r.'],

    ['sec', 'Électricité : panneaux solaires'],
    ['sch', [[H('panneau_solaire'), 'Panneaux'], [H('cable'), 'Câble'], [H('onduleur'), 'Onduleur'], [H('cable'), 'Câble'], [H('moteur'), 'Tes machines']]],
    ['sch', [[H('onduleur'), 'Onduleur'], [H('cable'), 'Câble'], [H('batterie'), 'Batteries (la nuit)']]],
    ['li', 'Un onduleur donne §l10 kW§r au plus. Câble cuivre : 18 kW, câble alu : 12 kW.'],

    ['sec', 'Électricité : vendre le surplus'],
    ['sch', [[H('onduleur'), 'Onduleur'], [H('cable'), 'Câble'], [H('compteur'), 'Compteur']]],
    ['li', 'Il faut une entreprise du §lsecteur Énergie§r. Payé à minuit.'],

    ['sec', 'Électricité : éolienne'],
    ['sch', [[H('eolienne'), 'Éolienne'], [H('cable_mt'), 'Câble MT'], [H('compteur'), 'Compteur']]],
    ['attention', 'L\'éolienne se relie §luniquement§r avec du §lcâble moyenne tension§r.'],

    ['sec', 'Électricité : recharger un véhicule'],
    ['sch', [[H('onduleur'), 'Onduleur'], [H('cable'), 'Câble'], [H('borne_recharge'), 'Borne'], [H('rover'), 'Rover']]],

    ['sec', 'Eau : les 3 circuits de la centrale nucléaire'],
    ['li', 'La §lpompe primaire§r doit toucher l\'eau et être reliée à un onduleur par un câble. Chaque circuit a ses §lpropres tuyaux§r.'],
    ['groupe', 'Rouge : eau chaude'],
    ['sch', [[H('coeur_reacteur'), 'Enceinte'], [H('pipeline'), '§c§lRouge'], [H('pompe_primaire'), 'Pompe primaire'], [H('pipeline'), '§c§lRouge'], [H('generateur_vapeur'), 'Générateur de vapeur']]],
    ['groupe', 'Blanc : vapeur'],
    ['sch', [[H('generateur_vapeur'), 'Générateur de vapeur'], [H('pipeline'), '§f§lBlanc'], [H('turbine'), 'Turbines (1 à 4)']]],
    ['groupe', 'Bleu : eau froide'],
    ['sch', [[H('turbine'), 'Turbines'], [H('pipeline'), '§9§lBleu'], [H('machine_tour'), 'Tour de refroidissement']]],

    ['sec', 'Nucléaire : le combustible'],
    ['sch', [[H('minerai_uranium'), 'Minerai'], [H('broyeur'), 'Broyeur'], [H('usine_conversion'), 'Conversion'], [H('centrifugeuse'), 'Centrifugeuse'], [H('usine_combustible'), 'Assemblage']]],
    ['li', 'Chaque machine se branche à un §londuleur§r par un câble (2 kW).'],

    ['sec', 'Gaz : en bouteille'],
    ['sch', [[H('sismographe'), 'Sismographe'], [H('tete_puits'), 'Tête de puits'], [H('bouteille_gaz'), 'Bouteille'], [H('bouteille_gaz'), 'Réchaud, four, thermorégulateur']]],

    ['sec', 'Gaz : gaz de ville'],
    ['sch', [[H('station_gazoduc'), 'Poste d\'injection'], [H('pipeline'), 'Pipeline'], [H('poste_detente'), 'Poste de détente'], [H('tuyau_gaz'), 'Tuyau jaune'], [H('compteur_gaz'), 'Compteur gaz'], [H('tuyau_gaz'), 'Tuyau jaune'], [H('bouteille_gaz'), 'Tes appareils']]],

    ['sec', 'Gaz : vendre son gaz'],
    ['sch', [[H('tete_puits'), 'Tête de puits'], [H('pipeline'), 'Pipeline'], [H('poste_injection'), 'Unité de traitement'], [H('pipeline'), 'Pipeline'], [H('station_gazoduc'), 'Poste d\'injection']]],

    ['sec', 'Pétrole : faire du kérosène'],
    ['sch', [[H('pompe_petrole'), 'Pompe'], [H('baril_petrole'), 'Baril de brut'], [H('raffinerie'), 'Raffinerie (3 kW)'], [H('baril_kerosene'), 'Kérosène']]],

    ['sec', 'Pétrole : vendre son brut'],
    ['sch', [[H('pompe_petrole'), 'Pompe'], [H('pipeline'), 'Pipeline'], [H('raccord_oleoduc'), 'Raccord d\'oléoduc'], [H('pipeline'), 'Pipeline'], [H('station_oleoduc'), 'Terminal pétrolier']]],

    ['sec', 'Oxygène'],
    ['sch', [[H('bouteille_oxygene_vide'), 'Bouteille vide'], ['minecraft:coal', '+ charbon'], [H('generateur_oxygene'), 'Générateur'], [H('bouteille_oxygene'), 'Pleine']]],
    ['sch', [[H('onduleur'), 'Onduleur'], [H('cable'), 'Câble'], [H('pressuriseur'), 'Pressuriseur (1 kW)']]],
    ['sch', [[H('onduleur'), 'Onduleur'], [H('cable'), 'Câble'], [H('usine_oxygene'), 'Usine d\'oxygène'], [H('pipeline'), 'Pipeline'], [H('fusee_pas_de_tir'), 'Vanne sud de la fusée']]],
  ];

  W.categories.push({
    t: 'Aide', c: 'FF607D8B', i: 'minecraft:iron_pickaxe',
    p: [{ t: 'Couches', b: couches }, { t: 'Énergie', b: energie }],
  });
})();
