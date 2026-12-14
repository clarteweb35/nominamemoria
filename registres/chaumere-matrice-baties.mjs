// Chaumeré : la matrice cadastrale des maisons, 1882-1911 (genere depuis le site de l'A3PC). Lignes dans chaumere-matrice-baties.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-matrice-baties",
  type: 'tableau',
  ordre: 1882.513,
  commune: "Chaumeré",
  annee: 1882,
  periode: "1882-1911",
  cote: "3 P 687",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_673223&idfic=1362215&ref=673223&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Matrice cadastrale des propriétés bâties",
  titre: {"fr":"Chaumeré : la matrice cadastrale des maisons, 1882-1911","en":"Chaumeré: the land-survey register of buildings, 1882-1911"},
  resume: {"fr":"77 lignes : les propriétaires de maisons et leurs parcelles, 1882-1911.","en":"77 lines: house owners and their plots, 1882-1911."},
  seo: {
    titre: { fr: "Chaumeré : la matrice cadastrale des maisons, 1882-1911 | Nomina Memoria", en: "Chaumeré: the land-survey register of buildings, 1882-1911 | Nomina Memoria" },
    description: { fr: "Chaumeré : la matrice cadastrale des maisons, 1882-1911 : 77 lignes transcrites, cote 3 P 687, avec lien vers les Archives. Gratuit.", en: "Chaumeré: the land-survey register of buildings, 1882-1911: 77 transcribed lines, reference 3 P 687, with link to the Archives. Free." },
  },
  intro: [{"fr":"Matrice cadastrale des propriétés bâties de Chaumeré : pour chaque case, le propriétaire, ses successeurs et ses parcelles (lieu-dit, nature, revenu).","en":"Land-survey register of built property in Chaumeré: for each entry, the owner, successors and plots (place, type, income). Entries are given in French."}],
  colonnes: [{"cle":"proprietaire","fr":"Propriétaire","en":"Owner"},{"cle":"successeurs","fr":"Successeurs","en":"Successors"},{"cle":"residence","fr":"Demeure","en":"Residence"},{"cle":"lieu","fr":"Lieu-dit","en":"Place"},{"cle":"nature","fr":"Nature","en":"Type"},{"cle":"revenu","fr":"Revenu","en":"Income"},{"cle":"entree","fr":"Entrée","en":"From"},{"cle":"sortie","fr":"Sortie","en":"Until"},{"cle":"case","fr":"Case","en":"Entry"},{"cle":"vue","fr":"Image","en":"Image"},{"cle":"note","fr":"Note","en":"Note"}],
  observations: [],
};
