// Rubrique « Archives » : la liste des registres publies (/archives/) et une page par registre (/archives/<slug>/).
// But : donner a tous les chercheurs l'acte, sa transcription et sa source, les inviter a croiser et completer,
// et rappeler que la lecture se finance. On publie des documents, jamais un arbre genealogique.
import { PROGRAMME } from '../programme.mjs';
import { MONOGRAMME, attr, nomOrne, villagePilote } from './commun.mjs';

const echappe = (s) => attr(s).replace(/>/g, '&gt;');
const sansAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
// Nom de famille : dernier mot, sans les lectures proposees entre crochets.
const patronyme = (personne) => personne.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).at(-1);
// « 2-3 » -> [2, 3]
export const imagesActe = (a) => {
  const [de, a_ = de] = a.image.split('-').map(Number);
  return Array.from({ length: a_ - de + 1 }, (_, i) => de + i);
};
const numeroImage = (n) => `image-${String(n).padStart(2, '0')}.webp`;

// Ce qui est commun aux deux pages : le don (a l'association qui porte le programme) et l'appel a contribuer.
function cadre(villages, o, racine, contenu) {
  const { t, bloc, lien, lienDon } = o;
  const p = PROGRAMME.porteur;
  const pilote = villagePilote(villages);
  return `
<section class="legal registre">
  <div class="conteneur">
${contenu}
    <div class="etroit">
      <div class="rubrique encadre-don">
        ${bloc('h2', { fr: 'Cherchez, croisez, complétez', en: 'Search, cross-check, add to it' })}
        ${bloc('p', {
          fr: 'Une erreur de lecture, une famille reconnue, un document pas encore exploité ? Écrivez-nous : ce que l’un trouve sert à tous les autres.',
          en: 'Spotted a misreading, recognised a family, know of a document nobody has used yet? Write to us: what one researcher finds helps all the others.',
        })}
        ${bloc('p', {
          fr: `Lire les registres demande du temps et des outils. Les dons vont à l’${p.nom}, l’association de ${p.commune} qui porte Nomina Memoria, et soutiennent ce travail.`,
          en: `Reading these registers takes time and tools. Gifts go to ${p.nom}, the association in ${p.commune}, France, that runs Nomina Memoria, and support this work.`,
        })}
        <p>
          <a href="${lienDon(racine, pilote)}" class="bouton bouton-or">${t({ fr: 'Financer la recherche', en: 'Fund the research' })}</a>
          <a href="#" class="bouton bouton-bleu courriel" data-courriel="${p.courrielInverse}" data-sujet="Nomina Memoria : archives">${t({ fr: 'Nous écrire', en: 'Write to us' })}</a>
        </p>
      </div>
      <p class="retour"><a href="${lien(racine)}">← ${PROGRAMME.nom}</a></p>
    </div>
  </div>
</section>
`;
}

function commun(villages, o, racine) {
  const { t, lien, boutonHautDon } = o;
  return {
    marque: `<a href="${lien(racine)}" class="marque">${MONOGRAMME}<span>${nomOrne()}</span></a>`,
    boutonHaut: boutonHautDon(racine, villagePilote(villages)),
    pied: `
    <div><strong class="clair">${PROGRAMME.nom}</strong> · ${t(PROGRAMME.accroche)}</div>
    <div><a href="${lien(racine)}archives/">Archives</a> · <a href="${lien(racine)}">${PROGRAMME.nom}</a></div>`,
  };
}

