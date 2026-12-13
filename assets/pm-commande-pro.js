// <pm-commande-pro> : ajoute au panier, en une fois, toutes les quantités saisies dans le tableau pro.
// Vérifie d'abord les règles de quantité (minimum et multiple de la boîte), puis envoie le panier
// avec l'API Ajax de Shopify et ouvre la page panier, où se fait le paiement.

class PmCommandePro extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector('form');
    this.message = this.querySelector('[data-pm-message]');
    this.form?.addEventListener('submit', (event) => this.submit(event));
  }

  /** @param {string} name */
  text(name) {
    return this.querySelector(`template[data-pm-error-${name}]`)?.innerHTML.trim() ?? '';
  }

  /** @param {SubmitEvent} event */
  async submit(event) {
    event.preventDefault();
    if (!this.form || !this.message) return;
    const button = this.form.querySelector('button[type="submit"]');
    const items = [];

    for (const input of this.form.querySelectorAll('input.pm-pro__qty')) {
      if (!(input instanceof HTMLInputElement) || input.disabled) continue;
      input.removeAttribute('aria-invalid');
      const quantity = Number(input.value || 0);
      if (!quantity) continue;
      const min = Number(input.dataset.min || 1);
      const step = Number(input.step || 1);
      if (quantity < min || quantity % step !== 0) {
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        this.message.textContent = this.text('rule');
        return;
      }
      items.push({ id: Number(input.name), quantity });
    }

    if (!items.length) {
      this.message.textContent = this.text('empty');
      return;
    }

    button?.setAttribute('aria-busy', 'true');
    try {
      const root = /** @type {any} */ (window).Shopify?.routes?.root ?? '/';
      const response = await fetch(`${root}cart/add.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ items }),
      });
      const data = await response.json();
      if (!response.ok) {
        this.message.textContent = data.description || data.message || this.text('generic');
        return;
      }
      window.location.href = this.dataset.cartUrl || '/cart';
    } catch {
      this.message.textContent = this.text('generic');
    } finally {
      button?.removeAttribute('aria-busy');
    }
  }
}

if (!customElements.get('pm-commande-pro')) customElements.define('pm-commande-pro', PmCommandePro);
