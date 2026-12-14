// Chaumeré : le recensement de 1896 (genere depuis le site de l'A3PC). Lignes dans chaumere-recensement-1896.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-recensement-1896",
  type: 'tableau',
  ordre: 1896.507,
  commune: "Chaumeré",
  annee: 1896,
  periode: "1896",
  cote: "6 M 7413",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_542410&idfic=700979&ref=542410&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Recensement de la population",
  titre: {"fr":"Chaumeré : le recensement de 1896","en":"Chaumeré: the 1896 census"},
  resume: {"fr":"163 habitants nommés, hameau par hameau, en 1896.","en":"163 named inhabitants, hamlet by hamlet, in 1896."},
  seo: {
    titre: { fr: "Chaumeré : le recensement de 1896 | Nomina Memoria", en: "Chaumeré: the 1896 census | Nomina Memoria" },
    description: { fr: "Chaumeré : le recensement de 1896 : 163 lignes transcrites, cote 6 M 7413, avec lien vers les Archives. Gratuit.", en: "Chaumeré: the 1896 census: 163 transcribed lines, reference 6 M 7413, with link to the Archives. Free." },
  },
  intro: [{"fr":"Liste nominative du recensement de Chaumeré en 1896 (arrêtée le 9 avril 1896) : les habitants, hameau par hameau.","en":"Name-by-name census list of Chaumeré in 1896: inhabitants, hamlet by hamlet. Entries are given in French, as written."}],
  colonnes: [{"cle":"nom","fr":"Nom","en":"Surname"},{"cle":"prenom","fr":"Prénom","en":"First name"},{"cle":"age","fr":"Âge","en":"Age"},{"cle":"profession","fr":"Situation, profession","en":"Role, trade"},{"cle":"naissance","fr":"Naissance","en":"Birth"},{"cle":"maison","fr":"Maison","en":"House"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"}],
  groupe: "hameau",
  observations: [],
};
