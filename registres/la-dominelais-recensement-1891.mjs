// Recensement de 1891 de La Dominelais (type 'recensement') ; les personnes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 08/12/2026.
export default {
  slug: 'la-dominelais-recensement-1891',
  type: 'recensement',
  ordre: 3,
  commune: 'La Dominelais',
  annee: '1891',
  nbImages: 58,
  cote: '11 NUM 35098/12 (6 M 9812)',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_542782&idfic=701723&ref=542782&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'La Dominelais en 1891 : tous les habitants', en: 'La Dominelais in 1891: every inhabitant' },
  resume: {
    fr: 'Les 1 590 habitants du recensement, maison par maison, avec âges, métiers et images.',
    en: 'The 1,590 inhabitants listed in the census, house by house, with ages, trades and images.',
  },
  seo: {
    titre: { fr: 'Recensement 1891 de La Dominelais : 1 590 habitants | Nomina Memoria', en: 'La Dominelais 1891 census: 1,590 people | Nomina Memoria' },
    description: {
      fr: 'Recensement de 1891 de La Dominelais (Ille-et-Vilaine) : 1 590 habitants par hameau et par foyer, avec les images. Gratuit.',
      en: '1891 census of La Dominelais, Brittany: 1,590 inhabitants by hamlet and household, with register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Au printemps 1891, la commune compte ses habitants, hameau par hameau et porte après porte. La liste donne pour chacun le nom, le prénom, l’âge, le métier et la place dans le foyer.',
      en: 'In spring 1891 the parish counted its people, hamlet by hamlet and door by door. The list gives each person’s surname, first name, age, trade and place in the household.',
    },
    {
      fr: 'Les épouses y sont inscrites sous leur nom de naissance : c’est une aide précieuse pour remonter les familles.',
      en: 'Wives are listed under their maiden names, which is a great help in tracing families back.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 590 habitants inscrits, dans 353 maisons et 355 ménages. La récapitulation signée par le maire le 3 mai 1891 ajoute 9 personnes comptées à part, soit 1 599.', en: '1,590 people listed, in 353 houses and 355 households. The summary signed by the mayor on 3 May 1891 adds 9 people counted separately, 1,599 in all.' },
        { fr: 'Le bourg ne réunit que 153 habitants : plus de neuf personnes sur dix vivent dans les villages et les fermes. Les plus peuplés sont la Dévalériais et la Minière (89 chacun), la Bonnais (80), la Roulais et la Mingais (77).', en: 'The village centre holds only 153 people: more than nine in ten live in hamlets and farms. The largest are la Dévalériais and la Minière (89 each), la Bonnais (80), la Roulais and la Mingais (77).' },
        { fr: '540 enfants de moins de 15 ans (un tiers des habitants), 151 personnes de 60 ans et plus, 7 de 80 ans et plus. Le plus âgé a 85 ans, le plus jeune 4 jours.', en: '540 children under 15 (a third of the population), 151 people aged 60 or over, 7 aged 80 or over. The oldest is 85, the youngest 4 days old.' },
        { fr: 'Un foyer compte en moyenne quatre à cinq personnes ; le plus grand en réunit onze, et 29 personnes vivent seules.', en: 'A household has four to five people on average; the largest has eleven, and 29 people live alone.' },
      ],
    },
    {
      titre: { fr: 'Métiers', en: 'Trades' },
      points: [
        { fr: 'La terre domine : 289 personnes sont dites cultivateurs ou cultivatrices, 48 journaliers ou journalières. La colonne reste souvent vide pour les femmes et les enfants, qui travaillaient pourtant.', en: 'Farming dominates: 289 people are described as farmers and 48 as day labourers. The column is often left blank for wives and children, who worked all the same.' },
        { fr: '116 domestiques vivent chez leurs employeurs.', en: '116 servants live with their employers.' },
        { fr: 'On trouve aussi 15 aubergistes, 6 maréchaux, 6 tailleuses, 5 charpentiers, des cordonniers, charrons, tisserands, meuniers, un sabotier, un recteur, un vicaire, un instituteur et des institutrices.', en: 'There are also 15 innkeepers, 6 blacksmiths, 6 seamstresses, 5 carpenters, as well as shoemakers, wheelwrights, weavers, millers, a clog maker, a parish priest, a curate and schoolteachers.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '328 noms de famille (les orthographes différentes sont comptées à part), dont 117 portés par une seule personne.', en: '328 surnames (different spellings are counted separately), 117 of them borne by a single person.' },
        { fr: 'Les plus fréquents : Lefeuvre (37), Roul (32), Tessier (31), Marchand (27), Guiheux (23), Leblais et Bossard (21), David (20).', en: 'Most frequent: Lefeuvre (37), Roul (32), Tessier (31), Marchand (27), Guiheux (23), Leblais and Bossard (21), David (20).' },
        { fr: '« Marie » entre dans le prénom de 404 personnes, hommes compris (Jean-Marie, Pierre-Marie).', en: '“Marie” is part of the first name of 404 people, men included (Jean-Marie, Pierre-Marie).' },
      ],
    },
    {
      titre: { fr: 'Contrôles et limites', en: 'Checks and limits' },
      points: [
        { fr: 'Le compte a été vérifié : le nombre de personnes relevées dans chaque groupe de villages est celui de la récapitulation, jusqu’au total de 1 590. Cela ne garantit pas l’orthographe de chaque nom.', en: 'The count has been checked: the number of people listed in each group of hamlets matches the summary table, up to the total of 1,590. This does not guarantee the spelling of every name.' },
        { fr: 'La lecture n’est pas relue par une seconde personne. Les noms de hameaux sont particulièrement à vérifier ; un point d’interrogation entre crochets signale un doute.', en: 'No second person has proofread this reading. Hamlet names especially need checking; a question mark in square brackets flags a doubt.' },
        { fr: 'Les âges sont ceux déclarés au recenseur : ils peuvent différer d’un an ou plus de ceux que donnent les actes. Un même nom ne prouve pas une parenté.', en: 'Ages are those given to the census taker and may differ by a year or more from the civil records. A shared surname does not prove kinship.' },
      ],
    },
  ],
};
