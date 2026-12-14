// Fabrique le site dans le dossier dist/ : node construire.mjs
// Lit chaque fichier de villages/, verifie qu'il est complet, puis ecrit chaque page DANS CHAQUE LANGUE :
// anglais a la racine (/, /chaumere/...) et francais sous /fr/ (/fr/, /fr/chaumere/...).
// Pour finir, il controle le HTML produit (liens internes, ancres, textes manquants) et ecrit sitemap.xml, robots.txt et llms.txt.
import { readdir, readFile, mkdir, writeFile, cp, rm, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { PROGRAMME, SEO, FAQ, METHODE, REPERES } from './programme.mjs';
import { LANGUES, CODES_LANGUES, LANGUE_DEFAUT, PARTAGE, outils, villagePilote } from './modeles/commun.mjs';
import { pageAccueil } from './modeles/accueil.mjs';
import { pageVillage } from './modeles/village.mjs';
import { pageMentions } from './modeles/mentions.mjs';
import { pageAPropos } from './modeles/apropos.mjs';
import { pageIntrouvable } from './modeles/introuvable.mjs';
import { pageGuide } from './modeles/guide.mjs';
import { pageFamilles } from './modeles/familles.mjs';
import { COMMUNES } from './communes.mjs';
import { indexRecherche } from './recherche.mjs';
import { pageListeArchives, pageRegistre, imagesActe } from './modeles/archives.mjs';
import { GUIDE } from './guide.mjs';
import { ecrireReferencement } from './referencement.mjs';

const SORTIE = 'dist';
const erreurs = [];
const existe = (chemin) => access(chemin).then(() => true, () => false);
// Arrete tout avec la liste des erreurs, en francais, s'il y en a.
function arreterSiErreurs(message) {
  if (!erreurs.length) return;
  console.error(`${message}\n- ${erreurs.join('\n- ')}`);
  process.exit(1);
}

// Pages du programme (hors villages) : modele, fichiers de donnees propres (pour la date de mise a jour).
const PAGES_PROGRAMME = [
  { chemin: '', modele: 'accueil', rendu: pageAccueil },
  { chemin: 'guide/', modele: 'guide', rendu: pageGuide, donnees: ['guide.mjs'] },
  { chemin: 'a-propos/', modele: 'apropos', rendu: pageAPropos },
  { chemin: 'mentions-legales/', modele: 'mentions', rendu: pageMentions },
];

// 1. Lire les villages
const fichiers = (await readdir('villages')).filter((f) => f.endsWith('.mjs'));
const villages = [];
for (const fichier of fichiers) {
  const v = (await import(pathToFileURL(`villages/${fichier}`).href)).default;
  villages.push({ ...v, fichier: `villages/${fichier}` });
}
villages.sort((a, b) => (a.ordre ?? 99) - (b.ordre ?? 99));
if (!villages.length) erreurs.push('Aucun village dans le dossier villages/.');
if (villages.filter((v) => v.pilote).length > 1) erreurs.push('Plusieurs villages sont marqués « pilote: true » : un seul est permis.');
const slugs = villages.map((v) => v.slug);
for (const s of new Set(slugs)) if (slugs.indexOf(s) !== slugs.lastIndexOf(s)) erreurs.push(`Le slug « ${s} » est utilisé par deux villages.`);
// Noms deja pris par une page ou un dossier du site (derives des listes, jamais recopies).
const RESERVES = [
  ...PAGES_PROGRAMME.map((p) => p.chemin.replace(/\/$/, '')).filter(Boolean),
  ...CODES_LANGUES.map((l) => LANGUES[l].prefixe.replace(/\/$/, '')).filter(Boolean),
  'images', 'icones', 'polices', 'archives',
];
for (const s of slugs) if (RESERVES.includes(s)) erreurs.push(`Le slug « ${s} » est réservé (dossier ou page du site).`);

// 2. Verifier chaque village : champs obligatoires, images presentes, liens externes, toutes les langues partout
// Champs obligatoires, notes en chemin : « recit.figure.src » = v.recit.figure.src.
const OBLIGATOIRES = [
  'slug', 'nom', 'statut', 'lieu', 'periode', 'resume', 'association', 'archives', 'credits',
  'images.entete', 'images.final', 'images.partage', 'titre', 'accroche', 'chiffres',
  'recit.surtitre', 'recit.titre', 'recit.avant', 'recit.citation', 'recit.apres',
  'recit.figure.src', 'recit.figure.largeur', 'recit.figure.hauteur', 'recit.figure.alt', 'recit.figure.legende', 'recit.figure.source',
  'frise.surtitre', 'frise.titre', 'frise.etapes', 'dons.intro', 'dons.cartes',
  'recherche.surtitre', 'recherche.titre', 'recherche.textes', 'recherche.pistes', 'recherche.sujet',
  'transparence', 'final.titre', 'final.texte', 'final.sujet', 'liens',
];
// Page des noms de famille (facultative) : champs obligatoires du bloc `familles` et de chaque nom.
const OBLIGATOIRES_FAMILLES = ['source', 'seo.titre', 'seo.description', 'titre', 'intro', 'recensements', 'noms', 'recherche'];
const OBLIGATOIRES_NOM = ['nom', 'registres', 'de', 'a', 'siecles', 'habitants'];
// Association propre au village (quand ce n'est pas 'porteur').
const OBLIGATOIRES_ASSOCIATION = ['sigle', 'nom', 'logo', 'site', 'courrielInverse', 'adresse', 'numero'];
const OBLIGATOIRES_CARTE = ['montant', 'titre', 'texte', 'bouton'];
const EXTENSION_IMAGE = /\.(webp|jpe?g|png|gif|svg|avif)$/i;
const valeurA = (objet, chemin) => chemin.split('.').reduce((o, cle) => o?.[cle], objet);

// Tout objet qui contient une langue doit les contenir toutes, avec un texte non vide.
function verifierLangues(objet, chemin, nom) {
  if (Array.isArray(objet)) return objet.forEach((x, i) => verifierLangues(x, `${chemin}[${i}]`, nom));
  if (!objet || typeof objet !== 'object') return;
  if (CODES_LANGUES.some((l) => l in objet)) {
    for (const l of CODES_LANGUES) {
      if (typeof objet[l] !== 'string' || !objet[l].trim()) erreurs.push(`${nom} : « ${chemin} » n'a pas de texte en « ${l} ».`);
    }
  }
  for (const [cle, valeur] of Object.entries(objet)) verifierLangues(valeur, `${chemin}.${cle}`, nom);
}

// Parcourt tout le fichier du village : chaque nom d'image et chaque adresse externe cites sont controles.
async function verifierValeurs(objet, chemin, v, nom) {
  if (Array.isArray(objet)) { for (const [i, x] of objet.entries()) await verifierValeurs(x, `${chemin}[${i}]`, v, nom); return; }
  if (objet && typeof objet === 'object') { for (const [k, x] of Object.entries(objet)) await verifierValeurs(x, `${chemin}.${k}`, v, nom); return; }
  if (typeof objet !== 'string') return;
  if (EXTENSION_IMAGE.test(objet) && !/^https?:/.test(objet) && !(await existe(`images/${v.slug}/${objet}`))) {
    erreurs.push(`${nom} : l'image images/${v.slug}/${objet} (« ${chemin} ») est introuvable.`);
  }
  if (/^https?:/.test(objet)) {
    try { if (new URL(objet).protocol !== 'https:') erreurs.push(`${nom} : « ${chemin} » doit commencer par https:// (${objet}).`); }
    catch { erreurs.push(`${nom} : « ${chemin} » n'est pas une adresse valide (${objet}).`); }
  }
}

// Largeur et hauteur d'un JPG (lues dans son en-tete « SOF »), ou null si ce n'est pas un JPG lisible.
function tailleJpg(octets) {
  if (octets[0] !== 0xff || octets[1] !== 0xd8) return null;
  for (let i = 2; i + 9 < octets.length; i += 2 + octets.readUInt16BE(i + 2)) {
    const marqueur = octets[i + 1];
    if (marqueur >= 0xc0 && marqueur <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marqueur)) {
      return { largeur: octets.readUInt16BE(i + 7), hauteur: octets.readUInt16BE(i + 5) };
    }
  }
  return null;
}