export function pageListeArchives(registres, villages, o, dateMaj) {
  const { t, bloc, page, racineDe, lien } = o;
  const racine = racineDe(1);
  const paroissiaux = registres.filter((r) => r.type === 'paroissial');
  const titre = { fr: 'Les archives déjà lues', en: 'Records already read' };
  const contenu = `
    <div class="etroit">
      <span class="surtitre">Archives</span>
      ${bloc('h1', titre)}
      ${bloc('p', {
        fr: 'Des registres lus en entier, avec les images et la source exacte, offerts à tous ceux qui cherchent. Ils peuvent concerner n’importe quelle commune, au-delà des villages du programme.',
        en: 'Registers read from cover to cover, with images and exact source, free for every researcher. They may come from any village, beyond those that have joined the programme.',
      }, 'intro')}
      <section class="recherche-globale" data-recherche-globale data-index="${racine}archives/recherche-actes.json" data-base="${lien(racine)}" data-aucun="${attr(t({ fr: 'Aucun résultat. Essayez une orthographe voisine, ou un seul mot.', en: 'No result. Try a similar spelling, or a single word.' }))}" data-resultats="${attr(t({ fr: 'résultat(s)', en: 'result(s)' }))}" data-lire="${attr(t({ fr: 'Lire dans la transcription', en: 'Read in the transcription' }))}" data-plus="${attr(t({ fr: 'Voir plus', en: 'Show more' }))}" data-chargement="${attr(t({ fr: 'Chargement de l’index…', en: 'Loading the index…' }))}" hidden>
        ${bloc('h2', { fr: 'Chercher un nom dans toutes les archives', en: 'Search a name across all the records' })}
        <p><input type="search" data-rg-texte autocomplete="off" placeholder="${attr(t({ fr: 'Ex. : Maugère, Perrine Testard, La Claie…', en: 'E.g.: Maugère, Perrine Testard, La Claie…' }))}" aria-label="${attr(t({ fr: 'Nom, prénom ou lieu', en: 'Name, first name or place' }))}"></p>
        <p data-rg-etat aria-live="polite"></p>
        <ol data-rg-liste></ol>
        <p><button type="button" data-rg-plus hidden></button></p>
      </section>
      <ul>
        ${registres.filter((r) => r.type !== 'paroissial').map((r) => `<li><a href="${r.slug}/"><strong>${t(r.titre)}</strong></a><br>${t(r.resume)}</li>`).join('\n        ')}
      </ul>
      ${paroissiaux.length ? `${bloc('h2', { fr: 'Chaumeré : les registres paroissiaux, de 1602 à 1907', en: 'Chaumeré: parish registers, 1602 to 1907' })}
      <ul class="liste-compacte">
        ${paroissiaux.map((r) => `<li><a href="${r.slug}/">${r.periode}</a> · <span lang="fr">${r.nature.replace(/\s*\(.*$/, '')}</span> · ${r.actes.length} ${t({ fr: 'actes', en: 'records' })}</li>`).join('\n        ')}
      </ul>` : ''}
    </div>`;
  return page({
    titre: t({ fr: 'Archives lues : registres et actes en libre accès | Nomina Memoria', en: 'Records already read: free registers | Nomina Memoria' }),
    description: t({ fr: 'Registres anciens lus en entier, avec images et source, pour les généalogistes et les chercheurs.', en: 'Old French registers read in full, with images and sources, for genealogists and researchers.' }),
    chemin: 'archives/',
    racine,
    dateMaj,
    nomFil: 'Archives',
    contenu: cadre(villages, o, racine, contenu),
    ...commun(villages, o, racine),
  });
}

