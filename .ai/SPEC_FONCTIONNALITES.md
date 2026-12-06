# Spécification fonctionnelle — Nomina Memoria

## 1. Objet

**Le but premier du site est de financer l'A3PC** (Association pour la Promotion du Pays de Chaumeré) et ses recherches sur quatre siècles d'archives de Chaumeré (Ille-et-Vilaine) : dons, mécénat, partenariats et subventions d'universités. Tout le parcours doit mener au don ou au contact.

Nomina Memoria est le nom du programme : l'IA et des bénévoles font revivre les registres anciens. Il est conçu pour être **dupliqué** (un fichier par village), mais c'est un **but secondaire** : un argument pour les mécènes, pas le message principal.

Public visé, **différent selon la langue** (les deux versions ne sont pas de simples traductions) :

- **Anglais (version par défaut)** : universités américaines et mécènes anglophones. But : **financer la recherche sur quatre siècles d'archives**, pas présenter un village. Le levier principal est **l'ancienneté** : registres depuis 1602, avant Jamestown (1607) et le Mayflower (1620) ; écriture à la plume ; l'« Old World » ; les ancêtres des Américains d'origine européenne ; un terrain de recherche (démographie historique, paléographie assistée par IA, humanités numériques). Le village est la preuve que la méthode marche.
- **Français** : habitants, association locale, généalogistes, autres villages qui voudraient lancer le programme.

Mise en oeuvre : l'accueil anglais met en avant l'ancienneté (« some older than the Mayflower »), un bouton « Fund the research » vers la section universités/mécènes (`#recherche`), et une phrase calculée : le premier registre du village pilote (`premierRegistre`) comparé aux repères `REPERES` de `programme.mjs` (Jamestown 1607, Mayflower 1620, Harvard 1636), seuls les repères postérieurs étant cités. FAQ dédiées : intérêt pour un public américain, partenariat université/fondation, pas de 501(c)(3).

Contrainte pour la version anglaise : un don américain n'est pas déductible aux États-Unis (l'A3PC n'est pas une 501(c)(3)). Aucune promesse fiscale ; une structure intermédiaire (« Friends of », parrainage fiscal) est une décision de l'association, pas encore prise.

## 2. Pages

| Page | Adresse EN / FR | Contenu |
|---|---|---|
| Accueil du programme | `/` · `/fr/` | Orientée **don à l'A3PC** : en-tête (bouton « Donner à l'A3PC » + « Fund the research »), constat et ancienneté, universités/mécènes (`#recherche`, partenariat ou don), méthode, « Votre don va directement à l'A3PC » (carte du projet + don), FAQ, une ligne « Et votre village ? » (`#lancer`, duplication, but secondaire), appel final (don + partenariat). Le bouton du haut de l'accueil, d'À propos et des mentions mène au don. |
| Village | `/<slug>/` · `/fr/<slug>/` | En-tête, chiffres clés, récit + document d'archive (agrandissable), frise, « explorer les archives » (liens a3pc.fr, facultatif), méthode, dons, universités/mécènes, transparence, FAQ du village, appel final. |
| Noms de famille | `/<slug>/familles/` · `/fr/<slug>/familles/` (si le village a un champ `familles`) | Les noms les plus présents dans les registres (registres, années, siècles, habitants aux recensements), une ancre par nom (`#gendron`), source citée, appel au contact et au don. Données recopiées du relevé publié par l'association. |
| Guide | `/guide/` · `/fr/guide/` | « Lire les registres paroissiaux anciens » : contenu, dates clés (1539, 1579, 1667, 1736, 1792, calendrier républicain), écriture, IA, où trouver les registres ; exemple du village pilote et don. Lien dans le pied de toutes les pages. |
| Archives | `/archives/` · `/fr/archives/` | Liste des registres lus, de n’importe quelle commune (même hors programme). Lien dans le pied de toutes les pages ; l’accueil les présente aussi (`#archives`). Types : `mariages`, `couples` (table décennale des mariages, une ligne par couple ; `premiereVue` = vue des Archives de la première image), `deces` (table décennale des décès, mêmes colonnes que `naissances`), `naissances` (table décennale : une ligne par enfant, par nom, avec la vue ; analyse et recherche), `soldats` (fiches matricules, détail complet sur a3pc.fr). Les documents d’une même commune se renvoient les uns aux autres. |
| Registre | `/archives/<slug>/` · `/fr/…` | Un registre lu en entier : source et lien aux Archives, avertissement (lecture non relue), analyse (vue d’ensemble, origines, liens, points à vérifier, pistes), noms, recherche (script), une fiche par acte, toutes les images ; appel à compléter et don à l’A3PC. Actes en français dans les deux langues, comme le registre. **On publie l’archive complète, jamais l’arbre d’un chercheur.** |
| Qui sommes-nous | `/a-propos/` · `/fr/a-propos/` | Pourquoi deux noms (programme / association), où va le don, bureau, RNA. |
| Mentions légales | `/mentions-legales/` · `/fr/mentions-legales/` | Éditeur, hébergeur, données personnelles, cookies, crédits. |
| Page introuvable | `/404.html` (servie par GitHub Pages pour toute adresse inconnue) | Une seule page, dans toutes les langues, liens depuis la racine `/`, `noindex`, hors sitemap : retour à l'accueil et don. |