for (const v of villages) {
  const nom = v.nom || v.slug || '(village sans nom)';
  for (const champ of OBLIGATOIRES) if (valeurA(v, champ) === undefined) erreurs.push(`${nom} : le champ « ${champ} » manque.`);
  if (v.slug && !/^[a-z0-9-]+$/.test(v.slug)) erreurs.push(`${nom} : le slug « ${v.slug} » ne doit contenir que des minuscules sans accent, chiffres et tirets.`);
  if (v.association !== 'porteur' && typeof v.association === 'object') {
    for (const champ of OBLIGATOIRES_ASSOCIATION) if (!v.association[champ]) erreurs.push(`${nom} : le champ « association.${champ} » manque.`);
  } else if (v.association !== undefined && v.association !== 'porteur') {
    erreurs.push(`${nom} : « association » doit être 'porteur' ou un objet { sigle, nom, logo... }.`);
  }
  for (const [i, carte] of (v.dons?.cartes ?? []).entries()) {
    for (const champ of OBLIGATOIRES_CARTE) if (!carte[champ]) erreurs.push(`${nom} : le champ « dons.cartes[${i}].${champ} » manque.`);
    if (!carte.lien && !carte.sujet) erreurs.push(`${nom} : « dons.cartes[${i}] » a besoin d'un « lien » (paiement) ou d'un « sujet » (e-mail).`);
  }
  if (v.familles) {
    for (const champ of OBLIGATOIRES_FAMILLES) if (valeurA(v.familles, champ) === undefined) erreurs.push(`${nom} : le champ « familles.${champ} » manque.`);
    for (const [i, x] of (v.familles.noms ?? []).entries()) {
      for (const champ of OBLIGATOIRES_NOM) if (x[champ] === undefined) erreurs.push(`${nom} : le champ « familles.noms[${i}].${champ} » manque.`);
      if (x.habitants?.length !== v.familles.recensements?.length) erreurs.push(`${nom} : « familles.noms[${i}].habitants » (${x.nom}) doit avoir un nombre par recensement (${v.familles.recensements?.length}).`);
    }
  }
  await verifierValeurs(v, 'village', v, nom);
  verifierLangues(v, 'village', nom);
  // Image de partage : JPG a la taille annoncee aux reseaux sociaux.
  const partage = `images/${v.slug}/${v.images?.partage}`;
  if (v.images?.partage && (await existe(partage))) {
    const taille = tailleJpg(await readFile(partage));
    if (!taille) erreurs.push(`${nom} : l'image de partage ${partage} doit être un JPG.`);
    else if (taille.largeur !== PARTAGE.largeur || taille.hauteur !== PARTAGE.hauteur) {
      erreurs.push(`${nom} : l'image de partage ${partage} mesure ${taille.largeur} x ${taille.hauteur} au lieu de ${PARTAGE.largeur} x ${PARTAGE.hauteur}.`);
    }
  }
}
arreterSiErreurs('Le site n’a PAS été construit :');

