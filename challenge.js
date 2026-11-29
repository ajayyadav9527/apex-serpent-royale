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

const choices = document.querySelector('#choices');
const explanation = document.querySelector('details');
const feedback = document.querySelector('#feedback');
const solution = choices.querySelector('[data-correct]');
choices.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice || choices.disabled) return;
  choices.disabled = true;
  solution.classList.add('solution');
  const result = choice === solution ? 'Correct!' : 'Answer: ' + solution.textContent + '.';
  feedback.textContent = result + ' ' + explanation.querySelector('strong').nextSibling.textContent.trim();
  count('answer');
});
choices.hidden = false;
explanation.hidden = true;
document.querySelector('.play').addEventListener('click', () => count('telegram'));
document.querySelector('footer a').addEventListener('click', () => count('share'));
