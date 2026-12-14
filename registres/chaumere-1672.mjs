// Registre de Chaumere 1672 (genere depuis le site de l'A3PC). Actes dans chaumere-1672.json ; images aux Archives (lien Thot).
export default {
  slug: "chaumere-1672",
  type: 'paroissial',
  ordre: 1672.001,
  commune: 'Chaumeré',
  annee: 1672,
  periode: "1672",
  cote: "10 NUM 35074/12",
  archives: 'Archives départementales d’Ille-et-Vilaine',
  lien: "https://archives-en-ligne.ille-et-vilaine.fr/thot_internet/FrmLotDocFrame.asp?idlot=THOPDESC_321240&idfic=364364&ref=321240&appliCindoc=THOPDESC&resX=1920&resY=1080&init=1&visionneuseHTML5=0",
  imagePartage: 'images/chaumere/partage.jpg',
  nature: "Registre paroissial : baptêmes, mariages, sépultures",
  titre: { fr: "Chaumeré : registre paroissial, 1672", en: "Chaumeré: parish register, 1672" },
  resume: { fr: "48 actes, registre paroissial, 1672.", en: "48 records, parish register, 1672." },
  seo: {
    titre: { fr: "Chaumeré 1672 : registre paroissial transcrits | Nomina Memoria", en: "Chaumeré 1672: parish register, transcribed | Nomina Memoria" },
    description: { fr: "Registre de Chaumeré (Ille-et-Vilaine), 1672 : 48 actes transcrits, cote 10 NUM 35074/12, avec lien vers les Archives. Gratuit.", en: "Parish register of Chaumeré, Brittany, 1672: 48 transcribed records, reference 10 NUM 35074/12, with link to the Archives. Free." },
  },
  intro: [{
    fr: "Transcription de 48 actes du registre de Chaumeré (registre paroissial, 1672), cote 10 NUM 35074/12 aux Archives départementales d’Ille-et-Vilaine.",
    en: "Transcription of 48 records from the Chaumeré register (parish register, 1672), reference 10 NUM 35074/12 at the Ille-et-Vilaine departmental archives. The records are given in French, as written.",
  }],
  illustration: {
    src: "registre-1672-vue-37.webp", largeur: 1400, hauteur: 1050,
    alt: { fr: "Double page du registre paroissial de Chaumeré, page 37, mai 1672 : à gauche un baptême d'une famille de notables à l'écriture rapide et serrée, rayée et surchargée, avec de nombreuses signatures en bas ; à droite deux inhumations d'enfants de la paroisse de Piré, signées Marigay", en: "Page of the register (description in French): Double page du registre paroissial de Chaumeré, page 37, mai 1672 : à gauche un baptême d'une famille de notables à l'écriture rapide et serrée, rayée et surchargée, avec de nombreuses signatures en bas ; à droite deux inhumations d'enfants de la paroisse de Piré, signées Marigay" },
    legende: { fr: "Image 5 sur 14 (page 37 du registre) : la page qui nous a donné le plus de mal. À gauche, le baptême du 10 mai 1672 d'un enfant d'une famille de notables, écrit très vite ; à droite, deux inhumations d'enfants (6 et 7 mai 1672).", en: "Caption in French: Image 5 sur 14 (page 37 du registre) : la page qui nous a donné le plus de mal. À gauche, le baptême du 10 mai 1672 d'un enfant d'une famille de notables, écrit très vite ; à droite, deux inhumations d'enfants (6 et 7 mai 1672)." },
  },
  observations: [
      "Le recteur (le curé) signe « Lanclot, recteur de Chaumeré » (page 36). Un autre prêtre, « Messire Jean Marigay », célèbre les mariages et signe plusieurs actes (lecture à confirmer).",
      "Beaucoup d'actes concernent des habitants de la paroisse de Piré (hameaux comme le Boishuet, la Brosse, la Saudraye…) et de Domagné (Mouligné, Villayet…) : on retrouve la question ouverte du registre de 1674 (registre partagé, limites de paroisse différentes d'aujourd'hui ?).",
      "La Pelterie est citée de deux façons : « de Piré » (page 39, lecture douteuse) et « paroisse de Chaumeré » (page 41). À clarifier avec les habitants.",
      "Plusieurs nouveau-nés sont baptisés « au logis » (à la maison, par la sage-femme) par crainte de mort, puis reçoivent les cérémonies à l'église, ou sont enterrés quelques jours ou semaines plus tard : la mortalité infantile est élevée.",
      "Cinq mariages sont notés ; parmi les baptêmes, celui d'une famille de notables (les Jamet de Mardoux, avec des avocats parmi les présents). Dans les dates, « 9bre » veut dire novembre. Le registre passe à l'année 1673 page 46."
  ],
};
