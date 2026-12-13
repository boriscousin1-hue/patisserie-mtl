// Lien « Préférences de témoins » (Loi 25) : n'apparaît que si la bannière de consentement de Shopify est active,
// et rouvre ses préférences au clic.
const ready = () => {
  const banner = /** @type {any} */ (window).privacyBanner;
  if (!banner || typeof banner.showPreferences !== 'function') return false;
  for (const item of document.querySelectorAll('[data-pm-cookie-prefs]')) {
    item.removeAttribute('hidden');
    const button = item.querySelector('button');
    if (button && !button.dataset.pmBound) {
      button.dataset.pmBound = 'true';
      button.addEventListener('click', () => banner.showPreferences());
    }
  }
  return true;
};

// La bannière de Shopify se charge après le thème : on réessaie quelques secondes.
if (!ready()) {
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (ready() || tries > 20) clearInterval(timer);
  }, 500);
}
