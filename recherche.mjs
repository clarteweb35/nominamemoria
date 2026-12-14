// Index de recherche de toutes les archives publiees (dist/archives/recherche-actes.json), charge par la page /archives/
// seulement quand le visiteur clique dans le champ. Un nouveau registre y entre tout seul.
// Une entree : [categorie, annee, libelle, personne, details, indice du document, ancre]
// categorie : b = baptemes et naissances, m = mariages, d = sepultures et deces, r = recensements, s = soldats, a = autres.
const propre = (t) => String(t ?? '').replace(/¤/g, '').replace(/\s+/g, ' ').trim();
const annee = (d) => Number(/(\d{4})/.exec(d ?? '')?.[1]) || 0;
const cat = (type) => {
  const t = String(type).split(' ')[0];
  if (['baptême', 'naissance'].includes(t)) return 'b';
  if (['mariage', 'promesse'].includes(t)) return 'm';
  if (['inhumation', 'sépulture', 'décès'].includes(t)) return 'd';
  return 'a';
};
const unir = (...x) => propre(x.filter(Boolean).join(' '));

export function indexRecherche(registres) {
  const docs = [];
  const entrees = [];
  for (const r of registres) {
    const d = docs.push([`${r.titre.fr} (${r.cote})`, `archives/${r.slug}/`, r.lien]) - 1;
    const ajoute = (c, an, libelle, personne, details, ancre) => entrees.push([c, an, libelle, personne, details, d, ancre]);
    r.actes.forEach((a, i) => {
      const ancre = `#acte-${r.type === 'paroissial' ? i + 1 : (a.n ?? '')}`;
      if (r.type === 'paroissial') ajoute(cat(a.type), annee(a.date), `${a.type.split(' ')[0].replace('sépulture', 'inhumation')}, ${a.date}`, propre(a.personne), propre([a.famille, a.lieu, a.presents].filter(Boolean).join(' · ')), ancre);
      else if (r.type === 'mariages') ajoute('m', r.annee, `mariage, ${a.date}`, unir(a.epoux, '&', a.epouse), propre([a.epoux_naissance, a.epouse_naissance, a.temoins].join(' ')), ancre);
      else if (r.type === 'naissances') ajoute('b', annee(a.date), `naissance, ${a.date}`, unir(a.prenoms, a.nom), '', '');
      else if (r.type === 'deces') ajoute('d', annee(a.date), `décès, ${a.date}`, unir(a.prenoms, a.nom), '', '');
      else if (r.type === 'couples') ajoute('m', annee(a.date), `mariage, ${a.date}`, unir(a.prenoms_epoux, a.epoux, '&', a.prenoms_epouse, a.epouse), '', '');
      else if (r.type === 'recensement') ajoute('r', r.annee, `recensement ${r.annee}`, unir(a.prenoms, a.nom), propre([a.hameau, a.age && `${a.age} ans`, a.profession].filter(Boolean).join(', ')), '');
      else if (r.type === 'soldats') ajoute('s', r.annee, `soldat, né le ${a.naissance}`, unir(a.prenoms, a.nom), propre([a.commune_naissance, a.profession, a.commune_residence].filter(Boolean).join(', ')), '');
      else if (r.type === 'tableau') {
        const [c0, c1] = r.colonnes;
        const nomPrenom = c1 && /^prenom/.test(c1.cle) ? unir(a[c1.cle], a[c0.cle]) : propre(a[c0.cle]);
        const autres = r.colonnes.slice(c1 && /^prenom/.test(c1.cle) ? 2 : 1).filter((c) => !['lecture', 'vue', 'note'].includes(c.cle)).map((c) => a[c.cle]).filter((v) => v !== '' && v != null);
        const c = r.slug.includes('recensement') ? 'r' : r.slug.includes('matricules') ? 's' : a.type ? cat(a.type) : 'a';
        ajoute(c, annee(a.date) || r.annee, `${a.type ?? r.nature}, ${a.date ?? r.periode}`, nomPrenom, propre(autres.join(' · ')), '');
      }
    });
    // Texte (memoire) : pas de personne par ligne, les pages restent trouvables par la recherche dans la page.
  }
  return { docs, e: entrees };
}