export function pageRegistre(r, villages, o, dateMaj) {
  if (r.type === 'paroissial') return pageParoissial(r, villages, o, dateMaj);
  if (r.type === 'tableau') return pageTableauJson(r, villages, o, dateMaj);
  if (r.type === 'texte') return pageTexte(r, villages, o, dateMaj);
  if (r.type === 'soldats') return pageSoldats(r, villages, o, dateMaj);
  if (r.type === 'recensement') return pageRecensement(r, villages, o, dateMaj);
  if (['naissances', 'couples', 'deces'].includes(r.type)) return pageTable(r, villages, o, dateMaj);
  const { lang, t, bloc, page, racineDe } = o;
  const racine = racineDe(2);
  const dossier = `${racine}images/${r.slug}/`;
  const noms = [...new Set(r.actes.flatMap((a) => [patronyme(a.epoux), patronyme(a.epouse)]))].sort((a, b) => a.localeCompare(b, 'fr'));
  const date = (iso) => `${iso.slice(8)}/${iso.slice(5, 7)}`;

  // Une personne d'un acte. Le contenu reste en francais, comme dans le registre.
  const personne = (nom, metier, naissance, parents, libNe, libParents) => `
          <p class="personne"><strong>${echappe(nom)}</strong><br><span lang="fr">${echappe(metier)}</span></p>
          <p>${libNe} <span lang="fr">${echappe(naissance)}</span><br>${libParents} <span lang="fr">${echappe(parents)}</span></p>`;

  const fiche = (a) => `
      <article class="acte" id="acte-${a.n}" data-fiche="${attr(sansAccent(Object.values(a).join(' ')))}">
        <h3>${t({ fr: 'Acte', en: 'Record' })} ${a.n} · ${date(a.date)}/${r.annee}</h3>
        <div class="epoux">
          <div>${personne(a.epoux, a.epoux_age_metier, a.epoux_naissance, a.epoux_parents, t({ fr: 'Né :', en: 'Born:' }), t({ fr: 'Parents :', en: 'Parents:' }))}</div>
          <div>${personne(a.epouse, a.epouse_age_metier, a.epouse_naissance, a.epouse_parents, t({ fr: 'Née :', en: 'Born:' }), t({ fr: 'Parents :', en: 'Parents:' }))}</div>
        </div>
        <p>${t({ fr: 'Témoins :', en: 'Witnesses:' })} <span lang="fr">${echappe(a.temoins)}</span></p>
        ${a.notes ? `<p><em lang="fr">${echappe(a.notes)}</em></p>` : ''}
        <p class="voir">${t({ fr: 'Voir sur le registre :', en: 'See the original:' })} ${imagesActe(a).map((n) => `<a href="${dossier}${numeroImage(n)}" target="_blank" rel="noopener">image ${n}</a>`).join(' · ')}</p>
      </article>`;

  const contenu = `
    <div class="etroit">
      <span class="surtitre"><a href="../">Archives</a> · ${r.commune} · ${r.annee}</span>
      ${bloc('h1', r.titre)}
      ${bloc('p', r.presentation)}
      ${r.illustration ? illustration(r, o, dossier) : ''}
      ${r.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p><strong>${t({ fr: 'Source :', en: 'Source:' })}</strong> ${r.archives}, ${t({ fr: 'état civil de', en: 'civil registration of' })} ${r.commune}, ${t({ fr: 'mariages', en: 'marriages' })} ${r.annee}, ${r.cote}. <a href="${r.lien}" target="_blank" rel="noopener">${t({ fr: 'Le registre sur le site des Archives', en: 'The register on the Archives website' })} ↗</a></p>
      ${bloc('p', {
        fr: 'Cette lecture a été faite avec l’aide de l’intelligence artificielle et n’est <strong>pas encore relue</strong>. Les noms et les lieux peuvent être faux : vérifiez toujours sur l’image. Un point d’interrogation entre crochets signale un doute.',
        en: 'This reading was made with the help of artificial intelligence and has <strong>not been proofread yet</strong>. Names and places may be wrong: always check the image. A question mark in square brackets flags a doubt. Records are given in French, as written.',
      })}
      ${liensCommune(r, o)}
      <p class="champ-recherche" hidden><label>${t({ fr: 'Chercher un nom, un lieu, un métier', en: 'Search a name, a place, a trade' })}<br><input type="search" data-filtre autocomplete="off"></label></p>
    </div>
${blocAnalyse(r, o)}
    <h2 class="titre-familles">${t({ fr: `Les ${noms.length} noms des époux`, en: `The ${noms.length} surnames of brides and grooms` })}</h2>
    <p class="noms-registre">${noms.map((n) => {
      const a = r.actes.find((x) => patronyme(x.epoux) === n || patronyme(x.epouse) === n);
      return `<a href="#acte-${a.n}">${echappe(n)}</a>`;
    }).join(' · ')}</p>
    <h2 class="titre-familles">${t({ fr: `Les ${r.actes.length} actes`, en: `The ${r.actes.length} records` })}</h2>
    <div class="liste-actes">${r.actes.map(fiche).join('')}
    </div>
    <h2 class="titre-familles">${t({ fr: `Le registre complet, ${r.nbImages} images`, en: `The whole register, ${r.nbImages} images` })}</h2>
    <p class="noms-registre">${Array.from({ length: r.nbImages }, (_, i) => `<a href="${dossier}${numeroImage(i + 1)}" target="_blank" rel="noopener">${i + 1}</a>`).join(' · ')}</p>`;

  return pageDocument(r, villages, o, dateMaj, racine, contenu);
}

const illustration = (r, o, dossier) => `<figure><img src="${dossier}${r.illustration.src}" alt="${attr(o.t(r.illustration.alt))}" width="${r.illustration.largeur}" height="${r.illustration.hauteur}" data-agrandir>
        ${o.bloc('figcaption', r.illustration.legende)}</figure>`;

const blocAnalyse = (r, { t, bloc }) => `
    <div class="etroit analyse">
      <h2 class="titre-familles">${t({ fr: 'Analyse du registre', en: 'What the register tells us' })}</h2>
      ${r.analyse.map((s) => `${bloc('h3', s.titre)}
      <ul>${s.points.map((p) => bloc('li', p)).join('')}</ul>`).join('\n      ')}
    </div>`;


