// Chaumeré : le recensement de 1901 (genere depuis le site de l'A3PC). Lignes dans chaumere-recensement-1901.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-recensement-1901",
  type: 'tableau',
  ordre: 1901.508,
  commune: "Chaumeré",
  annee: 1901,
  periode: "1901",
  cote: "6 M 7414",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_542411&idfic=700981&ref=542411&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Recensement de la population",
  titre: {"fr":"Chaumeré : le recensement de 1901","en":"Chaumeré: the 1901 census"},
  resume: {"fr":"176 habitants nommés, hameau par hameau, en 1901.","en":"176 named inhabitants, hamlet by hamlet, in 1901."},
  seo: {
    titre: { fr: "Chaumeré : le recensement de 1901 | Nomina Memoria", en: "Chaumeré: the 1901 census | Nomina Memoria" },
    description: { fr: "Chaumeré : le recensement de 1901 : 176 lignes transcrites, cote 6 M 7414, avec lien vers les Archives. Gratuit.", en: "Chaumeré: the 1901 census: 176 transcribed lines, reference 6 M 7414, with link to the Archives. Free." },
  },
  intro: [{"fr":"Liste nominative du recensement de Chaumeré en 1901 (arrêtée le 3 avril 1901) : les habitants, hameau par hameau.","en":"Name-by-name census list of Chaumeré in 1901: inhabitants, hamlet by hamlet. Entries are given in French, as written."}],
  colonnes: [{"cle":"nom","fr":"Nom","en":"Surname"},{"cle":"prenom","fr":"Prénom","en":"First name"},{"cle":"age","fr":"Âge","en":"Age"},{"cle":"profession","fr":"Situation, profession","en":"Role, trade"},{"cle":"naissance","fr":"Naissance","en":"Birth"},{"cle":"maison","fr":"Maison","en":"House"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"}],
  groupe: "hameau",
  observations: [],
};
