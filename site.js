// Episodes: add new ones here (date, title, one line) and in podcast.html.
const EPISODES = [
  [
    "2027-02-21",
    "The Creation",
    "It is GOOD you EXIST."
  ],
  [
    "2027-02-28",
    "The New Beginning",
    "We need Jesus, and He brings new beginnings."
  ],
  [
    "2027-03-07",
    "We Need Each Other",
    "You can’t run this race alone."
  ]
];

{
  // Old one-page links still work.
  const old = {'#podcast':'/podcast','#sermons':'/sermons','#follow':'/follow','#work':'/work','#websites':'/work#websites'}[location.hash];
  if (old && (location.pathname === '/' || location.pathname === '/index.html')) location.replace(old);

  const $ = id => document.getElementById(id);
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const away = s => { const [y,m,d] = s.split('-').map(Number); return Math.round((new Date(y, m-1, d) - today) / 864e5); };

  // Countdown to the next episode.
  const next = EPISODES.find(e => away(e[0]) >= 0);
  if (next && $('next')) {
    const n = away(next[0]);
    $('days').textContent = n || 'Today';
    $('daysText').textContent = $('nt') ? (n ? (n === 1 ? 'day to go' : 'days to go') : 'It comes out')
      : (n ? `${n === 1 ? 'day' : 'days'} until \u201c${next[1]}\u201d` : `\u201c${next[1]}\u201d comes out`);
    $('next').hidden = false;
    if ($('nt')) { $('nt').textContent = next[1]; $('np').textContent = next[2]; }
  } else if ($('nextup')) $('nextup').hidden = true;
  for (const li of document.querySelectorAll('.eps li'))
    if (away(li.dataset.d) < 0) li.querySelector('span').textContent += '. Out now';

  // Swipeable app screenshots.
  const strip = $('shots');
  if (strip) {
    const go = d => strip.scrollBy({left: d * 290});
    $('prev').onclick = () => go(-1);
    $('nextb').onclick = () => go(1);
    strip.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); } };
  }
}
