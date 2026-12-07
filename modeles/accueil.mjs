// Page d'accueil. But n°1 : financer l'association du village pilote (l'A3PC) ; chaque section mene au don ou au contact.
// La duplication a d'autres villages n'est qu'un argument secondaire, en bas de page.
import { PROGRAMME, SEO, FAQ, REPERES, LANGUES_ENCART_ADHESION } from '../programme.mjs';
import { attr, MONOGRAMME, nomOrne, villagePilote } from './commun.mjs';
import { guirlande, NOEL } from './guirlande.mjs';

// « Le plus ancien registre de X date de 1602 : avant Jamestown (1607), le Mayflower (1620) et Harvard (1636). »
// Seuls les reperes posterieurs au premier registre sont cites ; rien si le village n'en a aucun.
function phraseAnciennete(v) {
  const reperes = v.premierRegistre ? REPERES.filter((r) => r.annee > v.premierRegistre) : [];
  if (!reperes.length) return null;
  const liste = (lang, et) => {
    const noms = reperes.map((r) => `${r[lang]} (${r.annee})`);
    return noms.length > 1 ? `${noms.slice(0, -1).join(', ')} ${et} ${noms.at(-1)}` : noms[0];
  };
  return {
    fr: `Le plus ancien registre de ${v.nom} date de ${v.premierRegistre} : avant ${liste('fr', 'et')}.`,
    en: `The oldest register of ${v.nom} dates from ${v.premierRegistre}: older than ${liste('en', 'and')}.`,
  };
}

