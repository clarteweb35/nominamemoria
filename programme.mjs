// Reglages du programme Nomina Memoria, communs a tous les villages : a modifier ici uniquement.
// Chaque texte existe en francais (fr) et en anglais (en).

export const PROGRAMME = {
  nom: 'Nomina Memoria',
  // Adresse publique du site, utilisee pour les images de partage (reseaux sociaux).
  // Site affiche par GitHub Pages ; domaine achete chez OVH (declare dans public/CNAME).
  adresse: 'https://nominamemoria.org/',
  accroche: {
    fr: 'Rendre leur nom aux oubliés, un village après l’autre.',
    en: 'Giving four centuries of forgotten people their names back.',
  },
  // Google Tag Manager : charge UNIQUEMENT apres l'accord du visiteur dans le bandeau de cookies (RGPD).
  idGoogleTagManager: 'GTM-P55LC6PV',
  // Qui porte le programme pour l'instant (editeur du site, repris des mentions legales de a3pc.fr).
  // Licence des transcriptions publiees.
  licence: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  porteur: {
    nom: 'A3PC',
    nomComplet: 'Association pour la Promotion du Pays de Chaumeré',
    // Commune du porteur (texte de l'accueil : « association de Chaumeré, France »).
    commune: 'Chaumeré',
    site: 'https://a3pc.fr/',
    siege: "4 allée de l'École, Chaumeré, 35113 Domagné, France",
    rna: 'W351007269',
    // Date de declaration en prefecture (AAAA-MM-JJ) : ecrite en toutes lettres par les pages, et date de fondation pour les moteurs.
    dateDeclaration: '2026-09-27',
    // Assemblee generale constitutive, ou le bureau ci-dessous a ete elu (AAAA-MM-JJ).
    dateAssemblee: '2026-09-27',
    // Traduction du nom complet, pour les lecteurs anglophones.
    nomTraduit: 'Association for the Promotion of the Chaumeré area',
    // Presentation courte (page « Qui sommes-nous ? »), apres « L'A3PC (nom complet) est une ».
    presentation: {
      fr: 'association de bénévoles de Chaumeré, un village de Bretagne. Elle fait vivre le village et a lancé le déchiffrement de ses archives avec l’aide de l’intelligence artificielle.',
      en: 'volunteer-run association in Chaumeré, a village in Brittany, France. It keeps village life going and started deciphering the village archives with the help of artificial intelligence.',
    },
    directeurPublication: { fr: 'Julien GUILLOIS, président de l’A3PC', en: 'Julien GUILLOIS, president of A3PC' },
    // Logo (copie dans images/programme/) et bureau elu a l'assemblee generale constitutive du 27/09/2026 (publie sur a3pc.fr).
    logo: 'images/programme/logo-a3pc.jpg',
    bureau: [
      { nom: 'Julien GUILLOIS', role: { fr: 'Président', en: 'President' } },
      { nom: 'Laëtitia QUEGUINER', role: { fr: 'Trésorière', en: 'Treasurer' } },
      { nom: 'Margarita GUILLOIS', role: { fr: 'Secrétaire', en: 'Secretary' } },
    ],
    pageAssociation: 'https://a3pc.fr/association/',
    // Adresse e-mail ecrite a l'envers (limite les robots qui collectent les adresses).
    courrielInverse: 'moc.liamg@cp3a.tcatnoc',
  },
};

// Langues dont l'accueil affiche l'encart « Adherer et chercher ses ancetres » (decision de Julien, 07/12/2026 :
// francais seulement ; la version anglaise reste centree sur les universites et les mecenes).
export const LANGUES_ENCART_ADHESION = ['fr'];

// Reperes de l'histoire americaine, pour situer l'anciennete des registres (public anglophone, surtout americain).
// Dates historiques etablies. L'accueil affiche ceux qui sont posterieurs au premier registre du village pilote.
export const REPERES = [
  { annee: 1607, fr: 'la fondation de Jamestown', en: 'Jamestown' },
  { annee: 1620, fr: 'le Mayflower', en: 'the Mayflower' },
  { annee: 1636, fr: 'Harvard', en: 'Harvard' },
];

