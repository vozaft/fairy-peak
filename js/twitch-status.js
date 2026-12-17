/* Statut Twitch de Fairy Peak! dans la barre du haut.
   Source : decapi.me (service public, sans clé) qui répond
   « fairypeak is offline » ou la durée du live en cours. */
(() => {
  const CHANNEL = 'fairypeak';
  const URL = 'https://decapi.me/twitch/uptime/' + CHANNEL;
  const REFRESH = 2 * 60 * 1000; // toutes les 2 minutes

  const els = [...document.querySelectorAll('.status')];
  if (!els.length) return;

  const render = (live) => {
    for (const el of els) {
      el.classList.toggle('is-live', live);
      el.lastChild.textContent = live ? 'Twitch · en direct' : 'Twitch · hors ligne';
      el.title = live ? 'Fairy Peak! est en live : regarder sur Twitch' : 'Chaîne Twitch de Fairy Peak!';
    }
  };

  const check = async () => {
    try {
      const res = await fetch(URL, { cache: 'no-store' });
      if (!res.ok) return; // en cas d'erreur on garde l'affichage actuel
      const txt = (await res.text()).trim().toLowerCase();
      if (txt.includes('offline')) render(false);
      else if (/\d/.test(txt) && !txt.includes('error') && !txt.includes('not found')) render(true);
    } catch (e) { /* réseau indisponible : on garde « hors ligne » */ }
  };

  check();
  setInterval(() => { if (!document.hidden) check(); }, REFRESH);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
})();
