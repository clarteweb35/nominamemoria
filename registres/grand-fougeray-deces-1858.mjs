// Registre des actes de deces de 1858 de Grand-Fougeray (type 'deces') ; les lignes sont dans le .tsv de meme nom
// (source unique), les images dans images/<slug>/. Chiffres de l'analyse calcules sur le .tsv le 17/12/2026.
export default {
  slug: 'grand-fougeray-deces-1858',
  type: 'deces',
  ordre: 1.21,
  commune: 'Grand-Fougeray',
  annee: '1858',
  nbImages: 22,
  premiereVue: 1,
  cote: '10 NUM 35124/392',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366234&idfic=458065&ref=366234&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  nature: { fr: 'registre des actes de', en: 'civil register of' },
  titreImages: { fr: 'Le registre complet, 22 images', en: 'The whole register, 22 images' },
  titre: { fr: 'Grand-Fougeray : les décès de 1858', en: 'Grand-Fougeray: deaths of 1858' },
  resume: { fr: 'Les 107 actes de décès de 1858, avec l’âge, les parents, le hameau et les images du registre.', en: 'The 107 death records of 1858, with age, parents, hamlet and register images.' },
  seo: {
    titre: { fr: 'Décès 1858 à Grand-Fougeray : 107 actes | Nomina Memoria', en: 'Grand-Fougeray deaths 1858: 107 records | Nomina Memoria' },
    description: { fr: 'Les 107 actes de décès de 1858 à Grand-Fougeray (Ille-et-Vilaine) : âge, parents, hameau et images du registre. Gratuit.', en: 'The 107 death records of 1858 in Grand-Fougeray, Brittany: age, parents, hamlet and register images. Free.' },
  },
  intro: [
    { fr: 'Le registre de 1858 contient 107 actes de décès, lus ici un par un dans leur ordre. Contrairement à la table décennale, il donne l’âge, la profession, les parents, le hameau et souvent le nom du conjoint.', en: 'The 1858 register holds 107 death records, read here one by one in order. Unlike the ten-year index, it gives age, trade, parents, hamlet and often the spouse’s name.' },
    { fr: 'Chaque acte est rédigé en pleine page, à la main, par le maire Louis-Simon Marion. La table alphabétique est en fin de registre.', en: 'Each record is written out in full by hand by the mayor, Louis-Simon Marion. The alphabetical index closes the register.' },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: '107 actes en 1858, dont 4 présentations d’enfants sans vie et 2 décès survenus en 1855 à l’armée d’Orient et inscrits en 1858 sur déclaration des services militaires.', en: '107 records in 1858, including 4 presentations of stillborn children and 2 deaths that occurred in 1855 with the army in the East, entered in 1858 on a declaration from the military services.' },
        { fr: 'Les mois les plus chargés : février (13), octobre (13), mars (12) ; les plus calmes : mai (4), septembre (4) (sur 105 décès de 1858).', en: 'Busiest months: February (13), October (13), March (12); quietest: May (4), September (4) (out of 105 deaths in 1858).' },
        { fr: 'Environ 28 défunts ont moins de 15 ans, dont 21 moins d’un an.', en: 'About 28 of the deceased are under 15, 21 of them under one year old.' },
      ],
    },
    {
      titre: { fr: 'Les hameaux', en: 'The hamlets' },
      points: [
        { fr: 'Le registre note le lieu du décès : la plupart des gens meurent dans leur hameau, parfois chez un voisin ou à l’hôtel. Les noms des hameaux sont lus à la main et plusieurs restent à vérifier.', en: 'The register states the place of death: most people die in their own hamlet, sometimes at a neighbour’s or at an inn. Hamlet names are read from the handwriting and several remain to be checked.' },
      ],
    },
    {
      titre: { fr: 'Points à vérifier et limites', en: 'To be checked, and limits' },
      points: [
        { fr: 'Cette lecture n’est pas relue par une seconde personne. Les pages ont été lues à taille réduite : les âges, les prénoms des parents et les noms de hameaux suivis d’un point d’interrogation entre crochets sont à vérifier sur l’image.', en: 'No second person has proofread this reading. The pages were read at reduced size: ages, parents’ first names and hamlet names followed by a question mark in square brackets should be checked against the image.' },
        { fr: 'La date retenue est celle du décès, déduite de l’heure et du jour indiqués dans l’acte (« ce jour » ou « hier »). La date de l’acte figure dans la colonne des notes.', en: 'The date given is that of the death, worked out from the hour and day stated in the record (“this day” or “yesterday”). The date of the record itself is in the notes column.' },
        { fr: 'Les deux militaires morts en 1855 ont leur date de décès réelle ; l’acte a été inscrit en 1858.', en: 'The two soldiers who died in 1855 carry their real date of death; the record was entered in 1858.' },
      ],
    },
    {
      titre: { fr: 'Pistes et précautions', en: 'Next steps and caution' },
      points: [
        { fr: 'Les mêmes décès figurent dans <a href="../grand-fougeray-deces-1853-1863/">la table décennale 1853-1863</a>, qui ne donne que le nom et la date. Un même nom ne prouve pas une parenté.', en: 'The same deaths appear in <a href="../grand-fougeray-deces-1853-1863/">the 1853-1863 ten-year index</a>, which gives only name and date. A shared surname does not prove kinship.' },
      ],
    },
  ],
};
