// Page « noms de famille » d'un village (ex. /chaumere/familles/), si son fichier a un champ `familles`.
// But : etre trouve par les genealogistes qui cherchent leur nom (« Gendron genealogy Brittany »),
// et les mener vers les archives du village et vers le don. Chaque nom a son ancre (#gendron).
import { PROGRAMME } from '../programme.mjs';
import { LANGUES, MONOGRAMME, nomOrne } from './commun.mjs';

// Ancre d'un nom : minuscules sans accent (« Thébault » -> « thebault »).
export const ancreNom = (nom) => nom.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Siecle en chiffres romains, dans la langue de la page : 17 -> « XVIIᵉ » / « 17th ».
const ROMAINS = { 16: 'XVI', 17: 'XVII', 18: 'XVIII', 19: 'XIX', 20: 'XX' };
const siecle = (n, lang) => (lang === 'fr' ? `${ROMAINS[n]}ᵉ` : `${n}th`);

// o : outils de la langue de la page (voir outils() dans commun.mjs) ; dateMaj : calculee par construire.mjs.
export function pageFamilles(v, o, dateMaj) {
  const { lang, t, bloc, page, racineDe, lien, actionDon } = o;
  const racine = racineDe(2);
  const f = v.familles;
  const a = v.association;
  const pageVillage = `${lien(racine)}${v.slug}/`;

  const carte = (x) => `
      <div class="famille apparait" id="${ancreNom(x.nom)}">
        <h3>${x.nom}</h3>
        ${bloc('p', {
          fr: `Présent dans <strong>${x.registres} registres</strong> transcrits, de ${x.de} à ${x.a}. Siècles : ${x.siecles.map((s) => siecle(s, 'fr')).join(', ')}.`,
          en: `Found in <strong>${x.registres} transcribed registers</strong>, from ${x.de} to ${x.a}. Centuries: ${x.siecles.map((s) => siecle(s, 'en')).join(', ')}.`,
        })}
        <p class="famille-recensements">${t({ fr: 'Habitants aux recensements :', en: 'Residents in the censuses:' })} ${f.recensements.map((annee, i) => `${annee}${t({ fr: ' : ', en: ': ' })}<b>${x.habitants[i]}</b>`).join(' · ')}</p>
      </div>`;

  const contenu = `
<section class="legal familles">
  <div class="conteneur">
    <div class="etroit">
      <span class="surtitre"><a href="${pageVillage}">${v.nom}</a> · ${t({ fr: 'Généalogie', en: 'Genealogy' })}</span>
      ${bloc('h1', f.titre)}
      ${f.intro.map((p) => bloc('p', p, 'intro')).join('\n      ')}
      <p class="intro"><a href="${f.recherche}" target="_blank" rel="noopener">${t({ fr: `Chercher un nom dans les actes transcrits, sur le site de l’${a.sigle}`, en: `Search a name in the transcribed records, on the ${a.sigle} website (in French)` })} ↗</a></p>
    </div>

    <h2 class="titre-familles">${t({ fr: `Les ${f.noms.length} noms les plus présents dans les registres`, en: `The ${f.noms.length} most frequent names in the registers` })}</h2>
    <nav class="index-familles" aria-label="${t({ fr: 'Index des noms', en: 'Index of names' })}">
      ${f.noms.map((x) => `<a href="#${ancreNom(x.nom)}">${x.nom}</a>`).join(' ')}
    </nav>
    <div class="grille-familles">${f.noms.map(carte).join('')}
    </div>

    <div class="etroit">
      <p class="source-familles">${t({ fr: 'Source :', en: 'Source:' })} <a href="${f.source}" target="_blank" rel="noopener">${t({ fr: `relevé de l’${a.sigle}`, en: `${a.sigle} survey (in French)` })}</a>, ${t({ fr: `d’après les registres paroissiaux et les recensements de ${v.nom} conservés aux ${v.archives}.`, en: `based on the parish registers and censuses of ${v.nom} held by the ${v.archives}.` })}</p>
      <div class="rubrique encadre-don">
        ${bloc('h2', { fr: `Votre famille vient de ${v.nom} ?`, en: `Does your family come from ${v.nom}?` })}
        ${bloc('p', {
          fr: `Écrivez-nous : votre nom et votre histoire nous aident à relier les actes. Et pour que la lecture des registres continue, de 1793 à aujourd’hui, l’${a.sigle} a besoin de votre soutien.`,
          en: `Write to us: your name and your family story help us connect the records. And to keep reading the registers, from 1793 onwards, ${a.sigle} needs your support.`,
        })}
        <p>
          <a href="${pageVillage}#donner" class="bouton bouton-or">${t({ fr: `Soutenir l’${a.sigle}`, en: `Support ${a.sigle}` })}</a>
          <a href="#" class="bouton bouton-bleu courriel" data-courriel="${a.courrielInverse}" data-sujet="Nomina Memoria ${v.nom} : famille / family">${t({ fr: 'Nous écrire', en: 'Write to us' })}</a>
        </p>
      </div>
      <p class="retour"><a href="${pageVillage}">← ${t({ fr: `Retour à ${v.nom}`, en: `Back to ${v.nom}` })}</a></p>
    </div>
  </div>
</section>
`;

  const pied = `
    <div><strong class="clair">${PROGRAMME.nom}</strong> · ${t(PROGRAMME.accroche)}</div>
    <div><a href="${pageVillage}">${v.nom}</a> · <a href="${lien(racine)}">${PROGRAMME.nom}</a></div>`;

  // Donnees structurees : la liste des noms, comme une liste d'elements de la page.
  const liste = {
    '@type': 'ItemList',
    name: t(f.titre),
    numberOfItems: f.noms.length,
    itemListElement: f.noms.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.nom, url: `${PROGRAMME.adresse}${LANGUES[lang].prefixe}${v.slug}/familles/#${ancreNom(x.nom)}` })),
  };

  return page({
    titre: t(f.seo.titre),
    description: t(f.seo.description),
    chemin: `${v.slug}/familles/`,
    racine,
    dateMaj,
    nomFil: t({ fr: `${v.nom} — noms de famille`, en: `${v.nom} — family names` }),
    aPropos: { '@type': 'Place', name: v.nom, description: t(v.lieu) },
    action: actionDon(v),
    imagePartage: `images/${v.slug}/${v.images.partage}`,
    imageAlt: t(v.recit.figure.alt),
    donnees: [liste],
    marque: `<a href="${lien(racine)}" class="marque">${MONOGRAMME}<span>${nomOrne()} <span class="marque-village">· ${v.nom}</span></span></a>`,
    boutonHaut: `<a href="${pageVillage}#donner" class="bouton bouton-or bouton-petit">${t({ fr: 'Je soutiens', en: 'Donate' })}</a>`,
    contenu,
    pied,
  });
}
