// Petit script commun : langue, liens e-mail, barre du haut, apparition des blocs.
(function () {
  var racine = document.documentElement;

  // Langue : une page par langue (anglais a la racine, francais sous /fr/), le selecteur FR / EN est fait de vrais liens.
  // Ce script ne fait que (1) memoriser le choix quand on clique sur un des liens, (2) rediriger vers l'autre version si
  // l'adresse contient ?lang=fr (liens depuis a3pc.fr) ou si le visiteur avait deja choisi cette langue.
  function lireChoix() { try { return localStorage.getItem('langue'); } catch (e) { return null; } }
  // Les langues possibles sont celles du selecteur (liste unique : LANGUES dans modeles/commun.mjs).
  var liensLangue = Array.prototype.slice.call(document.querySelectorAll('.choix-langue a'));
  var langueDeLaPage = racine.lang;
  var parametre = new URLSearchParams(location.search).get('lang');
  // Le choix memorise ne redirige que depuis la page par defaut (a la racine) ; ?lang= s'applique partout.
  var voulue = parametre || (langueDeLaPage === racine.dataset.langueDefaut ? lireChoix() : null);
  if (voulue && voulue !== langueDeLaPage) {
    var lienVoulu = liensLangue.filter(function (a) { return a.dataset.langue === voulue; })[0];
    if (lienVoulu) { location.replace(lienVoulu.href + location.hash); return; }
  }
  liensLangue.forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('langue', a.dataset.langue); } catch (e) {}
    });
  });

  // Liens e-mail : l'adresse est ecrite a l'envers dans la page (limite les robots qui collectent les adresses).
  document.querySelectorAll('.courriel').forEach(function (lien) {
    var adresse = lien.dataset.courriel.split('').reverse().join('');
    lien.href = 'mailto:' + adresse + '?subject=' + encodeURIComponent(lien.dataset.sujet);
  });

  // Recherche dans les actes d'un registre (sans script, le champ reste cache et tout est affiche).
  var champ = document.querySelector('[data-filtre]');
  if (champ) {
    champ.closest('.champ-recherche').hidden = false;
    champ.addEventListener('input', function () {
      var q = champ.value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
      document.querySelectorAll('[data-fiche]').forEach(function (f) { f.hidden = f.dataset.fiche.indexOf(q) === -1; });
    });
  }

  // Recherche d'un nom dans toutes les archives (page /archives/) : l'index n'est telecharge qu'au premier clic dans le champ.
  var rg = document.querySelector('[data-recherche-globale]');
  if (rg) {
    rg.hidden = false;
    var rgTexte = rg.querySelector('[data-rg-texte]'), rgEtat = rg.querySelector('[data-rg-etat]'), rgListe = rg.querySelector('[data-rg-liste]'), rgPlus = rg.querySelector('[data-rg-plus]');
    var rgIndex = null, rgChargement = null, rgTrouves = [], rgAffiches = 0, RG_PAGE = 30;
    rgPlus.textContent = rg.dataset.plus;
    // Forme simplifiee : sans accents ni majuscules, y = i, ph = f, lettres doublees reduites (Maugere, Mauger, Maugère = meme forme).
    var norme = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/y/g, 'i').replace(/ph/g, 'f').replace(/[^a-z0-9]+/g, ' ').replace(/(.)\1+/g, '$1').trim(); };
    var rgCharger = function () {
      if (rgChargement) return rgChargement;
      rgEtat.textContent = rg.dataset.chargement;
      rgChargement = fetch(rg.dataset.index).then(function (r) { return r.json(); }).then(function (j) {
        j.e.forEach(function (e) { e.h = norme(e[3] + ' ' + e[4] + ' ' + e[2]); e.c = e.h.replace(/ /g, ''); e.n = norme(e[3]).replace(/ /g, ''); });
        rgIndex = j; rgEtat.textContent = ''; return j;
      }).catch(function () { rgChargement = null; rgEtat.textContent = '…'; });
      return rgChargement;
    };
    var rgLigne = function (e) {
      var d = rgIndex.docs[e[5]], li = document.createElement('li');
      var haut = document.createElement('strong'); haut.textContent = e[3]; li.appendChild(haut);
      var det = document.createElement('div'); det.lang = 'fr'; det.textContent = e[2] + ' · ' + d[0] + (e[4] ? ' · ' + (e[4].length > 200 ? e[4].slice(0, 200) + '…' : e[4]) : ''); li.appendChild(det);
      var a = document.createElement('a'); a.href = rg.dataset.base + d[1] + e[6]; a.textContent = rg.dataset.lire; li.appendChild(a);
      return li;
    };
    var rgMontrer = function () {
      var fin = Math.min(rgTrouves.length, rgAffiches + RG_PAGE);
      for (var i = rgAffiches; i < fin; i++) rgListe.appendChild(rgLigne(rgTrouves[i]));
      rgAffiches = fin; rgPlus.hidden = rgAffiches >= rgTrouves.length;
    };
    var rgChercher = function () {
      rgListe.textContent = ''; rgAffiches = 0; rgTrouves = []; rgPlus.hidden = true;
      var mots = norme(rgTexte.value).split(' ').filter(Boolean);
      var utiles = mots.filter(function (m) { return ['le', 'la', 'les', 'de', 'du', 'des', 'et', 'en', 'au', 'aux', 'd', 'l', 'a'].indexOf(m) < 0; });
      if (utiles.length) mots = utiles;
      if (!mots.length) { rgEtat.textContent = ''; return; }
      var exact = [], autres = [];
      rgIndex.e.forEach(function (e) {
        var dansNom = true;
        for (var k = 0; k < mots.length; k++) {
          if (e.h.indexOf(mots[k]) < 0 && e.c.indexOf(mots[k]) < 0) return;
          if (e.n.indexOf(mots[k]) < 0) dansNom = false;
        }
        (dansNom ? exact : autres).push(e);
      });
      var tri = function (x, y) { return (x[1] || 0) - (y[1] || 0); };
      rgTrouves = exact.sort(tri).concat(autres.sort(tri));
      rgEtat.textContent = rgTrouves.length ? rgTrouves.length + ' ' + rg.dataset.resultats : rg.dataset.aucun;
      rgMontrer();
    };
    var rgDelai = null;
    rgTexte.addEventListener('focus', rgCharger);
    rgTexte.addEventListener('input', function () { clearTimeout(rgDelai); rgDelai = setTimeout(function () { if (rgIndex) rgChercher(); else rgCharger().then(function () { if (rgIndex) rgChercher(); }); }, 200); });
    rgPlus.addEventListener('click', rgMontrer);
  }

  // Barre du haut opaque des que l'on fait defiler la page.
  var barre = document.getElementById('barre');
  // Sur une page sans grande photo d'en-tete (mentions legales), la barre est toujours opaque.
  var sansPhoto = !document.querySelector('.heros');
  function majBarre() { barre.classList.toggle('pleine', sansPhoto || window.scrollY > 40); }
  window.addEventListener('scroll', majBarre, { passive: true });
  majBarre();

  // Apparition des blocs au defilement.
  if ('IntersectionObserver' in window) {
    racine.classList.add('js');
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.apparait').forEach(function (el) { obs.observe(el); });
  }

  // ---- Cookies : question prealable. Google Tag Manager n'est charge qu'apres « Accepter ». ----
  // Le choix est garde dans le navigateur (localStorage, pas de cookie) ; le lien « Cookies » du pied de page permet d'en changer.
  var CLE_COOKIES = 'nm-consentement';
  var bandeau = document.getElementById('bandeau-cookies');
  var idGtm = document.body.dataset.gtm;
  var gtmCharge = false;
  function lireConsentement() { try { return localStorage.getItem(CLE_COOKIES); } catch (e) { return null; } }
  function chargerGtm() {
    if (gtmCharge || !idGtm) return;
    gtmCharge = true;
    // Code officiel de Google Tag Manager (le signal gtm.start est necessaire aux declencheurs « toutes les pages »).
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + idGtm;
    document.head.appendChild(s);
  }
  // Au refus : efface les cookies Google deja deposes (_ga, _ga_XXXX, _gid, _gcl_...).
  function effacerCookiesGoogle() {
    var domaines = [null, location.hostname, '.' + location.hostname.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var nom = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl)/.test(nom)) return;
      domaines.forEach(function (d) {
        document.cookie = nom + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  function choisir(valeur) {
    try { localStorage.setItem(CLE_COOKIES, valeur); } catch (e) {}
    bandeau.hidden = true;
    if (valeur === 'accepte') chargerGtm();
    else {
      effacerCookiesGoogle();
      // Si Google etait deja charge sur cette page, on recharge pour l'arreter tout de suite.
      if (gtmCharge) location.reload();
    }
  }
  document.querySelectorAll('[data-choix-cookies]').forEach(function (b) {
    b.addEventListener('click', function () { choisir(b.dataset.choixCookies); });
  });
  document.querySelectorAll('[data-ouvrir-cookies]').forEach(function (b) {
    b.addEventListener('click', function () { bandeau.hidden = false; });
  });
  var choixActuel = lireConsentement();
  if (choixActuel === 'accepte') chargerGtm();
  else if (choixActuel !== 'refuse') bandeau.hidden = false;

  // ---- Documents d'archives en grand : clic sur une image marquee data-agrandir. ----
  var visionneuse = document.getElementById('visionneuse');
  var imageGrande = document.getElementById('visionneuse-image');
  if (visionneuse && typeof visionneuse.showModal === 'function') {
    document.querySelectorAll('[data-agrandir]').forEach(function (declencheur) {
      declencheur.addEventListener('click', function (e) {
        e.preventDefault();
        var img = declencheur.querySelector('img') || declencheur;
        imageGrande.src = img.currentSrc || img.src;
        imageGrande.alt = img.alt;
        visionneuse.showModal();
        visionneuse.scrollTop = 0;
      });
    });
    visionneuse.querySelector('[data-fermer-visionneuse]').addEventListener('click', function () { visionneuse.close(); });
    // Clic sur le fond sombre (hors de l'image) : fermer.
    visionneuse.addEventListener('click', function (e) { if (e.target === visionneuse) visionneuse.close(); });
  }
})();
