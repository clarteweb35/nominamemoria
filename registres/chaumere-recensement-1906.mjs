// Chaumeré : le recensement de 1906 (genere depuis le site de l'A3PC). Lignes dans chaumere-recensement-1906.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-recensement-1906",
  type: 'tableau',
  ordre: 1906.509,
  commune: "Chaumeré",
  annee: 1906,
  periode: "1906",
  cote: "6 M 7415",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_542412&idfic=700983&ref=542412&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Recensement de la population",
  titre: {"fr":"Chaumeré : le recensement de 1906","en":"Chaumeré: the 1906 census"},
  resume: {"fr":"172 habitants nommés, hameau par hameau, en 1906.","en":"172 named inhabitants, hamlet by hamlet, in 1906."},
  seo: {
    titre: { fr: "Chaumeré : le recensement de 1906 | Nomina Memoria", en: "Chaumeré: the 1906 census | Nomina Memoria" },
    description: { fr: "Chaumeré : le recensement de 1906 : 172 lignes transcrites, cote 6 M 7415, avec lien vers les Archives. Gratuit.", en: "Chaumeré: the 1906 census: 172 transcribed lines, reference 6 M 7415, with link to the Archives. Free." },
  },
  intro: [{"fr":"Liste nominative du recensement de Chaumeré en 1906 (arrêtée le 1er avril 1906) : les habitants, hameau par hameau.","en":"Name-by-name census list of Chaumeré in 1906: inhabitants, hamlet by hamlet. Entries are given in French, as written."}],
  colonnes: [{"cle":"nom","fr":"Nom","en":"Surname"},{"cle":"prenom","fr":"Prénom","en":"First name"},{"cle":"age","fr":"Âge","en":"Age"},{"cle":"profession","fr":"Situation, profession","en":"Role, trade"},{"cle":"naissance","fr":"Naissance","en":"Birth"},{"cle":"maison","fr":"Maison","en":"House"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"}],
  groupe: "hameau",
  observations: [],
};
