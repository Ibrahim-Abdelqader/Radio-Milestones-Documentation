// One navigation bar for every page. Edit the sections here.
(() => {
  const nav = document.querySelector('nav.sitenav'), page = nav.dataset.page;
  const root = page === 'home' ? '' : '../';
  const common = { idea: 'Idea', predict: 'Prediction', circuit: 'Circuit', build: 'Build', measure: 'Measurements', challenges: 'Challenges' };
  const pick = (...k) => k.map(i => [i, common[i]]);
  const sections = {
    home: [['milestones', 'The build'], ['team', 'Team'], ['memories', 'Memories']],
    m1: pick('idea', 'predict', 'build', 'measure', 'challenges'),
    m2: pick('idea', 'predict', 'circuit', 'build', 'measure', 'challenges'),
    m3: pick('idea', 'circuit', 'build', 'measure', 'challenges'),
    m4: [['alive', 'Watch'], ['meter', 'Signal meter'], ...pick('build', 'measure', 'challenges'), ['team', 'Team']]
  }[page];
  const link = (id, href, text, cls = '') => `<a class="${cls}" href="${href}"${id === page ? ' aria-current="page"' : ''}>${text}</a>`;
  nav.innerHTML = `<div class="bar"><a class="brand" href="${root}index.html" aria-label="Team 8 radio guide, home"><svg viewBox="0 0 28 20"><path d="M2 10q3-10 6 0t6 0t6 0t6 0"/></svg><span>Team 8 radio guide</span></a><div class="pages">${link('home', root + 'index.html', 'Home', 'home')}${[1, 2, 3, 4].map(i => link('m' + i, `${root}pages/m${i}.html`, 'M' + i)).join('')}</div></div><div class="sec">${sections.map(([i, t]) => `<a href="#${i}">${t}</a>`).join('')}</div><i class="prog"></i>`;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.querySelector('.prog').style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    let current = '';
    for (const [id] of sections) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * .4) current = id; }
    nav.querySelectorAll('.sec a').forEach(a => a.classList.toggle('on', a.hash === '#' + current));
  };
  addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  addEventListener('load', update);
})();
