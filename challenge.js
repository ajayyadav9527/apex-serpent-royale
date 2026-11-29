// Count a deliberate interaction once per page load.
const endpoint = 'https://orbit-merge-ajay.driednacre128.chatgpt.site/api/challenge-event';
const game = document.body.dataset.game;
const campaigns = ['community', 'channel', 'friend'];
const source = new URLSearchParams(location.search).get('src');
const campaign = campaigns.includes(source) ? source : 'direct';
const counted = new Set();

function count(event) {
  if (counted.has(event)) return;
  counted.add(event);
  const url = new URL(endpoint);
  url.search = new URLSearchParams({ game, campaign, event });
  fetch(url, { method: 'POST', mode: 'no-cors', credentials: 'omit',
    referrerPolicy: 'no-referrer', keepalive: true }).catch(() => {});
}

document.querySelector('details').addEventListener('toggle', event => {
  if (event.currentTarget.open) count('answer');
});
document.querySelector('.play').addEventListener('click', () => count('telegram'));
document.querySelector('footer a').addEventListener('click', () => count('share'));
