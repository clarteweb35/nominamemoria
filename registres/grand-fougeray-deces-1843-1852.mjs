// Releve de la table decennale 1843-1852 de Grand-Fougeray (type 'deces') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
export default {
  slug: 'grand-fougeray-deces-1843-1852',
  type: 'deces',
  ordre: 1.17,
  commune: 'Grand-Fougeray',
  annee: '1843-1852',
  nbImages: 30,
  premiereVue: 45,
  cote: '10 NUM 35124/655',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366497&idfic=458328&ref=366497&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les décès de 1843 à 1852', en: 'Grand-Fougeray: deaths from 1843 to 1852' },
  resume: { fr: '1 375 décès relevés dans la table décennale, avec les noms, les dates et les images.', en: '1,375 deaths listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Décès 1843-1852 à Grand-Fougeray : 1 375 noms | Nomina Memoria', en: 'Grand-Fougeray deaths 1843-1852: 1,375 names | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1843-1852 : 1 375 noms, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1843-1852: 1,375 names, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Les décès de 1843 à 1852 dans la table décennale de Fougeray, lettre par lettre : 1 375 personnes, du nouveau-né sans prénom au vieillard.', en: 'The deaths of 1843 to 1852 in the ten-year index of Fougeray, letter by letter: 1,375 people, from the unnamed newborn to the very old.' },
    { fr: 'La table ne donne ni l’âge, ni les parents, ni la cause. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.', en: 'The index gives neither age, parents nor cause. It gives the exact date: with it you can open that year’s register and find the full record.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 375 décès en dix ans, soit environ 138 par an. Par année : 120 en 1843, 101 en 1844, 168 en 1845, 131 en 1846, 116 en 1847, 135 en 1848, 148 en 1849, 117 en 1850, 154 en 1851, 185 en 1852.', en: '1,375 deaths in ten years, about 138 a year. By year: 120 in 1843, 101 in 1844, 168 in 1845, 131 in 1846, 116 in 1847, 135 in 1848, 148 in 1849, 117 in 1850, 154 in 1851, 185 in 1852.' },
        { fr: 'L’année la plus calme est 1844 (101), la plus chargée 1852 (185).', en: 'The quietest year was 1844 (101), the busiest 1852 (185).' },
        { fr: 'Les mois les plus chargés : mars (141), octobre (135), janvier (129) ; les plus calmes : juillet (75), mai (90). La répartition par mois reste indicative : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement.', en: 'Busiest months: March (141), October (135), January (129); quietest: July (75), May (90). The monthly split is only indicative: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read.' },
      ],
    },
    {
      titre: { fr: 'Naissances et décès', en: 'Births and deaths' },
      points: [
        { fr: 'La même table compte <a href="../grand-fougeray-naissances-1843-1852/">1 703 naissances</a> pour 1 375 décès : un excédent de 328 en dix ans.', en: 'The same index has <a href="../grand-fougeray-naissances-1843-1852/">1,703 births</a> for 1,375 deaths: a surplus of 328 over ten years.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '462 noms de famille (les orthographes différentes sont comptées à part), dont 229 ne paraissent qu’une fois.', en: '462 surnames (different spellings are counted separately), 229 of them appearing only once.' },
        { fr: 'Les plus fréquents : Briand (25), Hamon (25), Guérin (23), Aubry (20), Lefeuvre (20), Gicquel (18).', en: 'Most frequent: Briand (25), Hamon (25), Guérin (23), Aubry (20), Lefeuvre (20), Gicquel (18).' },
        { fr: 'Premiers prénoms les plus portés : Jean (109), Pierre (108), François (94), Marie (93), Julien (83).', en: 'Most common first names: Jean (109), Pierre (108), François (94), Marie (93), Julien (83).' },
        { fr: '63 décès sont inscrits « Anonyme » (ou « An. ») : le plus souvent des enfants morts avant d’avoir reçu un prénom.', en: '63 deaths are entered as “Anonyme” (or “An.”): most likely children who died before being given a first name.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Les mois « 7bre » (septembre) et « Xbre » (décembre) se ressemblent à la main : ils n’ont pas été contrôlés une seconde fois sur les images pour cette table, pas plus que « 8bre » et « 9bre ». Seul un contrôle ciblé a été fait sur les images (lignes dont la date semblait déplacée) : il n’a trouvé aucune confusion entre « 7bre » et « Xbre », mais il n’est pas exhaustif. Méfiance sur septembre, octobre, novembre et décembre.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. The months “7bre” (September) and “Xbre” (December) look alike in handwriting: for this index they were not checked a second time against the images, nor were “8bre” and “9bre”. Only a targeted check was made against the images (lines whose date looked out of place): it found no confusion between “7bre” and “Xbre”, but it is not exhaustive. Be wary of September, October, November and December.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Dans chaque lettre, les lignes suivent l’ordre des dates ; quand une ligne sort de cet ordre, la colonne des notes le dit : le mois ou l’année lus sont alors à vérifier sur l’image.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Within each letter the lines follow date order; where a line breaks that order, the notes column says so, and the month or year read should be checked against the image.' },
        { fr: '42 ligne(s) portent une note (lecture douteuse, date hors ordre, ligne annulée ou surchargée) ; elles sont signalées dans la colonne des notes.', en: '42 line(s) carry a note (doubtful reading, date out of order, cancelled or overwritten line); they are flagged in the notes column.' },
        { fr: 'Quatre lignes ne sont pas reprises dans la liste : Amossé René (vue 45, deux dates contradictoires), Garçon Louis (vue 57, date illisible), Houis (vue 58, prénom et date illisibles) et une ligne annulée au nom de Normand (vue 64). Elles restent visibles sur les images.', en: 'Four lines are left out of the list: Amossé René (page 45, two contradictory dates), Garçon Louis (page 57, illegible date), Houis (page 58, illegible first name and date) and a cancelled line under the name Normand (page 64). They remain visible on the images.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque défunt, la date permet de retrouver l’acte de décès : âge, profession, conjoint, parents. Un même nom ne prouve pas une parenté.', en: 'For each person, the date leads to the death record: age, trade, spouse, parents. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-naissances-1843-1852/">les naissances</a> et <a href="../grand-fougeray-mariages-table-1843-1852/">les mariages</a> de la même table, puis <a href="../grand-fougeray-deces-1853-1863/">les décès de 1853-1863</a>.', en: 'See also <a href="../grand-fougeray-naissances-1843-1852/">the births</a> and <a href="../grand-fougeray-mariages-table-1843-1852/">the marriages</a> of the same index, then <a href="../grand-fougeray-deces-1853-1863/">the deaths of 1853-1863</a>.' },
      ],
    },
  ],
};
