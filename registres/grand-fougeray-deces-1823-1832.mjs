// Releve de la table decennale 1823-1832 de Grand-Fougeray (type 'deces') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 16/12/2026.
export default {
  slug: 'grand-fougeray-deces-1823-1832',
  type: 'deces',
  ordre: 1.14,
  commune: 'Grand-Fougeray',
  annee: '1823-1832',
  nbImages: 32,
  premiereVue: 45,
  cote: '10 NUM 35124/653',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366495&idfic=458326&ref=366495&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les décès de 1823 à 1832', en: 'Grand-Fougeray: deaths from 1823 to 1832' },
  resume: { fr: '1 502 décès relevés dans la table décennale, avec les noms, les dates et les images.', en: '1,502 deaths listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Décès 1823-1832 à Grand-Fougeray : 1 502 noms | Nomina Memoria', en: 'Grand-Fougeray deaths 1823-1832: 1,502 names | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1823-1832 : 1 502 noms, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1823-1832: 1,502 names, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Les décès de 1823 à 1832 dans la table décennale de Fougeray, lettre par lettre : 1 502 personnes, du nouveau-né sans prénom au vieillard.', en: 'The deaths of 1823 to 1832 in the ten-year index of Fougeray, letter by letter: 1,502 people, from the unnamed newborn to the very old.' },
    { fr: 'La table ne donne ni l’âge, ni les parents, ni la cause. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.', en: 'The index gives neither age, parents nor cause. It gives the exact date: with it you can open that year’s register and find the full record.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 502 décès en dix ans, soit environ 150 par an. Par année : 114 en 1823, 146 en 1824, 154 en 1825, 150 en 1826, 155 en 1827, 199 en 1828, 157 en 1829, 157 en 1830, 132 en 1831, 138 en 1832.', en: '1,502 deaths in ten years, about 150 a year. By year: 114 in 1823, 146 in 1824, 154 in 1825, 150 in 1826, 155 in 1827, 199 in 1828, 157 in 1829, 157 in 1830, 132 in 1831, 138 in 1832.' },
        { fr: 'L’année la plus calme est 1823 (114), la plus chargée 1828 (199). La table ne dit pas pourquoi.', en: 'The quietest year was 1823 (114), the busiest 1828 (199). The index does not say why.' },
        { fr: 'Les mois les plus chargés : février (146), mai (144), janvier et décembre (142) ; les plus calmes : juin et juillet (95). La répartition par mois reste indicative : les mois abrégés se lisent difficilement.', en: 'Busiest months: February (146), May (144), January and December (142); quietest: June and July (95). The monthly split is only indicative: the abbreviated months are hard to read.' },
      ],
    },
    {
      titre: { fr: 'Naissances et décès', en: 'Births and deaths' },
      points: [
        { fr: 'La même table compte <a href="../grand-fougeray-naissances-1823-1832/">1 707 naissances</a> pour 1 502 décès : un excédent de 205 en dix ans.', en: 'The same index has <a href="../grand-fougeray-naissances-1823-1832/">1,707 births</a> for 1,502 deaths: a surplus of 205 over ten years.' },
        { fr: 'Année par année (naissances / décès) : 1823 165/114, 1824 180/146, 1825 164/154, 1826 184/150, 1827 156/155, 1828 157/199, 1829 185/157, 1830 179/157, 1831 176/132, 1832 161/138.', en: 'Year by year (births / deaths): 1823 165/114, 1824 180/146, 1825 164/154, 1826 184/150, 1827 156/155, 1828 157/199, 1829 185/157, 1830 179/157, 1831 176/132, 1832 161/138.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '471 noms de famille. Les plus fréquents : Ribot (29), Ferré (27), Hamon (24), Moinaud (24), Guiheux (21), Cornu (19).', en: '471 surnames. Most frequent: Ribot (29), Ferré (27), Hamon (24), Moinaud (24), Guiheux (21), Cornu (19).' },
        { fr: 'Premiers prénoms les plus portés : Pierre (124), Jean (110), Julien (106), Marie (102), François (90).', en: 'Most common first names: Pierre (124), Jean (110), Julien (106), Marie (102), François (90).' },
        { fr: '42 décès sont inscrits « Anonyme » : le plus souvent des enfants morts avant d’avoir reçu un prénom. Pour 23 autres, le greffier n’a écrit aucun prénom.', en: '42 deaths are entered as “Anonyme”: most likely children who died before being given a first name. For 23 others, the clerk wrote no first name.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Toutes les dates en « 7bre » (septembre) ont été revérifiées sur les images, car « 7bre » et « Xbre » (décembre) se confondent facilement ; « 8bre » et « 9bre » n’ont pas été contrôlés une seconde fois.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. Every date read as “7bre” (September) was checked again on the images, because “7bre” and “Xbre” (December) are easily confused; “8bre” and “9bre” were not checked a second time.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Quand l’ordre des lignes rend une année douteuse, la colonne des notes le dit.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Where the order of the lines makes a year doubtful, the notes column says so.' },
        { fr: 'Deux dates portées « 29 février 1823 », qui n’existe pas, sont ramenées au 28 et signalées (Glotin Gillette et Jean). Une ligne paraît répétée (Gandebeuf « Anonyme », 10 mai 1830).', en: 'Two entries dated 29 February 1823, a day that did not exist, are moved to the 28th and flagged (Glotin Gillette and Jean). One line seems to be repeated (Gandebeuf “Anonyme”, 10 May 1830).' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque défunt, la date permet de retrouver l’acte de décès : âge, profession, conjoint, parents. Un même nom ne prouve pas une parenté.', en: 'For each person, the date leads to the death record: age, trade, spouse, parents. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1823-1832/">les naissances</a> et <a href="../grand-fougeray-mariages-table-1823-1832/">les mariages</a> de la même table, puis <a href="../grand-fougeray-deces-1853-1863/">les décès de 1853-1863</a>.', en: 'See also <a href="../grand-fougeray-naissances-1823-1832/">the births</a> and <a href="../grand-fougeray-mariages-table-1823-1832/">the marriages</a> of the same index, then <a href="../grand-fougeray-deces-1853-1863/">the deaths of 1853-1863</a>.' },
      ],
    },
  ],
};
