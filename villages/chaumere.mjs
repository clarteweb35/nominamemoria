// Village de Chaumere (village pilote). Pour un nouveau village : copier ce fichier sous villages/<nom>.mjs,
// mettre ses photos dans images/<nom>/, puis remplacer chaque texte. Regle : ne publier que des faits sources.
// Faits repris du site de l'A3PC (a3pc.fr : Histoire, Archives, Adhesion, mentions legales).
import { PROGRAMME } from '../programme.mjs';
import { dateLongue } from '../modeles/commun.mjs';

// L'association du village est ici le porteur du programme : ses faits (RNA, date) viennent de programme.mjs.
const A3PC = PROGRAMME.porteur;

// Annee du plus ancien registre conserve : source unique, reprise dans tous les textes de ce fichier.
const PREMIER_REGISTRE = 1602;

const HELLOASSO = 'https://www.helloasso.com/associations/association-pour-la-promotion-du-pays-de-chaumere/adhesions/campagne-d-adhesion-a3pc-2026-adhesions-a3pc-lancement-2026';

export default {
  // Nom du dossier de la page (adresse : /chaumere/) et du dossier des photos (images/chaumere/).
  slug: 'chaumere',
  nom: 'Chaumeré',
  ordre: 1,
  // Village pilote du programme : celui dont la photo et l'histoire illustrent l'accueil.
  // (Sans village marque « pilote », c'est le premier de la liste qui est utilise.)
  pilote: true,
  statut: { fr: 'Village pilote', en: 'Pilot village' },
  lieu: { fr: 'Chaumeré, Bretagne', en: 'Chaumeré, Brittany, France' },
  periode: `${PREMIER_REGISTRE} – 2026`,
  // Annee du plus ancien registre (l'accueil la compare aux reperes de l'histoire americaine).
  premierRegistre: PREMIER_REGISTRE,

  // Resume affiche sur la carte du village, page d'accueil du programme.
  resume: {
    fr: `Ancienne paroisse bretonne, registres depuis ${PREMIER_REGISTRE}. Plus de 150 registres et documents déjà déchiffrés.`,
    en: `A former Breton parish with registers from ${PREMIER_REGISTRE}. Over 150 registers and documents already deciphered.`,
  },

  // Association locale qui recoit les dons. 'porteur' : c'est l'association qui porte le programme (PROGRAMME.porteur).
  // Pour un autre village : un objet { sigle, nom, logo, site, courrielInverse, adresse, numero } (logo dans images/<slug>/).
  association: 'porteur',

  // Service d'archives qui conserve les registres du village (nom propre, identique dans les deux langues).
  archives: 'Archives départementales d’Ille-et-Vilaine',

  // Photos (dans images/chaumere/). partage : image des reseaux sociaux, JPG de 1200 x 630 (verifie au build).
  images: {
    entete: 'eglise.webp',
    final: 'cadastre-1830.webp',
    partage: 'partage.jpg',
  },

  // Sources et droits des documents et photos de cette page (repris dans les mentions legales).
  credits: {
    fr: 'Documents des Archives départementales d’Ille-et-Vilaine (registre paroissial de 1609, cote 10 NUM 35074/1 ; cadastre de 1830, cote 3 P 74) : réutilisation libre à condition de citer la source et la cote. Photographie de l’église Saint-Médard de Chaumeré : reprise du site de l’A3PC.',
    en: 'Documents from the Archives départementales d’Ille-et-Vilaine (1609 parish register, reference 10 NUM 35074/1; 1830 land survey, reference 3 P 74): free reuse provided the source and reference are cited. Photograph of the Saint-Médard church in Chaumeré: taken from the A3PC website.',
  },

  titre: {
    fr: 'Rendre leur nom aux oubliés d’un village.',
    en: 'Four hundred years of names, written before the Mayflower sailed.',
  },
  accroche: {
    fr: 'Quatre siècles de baptêmes, de mariages et de deuils dorment dans les registres d’un minuscule village breton. Avec l’intelligence artificielle et une poignée de bénévoles, nous les faisons revivre. Pour Chaumeré, et pour montrer que c’est possible dans des milliers d’autres villages.',
    en: `Since ${PREMIER_REGISTRE}, before Jamestown, before the Mayflower, the priests of a tiny village in Brittany, France, recorded its baptisms, weddings and burials in quill and ink. Four centuries of lives survive in these registers. With artificial intelligence and a handful of volunteers, we are reading them again, and proving it can be done for thousands of villages.`,
  },

  chiffres: [
    { valeur: `${PREMIER_REGISTRE}`, fr: 'premier registre conservé', en: 'oldest surviving register' },
    { valeur: '1 191', fr: 'documents repérés aux Archives', en: 'documents found in the archives' },
    { valeur: '150+', fr: 'registres et documents déjà déchiffrés', en: 'registers and documents already deciphered' },
    { valeur: '4', fr: 'siècles d’histoire à faire revivre', en: 'centuries of history to bring back' },
  ],

  recit: {
    surtitre: { fr: 'Une histoire qui vous concerne', en: 'A story that is also yours' },
    titre: { fr: 'Un village comme des milliers d’autres', en: 'An ordinary village, an extraordinary record' },
    avant: [
      {
        fr: 'Chaumeré n’a rien d’exceptionnel. Une église, quelques hameaux, des vergers. Paroisse, puis commune pendant près de deux siècles, le village s’est vidé au fil du XXᵉ siècle : le curé est parti, l’école à classe unique et le dernier café-épicerie ont fermé. Le 1ᵉʳ janvier 1974, Chaumeré s’est associé à sa voisine Domagné.',
        en: 'There is nothing exceptional about Chaumeré. A church, a few hamlets, apple orchards. A parish, then a municipality for nearly two centuries, the village slowly emptied during the 20th century: the priest left, the one-room school and the last café-grocery closed. On 1 January 1974, Chaumeré merged with its neighbour, Domagné.',
      },
    ],
    citation: {
      fr: 'Si vos ancêtres viennent d’Europe, ils ont vécu dans un village comme celui-ci.',
      en: 'If your ancestors came from Europe, they lived in a village just like this one.',
    },
    apres: [
      {
        fr: 'Leurs noms sont écrits à la plume dans des registres que presque personne ne sait plus lire. C’est cette mémoire-là que nous voulons sauver : pas celle des rois, celle des gens.',
        en: 'Their names are written in quill and ink, in registers almost no one can read anymore. That is the memory we want to save: not the history of kings, but the history of people.',
      },
    ],
    figure: {
      src: 'registre-1609.webp',
      largeur: 1400,
      hauteur: 1050,
      alt: {
        fr: 'Double page du registre paroissial de Chaumeré, année 1609, couverte d’actes de baptême écrits à la plume',
        en: 'Double page of the Chaumeré parish register, 1609, covered with handwritten baptism records',
      },
      legende: {
        fr: 'Registre paroissial de Chaumeré, 1609 : baptêmes et visite de l’évêque.',
        en: 'Chaumeré parish register, 1609: baptisms and the bishop’s visit.',
      },
      // Mention obligatoire pour les documents des Archives departementales d'Ille-et-Vilaine.
      source: 'Archives départementales d’Ille-et-Vilaine, 10 NUM 35074/1.',
      // Page de la transcription de ce registre sur le site de l'association (facultatif).
      transcription: 'https://a3pc.fr/archives/registre-1602/',
    },
  },

  // Liens vers les archives deja transcrites, sur le site de l'association (section facultative).
  explorer: {
    surtitre: { fr: 'À vous de chercher', en: 'Search for yourself' },
    titre: { fr: 'Explorez les archives déjà transcrites', en: 'Explore the records already transcribed' },
    intro: {
      fr: 'Tout le travail déjà fait est en ligne, gratuitement, sur le site de l’A3PC. Un nom de famille vous dit quelque chose ? Cherchez-le.',
      en: 'All the work done so far is online, free of charge, on the A3PC website (in French). Does a family name ring a bell? Look it up.',
    },
    liens: [
      {
        icone: '🔍',
        href: 'https://a3pc.fr/archives/#recherche',
        titre: { fr: 'Rechercher un nom', en: 'Search for a name' },
        texte: { fr: 'Le moteur de recherche dans tous les actes transcrits : baptêmes, mariages, sépultures, recensements, soldats.', en: 'Search engine across all transcribed records: baptisms, marriages, burials, censuses, soldiers.' },
      },
      {
        icone: '📜',
        href: 'https://a3pc.fr/archives/',
        titre: { fr: 'Les actes transcrits', en: 'The transcribed records' },
        texte: { fr: `Les registres de Chaumeré déchiffrés un par un depuis ${PREMIER_REGISTRE}, avec la cote et le lien vers l’image d’origine.`, en: `Chaumeré registers deciphered one by one since ${PREMIER_REGISTRE}, with the archive reference and a link to the original image.` },
      },
      {
        icone: '🗂️',
        href: 'https://a3pc.fr/archives/inventaire/',
        titre: { fr: 'L’index des noms', en: 'The index of names' },
        texte: { fr: 'Les noms de famille et prénoms relevés dans les archives, et la frise des registres transcrits.', en: 'Family names and first names found in the archives, with a timeline of the transcribed registers.' },
      },
      {
        icone: '🌳',
        href: 'https://a3pc.fr/archives/familles/',
        titre: { fr: 'Les familles de Chaumeré', en: 'The families of Chaumeré' },
        texte: { fr: `Des noms présents dans les registres de ${PREMIER_REGISTRE} comme dans le recensement de 1911.`, en: `Names found both in the ${PREMIER_REGISTRE} registers and in the 1911 census.` },
      },
    ],
  },

  // Noms de famille qui durent (page /chaumere/familles/, facultative). Donnees recopiees telles quelles du tableau
  // publie sur a3pc.fr/archives/familles/ (releve de l'A3PC dans les registres et recensements transcrits).
  // registres : nombre de registres transcrits ou le nom apparait (un registre = environ une annee) ; de / a : premiere et
  // derniere annee dans ces registres ; siecles : siecles ou le nom est present ; habitants : nombre d'habitants portant
  // ce nom a chaque recensement de `recensements`.
  familles: {
    source: 'https://a3pc.fr/archives/familles/',
    seo: {
      titre: {
        fr: 'Noms de famille de Chaumeré depuis 1602 | Nomina Memoria',
        en: 'Chaumeré, Brittany family names since 1602 | Nomina Memoria',
      },
      description: {
        fr: 'Gendron, Martin, Lucas, Allain… Les 30 noms de famille les plus présents dans les registres de Chaumeré (Bretagne) depuis 1602, et aux recensements.',
        en: 'Gendron, Martin, Lucas, Allain… The 30 most frequent family names in the Chaumeré (Brittany, France) parish registers since 1602 and censuses.',
      },
    },
    titre: { fr: 'Les noms de famille de Chaumeré, de 1602 à 1911', en: 'Family names of Chaumeré, Brittany, from 1602 to 1911' },
    intro: [
      {
        fr: `Certains noms traversent les siècles. <strong>45 noms de famille</strong> sont présents à la fois dans les registres du XVIIᵉ siècle, dans ceux du XVIIIᵉ et dans au moins un recensement (1872 à 1911). <strong>31 d’entre eux</strong> sont encore là au XXᵉ siècle, et <strong>deux noms</strong>, Martin et Allain, figurent dans les cinq recensements. Le premier registre transcrit est celui de ${PREMIER_REGISTRE}.`,
        en: `Some names last for centuries. <strong>45 family names</strong> appear in the 17th-century registers, in the 18th-century registers and in at least one census (1872 to 1911). <strong>31 of them</strong> are still there in the 20th century, and <strong>two names</strong>, Martin and Allain, appear in all five censuses. The first transcribed register dates from ${PREMIER_REGISTRE}.`,
      },
      {
        fr: 'Prudence : c’est un repérage par le nom, pas une généalogie. Les prénoms courants et les noms de métier (Thomas, Lucas, Marchand…) ont été écartés des comptes, qui sont donc des minimums. L’orthographe varie d’un acte à l’autre (Thébault, Thibault, Thébaud). Les registres de 1793 à 1891 ne sont pas encore transcrits : les recensements de 1872 et 1896 comblent en partie ce trou.',
        en: 'A word of caution: this is a survey of names, not a genealogy. Common first names and occupational names (Thomas, Lucas, Marchand…) were left out of the counts, which are therefore minimums. Spelling varies from one record to the next (Thébault, Thibault, Thébaud). The 1793–1891 registers are not transcribed yet; the 1872 and 1896 censuses partly fill that gap.',
      },
    ],
    recensements: [1872, 1896, 1901, 1906, 1911],
    noms: [
      { nom: 'Gendron', registres: 120, de: 1602, a: 1811, siecles: [17, 18, 19], habitants: [4, 1, 0, 0, 0] },
      { nom: 'Martin', registres: 106, de: 1602, a: 1907, siecles: [17, 18, 19, 20], habitants: [6, 5, 4, 3, 2] },
      { nom: 'Lucas', registres: 94, de: 1602, a: 1811, siecles: [17, 18, 19], habitants: [2, 0, 0, 0, 0] },
      { nom: 'Morel', registres: 57, de: 1602, a: 1806, siecles: [17, 18, 19], habitants: [1, 0, 0, 0, 0] },
      { nom: 'Thébault', registres: 45, de: 1673, a: 1907, siecles: [17, 18, 19, 20], habitants: [0, 1, 2, 2, 1] },
      { nom: 'Renault', registres: 39, de: 1602, a: 1907, siecles: [17, 18, 19, 20], habitants: [0, 8, 7, 5, 7] },
      { nom: 'Allain', registres: 36, de: 1602, a: 1903, siecles: [17, 18, 19, 20], habitants: [10, 5, 6, 5, 7] },
      { nom: 'Gaultier', registres: 35, de: 1602, a: 1896, siecles: [17, 18, 19], habitants: [5, 0, 0, 0, 0] },
      { nom: 'Guérin', registres: 35, de: 1602, a: 1810, siecles: [17, 18, 19, 20], habitants: [1, 1, 1, 1, 0] },
      { nom: 'Gilbert', registres: 33, de: 1602, a: 1901, siecles: [17, 18, 19, 20], habitants: [3, 2, 2, 1, 0] },
      { nom: 'Péan', registres: 32, de: 1602, a: 1907, siecles: [17, 18, 20], habitants: [0, 0, 0, 2, 5] },
      { nom: 'Vissault', registres: 30, de: 1644, a: 1896, siecles: [17, 18, 19, 20], habitants: [0, 0, 1, 1, 1] },
      { nom: 'Gérard', registres: 28, de: 1602, a: 1785, siecles: [17, 18, 19, 20], habitants: [0, 1, 1, 1, 0] },
      { nom: 'Coulon', registres: 27, de: 1684, a: 1811, siecles: [17, 18, 19, 20], habitants: [0, 0, 1, 1, 0] },
      { nom: 'Alain', registres: 26, de: 1657, a: 1789, siecles: [17, 18, 20], habitants: [0, 0, 1, 0, 0] },
      { nom: 'Fouquet', registres: 24, de: 1644, a: 1811, siecles: [17, 18, 19], habitants: [2, 0, 0, 0, 0] },
      { nom: 'Pirot', registres: 21, de: 1602, a: 1781, siecles: [17, 18, 19, 20], habitants: [0, 7, 5, 4, 3] },
      { nom: 'Jamois', registres: 19, de: 1658, a: 1777, siecles: [17, 18, 20], habitants: [0, 0, 1, 0, 0] },
      { nom: 'Loisel', registres: 18, de: 1602, a: 1904, siecles: [17, 18, 20], habitants: [0, 0, 1, 0, 1] },
      { nom: 'Taillebois', registres: 18, de: 1602, a: 1905, siecles: [17, 18, 19, 20], habitants: [0, 6, 7, 3, 4] },
      { nom: 'Morin', registres: 17, de: 1602, a: 1793, siecles: [17, 18, 19, 20], habitants: [1, 0, 0, 2, 2] },
      { nom: 'Belin', registres: 14, de: 1602, a: 1897, siecles: [17, 18, 19, 20], habitants: [0, 2, 1, 1, 0] },
      { nom: 'Garnier', registres: 14, de: 1602, a: 1905, siecles: [17, 18, 19, 20], habitants: [2, 1, 1, 1, 0] },
      { nom: 'Bigot', registres: 13, de: 1602, a: 1766, siecles: [17, 18, 19], habitants: [1, 0, 0, 0, 0] },
      { nom: 'Hervé', registres: 11, de: 1602, a: 1788, siecles: [17, 18, 19], habitants: [1, 0, 0, 0, 0] },
      { nom: 'Huet', registres: 10, de: 1602, a: 1898, siecles: [17, 18, 19, 20], habitants: [0, 1, 1, 1, 0] },
      { nom: 'Brunel', registres: 10, de: 1602, a: 1892, siecles: [17, 18, 19], habitants: [1, 0, 0, 0, 0] },
      { nom: 'Geffray', registres: 10, de: 1602, a: 1784, siecles: [17, 18, 20], habitants: [0, 0, 1, 0, 0] },
      { nom: 'Turpin', registres: 10, de: 1676, a: 1811, siecles: [17, 18, 19, 20], habitants: [0, 3, 2, 1, 0] },
      { nom: 'Sourdrille', registres: 9, de: 1670, a: 1898, siecles: [17, 18, 19], habitants: [1, 0, 0, 0, 0] },
    ],
    // Lien vers le moteur de recherche de l'association (le site n'a pas d'adresse par nom).
    recherche: 'https://a3pc.fr/archives/#recherche',
  },

  frise: {
    surtitre: { fr: 'Ce que les registres nous ont déjà appris', en: 'What the registers have already told us' },
    titre: { fr: 'Quatre siècles, page après page', en: 'Four centuries, page by page' },
    etapes: [
      { annee: `${PREMIER_REGISTRE}`, fr: 'Premier baptême inscrit dans le plus ancien registre conservé du village.', en: 'First baptism recorded in the village’s oldest surviving register.' },
      { annee: '1609', fr: 'L’évêque visite Chaumeré : son passage est noté entre deux baptêmes.', en: 'The bishop visits Chaumeré: his visit is noted between two baptisms.' },
      { annee: '1639', fr: 'Une année noire : les sépultures se multiplient. Elle reviendra en 1662.', en: 'A dark year: burials multiply. Another one will come in 1662.' },
      { annee: '1657', fr: 'Mort du recteur René Morin, le prêtre de la paroisse, notée au registre des sépultures.', en: 'Death of the rector René Morin, the parish priest, recorded in the burial register.' },
      { annee: '1777', fr: 'La grosse cloche porte cette date ; sa bénédiction est inscrite dans les registres.', en: 'The great bell bears this date; its blessing is recorded in the registers.' },
      { annee: '1830', fr: 'Le cadastre dessine chaque parcelle, chaque chemin, chaque maison.', en: 'The land survey maps every field, every path, every house.' },
      { annee: '1974', fr: 'Chaumeré cesse d’être une commune. Son histoire, elle, continue.', en: 'Chaumeré ceases to be a municipality. Its story goes on.' },
    ],
  },

  dons: {
    intro: {
      fr: 'L’A3PC est une toute jeune association de bénévoles. Ce que vous donnez sert directement aux recherches : matériel et outils.',
      en: 'A3PC is a brand-new, volunteer-run association, and what you give goes straight into the research: equipment and tools.',
    },
    // `lien` : page de paiement ; `sujet` : ouvre un e-mail avec ce sujet. `vedette` : carte mise en avant.
    cartes: [
      {
        vedette: true,
        montant: { fr: 'Montant libre', en: 'Any amount' },
        titre: { fr: 'Devenir membre bienfaiteur', en: 'Become a benefactor member' },
        texte: { fr: 'Le plus simple et le plus direct : vous choisissez le montant, payé en ligne en toute sécurité sur HelloAsso, la plateforme des associations françaises.', en: 'The simplest and most direct way: choose your amount and pay securely online on HelloAsso, the French platform for non-profits.' },
        bouton: { fr: 'Donner à l’A3PC sur HelloAsso', en: 'Give to A3PC on HelloAsso' },
        lien: HELLOASSO,
      },
      {
        montant: { fr: 'Dès 20 € / mois', en: 'From €20 / month' },
        titre: { fr: 'Offrir un abonnement d’IA', en: 'Fund an AI subscription' },
        texte: { fr: 'Un abonnement Claude ou ChatGPT, c’est l’outil qui déchiffre des centaines de pages manuscrites. Vous pouvez en prendre un en charge directement pour l’association.', en: 'A Claude or ChatGPT subscription is the tool that deciphers hundreds of handwritten pages. You can cover one directly for the association.' },
        bouton: { fr: 'Proposer', en: 'Offer' },
        sujet: 'Nomina Memoria Chaumeré : abonnement IA',
      },
      {
        montant: { fr: 'Un ordinateur', en: 'A computer' },
        titre: { fr: 'Donner du matériel', en: 'Donate equipment' },
        texte: { fr: 'Un portable reconditionné ou dont vous ne vous servez plus devient un poste de bénévole de plus pour lire et relire les archives.', en: 'A refurbished laptop, or one you no longer use, becomes one more volunteer workstation to read and check the archives.' },
        bouton: { fr: 'Proposer du matériel', en: 'Offer equipment' },
        sujet: 'Nomina Memoria Chaumeré : don de matériel',
      },
      {
        montant: { fr: '10 € / an', en: '€10 / year' },
        titre: { fr: 'Adhérer, où que vous viviez', en: 'Join, wherever you live' },
        texte: { fr: 'Chaque adhérent compte : plus nous sommes nombreux, plus l’association pèse auprès des Archives, des universités et des partenaires. Les adhérents, où qu’ils vivent, utilisent gratuitement ThotSync, notre outil de téléchargement des archives en ligne d’Ille-et-Vilaine (tant que leur site ne change pas d’interface).', en: 'Every member counts: the more we are, the more weight the association carries with archives, universities and partners. Members, wherever they live, can use ThotSync for free, our tool for downloading the online archives of Ille-et-Vilaine (as long as their website keeps its interface).' },
        bouton: { fr: 'Adhérer à l’A3PC', en: 'Join A3PC' },
        lien: HELLOASSO,
        // Carte reprise par l'encart « Adherez et cherchez vos ancetres » de l'accueil.
        adhesion: true,
      },
    ],
  },

  recherche: {
    surtitre: { fr: 'Universités, chercheurs, mécènes', en: 'Universities, foundations, patrons' },
    titre: { fr: 'Un terrain d’étude complet, à taille humaine', en: 'Four centuries of sources, one village: fund the research' },
    textes: [
      { fr: 'Quatre siècles de sources sur un seul village : registres paroissiaux, état civil, recensements, cadastre, presse ancienne. Assez pour une vraie recherche, assez petit pour en voir le bout.', en: 'Four centuries of sources on a single village: parish registers, civil records, censuses, land surveys, old newspapers. Enough for real research, small enough to complete.' },
      { fr: 'Ici, le mécène n’est pas seulement un financeur : il suit les recherches et voit ce que son soutien permet de découvrir.', en: 'Here a patron is more than a funder: they follow the research and see what their support helps uncover, name after name, generation after generation.' },
    ],
    pistes: [
      { fr: 'Humanités numériques et paléographie assistée par IA', en: 'Digital humanities and AI-assisted palaeography' },
      { fr: `Démographie historique : familles suivies de ${PREMIER_REGISTRE} au XXᵉ siècle`, en: `Historical demography: families traced from ${PREMIER_REGISTRE} to the 20th century` },
      { fr: 'Histoire rurale de la France de l’Ouest', en: 'Rural history of western France' },
      { fr: 'Projets d’étudiants, stages, relecture experte', en: 'Student projects, internships, expert review' },
      { fr: 'Généalogie : retrouver des ancêtres venus de Bretagne', en: 'Genealogy: tracing ancestors from Brittany' },
    ],
    sujet: 'Nomina Memoria Chaumeré : partenariat / partnership',
  },

  // Paragraphes de l'encart « Qui sommes-nous ? » (le HTML simple comme <strong> est autorise).
  transparence: [
    { fr: `Le projet est porté par l’<strong>${A3PC.nom}</strong>, ${A3PC.nomComplet} : association loi 1901, siège à Chaumeré (35113 Domagné), déclarée le ${dateLongue(A3PC.dateDeclaration, 'fr')} et publiée au Journal officiel des associations sous le numéro RNA ${A3PC.rna}.`, en: `The project is run by <strong>${A3PC.nom}</strong> (${A3PC.nomComplet}), a French non-profit under the 1901 law, based in Chaumeré (35113 Domagné, France), registered on ${dateLongue(A3PC.dateDeclaration, 'en')} and published in the French Official Journal of associations, RNA number ${A3PC.rna}.` },
    { fr: 'Une demande de rescrit mécénat est en préparation. <strong>Aucun reçu fiscal ni avantage fiscal n’est garanti à ce stade</strong>, en France comme à l’étranger.', en: 'A request for a tax-deductibility ruling is being prepared with the French tax authorities. <strong>No tax receipt or tax benefit can be promised at this stage</strong>, in France or abroad. A3PC is not a US 501(c)(3) organisation.' },
    { fr: 'Pour tout savoir sur l’association, ses fêtes de village et son bureau : <a href="https://a3pc.fr/association/" target="_blank" rel="noopener"><strong>en voir plus sur a3pc.fr</strong></a>.', en: 'To learn more about the association, its village events and its board: <a href="https://a3pc.fr/association/" target="_blank" rel="noopener"><strong>see more on a3pc.fr</strong></a> (in French).' },
  ],

  // Referencement : titre et description de la page (description : 160 caracteres au maximum).
  seo: {
    titre: {
      fr: `Chaumeré (Bretagne) : registres paroissiaux depuis ${PREMIER_REGISTRE} | Nomina Memoria`,
      en: `Chaumeré parish registers since ${PREMIER_REGISTRE}, older than the Mayflower | Nomina Memoria`,
    },
    description: {
      fr: `Registres de Chaumeré (Bretagne) depuis ${PREMIER_REGISTRE} : l’IA et des bénévoles déchiffrent quatre siècles de baptêmes, mariages et sépultures. Soutenez le projet.`,
      en: `Parish registers kept since ${PREMIER_REGISTRE}, before the Mayflower: AI and volunteers read four centuries of baptisms, weddings and burials. Fund the research.`,
    },
  },

  // Questions frequentes du village (affichees sur la page et declarees aux moteurs de recherche et aux IA).
  faq: [
    {
      q: { fr: 'Où se trouve Chaumeré ?', en: 'Where is Chaumeré?' },
      r: {
        fr: 'Chaumeré est une ancienne paroisse bretonne, puis commune pendant près de deux siècles, en Ille-et-Vilaine (35). Depuis le 1ᵉʳ janvier 1974, elle est associée à sa voisine Domagné (code postal 35113).',
        en: 'Chaumeré is a former Breton parish, then a municipality for nearly two centuries, in Ille-et-Vilaine (35), France. Since 1 January 1974 it has been merged with its neighbour Domagné (postcode 35113).',
      },
    },
    {
      q: { fr: 'Depuis quand existent les registres de Chaumeré, et combien sont déchiffrés ?', en: 'How old are the Chaumeré registers, and how many are deciphered?' },
      r: {
        fr: `Le plus ancien registre conservé date de ${PREMIER_REGISTRE}. 1 191 documents ont été repérés aux Archives départementales d’Ille-et-Vilaine, et plus de 150 registres et documents sont déjà déchiffrés.`,
        en: `The oldest surviving register dates from ${PREMIER_REGISTRE}. 1,191 documents have been found in the Archives départementales d’Ille-et-Vilaine, and over 150 registers and documents are already deciphered.`,
      },
    },
    {
      q: { fr: 'Comment chercher un ancêtre de Chaumeré ?', en: 'How do I look for an ancestor from Chaumeré?' },
      r: {
        fr: 'La recherche de noms et les actes déjà transcrits sont en ligne, gratuitement, sur le site de l’A3PC : voir la section « Explorez les archives déjà transcrites » de cette page.',
        en: 'Name search and the records already transcribed are online, free of charge, on the A3PC website: see the “Explore the records already transcribed” section of this page (the records are in French).',
      },
    },
    {
      q: { fr: 'À quoi sert un don pour Chaumeré ?', en: 'What does a gift to the Chaumeré project pay for?' },
      r: {
        fr: 'L’A3PC est une toute jeune association de bénévoles : ce que vous donnez sert directement aux recherches, c’est-à-dire au matériel et aux outils (un abonnement d’IA, un ordinateur). Vous pouvez aussi adhérer pour 10 € par an, où que vous viviez.',
        en: 'A3PC is a brand-new, volunteer-run association: what you give goes straight into the research, meaning equipment and tools (an AI subscription, a computer). You can also join for €10 a year, wherever you live.',
      },
    },
    {
      q: { fr: 'Un don à l’A3PC est-il déductible des impôts ?', en: 'Is a gift to A3PC tax-deductible?' },
      r: {
        fr: 'Pas à ce stade : une demande de rescrit mécénat est en préparation. Aucun reçu fiscal ni avantage fiscal n’est garanti, en France comme à l’étranger.',
        en: 'Not at this stage: a request for a tax-deductibility ruling is being prepared. No tax receipt or tax benefit can be promised, in France or abroad. A3PC is not a US 501(c)(3) organisation.',
      },
    },
  ],

  final: {
    titre: { fr: 'Ils ont vécu, aimé, travaillé ici. Aidez-nous à ne pas les oublier.', en: 'They lived, loved and worked here, four centuries ago. Help us give them back their names.' },
    texte: { fr: 'Un don, un ordinateur, un abonnement, une heure de relecture : tout compte.', en: 'A gift, a computer, a subscription, an hour of proofreading: it all counts. You are welcome to write to us in English.' },
    sujet: 'Nomina Memoria Chaumeré / Support Chaumeré',
  },

  // Liens du pied de page vers le site de l'association.
  liens: [
    { href: 'https://a3pc.fr/', fr: 'a3pc.fr', en: 'a3pc.fr' },
    { href: 'https://a3pc.fr/archives/', fr: 'les archives', en: 'the archives' },
    { href: 'https://a3pc.fr/histoire/', fr: 'l’histoire', en: 'the history' },
  ],
};
