// Actes de mariage de 1881 de La Dominelais (type 'couples') ; les lignes sont dans le .tsv de meme nom.
export default {
  slug: 'la-dominelais-mariages-1881',
  type: 'couples',
  ordre: 3.05,
  commune: 'La Dominelais',
  annee: '1881',
  nbImages: 10,
  premiereVue: 1,
  cote: '10 NUM 35098/13',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_485848&idfic=582368&ref=485848&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  nature: { fr: 'registre des actes de', en: 'civil register of' },
  titreImages: { fr: 'Le registre complet, 10 images', en: 'The whole register, 10 images' },
  titre: { fr: 'La Dominelais : les mariages de 1881', en: 'La Dominelais: marriages of 1881' },
  resume: {
    fr: 'Les 7 mariages célébrés en 1881, avec la date et les images du registre.',
    en: 'The 7 marriages of 1881, with dates and register images.',
  },
  seo: {
    titre: { fr: 'Mariages 1881 à La Dominelais | Nomina Memoria', en: 'La Dominelais marriages 1881 | Nomina Memoria' },
    description: {
      fr: 'Les 7 actes de mariage de 1881 à La Dominelais (Ille-et-Vilaine) : époux, dates et images du registre. Gratuit.',
      en: 'The 7 marriage records of 1881 in La Dominelais, Brittany: couples, dates and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'Le registre de 1881 contient sept actes de mariage. La table dressée par le maire en donne la liste.',
      en: 'The 1881 register holds seven marriage records, listed in the index drawn up by the mayor.',
    },
  ],
  analyse: [
    {
      titre: { fr: 'Contrôles et limites', en: 'Checks and limits' },
      points: [
        { fr: 'Les sept actes correspondent au nombre indiqué à la clôture du registre.', en: 'The seven records match the number stated when the register was closed.' },
        { fr: 'La lecture n’est pas relue ; le nom Cuard est incertain.', en: 'The reading has not been proofread; the surname Cuard is uncertain.' },
        { fr: 'Les images donnent le texte complet des actes, avec parents et témoins.', en: 'The images give the full records, with parents and witnesses.' },
      ],
    },
  ],
};
