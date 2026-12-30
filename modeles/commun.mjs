// Morceaux communs a toutes les pages : textes bilingues, en-tete HTML, barre du haut, pied de page.
import { PROGRAMME, METHODE } from '../programme.mjs';
import { NOEL, flocons } from './guirlande.mjs';

// Langues du site : source unique (l'ordre est celui du selecteur FR / EN de la barre du haut).
// prefixe : dossier de la version linguistique ; locale : langue et pays annonces aux reseaux sociaux
// (l'anglais vise d'abord un public americain) ; dates : format des dates ecrites en toutes lettres.
export const LANGUES = {
  fr: { prefixe: 'fr/', locale: 'fr_FR', dates: 'fr-FR' },
  en: { prefixe: '', locale: 'en_US', dates: 'en-GB' },
};
export const CODES_LANGUES = Object.keys(LANGUES);
// Langue par defaut : a la racine du site, « x-default » pour les moteurs, langue de llms.txt.
export const LANGUE_DEFAUT = 'en';

// Image de partage (reseaux sociaux) : JPG de 1200 x 630, le format le mieux accepte partout. Taille verifiee au build.
export const PARTAGE = { largeur: 1200, hauteur: 630 };

// ---- Fonctions sans langue ----

// Protege un texte place dans un attribut HTML (alt, title...).
export const attr = (texte) => String(texte).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Date AAAA-MM-JJ ecrite en toutes lettres : « 27 septembre 2026 » / « 27 September 2026 ».
export const dateLongue = (iso, lang) => new Date(iso).toLocaleDateString(LANGUES[lang].dates, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Texte sans balises HTML (pour les donnees structurees et llms.txt).
export const texteBrut = (html) => String(html).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// Village pilote : celui marque « pilote: true », sinon le premier de la liste.
export const villagePilote = (villages) => villages.find((v) => v.pilote) ?? villages[0];

// Logo texte du programme (pas d'image : rien a heberger).
export const MONOGRAMME = '<span class="monogramme" aria-hidden="true">NM</span>';

// Nom du programme avec la premiere lettre de chaque mot en lettrine (grand titre et barre du haut).
export const nomOrne = () => PROGRAMME.nom.split(' ').map((mot) => `<span class="lettrine">${mot[0]}</span>${mot.slice(1)}`).join(' ');

// ---- Fonctions qui dependent de la langue de la page ----
// La langue est passee explicitement : construire.mjs appelle outils(lang) pour chaque langue
// et donne le resultat a chaque modele. Aucun etat global : un modele = donnees + outils -> HTML.
export function outils(lang) {
  const { prefixe } = LANGUES[lang];

  // Texte d'un objet { fr, en } dans la langue de la page (sans balise).
  const t = (o) => o[lang];

  // Bloc (titre, paragraphe...) dans la langue de la page.
  const bloc = (balise, o, classe = '') => {
    const c = classe ? ` class="${classe}"` : '';
    return `<${balise}${c}>${o[lang]}</${balise}>`;
  };

  // Chemin vers la racine du site depuis une page situee a `profondeur` dossiers de sa version linguistique
  // (0 = accueil, 1 = /chaumere/...). Chaque dossier de langue (/fr/...) ajoute un niveau.
  const racineDe = (profondeur) => '../'.repeat(profondeur + prefixe.split('/').filter(Boolean).length);

  // Debut du chemin d'une page interne dans la langue courante : lien(racine) + 'a-propos/'.
  const lien = (racine, chemin = '') => (racine + prefixe + chemin) || './';

  // Section « questions frequentes » : chaque question se deplie (details/summary, sans script).
  // Le texte de la reponse est dans le HTML, donc lisible par les moteurs de recherche et les IA.
  function sectionFaq(questions, { surtitre, titre }) {
    return `
<!-- ============ QUESTIONS FREQUENTES ============ -->
<section class="faq" id="faq">
  <div class="conteneur etroit">
    <span class="surtitre">${t(surtitre)}</span>
    ${bloc('h2', titre)}
    <div class="faq-liste">
      ${questions.map((x) => `<details class="apparait"><summary>${t(x.q)}</summary><div class="faq-reponse">${bloc('p', x.r)}</div></details>`).join('\n      ')}
    </div>
  </div>
</section>`;
  }

  // Donnees structurees schema.org « FAQPage » correspondant aux questions affichees.
  const donneesFaq = (questions) => ({
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: questions.map((x) => ({
      '@type': 'Question',
      name: texteBrut(t(x.q)),
      acceptedAnswer: { '@type': 'Answer', text: texteBrut(t(x.r)) },
    })),
  });

  // Association qui porte le programme, decrite pour les moteurs de recherche et les IA (schema.org « NGO »).
  const noeudPorteur = () => {
    const p = PROGRAMME.porteur;
    return {
      '@type': 'NGO',
      '@id': `${p.site}#association`,
      name: p.nomComplet,
      alternateName: p.nom,
      url: p.site,
      logo: PROGRAMME.adresse + p.logo,
      address: { '@type': 'PostalAddress', streetAddress: p.siege, addressCountry: 'FR' },
      identifier: { '@type': 'PropertyValue', propertyID: 'RNA', value: p.rna },
      foundingDate: p.dateDeclaration,
      // Les responsables, nommes : un gage de serieux pour les donateurs, les moteurs et les IA.
      member: p.bureau.map((b) => ({ '@type': 'OrganizationRole', roleName: t(b.role), member: { '@type': 'Person', name: b.nom } })),
      sameAs: [p.pageAssociation],
    };
  };

  // Action « faire un don » (schema.org DonateAction) vers la page de paiement de l'association du village :
  // la carte de don mise en avant (vedette) qui a un lien. Rien si le village n'en a pas.
  function actionDon(v) {
    const carte = v.dons.cartes.find((c) => c.vedette && c.lien);
    if (!carte) return null;
    return { '@type': 'DonateAction', name: t(carte.bouton), target: carte.lien, recipient: { '@id': `${v.association.site}#association` } };
  }

  // Le but n°1 du site : le don a l'association. Lien vers la section des dons du village,
  // et petit bouton « Donner a l'A3PC » de la barre du haut des pages du programme.
  const lienDon = (racine, v) => `${lien(racine)}${v.slug}/#donner`;
  const boutonHautDon = (racine, v) =>
    `<a href="${lienDon(racine, v)}" class="bouton bouton-or bouton-petit">${t({ fr: `Donner à l’${v.association.sigle}`, en: `Donate to ${v.association.sigle}` })}</a>`;

  // Section « la methode », identique sur toutes les pages.
  function sectionMethode(conclusion) {
    return `
<section class="pari">
  <div class="conteneur">
    <span class="surtitre">${t({ fr: 'La méthode Nomina Memoria', en: 'The Nomina Memoria method' })}</span>
    ${bloc('h2', { fr: 'L’IA au service de la mémoire, avec honnêteté', en: 'AI in the service of memory, honestly' })}
    <div class="etapes">
      ${METHODE.map((etape, i) => `
      <div class="carte apparait"><div class="num">${i + 1}</div><h3>${t(etape.titre)}</h3>${bloc('p', etape.texte)}</div>`).join('')}
    </div>
    <div class="encadre apparait">${bloc('p', conclusion)}</div>
  </div>
</section>`;
  }

  /**
   * Page complete.
   * racine : chemin vers la racine du site depuis la page ('' pour l'accueil, '../' pour un village).
   * Les liens sont relatifs : le site marche quel que soit l'endroit ou il est ouvert (GitHub Pages, ou dist/ sur l'ordinateur).
   * dateMaj : date (AAAA-MM-JJ) du dernier changement des fichiers sources de la page, calculee par construire.mjs.
   * imageFond : grande image de l'en-tete (fond CSS), prechargee pour un affichage plus rapide.
   * action : action schema.org proposee par la page (faire un don).
   * erreur : page « introuvable » (404) : pas indexee, sans adresse canonique ni versions linguistiques ;
   *   le selecteur de langue mene a l'accueil de chaque langue.
   */
  function page({ titre, description, chemin, racine, dateMaj, imagePartage, imageAlt, imageFond, nomFil, aPropos, action, marque, boutonHaut, contenu, pied, donnees = [], erreur = false }) {
    const urlLangue = (l) => PROGRAMME.adresse + LANGUES[l].prefixe + chemin;
    const hrefLangue = (l) => (racine + LANGUES[l].prefixe + (erreur ? '' : chemin)) || './';
    const urlPage = urlLangue(lang);
    const urlImage = imagePartage ? PROGRAMME.adresse + imagePartage : '';
    const autres = CODES_LANGUES.filter((l) => l !== lang);
    // Donnees structurees : l'association, le site, la page (avec sa date de mise a jour et son fil d'Ariane), puis ce que la page ajoute.
    const urlAccueil = PROGRAMME.adresse + prefixe;
    const graphe = {
      '@context': 'https://schema.org',
      '@graph': [
        noeudPorteur(),
        { '@type': 'WebSite', '@id': `${PROGRAMME.adresse}#site`, name: PROGRAMME.nom, url: PROGRAMME.adresse, inLanguage: CODES_LANGUES, publisher: { '@id': `${PROGRAMME.porteur.site}#association` } },
        ...(erreur ? [] : [{
          '@type': 'WebPage',
          '@id': `${urlPage}#page`,
          url: urlPage,
          name: titre,
          description,
          inLanguage: lang,
          dateModified: dateMaj,
          isPartOf: { '@id': `${PROGRAMME.adresse}#site` },
          ...(urlImage ? { primaryImageOfPage: urlImage } : {}),
          ...(aPropos ? { about: aPropos } : {}),
          ...(action ? { potentialAction: action } : {}),
          ...(chemin ? { breadcrumb: { '@id': `${urlPage}#fil` } } : {}),
        }]),
        ...(chemin && !erreur ? [{
          '@type': 'BreadcrumbList',
          '@id': `${urlPage}#fil`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: PROGRAMME.nom, item: urlAccueil },
            { '@type': 'ListItem', position: 2, name: nomFil || titre, item: urlPage },
          ],
        }] : []),
        ...donnees,
      ],
    };
    return `<!DOCTYPE html>
<html lang="${lang}" data-langue-defaut="${LANGUE_DEFAUT}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${titre}</title>
<meta name="description" content="${attr(description)}">
${erreur ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${urlPage}">
${CODES_LANGUES.map((l) => `<link rel="alternate" hreflang="${l}" href="${urlLangue(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${urlLangue(LANGUE_DEFAUT)}">`}
<meta property="og:locale" content="${LANGUES[lang].locale}">
${autres.map((l) => `<meta property="og:locale:alternate" content="${LANGUES[l].locale}">`).join('\n')}
<meta property="og:site_name" content="${PROGRAMME.nom}">
<meta property="og:type" content="website">
<meta property="og:title" content="${attr(titre)}">
<meta property="og:description" content="${attr(description)}">
${erreur ? '' : `<meta property="og:url" content="${urlPage}">`}
${urlImage ? `<meta property="og:image" content="${urlImage}">\n<meta property="og:image:width" content="${PARTAGE.largeur}">\n<meta property="og:image:height" content="${PARTAGE.hauteur}">\n<meta property="og:image:alt" content="${attr(imageAlt || titre)}">\n<meta name="twitter:card" content="summary_large_image">` : ''}
<!-- Icone NM en Cinzel Decorative (images faites a partir de la police : une icone ne peut pas charger de police web) -->
<link rel="icon" type="image/png" sizes="32x32" href="${racine}icones/icone-32.png">
<link rel="icon" type="image/png" sizes="512x512" href="${racine}icones/icone-512.png">
<link rel="apple-touch-icon" href="${racine}icones/icone-180.png">
<!-- Polices hebergees sur le site (rien n'est demande a Google) ; les deux principales sont prechargees -->
<link rel="preload" href="${racine}polices/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${racine}polices/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
${imageFond ? `<link rel="preload" href="${imageFond}" as="image" fetchpriority="high">\n` : ''}<link rel="stylesheet" href="${racine}style.css">
<script type="application/ld+json">${JSON.stringify(graphe).replace(/</g, '\\u003c')}</script>
</head>
<body data-gtm="${PROGRAMME.idGoogleTagManager}">
${NOEL ? flocons() : ''}
<header class="barre" id="barre">
  <div class="conteneur">
    ${marque}
    <div class="barre-droite">
      <nav class="choix-langue" aria-label="Langue / Language">
        ${CODES_LANGUES.map((l) => `<a href="${hrefLangue(l)}" hreflang="${l}" lang="${l}" data-langue="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('\n        ')}
      </nav>
      ${boutonHaut}
    </div>
  </div>
</header>
${contenu}
<footer>
  <div class="conteneur grille">
    ${pied}
  </div>
  <div class="conteneur pied-legal">
    <a href="${lien(racine)}archives/">Archives</a> ·
    <a href="${lien(racine)}guide/">${t({ fr: 'Lire les registres anciens', en: 'How to read old registers' })}</a> ·
    <a href="${lien(racine)}a-propos/">${t({ fr: 'Qui sommes-nous ?', en: 'About us' })}</a> ·
    <a href="${lien(racine)}mentions-legales/">${t({ fr: 'Mentions légales et données personnelles', en: 'Legal notice and privacy' })}</a> ·
    <button type="button" class="lien-cookies" data-ouvrir-cookies>${t({ fr: 'Cookies', en: 'Cookie settings' })}</button> ·
    <span>${t({ fr: 'Mis à jour le', en: 'Last updated' })} <time datetime="${dateMaj}">${dateLongue(dateMaj, lang)}</time></span>
  </div>
</footer>

<!-- Question prealable : rien de Google n'est charge avant un clic sur « Accepter » -->
<div class="bandeau-cookies" id="bandeau-cookies" role="dialog" aria-labelledby="titre-cookies" hidden>
  <div class="conteneur">
    <div>
      <p class="titre-cookies" id="titre-cookies">${t({ fr: 'Acceptez-vous la mesure d’audience ?', en: 'Do you accept audience measurement?' })}</p>
      ${bloc('p', {
        fr: `Avec votre accord, nous utilisons les outils de Google (Google Tag Manager) pour savoir combien de personnes visitent ce site et d’où elles viennent. Ces outils déposent des cookies. Sans accord, rien n’est chargé et le site fonctionne tout aussi bien. <a href="${lien(racine)}mentions-legales/#donnees">En savoir plus</a>`,
        en: `With your consent, we use Google tools (Google Tag Manager) to learn how many people visit this site and where they come from. These tools set cookies. Without consent, nothing is loaded and the site works just the same. <a href="${lien(racine)}mentions-legales/#donnees">Learn more</a>`,
      })}
    </div>
    <div class="choix-cookies">
      <button type="button" class="bouton bouton-contour" data-choix-cookies="refuse">${t({ fr: 'Refuser', en: 'Decline' })}</button>
      <button type="button" class="bouton bouton-contour" data-choix-cookies="accepte">${t({ fr: 'Accepter', en: 'Accept' })}</button>
    </div>
  </div>
</div>

<!-- Affichage en grand des documents d'archives (images marquees data-agrandir) -->
<dialog class="visionneuse" id="visionneuse">
  <button type="button" class="fermer" data-fermer-visionneuse aria-label="${t({ fr: 'Fermer', en: 'Close' })}">✕</button>
  <img src="data:," alt="" id="visionneuse-image">
  <p class="visionneuse-aide">${t({ fr: 'Faites défiler pour explorer le document · Échap ou ✕ pour fermer', en: 'Scroll to explore the document · Esc or ✕ to close' })}</p>
</dialog>
<script src="${racine}script.js"></script>
</body>
</html>
`;
  }

  return { lang, t, bloc, racineDe, lien, sectionFaq, donneesFaq, actionDon, lienDon, boutonHautDon, sectionMethode, page };
}
