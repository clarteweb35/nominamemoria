// Chaumeré : table décennale 1802-1813 (genere depuis le site de l'A3PC). Lignes dans chaumere-table-1802.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-table-1802",
  type: 'tableau',
  ordre: 1802.502,
  commune: "Chaumeré",
  annee: 1802,
  periode: "1802-1813",
  cote: "10 NUM 35074/212",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_321425&idfic=364549&ref=321425&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Table décennale de l’état civil",
  titre: {"fr":"Chaumeré : table décennale 1802-1813","en":"Chaumeré: ten-year civil registration index, 1802-1813"},
  resume: {"fr":"213 naissances, mariages et décès, 1802-1813.","en":"213 births, marriages and deaths, 1802-1813."},
  seo: {
    titre: { fr: "Chaumeré : table décennale 1802-1813 | Nomina Memoria", en: "Chaumeré: ten-year civil registration index, 1802-1813 | Nomina Memoria" },
    description: { fr: "Chaumeré : table décennale 1802-1813 : 213 lignes transcrites, cote 10 NUM 35074/212, avec lien vers les Archives. Gratuit.", en: "Chaumeré: ten-year civil registration index, 1802-1813: 213 transcribed lines, reference 10 NUM 35074/212, with link to the Archives. Free." },
  },
  intro: [{"fr":"Table décennale de l’état civil de Chaumeré (21 septembre 1802 au 1er janvier 1813) : naissances, mariages et décès, avec la page de la table où chacun se lit.","en":"Ten-year index of civil registration for Chaumeré (1802-1813): births, marriages and deaths, each with the page of the index where it appears. Entries are given in French, as written."}],
  colonnes: [{"cle":"type","fr":"Type","en":"Type"},{"cle":"personne","fr":"Nom","en":"Name"},{"cle":"conjoint","fr":"Épouse","en":"Spouse"},{"cle":"date","fr":"Date","en":"Date"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"},{"cle":"note","fr":"Note","en":"Note"}],
  observations: [],
};
