// Page « Lire les registres paroissiaux anciens » (/guide/), faite a partir de guide.mjs.
// But : repondre aux genealogistes qui cherchent comment lire un registre, puis les mener aux archives du village pilote et au don.
import { PROGRAMME } from '../programme.mjs';
import { GUIDE } from '../guide.mjs';
import { MONOGRAMME, nomOrne, villagePilote } from './commun.mjs';

// o : outils de la langue de la page (voir outils() dans commun.mjs) ; dateMaj : calculee par construire.mjs.
export function pageGuide(villages, o, dateMaj) {
  const { lang, t, bloc, page, racineDe, lien, boutonHautDon, lienDon } = o;
  const racine = racineDe(1);
  const pilote = villagePilote(villages);
  const a = pilote.association;
  const L = lien(racine);

  const contenu = `
<section class="legal guide">
  <div class="conteneur etroit">
    <span class="surtitre">${t(GUIDE.surtitre)}</span>
    ${bloc('h1', GUIDE.titre)}
    ${bloc('p', GUIDE.intro, 'intro')}
    <nav class="sommaire" aria-label="${t({ fr: 'Sommaire', en: 'Contents' })}">
      <ol>${GUIDE.sections.map((s) => `<li><a href="#${s.id}">${t(s.titre)}</a></li>`).join('')}</ol>
    </nav>
    ${GUIDE.sections.map((s) => `
    <div class="rubrique" id="${s.id}">
      ${bloc('h2', s.titre)}
      ${s.paragraphes.map((p) => bloc('p', p)).join('\n      ')}
    </div>`).join('')}

    <div class="rubrique encadre-don">
      ${bloc('h2', { fr: `Un exemple : ${pilote.nom}, registres depuis ${pilote.premierRegistre ?? pilote.periode}`, en: `An example: ${pilote.nom}, registers since ${pilote.premierRegistre ?? pilote.periode}` })}
      ${bloc('p', {
        fr: `À ${pilote.nom}, en Bretagne, l’${a.sigle} déchiffre ainsi quatre siècles de registres avec l’IA et des bénévoles, et publie tout gratuitement. <a href="${L}${pilote.slug}/">Découvrir le projet</a>${pilote.familles ? ` · <a href="${L}${pilote.slug}/familles/">les noms de famille</a>` : ''}.`,
        en: `In ${pilote.nom}, Brittany, ${a.sigle} is deciphering four centuries of registers this way, with AI and volunteers, and publishing everything free of charge. <a href="${L}${pilote.slug}/">See the project</a>${pilote.familles ? ` · <a href="${L}${pilote.slug}/familles/">the family names</a>` : ''}.`,
      })}
      <p><a href="${lienDon(racine, pilote)}" class="bouton bouton-or">${t({ fr: `Soutenir l’${a.sigle}`, en: `Support ${a.sigle}` })}</a></p>
    </div>

    <p class="retour"><a href="${L}">← ${t({ fr: 'Retour à l’accueil', en: 'Back to home page' })}</a></p>
  </div>
</section>
`;

  const pied = `
    <div><strong class="clair">${PROGRAMME.nom}</strong> · ${t(PROGRAMME.accroche)}</div>
    <div>${t({ fr: 'Villages :', en: 'Villages:' })} ${villages.map((v) => `<a href="${L}${v.slug}/">${v.nom}</a>`).join(' · ')}</div>`;

  // Donnees structurees : un article de reference publie par l'association.
  const article = {
    '@type': 'Article',
    headline: t(GUIDE.titre),
    description: t(GUIDE.seo.description),
    inLanguage: lang,
    dateModified: dateMaj,
    author: { '@id': `${PROGRAMME.porteur.site}#association` },
    publisher: { '@id': `${PROGRAMME.porteur.site}#association` },
  };

  return page({
    titre: t(GUIDE.seo.titre),
    description: t(GUIDE.seo.description),
    chemin: 'guide/',
    racine,
    dateMaj,
    nomFil: t(GUIDE.titre),
    imagePartage: `images/${pilote.slug}/${pilote.images.partage}`,
    imageAlt: t(pilote.recit.figure.alt),
    donnees: [article],
    marque: `<a href="${L}" class="marque">${MONOGRAMME}<span>${nomOrne()}</span></a>`,
    boutonHaut: boutonHautDon(racine, pilote),
    contenu,
    pied,
  });
}
