// Classe 1895 : fiches matricules, recrutement de Vitré (genere depuis le site de l'A3PC). Lignes dans chaumere-matricules-1895.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-matricules-1895",
  type: 'tableau',
  ordre: 1895.511,
  commune: "Pays de Vitré",
  annee: 1895,
  periode: "1895",
  cote: "1 R 1834",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_573314&idfic=836708&ref=573314&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Registre matricule du recrutement",
  titre: {"fr":"Classe 1895 : fiches matricules, recrutement de Vitré","en":"Class of 1895: military service files, Vitré recruitment"},
  resume: {"fr":"124 hommes de la classe 1895, avec naissance, corps et services.","en":"124 men of the 1895 class, with birth, unit and service."},
  seo: {
    titre: { fr: "Classe 1895 : fiches matricules, recrutement de Vitré | Nomina Memoria", en: "Class of 1895: military service files, Vitré recruitment | Nomina Memoria" },
    description: { fr: "Classe 1895 : fiches matricules, recrutement de Vitré : 124 lignes transcrites, cote 1 R 1834, avec lien vers les Archives. Gratuit.", en: "Class of 1895: military service files, Vitré recruitment: 124 transcribed lines, reference 1 R 1834, with link to the Archives. Free." },
  },
  intro: [{"fr":"Fiches matricules des hommes de la classe 1895 (recrutement de Vitré) : naissance, résidence, profession, corps et décès.","en":"Military service files of the men of the 1895 class (Vitré recruitment): birth, residence, trade, unit and death. Entries are given in French."}],
  colonnes: [{"cle":"nom","fr":"Nom","en":"Surname"},{"cle":"prenoms","fr":"Prénoms","en":"First names"},{"cle":"naissance","fr":"Né le","en":"Born"},{"cle":"commune_naissance","fr":"Lieu de naissance","en":"Birthplace"},{"cle":"residence","fr":"Résidence","en":"Residence"},{"cle":"profession","fr":"Profession","en":"Trade"},{"cle":"decision","fr":"Décision","en":"Decision"},{"cle":"corps","fr":"Corps","en":"Unit"},{"cle":"deces","fr":"Décès","en":"Death"},{"cle":"matricule","fr":"Matricule","en":"Number"},{"cle":"vue","fr":"Image","en":"Image"}],
  observations: [],
};