// La methode, la meme dans tous les villages (affichee sur l'accueil et sur chaque page de village).
export const METHODE = [
  {
    titre: { fr: 'Déchiffrer', en: 'Decipher' },
    texte: {
      fr: 'L’IA lit les écritures anciennes, page après page, et les traduit en français d’aujourd’hui. Un travail de fourmi devient enfin possible pour des bénévoles.',
      en: 'AI reads old handwriting page by page and turns it into modern language. A painstaking task finally becomes possible for volunteers.',
    },
  },
  {
    titre: { fr: 'Vérifier', en: 'Verify' },
    texte: {
      fr: 'L’IA se trompe, surtout sur les noms. Chaque acte porte un niveau de confiance et des bénévoles relisent sur l’image d’origine. Ce sont des brouillons : les lecteurs expérimentés sont les bienvenus pour les corriger.',
      en: 'AI makes mistakes, especially with names. Each record carries a confidence level, and volunteers check it against the original image. These are drafts: experienced readers are welcome to correct them.',
    },
  },
  {
    titre: { fr: 'Partager', en: 'Share' },
    texte: {
      fr: 'Tout est publié gratuitement, avec la source exacte. Les outils et les méthodes aussi : d’autres villages peuvent s’en servir.',
      en: 'Everything is published free of charge, with the exact source. So are the tools and methods, so other villages can use them.',
    },
  },
];

// Referencement : titre et description de l'accueil (la description doit tenir en 160 caracteres).
// {village} est remplace par le nom du village pilote.
export const SEO = {
  accueil: {
    titre: {
      fr: 'Nomina Memoria — Registres anciens de village, généalogie et IA',
      en: 'Nomina Memoria — Saving four centuries of European parish registers with AI',
    },
    description: {
      fr: 'Nomina Memoria fait revivre les registres anciens de village : l’IA déchiffre, des bénévoles vérifient, tout est gratuit. Village pilote : {village}.',
      en: 'Four centuries of European parish registers, some older than the Mayflower: AI and volunteers rescue forgotten names. Fund the research. Pilot: {village}.',
    },
  },
};