// o : outils de la langue de la page (voir outils() dans commun.mjs) ; dateMaj : calculee par construire.mjs.
export function pageAccueil(villages, o, dateMaj, registres) {
  const { lang, t, bloc, page, sectionFaq, donneesFaq, sectionMethode, racineDe, lien, lienDon, boutonHautDon, actionDon } = o;
  const racine = racineDe(0);
  const p = PROGRAMME.porteur;
  const pilote = villagePilote(villages);
  const faq = FAQ(pilote);
  const fond = `${racine}images/${pilote.slug}/${pilote.recit.figure.src}`;
  const a = pilote.association;
  const L = lien(racine);
  const don = lienDon(racine, pilote);
  const anciennete = phraseAnciennete(pilote);
  const adhesion = pilote.dons.cartes.find((c) => c.adhesion && c.lien);
  if (!adhesion) throw new Error(`villages/${pilote.slug}.mjs : il manque une carte de don « adhesion: true » avec un lien.`);
  const boutonDonner = (classe = 'bouton-or') => `<a href="${don}" class="bouton ${classe}">${t({ fr: `Donner à l’${a.sigle}`, en: `Donate to ${a.sigle}` })} →</a>`;
  const boutonPartenariat = (classe) => `<a class="bouton ${classe} courriel" href="#" data-courriel="${p.courrielInverse}" data-sujet="Nomina Memoria : partenariat / partnership">${t({ fr: 'Proposer un partenariat', en: 'Discuss a partnership or a grant' })}</a>`;

  const contenu = `
<!-- ============ EN-TETE ============ -->
<section class="heros heros-programme" style="background-image: linear-gradient(180deg, rgba(15,29,48,.72) 0%, rgba(15,29,48,.85) 60%, rgba(15,29,48,.98) 100%), url('${fond}')">
  <div class="conteneur">
    <!-- La premiere ligne fait partie du titre principal : elle porte les mots que l'on cherche (registres paroissiaux, parish registers) -->
    <h1 class="titre-programme"><span class="dates">${t({ fr: `Registres paroissiaux · ${pilote.lieu.fr} · depuis ${pilote.premierRegistre ?? pilote.periode}`, en: 'Four centuries of European parish registers' })}</span>${nomOrne()}</h1>
    ${bloc('p', PROGRAMME.accroche, 'sous-titre')}
    ${bloc('p', {
      fr: `Quatre siècles de vies dorment dans les registres de ${pilote.nom}, écrits à la plume, que presque personne ne sait plus lire. L’${a.sigle}, une association de bénévoles, les déchiffre avec l’intelligence artificielle, les vérifie et les publie gratuitement. Pour aller plus loin, elle a besoin de vous.`,
      en: `Across Europe, four centuries of ordinary lives lie in parish registers written in quill and ink, some older than the Mayflower. In ${pilote.nom}, France, ${a.sigle}, a volunteer association, is reading them again with artificial intelligence, checking them and publishing them free of charge. To go further, it needs your support.`,
    }, 'accroche')}
    <div class="actions">
      ${boutonDonner()}
      <a href="#recherche" class="bouton bouton-clair">${t({ fr: 'Universités et mécènes', en: 'Fund the research' })}</a>
      <a href="#archives" class="bouton bouton-clair">${t({ fr: 'Les archives lues', en: 'Search the records' })}</a>
    </div>
    <a class="porte-par" href="${L}a-propos/">
      <img src="${racine}${p.logo}" alt="" width="34" height="34">
      <span>${t({ fr: `Porté par l’<strong>${p.nom}</strong>, association de ${p.commune} (France) · Qui sommes-nous ?`, en: `Run by <strong>${p.nom}</strong>, a non-profit in ${p.commune}, France · About us` })}</span>
    </a>
    <!-- Legende du document en fond, dans l'espace libre a droite (sous les boutons sur petit ecran) -->
    <aside class="credit">
      <span class="credit-titre">📜 ${t({ fr: 'En arrière-plan', en: 'In the background' })}</span>
      ${bloc('p', pilote.recit.figure.legende)}
      <p class="credit-source">${pilote.recit.figure.source}</p>
      ${pilote.recit.figure.transcription ? `<a href="${pilote.recit.figure.transcription}" target="_blank" rel="noopener">${t({ fr: 'Lire la transcription', en: 'Read the transcription (in French)' })} ↗</a>` : ''}
    </aside>
  </div>
</section>

<!-- ============ ADHERER ET CHERCHER SES ANCETRES ============ -->
${!LANGUES_ENCART_ADHESION.includes(lang) ? '' : `<section class="adherer${NOEL ? ' adherer-noel' : ''}" id="adherer">
  ${NOEL ? guirlande() : ''}
  <div class="conteneur etroit">
    <span class="surtitre">${t({ fr: `Adhérer à l’${a.sigle}`, en: `Join ${a.sigle}` })}</span>
    ${bloc('h2', NOEL
      ? { fr: 'Trouvez vos ancêtres pour Noël et impressionnez vos proches en mangeant de la bûche', en: 'Find your ancestors for Christmas and impress your family over the yule log' }
      : { fr: 'Adhérez et cherchez vos ancêtres', en: 'Join us and search for your ancestors' })}
    ${bloc('p', {
      fr: `Vos proches viennent de ${pilote.nom} ou d’ailleurs ? Rejoignez l’${a.sigle}, l’association de bénévoles qui porte Nomina Memoria, et partez à leur recherche.`,
      en: `Did your family come from ${pilote.nom}, or from somewhere else? Join ${a.sigle}, the volunteer association behind Nomina Memoria, and go looking for them.`,
    })}
    ${bloc('p', {
      fr: 'La méthode tient en quatre gestes : partir de ce que l’on sait (noms, dates, villages), trouver le registre aux Archives, faire lire la vieille écriture par l’intelligence artificielle, puis vérifier soi-même sur l’image. L’IA se trompe, surtout sur les noms : rien n’est sûr sans l’acte.',
      en: 'The method takes four steps: start from what you know (names, dates, villages), find the register in the archives, let artificial intelligence read the old handwriting, then check it yourself against the image. AI makes mistakes, especially with names: nothing is certain without the record.',
    })}
    ${bloc('p', {
      fr: `Les adhérents, où qu’ils vivent, utilisent gratuitement ThotSync, notre outil qui télécharge les archives en ligne d’Ille-et-Vilaine. Et les registres que nous téléchargeons et lisons sont partagés ici : ils peuvent servir à d’autres familles. <a href="${L}archives/">Voir les archives déjà lues</a>.`,
      en: `Members, wherever they live, can use ThotSync for free, our tool that downloads the online archives of Ille-et-Vilaine. And the registers we download and read are shared here, so that other families can use them. <a href="${L}archives/">See the records already read</a>.`,
    })}
    <div class="actions">
      <a class="bouton bouton-or" href="${adhesion.lien}" target="_blank" rel="noopener">${t(adhesion.bouton)} · ${t(adhesion.montant)} →</a>
      <a class="bouton bouton-contour courriel" href="#" data-courriel="${p.courrielInverse}" data-sujet="Nomina Memoria : chercher mes ancêtres / find my ancestors">${t({ fr: 'Nous écrire', en: 'Write to us' })}</a>
    </div>
  </div>
</section>`}

<!-- ============ LE CONSTAT ============ -->
<section class="recit">
  <div class="conteneur etroit">
    <span class="surtitre">${t({ fr: 'Pourquoi', en: 'Why' })}</span>
    ${bloc('h2', { fr: 'La mémoire des gens, pas celle des rois', en: 'The memory of people, not of kings' })}
    ${bloc('p', {
      fr: 'Les grandes villes ont leurs historiens. Les villages, eux, n’ont souvent que leurs registres : baptêmes, mariages, sépultures, tenus à la plume depuis le XVIᵉ ou le XVIIᵉ siècle. Ils sont numérisés et consultables en ligne, mais l’écriture ancienne décourage, et le travail est immense.',
      en: 'Kings and cities have their historians. Villages have only their parish registers: baptisms, weddings and burials, kept in quill and ink since the 16th and 17th centuries, generation after generation. They are the oldest written trace of millions of ordinary families, including the ancestors of many Americans. They have been digitised, but old handwriting defeats almost every reader, and the task is immense.',
    })}
    ${anciennete ? bloc('p', anciennete, 'anciennete') : ''}
    ${bloc('p', { fr: 'Si vos ancêtres viennent d’Europe, leurs noms sont dans un de ces registres.', en: 'If your ancestors came from Europe, their names are in one of these registers.' }, 'citation')}
    ${bloc('p', {
      fr: 'L’intelligence artificielle change la donne : elle rend ce travail possible pour une petite équipe de bénévoles, à condition de rester honnête sur ses erreurs. Ce qui manque aujourd’hui, ce sont les moyens.',
      en: 'Artificial intelligence changes everything: it makes this work possible for a small team of volunteers, as long as we stay honest about its mistakes. What is missing now is funding.',
    })}
  </div>
</section>

<!-- ============ UNIVERSITES ET MECENES (cible principale de la version anglaise) ============ -->
<section class="transparence" id="recherche">
  <div class="conteneur etroit">
    <span class="surtitre">${t({ fr: 'Universités, chercheurs, mécènes', en: 'Universities, foundations, patrons' })}</span>
    ${bloc('h2', { fr: 'Financer quatre siècles de recherche', en: 'Fund four centuries of research' })}
    <div class="carte apparait">
      ${bloc('p', {
        fr: `Humanités numériques, démographie historique, paléographie assistée par IA, histoire sociale : ${pilote.nom} offre une série continue de sources sur quatre siècles (registres paroissiaux, état civil, recensements, cadastre), assez complète pour une vraie recherche, assez petite pour en voir le bout.`,
        en: `Digital humanities, historical demography, AI-assisted palaeography, social history: ${pilote.nom} offers an unbroken run of sources across four centuries (parish registers, civil records, censuses, land surveys), complete enough for real research and small enough to finish.`,
      })}
      ${bloc('p', {
        fr: 'Votre soutien finance ce qui rend ce travail possible : les abonnements d’IA, le matériel des bénévoles et le temps de vérifier chaque acte sur l’original. Les universités peuvent aussi s’associer par des projets d’étudiants, des stages ou une relecture experte.',
        en: 'Your support pays for what makes this work possible: AI subscriptions, equipment for volunteers, and the time to check every record against the original. Universities can also take part through student projects, internships and expert review.',
      })}
      ${bloc('p', {
        fr: `Le projet est porté par l’<strong>${p.nom}</strong> (${p.nomComplet}), association loi 1901 de ${p.commune}, en France. <a href="${L}a-propos/">Qui sommes-nous ?</a>`,
        en: `The project is run by <strong>${p.nom}</strong> (${p.nomComplet}), a French non-profit based in ${p.commune}, France. <a href="${L}a-propos/">About us</a>`,
      })}
      <div class="actions">
        ${boutonPartenariat('bouton-bleu')}
        ${boutonDonner()}
      </div>
    </div>
  </div>
</section>

${sectionMethode({
    fr: `<strong>Ce qui est financé à ${pilote.nom} profite à tous.</strong> La méthode et les outils sont publiés librement : votre soutien aide aussi les autres villages qui voudront s’en servir.`,
    en: `<strong>What you fund in ${pilote.nom} benefits everyone.</strong> The method and tools are published openly, so your support also helps every other village that wants to use them.`,
  })}

<!-- ============ LES AUTRES RECHERCHES ============ -->
<section class="recit" id="archives">
  <div class="conteneur etroit">
    <span class="surtitre">${t({ fr: 'Au-delà du village pilote', en: 'Beyond the pilot village' })}</span>
    ${bloc('h2', { fr: 'D’autres recherches, offertes à tous', en: 'More research, free for everyone' })}
    ${bloc('p', {
      fr: 'Un registre lu pour une famille sert à toutes les autres. Ces documents sont publiés avec leur source, pour que chacun cherche, croise et complète.',
      en: 'A register read for one family serves all the others. These documents are published with their sources, so that anyone can search, cross-check and add to them.',
    })}
    ${registres.map((r) => `<div class="carte apparait autre-recherche"><h3><a href="${L}archives/${r.slug}/">${t(r.titre)}</a></h3>${bloc('p', r.resume)}</div>`).join('\n    ')}
    <p><a class="lien-fleche" href="${L}archives/">${t({ fr: 'Toutes les archives lues', en: 'All records already read' })} →</a></p>
  </div>
</section>

<!-- ============ SOUTENIR LE PROJET ============ -->
<section class="dons" id="soutenir">
  <div class="conteneur">
    <span class="surtitre">${t({ fr: 'Votre soutien', en: 'Your support' })}</span>
    ${bloc('h2', { fr: `Votre don va directement à l’${a.sigle}`, en: `Your gift goes directly to ${a.sigle}` })}
    ${bloc('p', {
      fr: `L’${a.sigle} est l’association de bénévoles qui mène les recherches à ${pilote.nom}. Ce que vous donnez sert directement au travail : abonnements d’IA, ordinateurs, temps de vérification. ${pilote.nom} d’abord, mais ce soutien peut aussi permettre de lire les archives d’autres communes. <a href="${L}a-propos/">Qui sommes-nous ?</a>`,
      en: `${a.sigle} is the volunteer association that carries out the research in ${pilote.nom}. What you give goes straight into the work: AI subscriptions, computers, time to check every record. ${pilote.nom} comes first, but your support can also help read the records of other places. <a href="${L}a-propos/">About us</a>`,
    }, 'intro')}
    <div class="grille grille-villages">
      ${villages.map((v) => `
      <a class="village apparait" href="${L}${v.slug}/">
        <img src="${racine}images/${v.slug}/${v.images.entete}" alt="${attr(v.nom)}" loading="lazy">
        <div class="village-texte">
          <span class="etiquette">${t(v.statut)}</span>
          <h3>${v.nom}</h3>
          <span class="lieu">${t(v.lieu)} · ${v.periode}</span>
          ${bloc('p', v.resume)}
          <span class="lien-fleche">${t({ fr: `Découvrir le projet et donner`, en: `See the project and donate` })} →</span>
        </div>
      </a>`).join('')}
    </div>
    <div class="actions centre">${boutonDonner()}</div>
  </div>
</section>

${sectionFaq(faq, { surtitre: { fr: 'Questions fréquentes', en: 'Frequently asked questions' }, titre: { fr: 'Tout savoir sur Nomina Memoria', en: 'Everything about Nomina Memoria' } })}

<!-- ============ ET AILLEURS ? (but secondaire : la duplication) ============ -->
<section class="ailleurs" id="lancer">
  <div class="conteneur etroit">
    ${bloc('p', {
      fr: `<strong>Et votre village ?</strong> La méthode est faite pour être reprise : une association locale, des archives en ligne, quelques bénévoles, et le retour d’expérience de ${pilote.nom}.`,
      en: `<strong>What about your village?</strong> The method is made to be reused: a local association, archives online, a few volunteers, and the experience of ${pilote.nom}.`,
    })}
    <a class="courriel" href="#" data-courriel="${p.courrielInverse}" data-sujet="Nomina Memoria : lancer mon village / start my village">${t({ fr: 'Nous parler de votre village', en: 'Tell us about your village' })} →</a>
  </div>
</section>

<!-- ============ APPEL FINAL ============ -->
<section class="final" style="background-image: linear-gradient(180deg, rgba(15,29,48,.88), rgba(15,29,48,.96)), url('${racine}images/${pilote.slug}/${pilote.images.final}')">
  <div class="conteneur etroit">
    ${bloc('h2', { fr: 'Ils ont vécu, aimé, travaillé il y a quatre siècles. Aidez-nous à leur rendre leur nom.', en: 'They lived, loved and worked four centuries ago. Help us give them back their names.' })}
    <div class="actions">
      ${boutonDonner()}
      ${boutonPartenariat('bouton-clair')}
    </div>
  </div>
</section>
`;

  const pied = `
    <div>
      <strong class="clair">${PROGRAMME.nom}</strong> · ${t(PROGRAMME.accroche)}<br>
      ${t({ fr: 'Porté par l’', en: 'Run by ' })}<a href="${p.site}" target="_blank" rel="noopener">${p.nom}</a> · ${p.commune}, France
    </div>
    <div>
      <a href="${don}">${t({ fr: `Donner à l’${a.sigle}`, en: `Donate to ${a.sigle}` })}</a> ·
      ${villages.map((v) => `<a href="${L}${v.slug}/">${v.nom}</a>`).join(' · ')}
    </div>`;

  return page({
    titre: t(SEO.accueil.titre),
    description: t(SEO.accueil.description).replace('{village}', pilote.nom),
    chemin: '',
    racine,
    dateMaj,
    imagePartage: `images/${pilote.slug}/${pilote.images.partage}`,
    imageFond: fond,
    action: actionDon(pilote),
    imageAlt: t(pilote.recit.figure.alt),
    donnees: [donneesFaq(faq)],
    marque: `<a href="${L}" class="marque">${MONOGRAMME}<span>${nomOrne()}</span></a>`,
    boutonHaut: boutonHautDon(racine, pilote),
    contenu,
    pied,
  });
}
