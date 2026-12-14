// Articles de presse ancienne sur Chaumere (RetroNews, BnF), resumes et recoupes avec les registres. Genere depuis le site de l'A3PC.
export default {
  slug: 'chaumere-presse',
  type: 'tableau',
  ordre: 1869,
  commune: 'Chaumeré',
  annee: 1869,
  periode: '1869 – 1920',
  cote: 'RetroNews',
  archives: 'RetroNews (Bibliothèque nationale de France)',
  lien: "https://www.retronews.fr/",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: 'Presse ancienne',
  titre: { fr: 'Chaumeré dans la presse ancienne', en: 'Chaumeré in old newspapers' },
  resume: { fr: '40 articles de journaux anciens qui parlent de Chaumeré, résumés et recoupés avec les registres.', en: '40 old newspaper articles about Chaumeré, summarised and cross-checked with the registers. In French.' },
  seo: {
    titre: { fr: 'Chaumeré dans la presse ancienne : 40 articles | Nomina Memoria', en: 'Chaumeré in old newspapers: 40 articles | Nomina Memoria' },
    description: { fr: '40 articles de la presse ancienne (RetroNews) sur Chaumeré, Ille-et-Vilaine : résumés, personnes, lieux, recoupements avec les registres.', en: '40 old newspaper articles (RetroNews) about Chaumeré, Brittany: summaries, people, places, cross-checks with registers.' },
  },
  intro: [{ fr: 'Articles de journaux anciens trouvés sur RetroNews (BnF) qui concernent Chaumeré : un résumé, les personnes et lieux cités, et ce que les registres en disent.', en: 'Old newspaper articles found on RetroNews (BnF) that mention Chaumeré: a summary, people and places named, and what the registers say. In French.' }],
  colonnes: [{"cle":"titre","fr":"Titre","en":"Title"},{"cle":"date","fr":"Date","en":"Date"},{"cle":"journal","fr":"Journal","en":"Newspaper"},{"cle":"page","fr":"Page","en":"Page"},{"cle":"categorie","fr":"Catégorie","en":"Category"},{"cle":"resume","fr":"Résumé","en":"Summary"},{"cle":"personnes","fr":"Personnes","en":"People"},{"cle":"lieux","fr":"Lieux","en":"Places"},{"cle":"recoupements","fr":"Recoupements","en":"Cross-checks"}],
  observations: [],
};
