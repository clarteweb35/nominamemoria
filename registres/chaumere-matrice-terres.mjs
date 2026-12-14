// Chaumeré : la matrice cadastrale des terres (genere depuis le site de l'A3PC). Lignes dans chaumere-matrice-terres.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-matrice-terres",
  type: 'tableau',
  ordre: 1832.512,
  commune: "Chaumeré",
  annee: 1832,
  periode: "1832-1911",
  cote: "3 P 686",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_673222&idfic=1362213&ref=673222&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Matrice cadastrale des propriétés non bâties",
  titre: {"fr":"Chaumeré : la matrice cadastrale des terres","en":"Chaumeré: the land-survey register (non-built land)"},
  resume: {"fr":"771 parcelles, leurs propriétaires et leurs lieux-dits.","en":"771 plots, their owners and place names."},
  seo: {
    titre: { fr: "Chaumeré : la matrice cadastrale des terres | Nomina Memoria", en: "Chaumeré: the land-survey register (non-built land) | Nomina Memoria" },
    description: { fr: "Chaumeré : la matrice cadastrale des terres : 771 lignes transcrites, cote 3 P 686, avec lien vers les Archives. Gratuit.", en: "Chaumeré: the land-survey register (non-built land): 771 transcribed lines, reference 3 P 686, with link to the Archives. Free." },
  },
  intro: [{"fr":"Matrice cadastrale des propriétés non bâties de Chaumeré (cadastre de 1832) : chaque parcelle avec son propriétaire, son lieu-dit, sa nature et sa contenance.","en":"Land-survey register of non-built property in Chaumeré (1832 survey): each plot with owner, place name, type and area. Entries are given in French."}],
  colonnes: [{"cle":"proprietaire","fr":"Propriétaire","en":"Owner"},{"cle":"residence","fr":"Demeure","en":"Residence"},{"cle":"lieu","fr":"Lieu-dit","en":"Place"},{"cle":"nature","fr":"Nature","en":"Type"},{"cle":"contenance","fr":"Contenance","en":"Area"},{"cle":"plan","fr":"Plan","en":"Plan"},{"cle":"folio","fr":"Folio","en":"Folio"},{"cle":"acquet","fr":"Acquêt","en":"Acquired"},{"cle":"vente","fr":"Vente","en":"Sold"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"lecture","fr":"Lecture","en":"Reading"},{"cle":"note","fr":"Note","en":"Note"}],
  observations: [],
};