// Questions frequentes de l'accueil (balises HTML simples permises dans les reponses).
// Elles sont affichees sur la page ET declarees aux moteurs de recherche et aux IA (schema.org FAQPage).
// Fonction du village pilote : aucun nom de village n'est ecrit ici, il vient de son fichier.
const p = PROGRAMME.porteur;
export const FAQ = (pilote) => [
  {
    q: { fr: 'Qu’est-ce que Nomina Memoria ?', en: 'What is Nomina Memoria?' },
    r: {
      fr: 'Nomina Memoria (« les noms, la mémoire », en latin) est un programme qui fait revivre les registres anciens des villages : baptêmes, mariages et sépultures tenus à la plume depuis le XVIᵉ ou le XVIIᵉ siècle. L’intelligence artificielle les déchiffre, des bénévoles les vérifient, et tout est publié gratuitement avec la source exacte.',
      en: 'Nomina Memoria (Latin for “names, memory”) is a programme that brings old village registers back to life: baptisms, weddings and burials kept in quill and ink since the 16th or 17th century. Artificial intelligence deciphers them, volunteers check them, and everything is published free of charge with the exact source.',
    },
  },
  {
    q: { fr: 'Comment l’IA lit-elle l’écriture ancienne, et peut-on lui faire confiance ?', en: 'How does AI read old handwriting, and can it be trusted?' },
    r: {
      fr: 'L’IA lit les pages numérisées une à une et les transcrit en français d’aujourd’hui. Elle se trompe, surtout sur les noms propres : c’est pourquoi chaque acte porte un niveau de confiance et des bénévoles relisent sur l’image d’origine. Nous disons toujours ce qui est certain et ce qui ne l’est pas.',
      en: 'AI reads the digitised pages one by one and transcribes them into modern language. It makes mistakes, especially with proper names: that is why each record carries a confidence level and volunteers check it against the original image. We always say what is certain and what is not.',
    },
  },
  {
    q: { fr: 'L’IA est-elle aussi fiable qu’un généalogiste ou un paléographe ?', en: 'Is AI as reliable as a genealogist or a palaeographer?' },
    r: {
      fr: '<strong>Non, et nous ne le prétendons pas.</strong> Des associations de généalogistes et des paléographes déchiffrent les écritures anciennes à l’œil, avec une rigueur que nous admirons. Nous faisons autre chose : l’IA produit en quelques heures des transcriptions brutes de pages qu’il faudrait des mois pour lire à la main. Elles contiennent des erreurs, surtout sur les noms propres et les dates. C’est pourquoi chaque acte porte un niveau de confiance, et pourquoi il faut toujours revenir à l’image d’origine avant de citer un nom. Nos transcriptions sont un point de départ pour la recherche, pas un document faisant foi. En revanche, l’IA excelle à faire des recoupements : elle rapproche des actes, des familles et des noms d’un registre à l’autre, et fait ressortir des liens qu’on ne verrait pas en lisant page à page. Elle retrace ainsi des lignées familiales entières : naissance, baptême, mariage, enfants, enfants morts en bas âge, décès. Les lecteurs expérimentés sont les bienvenus pour corriger.',
      en: '<strong>No, and we do not claim otherwise.</strong> Genealogy societies and palaeographers read old handwriting by eye, with a rigour we admire. We do something different: AI produces, in a few hours, rough transcriptions of pages that would take months to read by hand. They contain errors, especially in proper names and dates. That is why each record carries a confidence level, and why you should always check the original image before quoting a name. Our transcriptions are a starting point for research, not an authoritative record. Where AI shines is cross-referencing: it connects records, families and names from one register to the next, and brings out links you would not see reading page by page. It can trace whole family lines this way: birth, baptism, marriage, children, children who died young, death. Experienced readers are welcome to correct our work.',
    },
  },
  {
    q: { fr: 'Où trouver les registres paroissiaux de mon village ?', en: 'Where can I find the parish registers of my village?' },
    r: {
      fr: `En France, les registres paroissiaux et d’état civil anciens sont conservés par les services d’archives départementales, et beaucoup sont numérisés et consultables en ligne gratuitement. Pour ${pilote.nom}, ce sont les ${pilote.archives}. ThotSync, l’outil développé par l’${p.nom}, télécharge les archives en ligne d’Ille-et-Vilaine : il est gratuit pour tous les adhérents, il n’est pas nécessaire d’être de ${p.commune}. Attention : il s’appuie sur le site des archives d’Ille-et-Vilaine et ne fonctionne que tant que son interface ne change pas.`,
      en: `In France, old parish and civil registers are kept by the departmental archives, and many are digitised and free to browse online. For ${pilote.nom}, that is the ${pilote.archives}. ThotSync, the tool developed by ${p.nom}, downloads the online archives of Ille-et-Vilaine: it is free for all members, and you do not need to be from ${p.commune}. Note that it relies on the Ille-et-Vilaine archives website and only works as long as its interface does not change.`,
    },
  },
  {
    q: { fr: 'Puis-je retrouver mes ancêtres dans ces archives ?', en: 'Can I find my ancestors in these archives?' },
    r: {
      fr: `Si vos ancêtres viennent d’un village dont nous avons transcrit les registres, oui : pour ${pilote.nom}, la recherche de noms est gratuite en ligne sur le site de l’${pilote.association.sigle} (${pilote.association.site}). Sinon, vous pouvez lancer le programme dans le village de vos ancêtres : il est fait pour être copié.`,
      en: `If your ancestors came from a village whose registers we have transcribed, yes: for ${pilote.nom}, name search is free online on the ${pilote.association.sigle} website (${pilote.association.site}, in French). Otherwise you can start the programme in your ancestors’ village: it is made to be copied.`,
    },
  },
  {
    q: { fr: 'Comment lancer le programme dans mon village ?', en: 'How can I start the programme in my village?' },
    r: {
      fr: `Il faut une association locale (ou quelques habitants prêts à en créer une), des archives consultables en ligne, quelques bénévoles curieux, un ordinateur et un abonnement d’IA. Nous apportons la méthode de lecture et de vérification, les outils, le modèle de site bilingue et le retour d’expérience de ${pilote.nom}. Pour commencer, écrivez à l’${p.nom} depuis le lien « Nous parler de votre village » de nominamemoria.org.`,
      en: `You need a local association (or a few residents ready to start one), archives available online, a few curious volunteers, a computer and an AI subscription. We provide the reading and checking method, the tools, the bilingual website template and the experience of ${pilote.nom}. To get started, write to ${p.nom} through the “Tell us about your village” link on nominamemoria.org.`,
    },
  },
  {
    q: { fr: 'Tout est-il gratuit ?', en: 'Is everything free?' },
    r: {
      fr: 'Oui : les transcriptions, les outils et les méthodes sont publiés gratuitement, avec la source exacte de chaque document. Les dons financent le matériel et les abonnements d’IA des bénévoles.',
      en: 'Yes: transcriptions, tools and methods are published free of charge, with the exact source of each document. Donations pay for the volunteers’ equipment and AI subscriptions.',
    },
  },
  {
    q: { fr: 'Pourquoi un public américain s’intéresserait-il à des registres de villages européens ?', en: 'Why should Americans care about European village registers?' },
    r: {
      fr: 'Parce que beaucoup d’Américains descendent d’Européens dont ces registres sont souvent la seule trace écrite. Les registres paroissiaux des XVIᵉ et XVIIᵉ siècles sont plus anciens que les États-Unis eux-mêmes, et certains plus anciens que le Mayflower : ils racontent les familles d’avant le départ.',
      en: 'Because many Americans descend from Europeans whose only written trace is often in these registers. Parish registers from the 16th and 17th centuries are older than the United States itself, some older than the Mayflower: they tell the story of families before anyone set sail.',
    },
  },
  {
    q: { fr: 'Comment une université ou une fondation peut-elle s’associer au programme ?', en: 'How can a university or a foundation get involved?' },
    r: {
      fr: `En finançant la recherche (abonnements d’IA, matériel, temps de vérification), en proposant des projets d’étudiants, des stages ou une relecture experte, ou en étudiant les données : démographie historique, paléographie assistée par IA, humanités numériques. Écrivez à l’${p.nom} depuis le bouton « Proposer un partenariat » de nominamemoria.org.`,
      en: `By funding the research (AI subscriptions, equipment, time to verify every record), by offering student projects, internships or expert review, or by studying the data: historical demography, AI-assisted palaeography, digital humanities. Write to ${p.nom} through the “Discuss a partnership or a grant” button on nominamemoria.org.`,
    },
  },
  {
    q: { fr: 'Qui est derrière le programme, et où va mon don ?', en: 'Who is behind the programme, and where does my gift go?' },
    r: {
      fr: `Le programme est lancé par l’<strong>${p.nom}</strong> (${p.nomComplet}), association loi 1901 de ${p.commune}, en France (RNA ${p.rna}). Votre don va directement à l’association locale du village que vous choisissez ; sur HelloAsso, vous verrez son nom complet. Le soutien à l’${p.nom} finance d’abord son village, et peut aussi permettre de lire les archives d’autres communes.`,
      en: `The programme was launched by <strong>${p.nom}</strong> (${p.nomComplet}), a French non-profit under the 1901 law based in ${p.commune}, France (RNA ${p.rna}). Your gift goes directly to the local association of the village you choose; on HelloAsso you will see its full name. Support for ${p.nom} funds its own village first, and can also help read the records of other places.`,
    },
  },
  {
    q: { fr: 'Mon don donne-t-il droit à un reçu fiscal ?', en: 'Does my gift entitle me to a tax receipt?' },
    r: {
      fr: 'Pas à ce stade. Une demande de rescrit mécénat est en préparation : aucun reçu fiscal ni avantage fiscal n’est garanti, en France comme à l’étranger.',
      en: `Not at this stage. A request for a tax-deductibility ruling is being prepared with the French tax authorities: no tax receipt or tax benefit can be promised, in France or abroad. ${p.nom} is a French non-profit, not a US 501(c)(3) organisation.`,
    },
  },
];
