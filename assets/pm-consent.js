// Bannière de témoins maison (snippets/pm-consent.liquid).
// Le choix du visiteur est enregistré par l'API Customer Privacy de Shopify : https://shopify.dev/docs/api/customer-privacy
// Notre bannière s'affiche quand Shopify en demande une (shouldShowBanner, ou sa bannière apparaît) ; on masque alors la sienne
// (classe pm-consent-on sur <html>, voir pm-global.css). Sans l'API, on ne fait rien : celle de Shopify reste.

const banner = /** @type {HTMLElement | null} */ (document.querySelector('[data-pm-consent]'));
const win = /** @type {any} */ (window);
const forcedPreview =
  banner !== null &&
  (banner.hasAttribute('data-pm-consent-preview') ||
    new URLSearchParams(window.location.search).get('pm-consent') === 'apercu');

const show = () => {
  if (!banner) return;
  document.documentElement.classList.add('pm-consent-on');
  banner.hidden = false;
};

const hide = () => {
  if (!banner) return;
  // pm-consent-on reste sur <html> : la bannière de Shopify doit rester masquée après le choix.
  banner.hidden = true;
};

/** @param {any} privacy */
const bind = (privacy) => {
  if (!banner) return;
  const prefs = /** @type {HTMLElement | null} */ (banner.querySelector('[data-pm-consent-choice="prefs"]'));
  banner.addEventListener('click', (event) => {
    const target = /** @type {HTMLElement} */ (event.target);
    const button = /** @type {HTMLElement | null} */ (target.closest('[data-pm-consent-choice]'));
    if (!button) return;
    const choice = button.dataset.pmConsentChoice;
    if (choice === 'prefs') {
      if (win.privacyBanner && typeof win.privacyBanner.showPreferences === 'function') {
        hide();
        win.privacyBanner.showPreferences();
      }
      return;
    }
    const allowed = choice === 'accept';
    if (privacy && typeof privacy.setTrackingConsent === 'function') {
      privacy.setTrackingConsent({ analytics: allowed, marketing: allowed, preferences: allowed }, hide);
    } else {
      hide();
    }
  });
  // « Choisir » ouvre les préférences détaillées de Shopify, si elles existent.
  const revealPrefs = () => {
    if (prefs && win.privacyBanner && typeof win.privacyBanner.showPreferences === 'function') {
      prefs.hidden = false;
      return true;
    }
    return false;
  };
  if (!revealPrefs()) {
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (revealPrefs() || tries > 20) clearInterval(timer);
    }, 500);
  }
};

const start = () => {
  if (!banner) return;
  if (forcedPreview) {
    bind(null);
    show();
    return;
  }
  // loadFeatures vient de content_for_header : on l'attend quelques secondes.
  let tries = 0;
  const wait = setInterval(() => {
    tries += 1;
    if (win.Shopify && typeof win.Shopify.loadFeatures === 'function') {
      clearInterval(wait);
      win.Shopify.loadFeatures([{ name: 'consent-tracking-api', version: '1.0' }], (/** @type {unknown} */ error) => {
        const privacy = win.Shopify.customerPrivacy;
        if (error || !privacy || typeof privacy.setTrackingConsent !== 'function') return;
        // Visiteur qui a déjà choisi : rien à afficher.
        const consent = typeof privacy.currentVisitorConsent === 'function' ? privacy.currentVisitorConsent() : {};
        if (consent && (consent.analytics || consent.marketing || consent.preferences)) return;
        let shown = false;
        const takeOver = () => {
          if (shown) return;
          shown = true;
          bind(privacy);
          show();
        };
        // On s'aligne sur Shopify : notre bannière s'affiche quand Shopify en veut une,
        // soit d'après son API, soit parce que sa propre bannière apparaît dans la page.
        if (typeof privacy.shouldShowBanner === 'function' && privacy.shouldShowBanner()) takeOver();
        if (document.getElementById('shopify-pc__banner')) takeOver();
        if (shown) return;
        const observer = new MutationObserver(() => {
          if (document.getElementById('shopify-pc__banner')) {
            observer.disconnect();
            takeOver();
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
        setTimeout(() => observer.disconnect(), 20000);
      });
    } else if (tries > 40) {
      clearInterval(wait);
    }
  }, 250);
};

start();
