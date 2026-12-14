// Chaumeré : le recensement de 1872 (genere depuis le site de l'A3PC). Lignes dans chaumere-recensement-1872.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-recensement-1872",
  type: 'tableau',
  ordre: 1872.506,
  commune: "Chaumeré",
  annee: 1872,
  periode: "1872",
  cote: "6 M 7408",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_542408&idfic=700975&ref=542408&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Recensement de la population",
  titre: {"fr":"Chaumeré : le recensement de 1872","en":"Chaumeré: the 1872 census"},
  resume: {"fr":"221 habitants nommés, hameau par hameau, en 1872.","en":"221 named inhabitants, hamlet by hamlet, in 1872."},
  seo: {
    titre: { fr: "Chaumeré : le recensement de 1872 | Nomina Memoria", en: "Chaumeré: the 1872 census | Nomina Memoria" },
    description: { fr: "Chaumeré : le recensement de 1872 : 221 lignes transcrites, cote 6 M 7408, avec lien vers les Archives. Gratuit.", en: "Chaumeré: the 1872 census: 221 transcribed lines, reference 6 M 7408, with link to the Archives. Free." },
  },
  intro: [{"fr":"Liste nominative du recensement de Chaumeré en 1872 (arrêtée le 18 mai 1872) : les habitants, hameau par hameau.","en":"Name-by-name census list of Chaumeré in 1872: inhabitants, hamlet by hamlet. Entries are given in French, as written."}],
  colonnes: [{"cle":"nom","fr":"Nom","en":"Surname"},{"cle":"prenom","fr":"Prénom","en":"First name"},{"cle":"age","fr":"Âge","en":"Age"},{"cle":"profession","fr":"Situation, profession","en":"Role, trade"},{"cle":"naissance","fr":"Naissance","en":"Birth"},{"cle":"maison","fr":"Maison","en":"House"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"}],
  groupe: "hameau",
  observations: [],
};