## 3. Fonctionnalités

### 3.1 Bilinguisme
- Une URL par langue : anglais à la racine, français sous `/fr/`. Chaque page a son équivalent dans l'autre langue (`hreflang`, `x-default` = anglais).
- Sélecteur FR/EN = liens. `?lang=fr` (liens existants d'a3pc.fr) redirige vers le français. Le choix du visiteur est mémorisé (localStorage) et ne redirige que depuis la page anglaise.
- Aucun texte visible sans toutes ses langues (texte non vide) : le build le vérifie, dans les villages comme dans `programme.mjs`. Les langues sont déclarées une seule fois (`LANGUES`, `modeles/commun.mjs`).

### 3.2 Pages village générées depuis `villages/<slug>.mjs`
- Champs obligatoires (y compris imbriqués, liste `OBLIGATOIRES` de `construire.mjs`) : `slug nom statut lieu periode resume association archives credits images.{entete,final,partage} titre accroche chiffres recit.* frise.* dons.{intro,cartes} recherche.* transparence final.* liens` ; facultatifs : `explorer`, `seo`, `faq`, `pilote`, `ordre`, `premierRegistre`.
- `association: 'porteur'` quand l'association du village est celle qui porte le programme (ses faits viennent de `PROGRAMME.porteur`) ; sinon un objet `{ sigle, nom, logo, site, courrielInverse, adresse, numero }`.
- `credits` (sources et droits des images) est repris dans les mentions légales ; `images.partage` est l'image des réseaux sociaux (JPG 1200 × 630).
- Cartes de don : lien de paiement (HelloAsso, nouvel onglet) ou e-mail pré-rempli. Encadré de confiance avant les dons (le nom sur HelloAsso est celui de l'association locale).
- Document d'archive cliquable en plein écran (`data-agrandir`, balise `dialog`), légende avec source et lien vers la transcription.

### 3.3 Dons et confiance
- Le don va à l'association locale du village. Mention « porté par l'A3PC » dans les en-têtes, boutons « Donner à l'A3PC », page Qui sommes-nous.
- Aucune promesse d'avantage fiscal ni de reçu (rescrit mécénat en préparation).
- Contact par e-mail uniquement via adresse inversée déchiffrée par script (anti-robots).

### 3.4 Cookies et mesure d'audience (RGPD)
- Bandeau de consentement ; Google Tag Manager (`GTM-P55LC6PV`) chargé uniquement après « Accepter » ; refus = cookies Google effacés ; choix modifiable via le lien « Cookies » du pied de page.

### 3.5 Référencement et IA
- Balises : title, description (≤ 160 caractères, vérifié au build), canonical, `hreflang`, Open Graph, `og:locale`.
- Données structurées schema.org : `NGO` (accueil et villages), `FAQPage` (FAQ).
- `sitemap.xml` (avec alternates linguistiques, `lastmod`), `robots.txt` (robots de recherche et d'IA expressément autorisés), `llms.txt`.
- Icônes d'onglet « NM » en Cinzel Decorative (images PNG pré-générées dans `public/icones/`).

### 3.6 Interface
- Barre du haut qui devient opaque au défilement ; apparition des blocs au défilement ; lettrines Cinzel Decorative (N et M) dans le titre ; responsive.

## 4. Contrôles du build (`node construire.mjs`)

Refus de construire, avec le détail, si : champ obligatoire manquant (y compris imbriqué, et `lien` ou `sujet` sur chaque carte de don) ; texte manquant ou vide dans une langue (villages et `programme.mjs`) ; image de partage qui n'est pas un JPG 1200 × 630 ; plusieurs villages pilotes ; slug dupliqué, invalide ou réservé (pages du programme, dossiers de langue, `images icones polices` : liste dérivée) ; image citée absente ; adresse externe non `https://` ou invalide ; fichier commun absent ; description SEO trop longue. Après écriture : chaque lien interne, ressource et ancre du HTML produit doit exister, sans `id` en double, et aucun « undefined » ni « [object Object] » ne doit apparaître (texte manquant). Les liens externes ne sont pas testés en ligne.

## 5. Contraintes

- Site 100 % statique, Node pur (aucune dépendance), construit par GitHub Actions et servi par GitHub Pages ; domaine `nominamemoria.org` (fichier `public/CNAME`).
- Pas de mot de passe ni de FTP ; liens relatifs (le site marche aussi ouvert depuis `dist/`).
- Polices hébergées sur le site (`public/polices/`, licence SIL OFL : Fraunces, Inter, Cinzel Decorative réduite aux lettres N et M) : rien n'est demandé à Google.
- Référencement : la ligne dorée au-dessus du grand titre fait partie du `h1` (mots-clés : « Registres paroissiaux » / « Parish registers », lieu, période) ; le sitemap déclare les photos de chaque page (`image:image`).
- Date « Mis à jour le » et `lastmod` du sitemap : dernier commit des fichiers sources de chaque page (le workflow récupère tout l'historique, `fetch-depth: 0`).
- Ne publier que des faits sourcés ; citer la cote des archives.

## 6. Hors périmètre actuel

Pas de paiement sur le site (HelloAsso), pas de base de données ni de comptes, pas de moteur de recherche de noms (il est sur a3pc.fr), pas d'autre village que Chaumeré.
