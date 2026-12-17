# Avancement — Nomina Memoria

Dernière mise à jour : 30/11/2026. À tenir à jour à la fin de chaque session.

## Fait (commité et en ligne)

- Site programme + village pilote Chaumeré, FR/EN, hébergé sur GitHub Pages, domaine nominamemoria.org (DNS OVH basculé).
- Page Qui sommes-nous, mentions légales, bandeau de cookies et GTM après consentement.
- Confiance des donateurs : mention « porté par l'A3PC », encadré avant les dons, boutons « Donner à l'A3PC ».
- Identité : lettrines Cinzel Decorative, icône d'onglet NM, pied de page et bandeau compacts, légende du document en fond.
- **Architecture (commit 9ae8eca)** : une URL par langue (EN racine, FR sous `/fr/`) avec `hreflang` ; accueil découplé de Chaumeré (village `pilote: true`, `porteur.commune`) ; `sitemap.xml`, `robots.txt`, données structurées `NGO` ; contrôles de build étendus (images, https, liens internes, ancres, ids).
- Sitemap soumis dans Google Search Console (fait par l'utilisateur).
- Référencement et IA : `referencement.mjs` (robots.txt avec robots d'IA, `llms.txt`), titres/descriptions SEO et FAQ (accueil et village, schema.org `FAQPage`), `lastmod`, contrôle des descriptions ≤ 160 caractères. FAQ sur la fiabilité de l'IA, ThotSync gratuit pour les adhérents.
- **29/11/2026 : version anglaise repositionnée** pour les universités américaines et mécènes anglophones (financer quatre siècles de recherche, levier : ancienneté). Titres, accroches, SEO, section universités/mécènes (`#recherche`), FAQ ; repères américains (`REPERES`) et année du premier registre (`PREMIER_REGISTRE`) en source unique.
- **29/11/2026 : accueil recentré sur le financement de l'A3PC** (but n°1) : « Donner à l'A3PC » partout en un clic, universités/mécènes juste après le constat, grille « Your village? » et grande section « Lancer votre village » remplacées par une ligne en bas de page. Fonctions partagées `villagePilote`, `lienDon`, `boutonHautDon` (commun.mjs).

## Fait, pas encore commité (30/11/2026)

- Polices hébergées sur le site (`public/polices/`), plus d'appel à Google Fonts ; mentions légales mises à jour.
- Image de partage dédiée (`images.partage`, JPG 1200 × 630 vérifié au build), `og:locale` en_US, données structurées enrichies (date de fondation, bureau, `DonateAction`), préchargement de l'image d'en-tête.
- Date « Mis à jour le » et `lastmod` par page, tirées du dernier commit Git de ses fichiers (workflow : `fetch-depth: 0`).
- **Architecture** : table unique `LANGUES` (plus de `'fr'`/`'en'` en dur dans le code, script.js compris) ; plus d'état global de langue (`outils(lang)` passé aux modèles) ; textes de Chaumeré sortis des modèles (`apropos`, `mentions`) et de la FAQ (`FAQ(pilote)`) ; A3PC décrite une seule fois (`association: 'porteur'`) ; nouveaux champs village `archives`, `credits`, `images.partage`.
- Build plus strict : champs imbriqués, textes vides, langues de `programme.mjs`, cartes de don sans lien ni sujet, « undefined » dans le HTML, slugs réservés dérivés des listes.

## Fait, pas encore commité (30/11/2026, SEO)

- Analyse SEO : 64/100 (technique solide ; faiblesses : peu de contenu, presque aucun lien entrant, H1 sans mots-clés).
- H1 avec mots-clés (ligne dorée intégrée au titre, rendu inchangé), page 404 bilingue (`modeles/introuvable.mjs`), images dans le sitemap.

## Fait, pas encore commité (30/11/2026, contenu SEO)

- Page « Noms de famille » de Chaumeré (`/chaumere/familles/`) : 30 noms, données recopiées du tableau publié sur a3pc.fr/archives/familles/ ; lien depuis la page du village.
- Guide « Lire les registres paroissiaux anciens » (`guide.mjs`, `/guide/`), lié depuis le pied de toutes les pages.
- `KIT_LIENS.md` : cibles et messages pour obtenir des liens entrants.

## Fait et en ligne (05/12/2026) — rubrique Archives

- `/archives/` et `/archives/grand-fougeray/` (FR/EN) : 41 mariages de 1868, 30 images, recherche ; modèle `modeles/archives.mjs`, données `registres/`. Lien « Archives » dans le pied de page.
- Avec une analyse du registre (champ `analyse`). Mise en ligne validée par Julien : dons à l’A3PC, mention « pas encore relue », pas de lien depuis l’accueil. Reste : relecture des noms et des lieux sur les images ; table des naissances 10 NUM 35124/657 à lire.

## Fait (05/12/2026) — recherches sur l’accueil

- Section « D’autres recherches » et bouton sur l’accueil ; don : « peut aussi permettre de lire les archives d’autres communes » ; `/archives/pays-de-vitre/` (124 soldats, classe 1895) ; carte postale du donjon sur Grand-Fougeray.
- À vérifier : l’objet des statuts de l’A3PC couvre-t-il d’autres communes (utile pour le rescrit) ; table des naissances 10 NUM 35124/657 à lire quand le téléchargement sera complet.

## Fait et en ligne (05/12/2026) — naissances de Grand-Fougeray

- `/archives/grand-fougeray-naissances/` (FR/EN) : table décennale 1863-1872, 10 NUM 35124/657, 1 766 naissances (vues 1 à 36), 36 images, analyse. Mois « 7bre » / « 9bre » contrôlés une seconde fois ; noms non relus. Restent à lire : mariages (à partir de la vue 37) et décès (vue 54, téléchargement incomplet).

## Fait et en ligne (06/12/2026) — table des mariages de Grand-Fougeray

- `/archives/grand-fougeray-mariages-table/` : 431 couples 1863-1872 (vues 37 à 54), 18 images, analyse, 17 premiers décès cités. Contrôle : les 41 actes de 1868 y figurent. Noms lus autrement dans les actes de 1868 (à vérifier sur image) : Landron/Laudron, Harel/Hurel, Rongé/Rougé, Guérard/Quérard, Ruand/Ruaud.

## Fait, pas encore en ligne (06/12/2026) — décès de Grand-Fougeray

- `/archives/grand-fougeray-deces/` : table des décès 1863-1872 (10 NUM 35124/657, vues 54 à 86), 1 607 lignes, 33 images, analyse. Mois « 7bre/8bre/9bre/Xbre » non recontrôlés une seconde fois (contrairement aux naissances). La table 657 est ainsi lue en entier.

## En cours

- Rien.

## À faire / à décider

- Remplacer les liens `?lang=fr` d'a3pc.fr par des liens directs `/fr/...` (facultatif, l'ancien format marche).
- Activer « Enforce HTTPS » dans GitHub Pages si ce n'est pas fait ; passer les liens d'a3pc.fr en https.
- Changer le mot de passe FTP OVH (il a circulé en clair) ou résilier l'hébergement OVH gratuit devenu inutile ; vérifier que le titulaire du domaine est l'A3PC.
- Rescrit mécénat (don déductible) : en préparation côté association ; le site ne promet rien tant qu'il n'est pas obtenu.
- SEO, à faire hors code : liens entrants (pages d'a3pc.fr, FamilySearch Research Wiki, Geneanet, Cyndi's List, presse locale, universités) ; Bing Webmaster Tools ; suivi Search Console.
- SEO, contenu : relire le guide et la page des familles ; plus tard, une page par nom quand il y aura assez de faits sourcés par nom (actes notables, hameaux), sinon ce seraient des pages vides pénalisées par Google.
- Pistes : mot du président (FR/EN), vraie campagne de dons HelloAsso dédiée, d'autres villages, dictionnaire central des textes d'interface (aujourd'hui écrits dans les modèles), test de liens externes en ligne, tests du HTML produit (validité).

## Décisions importantes

- 23/11/2026 : abandon de l'hébergement OVH (FTP non chiffré) pour GitHub Pages ; aucun secret dans GitHub.
- 23/11/2026 : anglais par défaut ; une URL par langue plutôt qu'un masquage CSS (meilleur référencement, page deux fois moins lourde).
- Node pur sans dépendance : rien à mettre à jour, aucune faille de bibliothèque.
- 07/12/2026 : FAIT (build OK) — table décennale 1853-1863 de Grand-Fougeray (10 NUM 35124/656, 79 vues) en trois pages : `/archives/grand-fougeray-naissances-1853-1863/` (1 636 naissances, vues 1 à 35, 35 images), `/archives/grand-fougeray-mariages-table-1853-1863/` (395 couples, vues 35 à 52, 18 images), `/archives/grand-fougeray-deces-1853-1863/` (1 287 décès, vues 52 à 79, 28 images). Source : transcription page par page (`ressources/archives-liste/transcriptions/10-NUM-35124-656_…`), TSV générés par script. L'année n'est écrite dans la table que lorsqu'elle change : elle est reportée sur les lignes suivantes (années lues « 1873 » = 1853, notées). Lignes écartées : 2 en vue 2 (naissances). Non relu par une seconde personne ; mois 7bre/8bre/9bre/Xbre non recontrôlés.

## Fait et en ligne (07/12/2026) — encart « Adhérer et chercher ses ancêtres »

- Accueil français seulement (`LANGUES_ENCART_ADHESION`), sous l’en-tête : encart d’adhésion (méthode, ThotSync, partage des registres), bouton HelloAsso (carte de don `adhesion: true`) et « Nous écrire ».
- Guirlande de Noël (`modeles/guirlande.mjs`), du 15/11 au 06/01 d’après la date de construction : republier après le 6 janvier pour la retirer.
- `node construire.mjs` réussi ; publié avec l’accord de Julien.

- 08/12/2026 : FAIT (build OK) — recensement 1891 de La Dominelais (11 NUM 35098/12) : `/archives/la-dominelais-recensement-1891/`, 1 590 habitants par hameau et foyer, 58 images ; nouveau type de document `recensement` (construire.mjs, modeles/archives.mjs). Comptes identiques à la récapitulation ; orthographe non relue.

## 08/12/2026 (suite)
- En ligne : recensements de La Noë-Blanche 1856 (746 personnes, 2 pages manquantes) et 1896 (1 283), mariages 1881 de La Dominelais.
- Recensement 1851 de Grand-Fougeray NON publié : lecture trop fautive (page témoin), à relire à pleine résolution.

## 10/12/2026

- Présentation de chaque commune en haut de ses pages d’archives (`communes.mjs`), règle de réutilisation CC BY-NC-SA (mentions légales, `#reutilisation`) et invitation à adhérer à l’A3PC en bas de chaque page d’archive.

## Fait le 14/12/2026 — bascule des archives de Chaumeré depuis a3pc.fr

- Décision de Julien : l'objet principal (registres + transcriptions) vit sur Nomina ; a3pc.fr garde l'histoire, l'enquête, les révélations et les morts pour la France (qui renvoient ici). Rien de l'arbre familial / Geneanet, ni ici ni à l'A3PC.
- Nouveaux types de registre dans `construire.mjs` : `paroissial` (actes d'un registre paroissial, `.json`), `tableau` (tables décennales, recensements 1872-1911, matricules 1895, matrices cadastrales, capitation 1739, presse : colonnes décrites dans le `.mjs`), `texte` (mémoire Portrait). Les images restent aux Archives (lien Thot), non hébergées ici.
- 193 registres paroissiaux + 5 tables décennales + 5 recensements + matricules + 2 matrices + capitation + presse + mémoire Portrait publiés (`registres/chaumere-*.mjs` + `.json`, générés depuis le site de l'A3PC).
- `/archives/` : recherche d'un nom dans toutes les archives (`recherche.mjs` écrit `dist/archives/recherche-actes.json`, `public/script.js` la lit).
- Reste : textes d'analyse des pages de tables/recensements/matrices (restés sur a3pc.fr), traductions anglaises des titres (génériques), relecture des transcriptions.

## 16/12/2026 — table décennale 1823-1832 de Grand-Fougeray (10 NUM 35124/653)

- FAIT (build OK) : `/archives/grand-fougeray-naissances-1823-1832/` (1 707, vues 1 à 37), `/archives/grand-fougeray-mariages-table-1823-1832/` (375, vues 37 à 45), `/archives/grand-fougeray-deces-1823-1832/` (1 502, vues 45 à 76), avec images et analyses.
- Toutes les dates « 7bre » contrôlées sur les images (32 corrigées en « Xbre »). Noms non relus ; « 8bre » / « 9bre » non recontrôlés.
- Note : les tables 1853-1863 n’ont pas eu ce contrôle « 7bre » / « Xbre » : à vérifier un jour.

## Fait et en ligne (17/12/2026) — mariages de 1919 de La Noë-Blanche et tables 1843-1852 et 1873-1882 de Grand-Fougeray

- `noe-blanche-mariages-1919` (10 NUM 35202/208) : 20 actes, 13 images, ordre 3.25.
- Tables décennales de Fougeray 1843-1852 (10 NUM 35124/655 : 1 703 naissances, 393 mariages, 1 375 décès) et 1873-1882 (10 NUM 35124/658 : 1 742 / 449 / 1 321), 3 pages chacune, ordres 1.15 à 1.20. Données issues des transcriptions du 06-09/12/2026 (non relues).
- Les mois « 7bre » / « Xbre » de ces deux tables n’ont PAS été revérifiés sur les images (confusion constatée sur la table 1823-1832) ; la page le dit. À faire, comme pour 1853-1863 et 1863-1872.
- Table 1873-1882 : classement par année puis à peu près alphabétique, donc l’ordre des mois ne permet pas de contrôler les lectures. Table 1843-1852 : 55 lignes hors ordre chronologique signalées en note.
- Lignes non reprises (1843-1852) : 1 naissance, 4 décès, restées visibles sur les images.

## Fait et en ligne (17/12/2026) — décès de 1858 de Grand-Fougeray

- `grand-fougeray-deces-1858` (10 NUM 35124/392) : 107 actes lus à 60 % de résolution (âges et hameaux douteux marqués [?]), 22 images, ordre 1.21. Pas encore de relecture à pleine résolution.

## Fait et en ligne (17/12/2026) — recensement de 1891 de La Noë-Blanche

- `noe-blanche-recensement-1891` (11 NUM 35202/12, 6 M 20212) : 1 261 habitants, 299 ménages, 45 images, ordre 3.15. Totaux identiques à la page de récapitulation (bourg 225, Sévrignac 180, population éparse 1 036). Orthographe non relue ; 53 lignes avec [?].
- Les noms de hameaux sont lus en marge (écriture verticale) puis rapprochés de la liste de la récapitulation (vue 45) ; ceux suivis de [?] restent à confirmer (Tréhel, Le Plessis, La Cannetais, La Basse-Robert, La Brosse, etc.). Deux groupes distincts portent le nom Crélan.
- Les 15 élèves de la vue 9 (numéros de maison et de ménage non répétés) sont rattachés au ménage 46 de la page précédente.

## Fait et en ligne (17/12/2026) — recensement de 1851 de Grand-Fougeray

- `grand-fougeray-recensement-1851` (11 NUM 35124/4, 6 M 12404) : 3 420 personnes lues à pleine résolution (numéros 1 à 3 510 du registre), 117 images (vue NN = image-NN), ordre 1.22. Bourg : 829 personnes en 7 rues ; campagne : 2 591, ~122 hameaux nommés (tous [?], lus en marge) + 228 lignes « Hameau non lu ».
- Limites : 3 pages manquent dans le téléchargement ThotSync (lignes 661-690, 2041-2070, 2941-2970 = 90 personnes) ; vue 71 = doublon de la vue 70 ; aucune récapitulation vérifiée ; 1 290 lignes avec un doute ; orthographe non relue.
- Les ménages gardent le numéro du registre (jusqu'à 822, un « 168 bis »).

## 17/12/2026 — contrôle « 7bre » / « Xbre » des tables 1843-1852, 1853-1863 et 1873-1882

- Contrôle ciblé sur les images : lignes de septembre/décembre dont la date rompait l’ordre chronologique (1843-1852 et 1853-1863, naissances et décès, environ 40 lignes) puis sondage de 12 lignes dans 1873-1882 : AUCUNE confusion trouvée (dans 1873-1882, « Xbre » est écrit « Hbre »). Les anomalies d’ordre venaient d’autres lectures (7bre/9bre voisins), non corrigées ici.
- Contrôle NON exhaustif : les mariages et le reste des lignes de septembre/décembre n’ont pas été revus un à un ; les pages le disent. Table 1863-1872 non revue.
