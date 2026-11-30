// Page « introuvable » (404.html), servie par GitHub Pages pour toute adresse qui n'existe pas.
// Une seule page pour tout le site : elle ne sait pas dans quelle langue on la demande, elle parle donc
// toutes les langues. Elle peut s'afficher a n'importe quelle profondeur : liens depuis la racine (« / »).
import { PROGRAMME } from '../programme.mjs';
import { LANGUES, CODES_LANGUES, MONOGRAMME, nomOrne, villagePilote } from './commun.mjs';

const TEXTES = {
  titre: { fr: 'Cette page n’existe pas', en: 'This page does not exist' },
  texte: {
    fr: 'L’adresse est peut-être mal recopiée, ou la page a changé de place. Les registres, eux, sont toujours là.',
    en: 'The address may have been mistyped, or the page has moved. The registers, however, are still here.',
  },
  accueil: { fr: 'Retour à l’accueil', en: 'Back to the home page' },
};

export function pageIntrouvable(villages, o, dateMaj) {
  const { t, page, boutonHautDon } = o;
  const racine = '/';
  const pilote = villagePilote(villages);
  const don = (l) => ({ fr: `Donner à l’${pilote.association.sigle}`, en: `Donate to ${pilote.association.sigle}` })[l];

  const contenu = `
<section class="legal">
  <div class="conteneur etroit">
    ${[o.lang, ...CODES_LANGUES.filter((l) => l !== o.lang)].map((l) => `
    <div class="rubrique" lang="${l}">
      <h${l === o.lang ? '1' : '2'}>${TEXTES.titre[l]}</h${l === o.lang ? '1' : '2'}>
      <p>${TEXTES.texte[l]}</p>
      <p class="retour"><a href="${racine}${LANGUES[l].prefixe}">← ${TEXTES.accueil[l]}</a> · <a href="${racine}${LANGUES[l].prefixe}${pilote.slug}/#donner">${don(l)}</a></p>
    </div>`).join('')}
  </div>
</section>
`;

  return page({
    titre: `${PROGRAMME.nom} — ${t(TEXTES.titre)}`,
    description: t(TEXTES.texte),
    chemin: '404.html',
    racine,
    dateMaj,
    erreur: true,
    marque: `<a href="${racine}" class="marque">${MONOGRAMME}<span>${nomOrne()}</span></a>`,
    boutonHaut: boutonHautDon(racine, pilote),
    contenu,
    pied: `<div><strong class="clair">${PROGRAMME.nom}</strong> · ${t(PROGRAMME.accroche)}</div>`,
  });
}
