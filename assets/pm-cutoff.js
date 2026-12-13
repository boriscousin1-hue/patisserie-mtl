// <pm-cutoff> : remplace les jours génériques par les vraies dates de la semaine,
// calculées à l'heure de Montréal, quel que soit le fuseau horaire du visiteur.
// Règle : on peut commander jusqu'au jour limite à 23 h 59 ; passé ce délai, on vise la fournée suivante.

const TIME_ZONE = 'America/Toronto'; // même fuseau que Montréal
const DAY_MS = 86400000;
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

class PmCutoff extends HTMLElement {
  connectedCallback() {
    const cutoffDay = Number(this.dataset.cutoffDay ?? 3);
    const pickupDay = Number(this.dataset.pickupDay ?? 6);
    const locale = this.dataset.locale || document.documentElement.lang || 'fr';

    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-CA', {
        timeZone: TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
      })
        .formatToParts(new Date())
        .map((part) => [part.type, part.value])
    );
    const weekday = parts.weekday ?? '';
    const today = WEEKDAYS.findIndex((day) => weekday.startsWith(day));
    if (today < 0) return;

    // Midi UTC du jour courant à Montréal : évite tout décalage lié à l'heure d'été.
    const base = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), 12);
    const daysToCutoff = (cutoffDay - today + 7) % 7;
    const daysCutoffToPickup = (pickupDay - cutoffDay + 7) % 7 || 7;

    // offset : nombre de jours après aujourd'hui
    const format = (/** @type {number} */ offset) =>
      new Date(base + offset * DAY_MS).toLocaleDateString(locale, {
        timeZone: 'UTC',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      });

    const cutoff = this.querySelector('[data-pm-cutoff]');
    const pickup = this.querySelector('[data-pm-pickup]');
    const pickupOffset = daysToCutoff + daysCutoffToPickup;
    if (cutoff) cutoff.textContent = format(daysToCutoff);
    if (pickup) pickup.textContent = format(pickupOffset);

    // Panier : la date de la fournée part avec la commande (attribut « Fournée »), toujours en français
    // et avec l'année, pour que la cuisine la lise de la même façon quelle que soit la langue du client.
    const attribute = this.querySelector('[data-pm-attribute]');
    if (attribute instanceof HTMLInputElement) {
      attribute.value = new Date(base + pickupOffset * DAY_MS).toLocaleDateString('fr-CA', {
        timeZone: 'UTC',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    }
  }
}

if (!customElements.get('pm-cutoff')) customElements.define('pm-cutoff', PmCutoff);
