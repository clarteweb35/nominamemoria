// Habillage de Noel : de la NEIGE (a la place de l'ancienne guirlande de sapin et de lampions). Affichee du 15 novembre
// au 6 janvier, d'apres la date de construction du site : il faut republier apres le 6 janvier pour qu'elle disparaisse.
const jour = new Date();
const mois = jour.getMonth() + 1;
export const NOEL = (mois === 11 && jour.getDate() >= 15) || mois === 12 || (mois === 1 && jour.getDate() <= 6);

// Congere qui retombe du haut de l'encart « Adherer » (dessinee en CSS, voir .neige-haut).
export const guirlande = () => '<div class="neige-haut" aria-hidden="true"></div>';

// Flocons qui tombent sur toutes les pages (positions fixes, sans hasard : meme rendu a chaque construction).
const FLOCONS = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37) % 100, t: 5 + ((i * 5) % 6), d: 10 + ((i * 7) % 9), r: -((i * 3) % 15), v: ((i % 5) - 2) * 16,
}));
export const flocons = () => `<div class="neige" aria-hidden="true">${FLOCONS.map((f) => `<span style="left:${f.x}%;--t:${f.t}px;--d:${f.d}s;--r:${f.r}s;--v:${f.v}px"></span>`).join('')}</div>\n`;
