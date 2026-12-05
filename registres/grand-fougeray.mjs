// Registre publie : mariages de Grand-Fougeray, 1868. Les actes sont dans le fichier .tsv de meme nom (source unique),
// les images du registre dans images/<slug>/ (image-01.webp ...). Pour un autre registre : copier ces fichiers.
// Regle : on publie l'archive (tous les actes, toutes les familles), jamais l'arbre genealogique d'un chercheur.
export default {
  slug: 'grand-fougeray',
  type: 'mariages',
  resume: {
    fr: 'Les 41 mariages de 1868, avec les parents, les témoins, les lieux de naissance et les images du registre.',
    en: 'All 41 marriages of 1868, with parents, witnesses, birthplaces and images of the register.',
  },
  // Carte postale ancienne (collection familiale) : editeur et date non identifies.
  illustration: {
    src: 'donjon.jpg', largeur: 948, hauteur: 606,
    alt: { fr: 'Carte postale ancienne : le donjon du château de Grand-Fougeray au bout d’une allée', en: 'Old postcard: the keep of Grand-Fougeray castle at the end of a driveway' },
    legende: { fr: 'Le donjon du château de Grand-Fougeray, dit tour Duguesclin. Carte postale ancienne.', en: 'The keep of Grand-Fougeray castle, known as the Duguesclin tower. Old postcard.' },
  },
  ordre: 1,
  commune: 'Grand-Fougeray',
  annee: 1868,
  nbImages: 30,
  cote: '10 NUM 35124502',
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: 'https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_366344&idfic=458175&ref=366344&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0',
  titre: { fr: 'Grand-Fougeray : les mariages de 1868', en: 'Grand-Fougeray: the marriages of 1868' },
  seo: {
    titre: { fr: 'Mariages 1868 à Grand-Fougeray : 41 actes et images | Nomina Memoria', en: 'Grand-Fougeray marriages 1868: 41 records and images | Nomina Memoria' },
    description: {
      fr: 'Les 41 mariages de 1868 à Grand-Fougeray (Ille-et-Vilaine) : époux, parents, témoins, lieux de naissance et images du registre. Gratuit.',
      en: 'All 41 marriages of 1868 in Grand-Fougeray, Brittany: couples, parents, witnesses, birthplaces and register images. Free.',
    },
  },
  intro: [
    {
      fr: 'En 1868, quarante et un couples se marient à la mairie de Grand-Fougeray. Chaque acte nomme les époux, leurs parents, vivants ou morts, les lieux de naissance et les témoins : de quoi remonter une génération, parfois deux.',
      en: 'In 1868, forty-one couples married at the town hall of Grand-Fougeray, in Brittany. Each record names the bride and groom, their parents, living or dead, their birthplaces and witnesses: enough to go back one generation, sometimes two.',
    },
    {
      fr: 'Beaucoup viennent d’ailleurs : Derval, Pierric, Sion, Issé, Nort, Messac, Bain ou Mouais. Une famille cherchée ici se retrouve souvent dans la commune d’à côté.',
      en: 'Many came from elsewhere: Derval, Pierric, Sion, Issé, Nort, Messac, Bain or Mouais. A family found here often leads to the next village.',
    },
  ],
  // Analyse du registre : chiffres calcules sur le .tsv le 05/12/2026 (a revoir si les actes sont corriges).
  analyse: [
    {
      "titre": {
        "fr": "Vue d’ensemble",
        "en": "At a glance"
      },
      "points": [
        {
          "fr": "41 mariages du 23 janvier au 12 novembre 1868. Octobre est le mois le plus chargé (10 mariages), août le plus calme (1).",
          "en": "41 marriages from 23 January to 12 November 1868. October was the busiest month (10 weddings), August the quietest (1)."
        },
        {
          "fr": "Âge médian : 32 ans pour les hommes (de 22 à 73 ans), 27 ans pour les femmes (de 19 à 48 ans). Quatre mariées ont moins de 21 ans ; cinq mariés sont veufs.",
          "en": "Median age: 32 for grooms (22 to 73), 27 for brides (19 to 48). Four brides were under 21; five grooms were widowers."
        },
        {
          "fr": "Le deuil est partout : 31 mariés sur 41 ont déjà perdu leur père ou leur mère, et autant de mariées. Onze mariés et onze mariées ont perdu les deux.",
          "en": "Death is everywhere: 31 of the 41 grooms had already lost a father or mother, and so had 31 brides. Eleven grooms and eleven brides had lost both."
        },
        {
          "fr": "Un village de la terre : 27 mariés sont laboureurs, 30 mariées cultivatrices. On trouve aussi des charpentiers, des maçons, un sabotier, un coutelier, des lingères et un capitaine de gendarmerie.",
          "en": "A farming town: 27 grooms were ploughmen and 30 brides farm women. There are also carpenters, masons, a clog maker, a cutler, linen maids and a captain of the gendarmerie."
        }
      ]
    },
    {
      "titre": {
        "fr": "D’où viennent les époux",
        "en": "Where they came from"
      },
      "points": [
        {
          "fr": "18 mariés et 12 mariées sont nés hors de Grand-Fougeray (un lieu-dit cité sans commune est compté comme local).",
          "en": "18 grooms and 12 brides were born outside Grand-Fougeray (a hamlet named without a parish is counted as local)."
        },
        {
          "fr": "Les communes qui reviennent : Derval (4), Sion (3), Pierric, Messac, Nort, Bain et Issé (2 chacune). On vient aussi de Mouais, Massérac, Treffieux, Nozay, Châteaubriant, et de plus loin : la Mayenne, la Haute-Saône.",
          "en": "Recurring parishes: Derval (4), Sion (3), then Pierric, Messac, Nort, Bain and Issé (2 each). Others came from Mouais, Massérac, Treffieux, Nozay, Châteaubriant, and further: Mayenne and Haute-Saône."
        }
      ]
    },
    {
      "titre": {
        "fr": "Liens entre les actes",
        "en": "Links between records"
      },
      "points": [
        {
          "fr": "Actes <a href=\"#acte-2\">2</a> et <a href=\"#acte-3\">3</a> : deux sœurs Jannot se marient le même jour.",
          "en": "Records <a href=\"#acte-2\">2</a> and <a href=\"#acte-3\">3</a>: two Jannot sisters married on the same day."
        },
        {
          "fr": "Actes <a href=\"#acte-19\">19</a> et <a href=\"#acte-20\">20</a> : le même jour, Julien Gauvin épouse Marie Leclerc et le frère de celle-ci, Julien Leclerc, épouse Anne Ribot.",
          "en": "Records <a href=\"#acte-19\">19</a> and <a href=\"#acte-20\">20</a>: on the same day Julien Gauvin married Marie Leclerc, and her brother Julien Leclerc married Anne Ribot."
        },
        {
          "fr": "Actes <a href=\"#acte-1\">1</a> et <a href=\"#acte-7\">7</a> : un frère et une sœur Paichoux, à trois semaines d’écart.",
          "en": "Records <a href=\"#acte-1\">1</a> and <a href=\"#acte-7\">7</a>: a Paichoux brother and sister, three weeks apart."
        },
        {
          "fr": "Julien Gahier et Julien Hallet, cordonniers rue du Pont-Saint-Père, sont témoins au moins dix fois : des voisins de la mairie, à ne pas prendre pour des parents sans autre preuve.",
          "en": "Julien Gahier and Julien Hallet, shoemakers in rue du Pont-Saint-Père, witnessed at least ten weddings: obliging neighbours of the town hall, not to be taken for relatives without further proof."
        }
      ]
    },
    {
      "titre": {
        "fr": "Quelques histoires",
        "en": "A few stories"
      },
      "points": [
        {
          "fr": "Le plus âgé a 73 ans : François Pichot, veuf, épouse Sainte Perrine Châle, 45 ans (<a href=\"#acte-25\">acte 25</a>).",
          "en": "The oldest groom was 73: François Pichot, a widower, married Sainte Perrine Châle, 45 (<a href=\"#acte-25\">record 25</a>)."
        },
        {
          "fr": "Une orpheline de 19 ans se marie avec l’autorisation d’un conseil de famille (<a href=\"#acte-17\">acte 17</a>).",
          "en": "An orphan of 19 married with the permission of a family council (<a href=\"#acte-17\">record 17</a>)."
        },
        {
          "fr": "Un soldat de réserve a besoin de l’accord d’un général (<a href=\"#acte-23\">acte 23</a>), un capitaine de gendarmerie de celui du ministre de la Guerre (<a href=\"#acte-31\">acte 31</a>).",
          "en": "A reservist needed a general’s permission (<a href=\"#acte-23\">record 23</a>), a captain of the gendarmerie that of the Minister of War (<a href=\"#acte-31\">record 31</a>)."
        },
        {
          "fr": "Anne Marie Gahier se marie trois semaines après la mort de son père (<a href=\"#acte-21\">acte 21</a>).",
          "en": "Anne Marie Gahier married three weeks after her father’s death (<a href=\"#acte-21\">record 21</a>)."
        }
      ]
    },
    {
      "titre": {
        "fr": "Points à vérifier",
        "en": "To be checked"
      },
      "points": [
        {
          "fr": "Presque tous les actes sont de confiance moyenne : les noms de lieux-dits sont les plus fragiles. La table alphabétique de la mairie (images 29 et 30) a servi à contrôler les noms des époux.",
          "en": "Nearly every record is rated medium confidence: hamlet names are the weakest. The town hall’s own index (images 29 and 30) was used to check the couples’ names."
        },
        {
          "fr": "<a href=\"#acte-40\">Acte 40</a> : l’acte porte le 30 octobre, la table le 29. <a href=\"#acte-27\">Acte 27</a> : année de naissance de la mariée, 1844 ou 1843.",
          "en": "<a href=\"#acte-40\">Record 40</a>: the record says 30 October, the index 29. <a href=\"#acte-27\">Record 27</a>: the bride’s year of birth, 1844 or 1843."
        },
        {
          "fr": "Les orthographes varient d’un acte à l’autre (Jannot et Janot, par exemple) : cherchez les deux.",
          "en": "Spellings vary from one record to another (Jannot and Janot, for instance): search for both."
        }
      ]
    },
    {
      "titre": {
        "fr": "Pistes et précautions",
        "en": "Next steps and caution"
      },
      "points": [
        {
          "fr": "Suites possibles : les tables de naissances et les registres de Grand-Fougeray, puis ceux de Derval, Pierric, Sion, Messac ou Mouais ; les contrats de mariage passés chez les notaires.",
          "en": "Possible next steps: the birth indexes and registers of Grand-Fougeray, then those of Derval, Pierric, Sion, Messac or Mouais; the marriage contracts drawn up by notaries."
        },
        {
          "fr": "Un même nom ne prouve pas une parenté. Avant de relier une personne à votre arbre, vérifiez l’image et recoupez avec un autre acte.",
          "en": "A shared surname does not prove kinship. Before adding someone to your tree, check the image and confirm with a second record."
        }
      ]
    }
  ],
};
