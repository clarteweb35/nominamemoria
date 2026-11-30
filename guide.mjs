// Guide « Lire les registres paroissiaux anciens » (page /guide/), commun a tous les villages.
// Contenu de reference pour les genealogistes (surtout anglophones) : seulement des faits etablis,
// avec les textes de loi cites. Le HTML simple (<strong>, <em>) est autorise.

export const GUIDE = {
  seo: {
    titre: {
      fr: 'Lire les registres paroissiaux anciens | Nomina Memoria',
      en: 'How to read old French parish registers | Nomina Memoria',
    },
    description: {
      fr: 'Baptêmes, mariages, sépultures : dates clés (1539, 1667, 1792), écriture ancienne, abréviations, calendrier républicain. Un guide pour lire les registres.',
      en: 'Baptisms, marriages, burials in old French parish registers: key dates, old handwriting, abbreviations, the Republican calendar. A practical guide.',
    },
  },
  surtitre: { fr: 'Guide', en: 'Guide' },
  titre: { fr: 'Lire les registres paroissiaux anciens', en: 'How to read old French parish registers' },
  intro: {
    fr: 'Pour des millions de familles, les registres paroissiaux sont la seule trace écrite d’avant le XIXᵉ siècle. Voici ce qu’il faut savoir pour les lire, et pourquoi c’est si difficile.',
    en: 'For millions of families, parish registers are the only written trace from before the 19th century, including the ancestors of many Americans of French descent. Here is what you need to know to read them, and why it is so hard.',
  },
  sections: [
    {
      id: 'contenu',
      titre: { fr: 'Ce que contient un registre paroissial', en: 'What a parish register contains' },
      paragraphes: [
        {
          fr: 'Avant la Révolution, le curé de chaque paroisse (en Bretagne, on l’appelle souvent le <em>recteur</em>) note trois sortes d’actes : les <strong>baptêmes</strong>, les <strong>mariages</strong> et les <strong>sépultures</strong>. Attention : il enregistre le baptême, pas la naissance, et l’inhumation, pas le décès. Les deux dates sont souvent proches, mais pas toujours.',
          en: 'Before the French Revolution, the priest of each parish (in Brittany often called the <em>recteur</em>) recorded three kinds of events: <strong>baptisms</strong>, <strong>marriages</strong> and <strong>burials</strong>. Note that he recorded the baptism, not the birth, and the burial, not the death. The dates are often close, but not always.',
        },
        {
          fr: 'Un acte de baptême donne en général le nom de l’enfant, ses parents, son parrain et sa marraine. Un acte de mariage, les époux, souvent leurs parents et des témoins. Un acte de sépulture, le défunt et parfois son âge, souvent approximatif (« âgé d’environ soixante ans »).',
          en: 'A baptism record usually gives the child’s name, the parents, the godfather and godmother. A marriage record gives the spouses, often their parents, and witnesses. A burial record gives the deceased and sometimes an age, often approximate (“aged about sixty”).',
        },
      ],
    },
    {
      id: 'dates',
      titre: { fr: 'Les dates à connaître', en: 'Key dates' },
      paragraphes: [
        {
          fr: '<strong>1539</strong>, ordonnance de Villers-Cotterêts : les curés doivent tenir un registre des baptêmes. La même ordonnance impose le français dans les actes de justice et d’administration ; dans les registres, le latin reste pourtant courant pendant des décennies dans certaines paroisses.',
          en: '<strong>1539</strong>, Ordinance of Villers-Cotterêts: priests must keep a register of baptisms. The same ordinance imposes French in legal and administrative documents; in parish registers, however, Latin remained common for decades in some parishes.',
        },
        {
          fr: '<strong>1579</strong>, ordonnance de Blois : l’obligation s’étend aux mariages et aux sépultures.',
          en: '<strong>1579</strong>, Ordinance of Blois: the obligation is extended to marriages and burials.',
        },
        {
          fr: '<strong>1667</strong>, ordonnance civile dite de Saint-Germain-en-Laye : les registres sont tenus en double, et un exemplaire est déposé au greffe du tribunal. C’est pourquoi il existe souvent deux collections : celle de la paroisse et celle du greffe. Si une page manque dans l’une, elle est peut-être dans l’autre.',
          en: '<strong>1667</strong>, Civil Ordinance of Saint-Germain-en-Laye: registers are kept in two copies, one of which is deposited with the court clerk. This is why two collections often exist, the parish copy and the clerk’s copy. If a page is missing from one, it may survive in the other.',
        },
        {
          fr: '<strong>1736</strong>, déclaration royale du 9 avril : les deux exemplaires sont des originaux, signés l’un et l’autre.',
          en: '<strong>1736</strong>, Royal Declaration of 9 April: both copies are originals, each one signed.',
        },
        {
          fr: '<strong>1792</strong>, loi du 20 septembre : l’état civil passe aux communes. On enregistre désormais les naissances, les mariages et les décès, et non plus les baptêmes et les sépultures.',
          en: '<strong>1792</strong>, Law of 20 September: civil registration passes to the municipalities. From then on, births, marriages and deaths are recorded, no longer baptisms and burials.',
        },
        {
          fr: '<strong>1793 à 1805</strong> : les actes sont datés selon le calendrier républicain (« 15 brumaire an III »). Le calendrier grégorien revient le 1ᵉʳ janvier 1806. Une table de concordance permet de convertir les dates.',
          en: '<strong>1793 to 1805</strong>: records are dated by the French Republican calendar (“15 Brumaire, Year III”). The Gregorian calendar returned on 1 January 1806. A conversion table turns these dates into ordinary ones.',
        },
      ],
    },
    {
      id: 'ecriture',
      titre: { fr: 'Déchiffrer l’écriture', en: 'Deciphering the handwriting' },
      paragraphes: [
        {
          fr: 'Le « s long » (ſ) ressemble à un f sans barre. Le u et le v, le i et le j ne sont pas distingués comme aujourd’hui. Les accents sont rares, la ponctuation presque absente, les majuscules au hasard.',
          en: 'The “long s” (ſ) looks like an f without its crossbar. U and v, i and j are not distinguished as they are today. Accents are rare, punctuation nearly absent, capital letters random.',
        },
        {
          fr: 'Les mots fréquents sont abrégés : une lettre en exposant ou un trait au-dessus signale un mot raccourci (« led. » pour ledit, « lad. » pour ladite). Les années sont souvent écrites en toutes lettres (« mil six cent deux »).',
          en: 'Frequent words are abbreviated: a raised letter or a stroke above the line marks a shortened word (“led.” for <em>ledit</em>, “the said”). Years are often written out in words (“mil six cent deux”, 1602).',
        },
        {
          fr: '<strong>Les noms propres n’ont pas d’orthographe fixe.</strong> La même famille s’écrit de plusieurs façons d’un acte à l’autre, selon le curé : cherchez toujours les variantes (Le Sage, Lesage ; Thébault, Thibault, Thébaud).',
          en: '<strong>Surnames have no fixed spelling.</strong> The same family is written several ways from one record to the next, depending on the priest: always search for variants (Le Sage, Lesage; Thébault, Thibault, Thébaud).',
        },
        {
          fr: 'Beaucoup d’actes se terminent par la mention que les parents ou les témoins « ne savent signer ». Une signature, à l’inverse, est un indice précieux pour distinguer deux homonymes.',
          en: 'Many records end by noting that the parents or witnesses “do not know how to sign”. A signature, on the other hand, is a valuable clue to tell two people with the same name apart.',
        },
      ],
    },
    {
      id: 'ia',
      titre: { fr: 'Ce que l’IA change, et ce qu’elle ne change pas', en: 'What AI changes, and what it does not' },
      paragraphes: [
        {
          fr: 'L’intelligence artificielle lit en quelques heures des pages qu’il faudrait des mois pour transcrire à la main, et elle rapproche les actes d’un registre à l’autre. Mais elle se trompe, surtout sur les noms propres et les dates. Ses transcriptions sont des brouillons : avant de citer un nom, revenez toujours à l’image d’origine.',
          en: 'Artificial intelligence reads in a few hours pages that would take months to transcribe by hand, and it connects records from one register to the next. But it makes mistakes, especially with proper names and dates. Its transcriptions are drafts: always go back to the original image before quoting a name.',
        },
      ],
    },
    {
      id: 'trouver',
      titre: { fr: 'Où trouver les registres', en: 'Where to find the registers' },
      paragraphes: [
        {
          fr: 'En France, les registres anciens sont conservés par les archives départementales. Beaucoup sont numérisés et consultables gratuitement sur leur site : cherchez la commune, puis la paroisse et les années. Le nom de la commune actuelle peut différer de celui de l’ancienne paroisse, quand des communes ont fusionné.',
          en: 'In France, old registers are kept by the departmental archives (one per <em>département</em>). Many are digitised and free to browse on their websites: look up the town, then the parish and the years. Today’s town name may differ from the old parish name where towns have merged.',
        },
      ],
    },
  ],
};
