// Releve de la table decennale 1873-1882 de Grand-Fougeray (type 'naissances') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
export default {
  slug: 'grand-fougeray-naissances-1873-1882',
  type: 'naissances',
  ordre: 1.18,
  commune: 'Grand-Fougeray',
  annee: '1873-1882',
  nbImages: 36,
  cote: '10 NUM 35124/658',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366500&idfic=458331&ref=366500&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les naissances de 1873 à 1882', en: 'Grand-Fougeray: births from 1873 to 1882' },
  resume: { fr: '1 742 naissances relevés dans la table décennale, avec les noms, les dates et les images.', en: '1,742 births listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Naissances 1873-1882 à Grand-Fougeray : 1 742 noms | Nomina Memoria', en: 'Grand-Fougeray births 1873-1882: 1,742 names | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1873-1882 : 1 742 noms, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1873-1882: 1,742 names, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Tous les dix ans, la mairie dressait la table de ses actes. Celle de Fougeray pour 1873-1882 donne, lettre par lettre, chaque enfant déclaré : 1 742 naissances relevées.', en: 'Every ten years the town hall drew up an index of its records. The one for Fougeray, 1873-1882, lists every registered child, letter by letter: 1,742 births listed here.' },
    { fr: 'La table ne nomme pas les parents. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.', en: 'The index does not name the parents. It gives the exact date: with it you can open that year’s register and find the full record.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 742 naissances en dix ans, soit environ 174 par an. Par année : 169 en 1873, 185 en 1874, 186 en 1875, 203 en 1876, 172 en 1877, 214 en 1878, 206 en 1879, 181 en 1880, 108 en 1881, 118 en 1882.', en: '1,742 births in ten years, about 174 a year. By year: 169 in 1873, 185 in 1874, 186 in 1875, 203 in 1876, 172 in 1877, 214 in 1878, 206 in 1879, 181 in 1880, 108 in 1881, 118 in 1882.' },
        { fr: 'L’année la plus calme est 1881 (108), la plus chargée 1878 (214).', en: 'The quietest year was 1881 (108), the busiest 1878 (214).' },
        { fr: 'Les mois les plus chargés : mai (175), mars (166), juillet (161) ; les plus calmes : novembre (119), septembre (123). La répartition par mois reste indicative : les mois abrégés « 7bre », « 8bre », « 9bre » et « Xbre » se lisent difficilement.', en: 'Busiest months: May (175), March (166), July (161); quietest: November (119), September (123). The monthly split is only indicative: the abbreviated months “7bre”, “8bre”, “9bre” and “Xbre” are hard to read.' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '412 noms de famille (les orthographes différentes sont comptées à part), dont 129 ne paraissent qu’une fois.', en: '412 surnames (different spellings are counted separately), 129 of them appearing only once.' },
        { fr: 'Les plus fréquents : David (34), Guérin (34), Lefeuvre (28), Aubry (23), Letort (22), Ferré (21).', en: 'Most frequent: David (34), Guérin (34), Lefeuvre (28), Aubry (23), Letort (22), Ferré (21).' },
        { fr: '918 enfants sur 1 742 (53 %) portent « Marie » parmi leurs prénoms, garçons compris.', en: '918 children out of 1,742 (53%) carry “Marie” among their first names, boys included.' },
        { fr: 'Premiers prénoms les plus portés : Marie (208), Anne (179), Jean (178), Pierre (157), François (154).', en: 'Most common first names: Marie (208), Anne (179), Jean (178), Pierre (157), François (154).' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Les mois « 7bre » (septembre) et « Xbre » (décembre) se ressemblent à la main : ils n’ont pas été contrôlés une seconde fois sur les images pour cette table, pas plus que « 8bre » et « 9bre ». Seul un sondage a été fait sur les images (12 lignes en septembre et décembre) : il n’a trouvé aucune confusion entre « 7bre » et « Xbre » (écrit « Hbre » dans cette table), mais il n’est pas exhaustif. Méfiance sur septembre, octobre, novembre et décembre.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. The months “7bre” (September) and “Xbre” (December) look alike in handwriting: for this index they were not checked a second time against the images, nor were “8bre” and “9bre”. Only a spot check was made against the images (12 lines in September and December): it found no confusion between “7bre” and “Xbre” (written “Hbre” in this index), but it is not exhaustive. Be wary of September, October, November and December.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Pour 1873-1882, le greffier a classé les lignes par année puis à peu près par ordre alphabétique : l’ordre des mois n’aide donc pas à contrôler une lecture.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. For 1873-1882 the clerk grouped the lines by year and then roughly alphabetically: the order of the months therefore does not help to check a reading.' },
        { fr: '6 ligne(s) portent une note (lecture douteuse, date hors ordre, ligne annulée ou surchargée) ; elles sont signalées dans la colonne des notes.', en: '6 line(s) carry a note (doubtful reading, date out of order, cancelled or overwritten line); they are flagged in the notes column.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque enfant, la date permet de retrouver l’acte de naissance, avec les parents, leur âge, leur métier et le village. Un même nom ne prouve pas une parenté.', en: 'For each child, the date leads to the birth record, with the parents, their age, trade and village. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-mariages-table-1873-1882/">les mariages</a> et <a href="../grand-fougeray-deces-1873-1882/">les décès</a> de la même table, puis <a href="../grand-fougeray-naissances/">les naissances de 1863-1872</a>.', en: 'See also <a href="../grand-fougeray-mariages-table-1873-1882/">the marriages</a> and <a href="../grand-fougeray-deces-1873-1882/">the deaths</a> of the same index, then <a href="../grand-fougeray-naissances/">the births of 1863-1872</a>.' },
      ],
    },
  ],
};
