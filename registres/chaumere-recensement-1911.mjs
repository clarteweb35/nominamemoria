// Chaumeré : le recensement de 1911 (genere depuis le site de l'A3PC). Lignes dans chaumere-recensement-1911.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-recensement-1911",
  type: 'tableau',
  ordre: 1911.51,
  commune: "Chaumeré",
  annee: 1911,
  periode: "1911",
  cote: "6 M 7416",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_542413&idfic=700985&ref=542413&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Recensement de la population",
  titre: {"fr":"Chaumeré : le recensement de 1911","en":"Chaumeré: the 1911 census"},
  resume: {"fr":"160 habitants nommés, hameau par hameau, en 1911.","en":"160 named inhabitants, hamlet by hamlet, in 1911."},
  seo: {
    titre: { fr: "Chaumeré : le recensement de 1911 | Nomina Memoria", en: "Chaumeré: the 1911 census | Nomina Memoria" },
    description: { fr: "Chaumeré : le recensement de 1911 : 160 lignes transcrites, cote 6 M 7416, avec lien vers les Archives. Gratuit.", en: "Chaumeré: the 1911 census: 160 transcribed lines, reference 6 M 7416, with link to the Archives. Free." },
  },
  intro: [{"fr":"Liste nominative du recensement de Chaumeré en 1911 (arrêtée le 31 mars 1911) : les habitants, hameau par hameau.","en":"Name-by-name census list of Chaumeré in 1911: inhabitants, hamlet by hamlet. Entries are given in French, as written."}],
  colonnes: [{"cle":"nom","fr":"Nom","en":"Surname"},{"cle":"prenom","fr":"Prénom","en":"First name"},{"cle":"age","fr":"Âge","en":"Age"},{"cle":"profession","fr":"Situation, profession","en":"Role, trade"},{"cle":"naissance","fr":"Naissance","en":"Birth"},{"cle":"maison","fr":"Maison","en":"House"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"}],
  groupe: "hameau",
  observations: [],
};