// Registre paroissial (baptemes, mariages, sepultures) : une fiche par acte, avec le texte du registre et le niveau de confiance.
// Les images ne sont pas hebergees ici : le lien ouvre le document aux Archives departementales (visionneuse Thot).
const CONFIANCE = {
  haute: { fr: 'lecture sûre', en: 'reliable reading' },
  moyenne: { fr: 'lecture probable', en: 'probable reading' },
  basse: { fr: 'lecture très incertaine', en: 'very uncertain reading' },
};
function pageParoissial(r, villages, o, dateMaj) {
  const { t, bloc, racineDe } = o;
  const racine = racineDe(2);
  // Date ISO complete -> jj/mm/aaaa ; sinon (« 1670-1675 », « vers 1610 ») telle quelle.
  const date = (d) => (/^d{4}-d{2}-d{2}$/.test(d) ? d.split('-').reverse().join('/') : d);
  const ligne = (etiquette, valeur) => (valeur ? `<p><span>${etiquette}</span> <span lang="fr">${echappe(valeur)}</span></p>` : '');
  const fiche = (a, i) => `
      <article class="acte" id="acte-${i + 1}" data-fiche="${attr(sansAccent(`${a.personne} ${a.famille} ${a.lieu} ${a.presents} ${a.date} ${a.type}`))}">
        <h3><span lang="fr">${echappe(a.type.charAt(0).toUpperCase() + a.type.slice(1))}</span> · ${date(a.date)}</h3>
        <p class="personne"><strong lang="fr">${echappe(a.personne)}</strong></p>
        ${ligne('', a.famille)}
        ${ligne(t({ fr: 'Lieu :', en: 'Place:' }), a.lieu)}
        ${ligne(t({ fr: 'Présents :', en: 'Present:' }), a.presents)}
        ${ligne(t({ fr: 'Signatures :', en: 'Signatures:' }), a.signatures)}
        <blockquote lang="fr">${echappe(a.texte)}</blockquote>
        ${a.notes ? `<p><em lang="fr">${echappe(a.notes)}</em></p>` : ''}
        <p class="voir">${t(CONFIANCE[a.confiance])} · ${t({ fr: 'image', en: 'image' })} ${a.vue} ${t({ fr: 'du document aux Archives', en: 'of the document at the Archives' })}</p>
      </article>`;
  const contenu = `
    <div class="etroit">
      <span class="surtitre"><a href="../">Archives</a> · ${r.commune} · ${r.annee}</span>
      ${bloc('h1', r.titre)}
      ${bloc('p', r.presentation)}
      ${r.illustration ? illustration(r, o, `${racine}images/chaumere/`) : ''}
      ${r.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p><strong>${t({ fr: 'Source :', en: 'Source:' })}</strong> ${r.archives}, ${t({ fr: 'registre paroissial de', en: 'parish register of' })} ${r.commune}, ${r.periode}, ${r.cote}. <a href="${r.lien}" target="_blank" rel="noopener">${t({ fr: 'Voir le document aux Archives', en: 'See the document at the Archives' })} ↗</a></p>
      ${liensCommune(r, o)}
      ${bloc('p', {
        fr: 'Cette lecture a été faite avec l’aide de l’intelligence artificielle et n’est <strong>pas encore relue</strong>. Les noms et les lieux peuvent être faux : vérifiez toujours sur l’image. Un point d’interrogation entre crochets signale un doute.',
        en: 'This reading was made with the help of artificial intelligence and has <strong>not been proofread yet</strong>. Names and places may be wrong: always check the image. A question mark in square brackets flags a doubt. Records are given in French, as written.',
      })}
      <p class="champ-recherche" hidden><label>${t({ fr: 'Chercher un nom, un lieu, un prêtre', en: 'Search a name, a place, a priest' })}<br><input type="search" data-filtre autocomplete="off"></label></p>
    </div>
    <div class="etroit analyse">
      <h2 class="titre-familles">${t({ fr: 'Ce que dit le registre', en: 'What the register tells us' })}</h2>
      ${bloc('p', { fr: 'Observations de l’A3PC.', en: 'Observations by the A3PC, in French.' })}
      <ul>${r.observations.map((p) => `<li lang="fr">${p}</li>`).join('')}</ul>
    </div>
    <h2 class="titre-familles">${t({ fr: `Les ${r.actes.length} actes`, en: `The ${r.actes.length} records` })}</h2>
    <div class="liste-actes">${r.actes.map(fiche).join('')}
    </div>`;
  return pageDocument(r, villages, o, dateMaj, racine, contenu);
}

