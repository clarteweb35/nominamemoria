// Chaumeré : table décennale 1813-1823 (genere depuis le site de l'A3PC). Lignes dans chaumere-table-1813.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-table-1813",
  type: 'tableau',
  ordre: 1813.503,
  commune: "Chaumeré",
  annee: 1813,
  periode: "1813-1823",
  cote: "10 NUM 35074/213",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_321426&idfic=364550&ref=321426&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Table décennale de l’état civil",
  titre: {"fr":"Chaumeré : table décennale 1813-1823","en":"Chaumeré: ten-year civil registration index, 1813-1823"},
  resume: {"fr":"190 naissances, mariages et décès, 1813-1823.","en":"190 births, marriages and deaths, 1813-1823."},
  seo: {
    titre: { fr: "Chaumeré : table décennale 1813-1823 | Nomina Memoria", en: "Chaumeré: ten-year civil registration index, 1813-1823 | Nomina Memoria" },
    description: { fr: "Chaumeré : table décennale 1813-1823 : 190 lignes transcrites, cote 10 NUM 35074/213, avec lien vers les Archives. Gratuit.", en: "Chaumeré: ten-year civil registration index, 1813-1823: 190 transcribed lines, reference 10 NUM 35074/213, with link to the Archives. Free." },
  },
  intro: [{"fr":"Table décennale de l’état civil de Chaumeré (1er janvier 1813 au 1er janvier 1823) : naissances, mariages et décès, avec la page de la table où chacun se lit.","en":"Ten-year index of civil registration for Chaumeré (1813-1823): births, marriages and deaths, each with the page of the index where it appears. Entries are given in French, as written."}],
  colonnes: [{"cle":"type","fr":"Type","en":"Type"},{"cle":"personne","fr":"Nom","en":"Name"},{"cle":"conjoint","fr":"Épouse","en":"Spouse"},{"cle":"date","fr":"Date","en":"Date"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"},{"cle":"note","fr":"Note","en":"Note"}],
  observations: [],
};
