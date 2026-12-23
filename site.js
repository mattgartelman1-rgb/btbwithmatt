{
  // Old one-page links still work.
  const old = {'#podcast':'/podcast','#sermons':'/sermons','#follow':'/follow','#work':'/work','#websites':'/work#websites'}[location.hash];
  if (old && (location.pathname === '/' || location.pathname === '/index.html')) location.replace(old);

  const $ = id => document.getElementById(id);

  // Swipeable app screenshots.
  const strip = $('shots');
  if (strip) {
    const go = d => strip.scrollBy({left: d * 290});
    $('prev').onclick = () => go(-1);
    $('nextb').onclick = () => go(1);
    strip.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); } };
  }
}
