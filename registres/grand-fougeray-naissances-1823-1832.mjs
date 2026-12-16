// Releve de la table decennale 1823-1832 de Grand-Fougeray (type 'naissances') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 16/12/2026.
export default {
  slug: 'grand-fougeray-naissances-1823-1832',
  type: 'naissances',
  ordre: 1.12,
  commune: 'Grand-Fougeray',
  annee: '1823-1832',
  nbImages: 37,
  cote: '10 NUM 35124/653',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366495&idfic=458326&ref=366495&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les naissances de 1823 à 1832', en: 'Grand-Fougeray: births from 1823 to 1832' },
  resume: { fr: '1 707 naissances relevées dans la table décennale, avec les noms, les dates et les images.', en: '1,707 births listed in the ten-year index, with names, dates and images.' },
  seo: {
    titre: { fr: 'Naissances 1823-1832 à Grand-Fougeray : 1 707 noms | Nomina Memoria', en: 'Grand-Fougeray births 1823-1832: 1,707 names | Nomina Memoria' },
    description: { fr: 'Table décennale de Grand-Fougeray (Ille-et-Vilaine), 1823-1832 : 1 707 noms, dates et images. Gratuit.', en: 'Ten-year index of Grand-Fougeray, Brittany, 1823-1832: 1,707 names, dates and register images. Free.' },
  },
  intro: [
    { fr: 'Tous les dix ans, la mairie dressait la table de ses actes. Celle de Fougeray pour 1823-1832 donne, lettre par lettre, chaque enfant déclaré : 1 707 naissances relevées.', en: 'Every ten years the town hall drew up an index of its records. The one for Fougeray, 1823-1832, lists every registered child, letter by letter: 1,707 births listed here.' },
    { fr: 'La table ne nomme pas les parents. Elle donne la date exacte : avec elle, on ouvre le registre de l’année et l’on trouve l’acte complet.', en: 'The index does not name the parents. It gives the exact date: with it you can open that year’s register and find the full record.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '1 707 naissances en dix ans, soit environ 171 par an. Par année : 165 en 1823, 180 en 1824, 164 en 1825, 184 en 1826, 156 en 1827, 157 en 1828, 185 en 1829, 179 en 1830, 176 en 1831, 161 en 1832.', en: '1,707 births in ten years, about 171 a year. By year: 165 in 1823, 180 in 1824, 164 in 1825, 184 in 1826, 156 in 1827, 157 in 1828, 185 in 1829, 179 in 1830, 176 in 1831, 161 in 1832.' },
        { fr: 'L’année la plus calme est 1827 (156), la plus chargée 1829 (185).', en: 'The quietest year was 1827 (156), the busiest 1829 (185).' },
        { fr: 'Les mois les plus chargés : mars (168), avril (161), février (160) ; les plus calmes : novembre (122), juin (123). La répartition par mois reste indicative : les mois abrégés se lisent difficilement.', en: 'Busiest months: March (168), April (161), February (160); quietest: November (122), June (123). The monthly split is only indicative: the abbreviated months are hard to read.' },
        { fr: 'Le jour le plus chargé : 8 décembre 1827 (5 naissances).', en: 'The busiest day: 8 December 1827 (5 births).' },
      ],
    },
    {
      titre: { fr: 'Noms et prénoms', en: 'Surnames and first names' },
      points: [
        { fr: '421 noms de famille (les orthographes différentes sont comptées à part), dont 148 ne paraissent qu’une fois.', en: '421 surnames (different spellings are counted separately), 148 of them appearing only once.' },
        { fr: 'Les plus fréquents : Hamon (36), Cornu (35), Ferré (24), Letort (24), Ribot (22), Moinaud (21).', en: 'Most frequent: Hamon (36), Cornu (35), Ferré (24), Letort (24), Ribot (22), Moinaud (21).' },
        { fr: '295 enfants sur 1 707 (17 %) portent « Marie » parmi leurs prénoms, garçons compris. Cette table donne souvent un seul prénom.', en: '295 children out of 1,707 (17%) carry “Marie” among their first names, boys included. This index often gives a single first name.' },
        { fr: 'Premiers prénoms les plus portés : Jean (155), Pierre (145), Marie (136), Jeanne (132), Julien (125).', en: 'Most common first names: Jean (155), Pierre (145), Marie (136), Jeanne (132), Julien (125).' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'La lecture n’est pas relue par une seconde personne. Chaque vue compte en général 48 lignes. Toutes les dates en « 7bre » (septembre) ont été revérifiées sur les images, car « 7bre » et « Xbre » (décembre) se confondent facilement ; « 8bre » et « 9bre » n’ont pas été contrôlés une seconde fois.', en: 'No second person has proofread this reading. Each page generally holds 48 lines. Every date read as “7bre” (September) was checked again on the images, because “7bre” and “Xbre” (December) are easily confused; “8bre” and “9bre” were not checked a second time.' },
        { fr: 'Dans cette table, l’année n’est écrite que lorsqu’elle change ; elle est reportée sur les lignes suivantes. Quand l’ordre des lignes rend une année douteuse, la colonne des notes le dit.', en: 'In this index the year is written only when it changes, and is carried over to the following lines. Where the order of the lines makes a year doubtful, the notes column says so.' },
        { fr: 'Une ligne de la vue 1 (Argand, Marie-Julienne-Françoise) n’a pas de date dans la table : elle n’est pas reprise dans la liste, mais reste visible sur l’image. Une ligne paraît répétée (Hamon Anne, 22 décembre 1825).', en: 'One line on page 1 (Argand, Marie-Julienne-Françoise) has no date in the index: it is left out of the list but can be seen on the image. One line seems to be repeated (Hamon Anne, 22 December 1825).' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Pour chaque enfant, la date permet de retrouver l’acte de naissance, avec les parents, leur âge, leur métier et le village. Un même nom ne prouve pas une parenté.', en: 'For each child, the date leads to the birth record, with the parents, their age, trade and village. A shared surname does not prove kinship.' },
        { fr: 'Voir aussi <a href="../grand-fougeray-mariages-table-1823-1832/">les mariages</a> et <a href="../grand-fougeray-deces-1823-1832/">les décès</a> de la même table, puis <a href="../grand-fougeray-naissances-1853-1863/">les naissances de 1853-1863</a>.', en: 'See also <a href="../grand-fougeray-mariages-table-1823-1832/">the marriages</a> and <a href="../grand-fougeray-deces-1823-1832/">the deaths</a> of the same index, then <a href="../grand-fougeray-naissances-1853-1863/">the births of 1853-1863</a>.' },
      ],
    },
  ],
};
