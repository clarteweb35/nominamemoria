// Actes de mariage de 1919 de La Noe-Blanche (type 'couples') ; les lignes sont dans le .tsv de meme nom.
export default {
  slug: 'noe-blanche-mariages-1919',
  type: 'couples',
  ordre: 3.25,
  commune: 'La Noë-Blanche',
  annee: '1919',
  nbImages: 13,
  premiereVue: 1,
  cote: '10 NUM 35202/208',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_734231&idfic=1518848&ref=734231&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  nature: { fr: 'registre des actes de', en: 'civil register of' },
  titreImages: { fr: 'Le registre complet, 13 images', en: 'The whole register, 13 images' },
  titre: { fr: 'La Noë-Blanche : les mariages de 1919', en: 'La Noë-Blanche: marriages of 1919' },
  resume: {
    fr: 'Les 20 mariages célébrés en 1919, avec la date et les images du registre.',
    en: 'The 20 marriages of 1919, with dates and register images.',
  },
  seo: {
    titre: { fr: 'Mariages 1919 à La Noë-Blanche | Nomina Memoria', en: 'La Noë-Blanche marriages 1919 | Nomina Memoria' },
    description: {
      fr: 'Les 20 actes de mariage de 1919 à La Noë-Blanche (Ille-et-Vilaine) : époux, dates et images du registre. Gratuit.',
      en: 'The 20 marriage records of 1919 in La Noë-Blanche, Brittany: couples, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Le premier registre de mariages de l’après-guerre à La Noë-Blanche compte vingt actes, du 23 février au 27 novembre 1919. La table alphabétique dressée par le maire en donne la liste.',
      en: 'The first post-war marriage register of La Noë-Blanche holds twenty records, from 23 February to 27 November 1919. The alphabetical index drawn up by the mayor lists them.',
    },
    {
      fr: 'Chaque acte donne l’âge ou la date de naissance des époux, leurs parents (avec la mention « décédé » quand c’est le cas) et quatre témoins.',
      en: 'Each record gives the spouses’ birth date or age, their parents (marked “deceased” where relevant) and four witnesses.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Vue d’ensemble', en: 'At a glance' },
      points: [
        { fr: 'Vingt mariages, comme l’indique la clôture du registre signée du maire Hervault le 31 décembre 1919. Les actes sont reçus par le maire Jean Leray ou par l’adjoint Jean Migot.', en: 'Twenty marriages, as stated in the closing note signed by mayor Hervault on 31 December 1919. The records are taken by mayor Jean Leray or by his deputy Jean Migot.' },
        { fr: 'Mois les plus chargés : octobre (4 mariages), mai, juillet et novembre (3 chacun). Aucun mariage en janvier, mars ni décembre.', en: 'Busiest months: October (4 marriages), then May, July and November (3 each). None in January, March or December.' },
        { fr: 'Six actes concernent un veuf ou une veuve (sept personnes) : un effet visible de la guerre dans l’un d’eux, où la mariée est la veuve d’un soldat « mort pour la France » en 1918, et dans un autre, où le marié est mobilisé au 26e régiment de dragons.', en: 'Six records involve a widower or widow (seven people): the war shows in two of them, one where the bride is the widow of a soldier who “died for France” in 1918, and one where the groom is mobilised in the 26th Dragoons.' },
        { fr: 'Un seul acte mentionne un contrat de mariage, passé devant un notaire de Bain-de-Bretagne (acte n° 9).', en: 'Only one record mentions a marriage contract, drawn up by a notary of Bain-de-Bretagne (record no. 9).' },
      ],
    },
    {
      titre: { fr: 'Contrôles et limites', en: 'Checks and limits' },
      points: [
        { fr: 'Les vingt actes correspondent au nombre indiqué à la clôture et à la table alphabétique de la dernière image ; les noms de la table confirment l’écriture des noms.', en: 'The twenty records match the number in the closing note and in the alphabetical index on the last image; the index confirms the spelling of the surnames.' },
        { fr: 'La lecture n’est pas relue par une seconde personne. Quelques noms de grands-parents et de témoins sont incertains (Delagrée, Tessier, Riallan, Chalmel, Dutemple). Une date de décès est corrigée par le sens (acte n° 20).', en: 'The reading has not been proofread by a second person. A few surnames of parents and witnesses are uncertain (Delagrée, Tessier, Riallan, Chalmel, Dutemple). One death date is corrected from context (record no. 20).' },
        { fr: 'Les images donnent le texte complet des actes, avec parents et témoins : seuls les époux et la date sont repris dans la liste.', en: 'The images give the full records, with parents and witnesses: only the spouses and the date are listed.' },
      ],
    },
  ],
};
