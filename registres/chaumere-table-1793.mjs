// Chaumeré : table décennale 1792-1802 (genere depuis le site de l'A3PC). Lignes dans chaumere-table-1793.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-table-1793",
  type: 'tableau',
  ordre: 1793.501,
  commune: "Chaumeré",
  annee: 1793,
  periode: "1792-1802",
  cote: "10 NUM 35074/604",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_321816&idfic=364940&ref=321816&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Table décennale de l’état civil",
  titre: {"fr":"Chaumeré : table décennale 1792-1802","en":"Chaumeré: ten-year civil registration index, 1792-1802"},
  resume: {"fr":"145 naissances, mariages et décès, 1792-1802.","en":"145 births, marriages and deaths, 1792-1802."},
  seo: {
    titre: { fr: "Chaumeré : table décennale 1792-1802 | Nomina Memoria", en: "Chaumeré: ten-year civil registration index, 1792-1802 | Nomina Memoria" },
    description: { fr: "Chaumeré : table décennale 1792-1802 : 145 lignes transcrites, cote 10 NUM 35074/604, avec lien vers les Archives. Gratuit.", en: "Chaumeré: ten-year civil registration index, 1792-1802: 145 transcribed lines, reference 10 NUM 35074/604, with link to the Archives. Free." },
  },
  intro: [{"fr":"Table décennale de l’état civil de Chaumeré (20 septembre 1792 à la fin de l'an X (septembre 1802)) : naissances, mariages et décès, avec la page de la table où chacun se lit.","en":"Ten-year index of civil registration for Chaumeré (1792-1802): births, marriages and deaths, each with the page of the index where it appears. Entries are given in French, as written."}],
  colonnes: [{"cle":"type","fr":"Type","en":"Type"},{"cle":"personne","fr":"Nom","en":"Name"},{"cle":"conjoint","fr":"Épouse","en":"Spouse"},{"cle":"date","fr":"Date","en":"Date"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"},{"cle":"note","fr":"Note","en":"Note"}],
  observations: [],
};