// Association du village : 'porteur' renvoie a PROGRAMME.porteur (source unique) ; le logo devient un chemin depuis la racine du site.
const p = PROGRAMME.porteur;
for (const v of villages) {
  v.association = v.association === 'porteur'
    ? { sigle: p.nom, nom: p.nomComplet, logo: p.logo, site: p.site, courrielInverse: p.courrielInverse, adresse: p.siege, numero: `RNA ${p.rna}` }
    : { ...v.association, logo: `images/${v.slug}/${v.association.logo}` };
}
const pilote = villagePilote(villages);

// Textes du programme : toutes les langues partout (la FAQ est celle du village pilote).
verifierLangues({ PROGRAMME, METHODE, SEO, REPERES, FAQ: FAQ(pilote) }, 'programme', 'programme.mjs');
verifierLangues(GUIDE, 'GUIDE', 'guide.mjs');
// Referencement : une description de plus de 160 caracteres est tronquee par Google
const LONGUEUR_MAX_DESCRIPTION = 160;
for (const lang of CODES_LANGUES) {
  if (SEO.accueil.description[lang].replace('{village}', pilote.nom).length > LONGUEUR_MAX_DESCRIPTION) erreurs.push(`programme.mjs : la description de l'accueil (${lang}) dépasse ${LONGUEUR_MAX_DESCRIPTION} caractères.`);
  const descriptions = [['guide.mjs', 'seo', GUIDE.seo], ...villages.flatMap((v) => [[v.nom, 'seo', v.seo], [v.nom, 'familles.seo', v.familles?.seo]])];
  for (const [qui, champ, seo] of descriptions) if (seo && seo.description[lang].length > LONGUEUR_MAX_DESCRIPTION) erreurs.push(`${qui} : la description « ${champ} » (${lang}) dépasse ${LONGUEUR_MAX_DESCRIPTION} caractères (${seo.description[lang].length}).`);
}
// Fichiers communs que les pages reclament
for (const fichier of [p.logo, 'public/icones/icone-32.png', 'public/icones/icone-180.png', 'public/icones/icone-512.png', 'public/style.css', 'public/script.js', 'public/CNAME']) {
  if (!(await existe(fichier))) erreurs.push(`Fichier commun introuvable : ${fichier}`);
}
if (!/^https:\/\/.+\/$/.test(PROGRAMME.adresse)) erreurs.push('programme.mjs : « adresse » doit être une adresse https:// terminée par « / ».');
arreterSiErreurs('Le site n’a PAS été construit :');

