// Registre de Chaumere 1900 (genere depuis le site de l'A3PC). Actes dans chaumere-mariages-1900.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-mariages-1900",
  type: 'paroissial',
  ordre: 1900.112,
  commune: 'Chaumeré',
  annee: 1900,
  periode: "1900",
  cote: "10 NUM 35074/160",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_321383&idfic=364507&ref=321383&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "État civil (mariages, 1900)",
  titre: { fr: "Les mariages de Chaumeré en 1900 : un registre resté vide", en: "Chaumeré: marriages, 1900" },
  resume: { fr: "2 actes, mariages, 1900.", en: "2 records, marriages, 1900." },
  seo: {
    titre: { fr: "Chaumeré 1900 : mariages transcrits | Nomina Memoria", en: "Chaumeré 1900: marriages, transcribed | Nomina Memoria" },
    description: { fr: "Registre de Chaumeré (Ille-et-Vilaine), 1900 : 2 actes transcrits, cote 10 NUM 35074/160, avec lien vers les Archives. Gratuit.", en: "Parish register of Chaumeré, Brittany, 1900: 2 transcribed records, reference 10 NUM 35074/160, with link to the Archives. Free." },
  },
  intro: [{
    fr: "Transcription de 2 actes du registre de Chaumeré (mariages, 1900), cote 10 NUM 35074/160 aux Archives départementales d’Ille-et-Vilaine.",
    en: "Transcription of 2 records from the Chaumeré register (marriages, 1900), reference 10 NUM 35074/160 at the Ille-et-Vilaine departmental archives. The records are given in French, as written.",
  }],
  observations: [
      "Ce document, coté **10 NUM 35074/160**, compte **2 images** : la page de titre (image 1) et une page vide portant seulement la mention de paraphe (image 2, page de gauche ; la page de droite est le titre du registre de 1901). C'est un registre imprimé de deux feuillets, coté à Vitré le 31 décembre 1899.",
      "**Aucun mariage à Chaumeré en 1900.** Le registre n'a reçu aucun acte, ni clôture ni table. C'est une information en soi : dans cette petite commune (176 habitants au [recensement de 1901](/archives/recensements/#1901)), il y a eu une année entière sans mariage, après un seul en [1899](/archives/registre-mariages-1899/), un en [1898](/archives/registre-mariages-1898/), un en [1897](/archives/registre-mariages-1897/) et un en [1896](/archives/registre-mariages-1896/).",
      "**Pourquoi un registre vide est numérisé.** Le registre est conservé et numérisé parce que l'état civil est tenu en deux exemplaires ; un exemplaire vierge cote le même numéro d'archive que les années pleines. Il faut le lire comme un « zéro » dans la série."
  ],
};
