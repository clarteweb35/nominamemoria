// Page « Qui sommes-nous / About us » (/a-propos/) : qui porte le programme, pourquoi deux noms, ou va l'argent.
// But : qu'un donateur ne soit jamais surpris de voir le nom de l'association locale sur HelloAsso.
import { PROGRAMME } from '../programme.mjs';
import { attr, dateLongue, MONOGRAMME, nomOrne, villagePilote } from './commun.mjs';

// o : outils de la langue de la page (voir outils() dans commun.mjs) ; dateMaj : calculee par construire.mjs.
export function pageAPropos(villages, o, dateMaj) {
  const { lang, t, bloc, page, racineDe, lien, boutonHautDon } = o;
  const racine = racineDe(1);
  const p = PROGRAMME.porteur;
  const pilote = villagePilote(villages);
  const a = pilote.association;

  const contenu = `
<section class="legal apropos">
  <div class="conteneur etroit">
    <span class="surtitre">${t({ fr: 'Qui sommes-nous ?', en: 'Who are we?' })}</span>
    ${bloc('h1', { fr: `${PROGRAMME.nom} est un programme de l’${p.nom}`, en: `${PROGRAMME.nom} is a programme run by ${p.nom}` })}

    <div class="carte-porteur">
      <img src="${racine}${p.logo}" alt="${attr('Logo ' + p.nom)}" width="88" height="88">
      <div>
        <strong>${p.nom}</strong> — ${p.nomComplet}<br>
        ${t({ fr: 'Association loi 1901 (France)', en: 'French non-profit association (1901 law)' })} · RNA ${p.rna}<br>
        <a href="${p.pageAssociation}" target="_blank" rel="noopener">${t({ fr: 'Voir le site de l’association', en: 'Visit the association’s website (in French)' })} ↗</a>
      </div>
    </div>

    <div class="rubrique">
      ${bloc('h2', { fr: 'Pourquoi deux noms ?', en: 'Why two names?' })}
      ${bloc('p', {
        fr: `L’<strong>${p.nom}</strong> (${p.nomComplet}) est une ${p.presentation.fr}`,
        en: `<strong>${p.nom}</strong> (${p.nomComplet}, “${p.nomTraduit}”) is a ${p.presentation.en}`,
      })}
      ${bloc('p', {
        fr: `<strong>${PROGRAMME.nom}</strong> (« les noms, la mémoire » en latin) est le nom de ce projet, pensé pour être repris par d’autres villages. ${pilote.nom} en est le village pilote, et l’${p.nom} en est le porteur.`,
        en: `<strong>${PROGRAMME.nom}</strong> (Latin for “names, memory”) is the name of this project, designed to be taken up by other villages. ${pilote.nom} is the pilot village, and ${p.nom} runs the programme.`,
      })}
    </div>

    <div class="rubrique encadre-don">
      ${bloc('h2', { fr: 'Où va votre don ?', en: 'Where does your gift go?' })}
      ${bloc('p', {
        fr: `<strong>Directement à l’association du village.</strong> Pour ${pilote.nom}, c’est l’${a.sigle}. Les dons et adhésions passent par <strong>HelloAsso</strong>, la plateforme de paiement des associations françaises : sur sa page, vous verrez le nom complet de l’association, <strong>« ${a.nom} »</strong>. C’est bien nous.`,
        en: `<strong>Directly to the village’s association.</strong> For ${pilote.nom}, that is ${a.sigle}. Gifts and memberships go through <strong>HelloAsso</strong>, the French payment platform for non-profits: on its page you will see the association’s full name, <strong>“${a.nom}”</strong>. That is us.`,
      })}
      ${bloc('p', {
        fr: 'Aucun intermédiaire ne prélève de part sur votre don. HelloAsso propose une contribution volontaire à son propre fonctionnement : elle est facultative.',
        en: 'No intermediary takes a share of your gift. HelloAsso suggests a voluntary tip for its own running costs: it is optional.',
      })}
      ${bloc('p', {
        fr: '<strong>Aucun reçu fiscal ni avantage fiscal n’est garanti à ce stade</strong> : une demande de rescrit mécénat est en préparation auprès de l’administration fiscale française.',
        en: `<strong>No tax receipt or tax benefit can be promised at this stage</strong>: a request for a tax-deductibility ruling is being prepared with the French tax authorities. ${p.nom} is not a US 501(c)(3) organisation.`,
      })}
    </div>

    <div class="rubrique">
      ${bloc('h2', { fr: 'Les personnes derrière le projet', en: 'The people behind the project' })}
      ${bloc('p', {
        fr: `Le bureau de l’${p.nom}, élu lors de l’assemblée générale constitutive du ${dateLongue(p.dateAssemblee, lang)} :`,
        en: `The ${p.nom} board, elected at the founding general meeting on ${dateLongue(p.dateAssemblee, lang)}:`,
      })}
      <ul class="liste-bureau">
        ${p.bureau.map((m) => `<li><strong>${m.nom}</strong> — ${t(m.role)}</li>`).join('\n        ')}
      </ul>
      ${bloc('p', {
        fr: `L’association est déclarée en préfecture le ${dateLongue(p.dateDeclaration, lang)} et publiée au Journal officiel des associations (JOAFE) sous le numéro RNA ${p.rna}. Siège : ${p.siege}.`,
        en: `The association was registered with the prefecture on ${dateLongue(p.dateDeclaration, lang)} and is published in the French Official Journal of associations (JOAFE), RNA number ${p.rna}. Registered office: ${p.siege}.`,
      })}
      <p><a href="#" class="bouton bouton-bleu courriel" data-courriel="${p.courrielInverse}" data-sujet="Nomina Memoria : question / question">${t({ fr: 'Poser une question', en: 'Ask us a question' })}</a></p>
    </div>

    <div class="rubrique">
      ${bloc('h2', { fr: 'Soutenir un village', en: 'Support a village' })}
      <ul class="liste-bureau">
        ${villages.map((v) => `<li><a href="${lien(racine)}${v.slug}/#donner">${v.nom}</a> — ${t({ fr: `association locale : ${v.association.sigle}`, en: `local association: ${v.association.sigle}` })}</li>`).join('\n        ')}
      </ul>
    </div>

    <p class="retour"><a href="${lien(racine)}">← ${t({ fr: 'Retour à l’accueil', en: 'Back to home page' })}</a></p>
  </div>
</section>
`;

  const pied = `
    <div><strong class="clair">${PROGRAMME.nom}</strong> · ${t(PROGRAMME.accroche)}</div>
    <div>${t({ fr: 'Villages :', en: 'Villages:' })} ${villages.map((v) => `<a href="${lien(racine)}${v.slug}/">${v.nom}</a>`).join(' · ')}</div>`;

  return page({
    titre: `${PROGRAMME.nom} — ${t({ fr: 'Qui sommes-nous', en: 'About us' })}`,
    description: t({
      fr: `Nomina Memoria est un programme porté par l’${p.nom}, association de ${p.commune} (Bretagne). Qui nous sommes et où va votre don.`,
      en: `Nomina Memoria is a programme run by ${p.nom}, a French non-profit in ${p.commune} (Brittany). Who we are and where your gift goes.`,
    }),
    chemin: 'a-propos/',
    nomFil: t({ fr: 'Qui sommes-nous', en: 'About us' }),
    racine,
    imagePartage: '',
    marque: `<a href="${lien(racine)}" class="marque">${MONOGRAMME}<span>${nomOrne()}</span></a>`,
    dateMaj,
    boutonHaut: boutonHautDon(racine, pilote),
    contenu,
    pied,
  });
}