// 2 bis. Registres publies (rubrique Archives) : registres/<slug>.mjs et ses actes dans registres/<slug>.tsv
const COLONNES = ['n', 'date', 'image', 'epoux', 'epoux_age_metier', 'epoux_naissance', 'epoux_parents', 'epouse', 'epouse_age_metier', 'epouse_naissance', 'epouse_parents', 'temoins', 'confiance', 'notes'];
// Chaque type de document a ses colonnes (et celles qui peuvent rester vides).
const TYPES = {
  mariages: { colonnes: COLONNES, vides: ['notes'] },
  naissances: { colonnes: ['n', 'nom', 'prenoms', 'date', 'vue', 'note'], vides: ['note'] },
  deces: { colonnes: ['n', 'nom', 'prenoms', 'date', 'vue', 'note'], vides: ['note'], champs: ['premiereVue'] },
  couples: { colonnes: ['n', 'epoux', 'prenoms_epoux', 'epouse', 'prenoms_epouse', 'date', 'vue', 'note'], vides: ['note'], champs: ['premiereVue'] },
  recensement: { colonnes: ['n', 'quartier', 'hameau', 'maison', 'menage', 'nom', 'prenoms', 'age', 'profession', 'situation', 'vue'], vides: ['quartier', 'maison', 'prenoms', 'age', 'profession', 'situation'] },
  // Registre paroissial de l'A3PC : les actes sont dans un fichier .json (source unique), les images restent aux Archives (lien Thot).
  paroissial: { json: true, vides: [], champs: ['observations'] },
  // Document en tableau (tables decennales, recensements, matrices...) : lignes dans le .json, colonnes decrites dans le .mjs.
  // Texte transcrit page par page (memoire) : sections et pages dans le .json.
  texte: { json: true, vides: [], champs: ['observations'] },
  tableau: { json: true, vides: [], champs: ['observations', 'colonnes'] },
  soldats: { colonnes: ['matricule', 'vue', 'nom', 'prenoms', 'naissance', 'commune_naissance', 'commune_residence', 'profession', 'deces'], vides: ['matricule', 'prenoms', 'deces'], champs: ['fiches'] },
};
const registres = [];
for (const fichier of (await readdir('registres')).filter((f) => f.endsWith('.mjs'))) {
  const r = (await import(pathToFileURL(`registres/${fichier}`).href)).default;
  const type = TYPES[r.type];
  if (!type) erreurs.push(`${fichier} : « type » doit être ${Object.keys(TYPES).join(' ou ')}.`);
  for (const champ of [...(type?.champs ?? []), 'resume', 'slug', 'commune', 'annee', 'cote', 'archives', 'lien', 'titre', 'seo.titre', 'seo.description', 'intro', ...(type?.json ? [] : ['nbImages', 'analyse'])]) {
    if (valeurA(r, champ) === undefined) erreurs.push(`${fichier} : le champ « ${champ} » manque.`);
  }
  arreterSiErreurs('Le site n’a PAS été construit :');
  let actes = [];
  if (type.json) {
    // Registre paroissial : les actes viennent du fichier .json de meme nom ; la cote doit etre celle du fichier.
    const brut = JSON.parse(await readFile(`registres/${r.slug}.json`, 'utf8'));
    actes = brut.actes ?? brut.lignes ?? [];
    if (brut.sections) r.sections = brut.sections;
    if (brut.cote !== r.cote) erreurs.push(`registres/${r.slug}.json : la cote « ${brut.cote} » diffère de celle de ${fichier} (« ${r.cote} »).`);
    r.images = brut.images;
    r.pages = brut.pages;
    r.periode ??= brut.periode;
    if (r.illustration && !(await existe(`images/chaumere/${r.illustration.src}`))) erreurs.push(`${r.slug} : l'image images/chaumere/${r.illustration.src} est introuvable.`);
  } else {
    const [entete, ...lignes] = (await readFile(`registres/${r.slug}.tsv`, 'utf8')).trim().split(/\r?\n/).map((l) => l.split('\t'));
    if (entete.join() !== type.colonnes.join()) erreurs.push(`registres/${r.slug}.tsv : les colonnes attendues sont ${type.colonnes.join(', ')}.`);
    actes = lignes.map((l) => Object.fromEntries(entete.map((c, i) => [c, l[i] ?? ''])));
    for (const a of actes) {
      for (const c of type.colonnes.filter((x) => !type.vides.includes(x))) if (!a[c]) erreurs.push(`registres/${r.slug}.tsv : ligne ${actes.indexOf(a) + 2}, « ${c} » est vide.`);
      if (a.image && imagesActe(a).some((n) => !(n >= 1 && n <= r.nbImages))) erreurs.push(`registres/${r.slug}.tsv : acte ${a.n}, image « ${a.image} » hors du registre.`);
    }
    for (const f of ['partage.jpg', ...Array.from({ length: r.nbImages }, (_, i) => `image-${String(i + 1).padStart(2, '0')}.webp`)]) {
      if (!(await existe(`images/${r.slug}/${f}`))) erreurs.push(`${r.slug} : l'image images/${r.slug}/${f} est introuvable.`);
    }
  }
  if (!COMMUNES[r.commune]) erreurs.push(`${fichier} : la commune « ${r.commune} » n’a pas de présentation dans communes.mjs.`);
  r.presentation = COMMUNES[r.commune];
  verifierLangues(r, 'registre', r.slug);
  for (const lang of CODES_LANGUES) if (r.seo.description[lang].length > LONGUEUR_MAX_DESCRIPTION) erreurs.push(`${r.slug} : la description (${lang}) dépasse ${LONGUEUR_MAX_DESCRIPTION} caractères.`);
  registres.push({ ...r, actes, fichier: `registres/${fichier}` });
}
registres.sort((a, b) => (a.ordre ?? 99) - (b.ordre ?? 99));
// Documents d'une meme commune : chaque page renvoie aux autres.
for (const r of registres) r.voisins = registres.filter((x) => x !== r && x.commune === r.commune);
arreterSiErreurs('Le site n’a PAS été construit :');