// Document en tableau (table decennale, recensement, matrice cadastrale, capitation...) : une ligne par entree, groupees si le fichier le demande.
function pageTableauJson(r, villages, o, dateMaj) {
  const { t, bloc, racineDe } = o;
  const racine = racineDe(2);
  const [premiere, ...autres] = r.colonnes;
  const ligne = (a) => {
    const reste = autres.filter((c) => a[c.cle] !== '' && a[c.cle] != null).map((c) => `<span class="champ">${t({ fr: c.fr, en: c.en })} : <span lang="fr">${echappe(String(a[c.cle]))}</span></span>`);
    return `
      <li data-fiche="${attr(sansAccent(r.colonnes.map((c) => a[c.cle] ?? '').join(' ')))}"><strong lang="fr">${echappe(String(a[premiere.cle] ?? ''))}</strong>${reste.length ? ' · ' + reste.join(' · ') : ''}</li>`;
  };
  const groupes = r.groupe ? [...r.actes.reduce((m, a) => m.set(a[r.groupe], [...(m.get(a[r.groupe]) ?? []), a]), new Map())] : [[null, r.actes]];
  const contenu = `
    <div class="etroit">
      <span class="surtitre"><a href="../">Archives</a> · ${r.commune} · ${r.annee}</span>
      ${bloc('h1', r.titre)}
      ${bloc('p', r.presentation)}
      ${r.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p><strong>${t({ fr: 'Source :', en: 'Source:' })}</strong> ${r.archives}, <span lang="fr">${r.nature}</span>, ${r.cote}. <a href="${r.lien}" target="_blank" rel="noopener">${t({ fr: 'Voir le document aux Archives', en: 'See the document at the Archives' })} ↗</a></p>
      ${liensCommune(r, o)}
      ${bloc('p', {
        fr: 'Cette lecture a été faite avec l’aide de l’intelligence artificielle et n’est <strong>pas encore relue</strong>. Les noms peuvent être faux : vérifiez toujours sur l’image.',
        en: 'This reading was made with the help of artificial intelligence and has <strong>not been proofread yet</strong>. Names may be wrong: always check the image.',
      })}
      <p class="champ-recherche" hidden><label>${t({ fr: 'Chercher un nom, un lieu, un métier', en: 'Search a name, a place, a trade' })}<br><input type="search" data-filtre autocomplete="off"></label></p>
    </div>
    <h2 class="titre-familles">${t({ fr: `Les ${r.actes.length} lignes`, en: `The ${r.actes.length} lines` })}</h2>
    <div class="liste-actes">${groupes.map(([g, lignes]) => `
      <article class="acte">
        ${g !== null ? `<h3><span lang="fr">${echappe(String(g))}</span> <small>· ${lignes.length}</small></h3>` : ''}
        <ul class="liste-naissances">${lignes.map(ligne).join('')}
        </ul>
      </article>`).join('')}
    </div>`;
  return pageDocument(r, villages, o, dateMaj, racine, contenu);
}

// Texte transcrit page par page (memoire) : sections, pages et notes de bas de page, deja mis en forme dans le .json.
function pageTexte(r, villages, o, dateMaj) {
  const { t, bloc, racineDe } = o;
  const racine = racineDe(2);
  const contenu = `
    <div class="etroit">
      <span class="surtitre"><a href="../">Archives</a> · ${r.commune} · ${r.periode}</span>
      ${bloc('h1', r.titre)}
      ${bloc('p', r.presentation)}
      ${r.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p><strong>${t({ fr: 'Source :', en: 'Source:' })}</strong> ${r.archives}, <span lang="fr">${r.nature}</span>, ${r.cote}.</p>
      ${bloc('p', {
        fr: 'Transcription faite avec l’aide de l’intelligence artificielle, <strong>à relire</strong> : vérifiez toujours sur le document. Le texte reste la propriété de son autrice.',
        en: 'Transcription made with the help of artificial intelligence, <strong>still to be proofread</strong>: always check the original. The text remains the property of its author. In French.',
      })}
      <p><strong>${t({ fr: 'Les sections :', en: 'Sections:' })}</strong> ${r.sections.map((s) => `<a href="#${s.id}" lang="fr">${echappe(s.titre)}</a>`).join(' · ')}</p>
      <p class="champ-recherche" hidden><label>${t({ fr: 'Chercher un mot', en: 'Search a word' })}<br><input type="search" data-filtre autocomplete="off"></label></p>
    </div>
    <div class="liste-actes">${r.sections.map((s) => `
      <h2 class="titre-familles" id="${s.id}" lang="fr">${echappe(s.titre)}</h2>${s.pages.map((p) => `
      <article class="acte" data-fiche="${attr(sansAccent(p.html.replace(/<[^>]*>/g, ' ')))}" lang="fr">
        <h3>${echappe(p.page)}</h3>
        ${p.remarque ? `<p><em>${p.remarque}</em></p>` : ''}
        ${p.html}${p.notes ? `<ol class="notes">${p.notes}</ol>` : ''}
      </article>`).join('')}`).join('')}
    </div>`;
  return pageDocument(r, villages, o, dateMaj, racine, contenu);
}

