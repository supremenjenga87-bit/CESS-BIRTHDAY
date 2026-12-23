(() => {
  const root = document.documentElement;
  if (localStorage.getItem('missy-theme') === 'dark') root.dataset.theme = 'dark';

  document.addEventListener('DOMContentLoaded', () => {
    const addStyle = (href, key) => {
      if (document.querySelector(`link[data-${key}]`)) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = href; link.dataset[key] = 'true'; document.head.append(link);
    };
    addStyle('css/buttons.css', 'button-theme');
    addStyle('css/sidebar.css', 'sidebar-theme');
    if (document.body.classList.contains('surprise-page')) addStyle('css/confetti.css', 'confetti-theme');

    const nav = document.querySelector('.nav');
    if (!nav) return;
    nav.classList.add('site-sidebar');
    nav.id = 'site-navigation';
    const items = [
      ['Home', 'index.html', '⌂', ''], ['Steve', 'steve.html', '☺', 'The gift'],
      ['Memories', 'memories.html', '▧', 'The gift'], ['Letter', 'letter.html', '✉', 'The gift'],
      ['Fun', 'fun.html', '✳', 'The gift'], ['Questions', 'questions.html', '?', 'Together'],
      ['Friendship', 'friendship.html', '♡', 'Together'], ['Birthday', 'birthday.html', '✿', 'Together'],
      ['Surprise', 'surprise.html', '☆', 'Together'], ['Apology', 'apology.html', '♥', 'Together'],
      ['Future', 'future.html', '↗', 'Together']
    ];
    let links = nav.querySelector('.navlinks');
    if (!links) { links = document.createElement('div'); links.className = 'navlinks'; nav.append(links); }
    links.replaceChildren();
    let group = '';
    for (const [label, href, icon, section] of items) {
      if (section && section !== group) {
        group = section;
        const heading = document.createElement('p'); heading.className = 'nav-heading'; heading.textContent = section; links.append(heading);
      }
      const link = document.createElement('a'); link.href = href; link.title = label; link.setAttribute('aria-label', label);
      if (location.pathname.toLowerCase().endsWith(`/${href}`)) link.setAttribute('aria-current', 'page');
      link.innerHTML = `<span class="nav-icon" aria-hidden="true">${icon}</span><span class="nav-label">${label}</span>`;
      links.append(link);
    }

    const brand = nav.querySelector('.brand');
    if (brand) brand.classList.add('sidebar-brand');
    let controls = nav.querySelector('.sidebar-controls');
    if (!controls) { controls = document.createElement('div'); controls.className = 'sidebar-controls'; nav.append(controls); }
    let theme = controls.querySelector('.theme-toggle');
    if (!theme) { theme = document.createElement('button'); theme.className = 'theme-toggle'; theme.type = 'button'; theme.setAttribute('aria-label', 'Change colour theme'); controls.append(theme); }
    const paintTheme = () => {
      const dark = root.dataset.theme === 'dark';
      theme.innerHTML = `<span aria-hidden="true">${dark ? '☾' : '☼'}</span><span class="theme-label">${dark ? 'Dark theme' : 'Light theme'}</span>`;
      theme.setAttribute('aria-pressed', String(dark));
    };
    paintTheme();
    theme.addEventListener('click', () => { const dark = root.dataset.theme !== 'dark'; root.dataset.theme = dark ? 'dark' : 'light'; localStorage.setItem('missy-theme', dark ? 'dark' : 'light'); paintTheme(); });

    let cycle = controls.querySelector('.sidebar-cycle');
    if (!cycle) { cycle = document.createElement('button'); cycle.className = 'sidebar-cycle'; cycle.type = 'button'; controls.append(cycle); }
    let close = nav.querySelector('.drawer-close');
    if (!close) { close = document.createElement('button'); close.className = 'drawer-close'; close.type = 'button'; close.setAttribute('aria-label', 'Close navigation'); close.textContent = '×'; nav.append(close); }
    let scrim = document.querySelector('.sidebar-scrim');
    if (!scrim) { scrim = document.createElement('button'); scrim.className = 'sidebar-scrim'; scrim.type = 'button'; scrim.setAttribute('aria-label', 'Close navigation'); document.body.append(scrim); }
    let open = document.querySelector('.sidebar-open');
    if (!open) { open = document.createElement('button'); open.className = 'sidebar-open'; open.type = 'button'; open.setAttribute('aria-label', 'Open navigation'); open.innerHTML = '<span aria-hidden="true">☰</span>'; document.body.append(open); }

    const validStates = ['expanded', 'collapsed', 'hidden'];
    let state = localStorage.getItem('missy-sidebar-state') || 'expanded';
    if (!validStates.includes(state)) state = 'expanded';
    let drawerOpen = false;
    const mobile = () => matchMedia('(max-width: 760px)').matches;
    const paintState = () => {
      root.dataset.sidebar = state;
      root.classList.toggle('drawer-open', mobile() && drawerOpen);
      cycle.textContent = state === 'expanded' ? '⇤' : state === 'collapsed' ? '⇥' : '◂';
      cycle.setAttribute('aria-label', state === 'expanded' ? 'Collapse sidebar' : state === 'collapsed' ? 'Hide sidebar' : 'Show sidebar');
      cycle.title = cycle.getAttribute('aria-label');
      cycle.disabled = state === 'hidden' && !mobile();
      cycle.setAttribute('aria-pressed', String(state !== 'expanded'));
      open.hidden = mobile() ? drawerOpen : state !== 'hidden';
      open.setAttribute('aria-expanded', String(mobile() ? drawerOpen : state !== 'hidden'));
      open.setAttribute('aria-controls', 'site-navigation');
      nav.setAttribute('aria-label', 'Main navigation');
    };
    const setState = (next) => { state = next; localStorage.setItem('missy-sidebar-state', state); paintState(); };
    const closeDrawer = () => { drawerOpen = false; paintState(); open.focus(); };
    cycle.addEventListener('click', () => { if (state === 'expanded') setState('collapsed'); else if (state === 'collapsed') setState('hidden'); else setState('expanded'); });
    open.addEventListener('click', () => { if (mobile()) { drawerOpen = true; paintState(); close.focus(); } else setState('expanded'); });
    close.addEventListener('click', closeDrawer);
    scrim.addEventListener('click', closeDrawer);
    links.addEventListener('click', (event) => { if (event.target.closest('a') && mobile()) { drawerOpen = false; paintState(); } });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && mobile() && drawerOpen) closeDrawer(); });
    window.addEventListener('resize', () => { if (!mobile()) drawerOpen = false; paintState(); }, { passive: true });
    paintState();
  });
})();