// 3. Date de mise a jour de chaque page : dernier commit qui a touche ses fichiers sources,
// ou aujourd'hui s'ils ont des modifications pas encore commitees (ou si Git est absent).
const AUJOURDHUI = new Date().toISOString().slice(0, 10);
function dateSources(sources) {
  try {
    const git = (args) => execFileSync('git', [...args, '--', ...sources], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (git(['status', '--porcelain'])) return AUJOURDHUI;
    return git(['log', '-1', '--format=%cs']) || AUJOURDHUI;
  } catch { return AUJOURDHUI; }
}
const SOURCES_COMMUNES = ['programme.mjs', 'modeles/commun.mjs'];
const fichiersVillages = villages.map((v) => v.fichier);

// 4. Ecrire le site : chaque page, une fois par langue
// images : photos montrees par la page, declarees dans le sitemap (recherche d'images).
const imagesVillage = (v) => [v.images.entete, v.recit.figure.src, v.images.final].map((f) => `images/${v.slug}/${f}`);
const PAGES = [
  ...PAGES_PROGRAMME.map((pg) => ({ ...pg, rendu: (o, d) => pg.rendu(villages, o, d, registres), sources: [...SOURCES_COMMUNES, `modeles/${pg.modele}.mjs`, ...(pg.donnees ?? []), ...(pg.chemin ? [] : ['registres']), ...fichiersVillages], images: pg.chemin ? [] : [`images/${pilote.slug}/${pilote.recit.figure.src}`] })),
  ...villages.map((v) => ({ chemin: `${v.slug}/`, rendu: (o, d) => pageVillage(v, o, d), sources: [...SOURCES_COMMUNES, 'modeles/village.mjs', v.fichier, `images/${v.slug}`], images: imagesVillage(v) })),
  ...villages.filter((v) => v.familles).map((v) => ({ chemin: `${v.slug}/familles/`, rendu: (o, d) => pageFamilles(v, o, d), sources: [...SOURCES_COMMUNES, 'modeles/familles.mjs', v.fichier], images: [] })),
  { chemin: 'archives/', rendu: (o, d) => pageListeArchives(registres, villages, o, d), sources: [...SOURCES_COMMUNES, 'modeles/archives.mjs', 'registres'], images: [] },
  ...registres.map((r) => ({ chemin: `archives/${r.slug}/`, rendu: (o, d) => pageRegistre(r, villages, o, d), sources: [...SOURCES_COMMUNES, 'modeles/archives.mjs', 'communes.mjs', r.fichier, r.type === 'paroissial' ? `registres/${r.slug}.json` : `registres/${r.slug}.tsv`, ...(r.type === 'paroissial' ? [] : [`images/${r.slug}`])], images: r.type === 'paroissial' ? [] : [`images/${r.slug}/partage.jpg`] })),
];
for (const pg of PAGES) pg.dateMaj = dateSources(pg.sources);
const dossierPage = (lang, chemin) => join(SORTIE, LANGUES[lang].prefixe, chemin);

await rm(SORTIE, { recursive: true, force: true });
await mkdir(SORTIE, { recursive: true });
await cp('public', SORTIE, { recursive: true });
await cp('images', `${SORTIE}/images`, { recursive: true });
await mkdir(`${SORTIE}/archives`, { recursive: true });
await writeFile(`${SORTIE}/archives/recherche-actes.json`, JSON.stringify(indexRecherche(registres)));
for (const lang of CODES_LANGUES) {
  const o = outils(lang);
  for (const pg of PAGES) {
    const dossier = dossierPage(lang, pg.chemin);
    await mkdir(dossier, { recursive: true });
    await writeFile(join(dossier, 'index.html'), pg.rendu(o, pg.dateMaj));
  }
}
// Page « introuvable » : une seule, a la racine (GitHub Pages la sert pour toute adresse inconnue), hors sitemap.
await writeFile(join(SORTIE, '404.html'), pageIntrouvable(villages, outils(LANGUE_DEFAUT), dateSources([...SOURCES_COMMUNES, 'modeles/introuvable.mjs'])));
// Le domaine nominamemoria.org est declare dans public/CNAME (copie avec le reste de public/).

// 5. Referencement : sitemap.xml (avec les versions linguistiques), robots.txt et llms.txt
const urlDe = (lang, chemin) => `${PROGRAMME.adresse}${LANGUES[lang].prefixe}${chemin}`;
const entrees = PAGES.flatMap((pg) => CODES_LANGUES.map((lang) => [
  '  <url>',
  `    <loc>${urlDe(lang, pg.chemin)}</loc>`,
  `    <lastmod>${pg.dateMaj}</lastmod>`,
  ...CODES_LANGUES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${urlDe(l, pg.chemin)}"/>`),
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlDe(LANGUE_DEFAUT, pg.chemin)}"/>`,
  ...pg.images.map((img) => `    <image:image><image:loc>${PROGRAMME.adresse}${img}</image:loc></image:image>`),
  '  </url>',
].join('\n')));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entrees.join('\n')}
</urlset>
`;
await writeFile(`${SORTIE}/sitemap.xml`, sitemap);
const dateSite = PAGES.map((pg) => pg.dateMaj).sort().at(-1);
await ecrireReferencement({ sortie: SORTIE, villages, registres, urlDe, dateMaj: dateSite });

// 6. Controler le HTML produit : chaque lien interne, chaque ressource et chaque ancre doivent exister,
// et aucun texte manquant (« undefined ») ne doit apparaitre.
const problemes = [];
const cacheIds = new Map();
const lesIds = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
async function idsDe(fichier) {
  if (!cacheIds.has(fichier)) cacheIds.set(fichier, new Set(lesIds(await readFile(fichier, 'utf8'))));
  return cacheIds.get(fichier);
}
async function pagesHtml(dossier) {
  const sortie = [];
  for (const e of await readdir(dossier, { withFileTypes: true })) {
    const chemin = join(dossier, e.name);
    if (e.isDirectory()) { if (e.name !== 'images') sortie.push(...(await pagesHtml(chemin))); }
    else if (e.name.endsWith('.html')) sortie.push(chemin);
  }
  return sortie;
}
for (const fichier of await pagesHtml(SORTIE)) {
  const html = await readFile(fichier, 'utf8');
  for (const m of html.matchAll(/.{0,40}(?:\bundefined\b|\[object Object\]).{0,40}/g)) problemes.push(`${fichier} : texte manquant (« ${m[0].trim()} »).`);
  const liens = [...html.matchAll(/(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  liens.push(...[...html.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]));
  const tous = lesIds(html);
  for (const d of new Set(tous.filter((id, i) => tous.indexOf(id) !== i))) problemes.push(`${fichier} : l'identifiant « ${d} » est utilisé deux fois.`);
  for (const lien of liens) {
    if (!lien || /^(https?:|mailto:|tel:|data:|javascript:)/.test(lien)) continue;
    const [cheminLien, ancre] = lien.split('#');
    let cible = fichier;
    if (cheminLien) {
      cible = join(dirname(fichier), cheminLien);
      if (!/\.[a-z0-9]+$/i.test(cible)) cible = join(cible, 'index.html');
      if (!(await existe(cible))) { problemes.push(`${fichier} : le lien « ${lien} » ne mène à rien.`); continue; }
    }
    if (ancre && cible.endsWith('.html') && !(await idsDe(cible)).has(ancre)) problemes.push(`${fichier} : l'ancre « #${ancre} » du lien « ${lien} » n'existe pas dans la page visée.`);
  }
}
if (problemes.length) {
  console.error('Le site a été écrit mais le contrôle du HTML a échoué :\n- ' + problemes.join('\n- '));
  process.exit(1);
}

console.log(`Site construit dans ${SORTIE}/ : ${PAGES.length} pages x ${CODES_LANGUES.length} langues (${villages.length} village(s) : ${villages.map((v) => v.nom).join(', ')}). Liens internes vérifiés.`);