// Releve de fiches matricules : les hommes ranges par commune de residence, chacun avec la vue du registre.
function pageSoldats(r, villages, o, dateMaj) {
  const { t, bloc, racineDe } = o;
  const racine = racineDe(2);
  // Une fiche peut noter plusieurs residences (« Bille ; puis Rennes ») : on classe sur la premiere.
  const premiere = (h) => h.commune_residence.replace('[?]', '').split(/\s*(?:;|,|\(| puis )\s*/)[0].trim();
  const communes = [...new Set(r.actes.map(premiere))].sort((a, b) => a.localeCompare(b, 'fr'));
  const homme = (h) => `
        <li data-fiche="${attr(sansAccent(Object.values(h).join(' ')))}"><strong>${echappe(h.nom)}</strong> ${echappe(h.prenoms)}<br>
          <span lang="fr">${t({ fr: 'né le', en: 'born' })} ${echappe(h.naissance)} · ${echappe(h.commune_naissance)} · ${echappe(h.profession)}${h.commune_residence.trim() !== premiere(h) ? ` · ${t({ fr: 'résidence', en: 'residence' })} : ${echappe(h.commune_residence)}` : ''}${h.deces ? ` · † ${echappe(h.deces)}` : ''}</span><br>
          <small>${t({ fr: 'matricule', en: 'service number' })} ${echappe(h.matricule)} · ${t({ fr: 'vue', en: 'page' })} ${h.vue}</small></li>`;
  const contenu = `
    <div class="etroit">
      <span class="surtitre"><a href="../">Archives</a> · ${r.commune} · ${r.annee}</span>
      ${bloc('h1', r.titre)}
      ${bloc('p', r.presentation)}
      ${r.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p><strong>${t({ fr: 'Source :', en: 'Source:' })}</strong> ${r.archives}, ${t({ fr: 'registre matricule du recrutement', en: 'military recruitment register' })}, ${r.cote}. <a href="${r.lien}" target="_blank" rel="noopener">${t({ fr: 'Le registre sur le site des Archives', en: 'The register on the Archives website' })} ↗</a></p>
      <p><a href="${r.fiches}" target="_blank" rel="noopener"><strong>${t({ fr: 'Les fiches complètes (services, campagnes) sur a3pc.fr', en: 'Full files (service, campaigns) on a3pc.fr, in French' })} ↗</strong></a></p>
      ${bloc('p', {
        fr: 'Lecture faite avec l’aide de l’intelligence artificielle, <strong>à relire</strong> : vérifiez toujours sur l’image. « Vue » est le numéro de la page dans la visionneuse des Archives.',
        en: 'Read with the help of artificial intelligence and <strong>still to be proofread</strong>: always check the image. “Page” is the page number in the Archives viewer.',
      })}
      <p class="champ-recherche" hidden><label>${t({ fr: 'Chercher un nom, une commune, un métier', en: 'Search a name, a parish, a trade' })}<br><input type="search" data-filtre autocomplete="off"></label></p>
    </div>
${blocAnalyse(r, o)}
    <h2 class="titre-familles">${t({ fr: `Les ${r.actes.length} hommes, par commune de résidence`, en: `The ${r.actes.length} men, by parish of residence` })}</h2>
    <div class="liste-actes">${communes.map((c) => `
      <article class="acte">
        <h3>${echappe(c)}</h3>
        <ul>${r.actes.filter((h) => premiere(h) === c).map(homme).join('')}</ul>
      </article>`).join('')}
    </div>`;
  return pageDocument(r, villages, o, dateMaj, racine, contenu);
}

// Recensement : les habitants ranges par hameau puis par foyer, pour qu'une recherche montre toute la maisonnee.
function pageRecensement(r, villages, o, dateMaj) {
  const { t, bloc, racineDe } = o;
  const racine = racineDe(2);
  const dossier = `${racine}images/${r.slug}/`;
  const lienVue = (n, texte) => `<a href="${dossier}${numeroImage(Number(n))}" target="_blank" rel="noopener">${texte}</a>`;
  const grouper = (liste, cle) => [...liste.reduce((m, x) => m.set(cle(x), [...(m.get(cle(x)) ?? []), x]), new Map()).values()];
  const age = (a) => (!a ? '' : /^\d+$/.test(a) ? `${a} ${t({ fr: 'ans', en: 'years' })}` : a);
  // Le texte des personnes reste en francais, comme dans le registre.
  const personne = (p) => `<strong>${echappe(p.nom)}</strong> ${echappe(p.prenoms)}<span lang="fr">${[age(p.age), p.profession, p.situation].filter(Boolean).map((x) => `, ${echappe(x)}`).join('')}</span>`;
  const cherche = (personnes) => sansAccent(personnes.map((p) => `${p.nom} ${p.prenoms} ${p.nom} ${p.profession} ${p.hameau}`).join(' | '));
  const foyer = (f) => `
          <li data-fiche="${attr(cherche(f))}"><small>${f[0].maison ? `${t({ fr: 'Maison', en: 'House' })} ${f[0].maison}, ${t({ fr: 'ménage', en: 'household' })}` : t({ fr: 'Ménage', en: 'Household' })} ${f[0].menage} · ${lienVue(f[0].vue, `image ${f[0].vue}`)}</small><br>${f.map(personne).join('<br>')}</li>`;
  const hameaux = grouper(r.actes, (p) => `${p.quartier}|${p.hameau}`);
  const contenu = `
    <div class="etroit">
      <span class="surtitre"><a href="../">Archives</a> · ${r.commune} · ${r.annee}</span>
      ${bloc('h1', r.titre)}
      ${bloc('p', r.presentation)}
      ${r.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p><strong>${t({ fr: 'Source :', en: 'Source:' })}</strong> ${r.archives}, ${t({ fr: 'liste nominative du recensement de', en: 'census list of' })} ${r.commune}, ${r.annee}, ${r.cote}. <a href="${r.lien}" target="_blank" rel="noopener">${t({ fr: 'Le registre sur le site des Archives', en: 'The register on the Archives website' })} ↗</a></p>
      ${liensCommune(r, o)}
      ${bloc('p', {
        fr: 'Cette lecture a été faite avec l’aide de l’intelligence artificielle et n’est <strong>pas encore relue</strong>. Les noms et les lieux peuvent être faux : vérifiez toujours sur l’image.',
        en: 'This reading was made with the help of artificial intelligence and has <strong>not been proofread yet</strong>. Names and places may be wrong: always check the image. Entries are given in French, as written.',
      })}
      <p class="champ-recherche" hidden><label>${t({ fr: 'Chercher un nom, un hameau, un métier', en: 'Search a surname, a hamlet, a trade' })}<br><input type="search" data-filtre autocomplete="off"></label></p>
    </div>
${blocAnalyse(r, o)}
    <h2 class="titre-familles">${t({ fr: `Les ${r.actes.length} habitants, par hameau et par foyer`, en: `The ${r.actes.length} inhabitants, by hamlet and household` })}</h2>
    <div class="liste-actes">${hameaux.map((h) => `
      <article class="acte" data-fiche="${attr(cherche(h))}">
        <h3>${echappe(h[0].hameau)} <small>· ${h[0].quartier ? `${t({ fr: 'quartier', en: 'district' })} ${echappe(h[0].quartier)} · ` : ''}${h.length} ${t({ fr: 'habitants', en: 'inhabitants' })}</small></h3>
        <ul class="liste-naissances">${grouper(h, (p) => p.menage).map(foyer).join('')}
        </ul>
      </article>`).join('')}
    </div>
    <h2 class="titre-familles">${t({ fr: `Le registre complet, ${r.nbImages} images`, en: `The whole register, ${r.nbImages} images` })}</h2>
    <p class="noms-registre">${Array.from({ length: r.nbImages }, (_, i) => lienVue(i + 1, i + 1)).join(' · ')}</p>`;
  return pageDocument(r, villages, o, dateMaj, racine, contenu);
}

// Table decennale (naissances ou mariages) : une ligne par enfant ou par couple, avec la vue du registre.
const TABLES = {
  naissances: {
    objet: { fr: 'naissances', en: 'births' },
    qui: (a) => `<strong>${echappe(a.nom)}</strong> ${echappe(a.prenoms)}`,
    cherche: (a) => `${a.nom} ${a.prenoms}`,
    champ: { fr: 'Chercher un nom, un prénom, une année', en: 'Search a surname, a first name, a year' },
    liste: { fr: 'Les naissances, par nom de famille', en: 'Births by surname' },
    images: (n) => ({ fr: `Les ${n} images de la table des naissances`, en: `The ${n} images of the birth index` }),
  },
  deces: {
    objet: { fr: 'décès', en: 'deaths' },
    qui: (a) => `<strong>${echappe(a.nom)}</strong> ${echappe(a.prenoms)}`,
    cherche: (a) => `${a.nom} ${a.prenoms}`,
    champ: { fr: 'Chercher un nom, un prénom, une année', en: 'Search a surname, a first name, a year' },
    liste: { fr: 'Les décès, par nom de famille', en: 'Deaths by surname' },
    images: (n) => ({ fr: `Les ${n} images de la table des décès`, en: `The ${n} images of the death index` }),
  },
  couples: {
    objet: { fr: 'mariages', en: 'marriages' },
    qui: (a) => `<strong>${echappe(a.epoux)}</strong> ${echappe(a.prenoms_epoux)} &amp; <strong>${echappe(a.epouse)}</strong> ${echappe(a.prenoms_epouse)}`,
    cherche: (a) => `${a.epoux} ${a.prenoms_epoux} ${a.epouse} ${a.prenoms_epouse}`,
    champ: { fr: 'Chercher un nom (mari ou épouse), un prénom, une année', en: 'Search a surname (husband or wife), a first name, a year' },
    liste: { fr: 'Les couples, par nom du mari', en: 'Couples by husband’s surname' },
    images: (n) => ({ fr: `Les ${n} images de la table des mariages`, en: `The ${n} images of the marriage index` }),
  },
};
function pageTable(r, villages, o, dateMaj) {
  const { t, bloc, racineDe } = o;
  const racine = racineDe(2);
  const dossier = `${racine}images/${r.slug}/`;
  const date = (iso) => iso.split('-').reverse().join('/');
  const type = TABLES[r.type];
  // `vue` = numero de la page aux Archives ; l'image 1 du dossier est la vue `premiereVue`.
  const premiere = r.premiereVue ?? 1;
  const lienVue = (n, texte) => `<a href="${dossier}${numeroImage(Number(n) - premiere + 1)}" target="_blank" rel="noopener">${texte}</a>`;
  const ligne = (a) => `
      <li data-fiche="${attr(sansAccent(`${type.cherche(a)} ${date(a.date)}`))}">${type.qui(a)} · ${date(a.date)} · ${lienVue(a.vue, `image ${a.vue}`)}${a.note ? ` <em lang="fr">(${echappe(a.note)})</em>` : ''}</li>`;
  const contenu = `
    <div class="etroit">
      <span class="surtitre"><a href="../">Archives</a> · ${r.commune} · ${r.annee}</span>
      ${bloc('h1', r.titre)}
      ${bloc('p', r.presentation)}
      ${r.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p><strong>${t({ fr: 'Source :', en: 'Source:' })}</strong> ${r.archives}, ${t(r.nature ?? { fr: 'table décennale de', en: 'ten-year index of' })} ${r.commune}, ${t(type.objet)} ${r.annee}, ${r.cote}. <a href="${r.lien}" target="_blank" rel="noopener">${t({ fr: 'Le registre sur le site des Archives', en: 'The register on the Archives website' })} ↗</a></p>
      ${liensCommune(r, o)}
      ${bloc('p', {
        fr: 'Cette lecture a été faite avec l’aide de l’intelligence artificielle et n’est <strong>pas encore relue</strong>. Les noms peuvent être faux : vérifiez toujours sur l’image.',
        en: 'This reading was made with the help of artificial intelligence and has <strong>not been proofread yet</strong>. Names may be wrong: always check the image.',
      })}
      <p class="champ-recherche" hidden><label>${t(type.champ)}<br><input type="search" data-filtre autocomplete="off"></label></p>
    </div>
${blocAnalyse(r, o)}
    <h2 class="titre-familles">${t(type.liste)}</h2>
    <ul class="liste-naissances">${r.actes.map(ligne).join('')}
    </ul>
    <h2 class="titre-familles">${t(r.titreImages ?? type.images(r.nbImages))}</h2>
    <p class="noms-registre">${Array.from({ length: r.nbImages }, (_, i) => lienVue(i + premiere, i + premiere)).join(' · ')}</p>`;
  return pageDocument(r, villages, o, dateMaj, racine, contenu);
}

// Les autres documents lus pour la meme commune.
const liensCommune = (r, { t }) => {
  const autres = r.voisins ?? [];
  return autres.length ? `<p><strong>${t({ fr: 'Même commune :', en: 'Same parish:' })}</strong> ${autres.map((x) => `<a href="../${x.slug}/">${t(x.titre)}</a>`).join(' · ')}</p>` : '';
};

// En-tete commun aux pages d'un document.
function pageDocument(r, villages, o, dateMaj, racine, contenu) {
  const { lang, t, bloc, lien, page } = o;
  const p = PROGRAMME.porteur;
  // Regle de reutilisation et invitation a adherer : l'acces reste libre.
  const reutilisation = `
    <div class="etroit">
      ${bloc('p', {
        fr: `Cette transcription est en accès libre. Vous pouvez la réutiliser en citant l’${p.nom}, hors usage commercial (<a href="${lien(racine)}mentions-legales/#reutilisation">conditions</a>).`,
        en: `This transcription is free to read. You may reuse it if you credit ${p.nom}, for non-commercial purposes (<a href="${lien(racine)}mentions-legales/#reutilisation">terms</a>).`,
      })}
      ${bloc('p', {
        fr: `Elle vous a été utile ? <a href="${p.site}adhesion/" target="_blank" rel="noopener">Adhérez à l’${p.nom}</a> pour soutenir ce travail.`,
        en: `Was it useful? <a href="${p.site}adhesion/" target="_blank" rel="noopener">Join ${p.nom}</a> (page in French) to support this work.`,
      })}
    </div>`;
  return page({
    titre: t(r.seo.titre),
    description: t(r.seo.description),
    chemin: `archives/${r.slug}/`,
    racine,
    dateMaj,
    nomFil: t(r.titre),
    aPropos: { '@type': 'Place', name: r.commune },
    imagePartage: r.imagePartage ?? `images/${r.slug}/partage.jpg`,
    imageAlt: t(r.titre),
    donnees: [{ '@type': 'ArchiveComponent', name: t(r.titre), inLanguage: lang, temporalCoverage: `${r.annee}`, spatialCoverage: r.commune, isBasedOn: r.lien }],
    contenu: cadre(villages, o, racine, contenu + reutilisation),
    ...commun(villages, o, racine),
  });
}
