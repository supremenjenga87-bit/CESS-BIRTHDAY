(() => {
  const root = document.documentElement;
  try { root.dataset.theme = localStorage.getItem('missy-theme') || 'light'; } catch { root.dataset.theme = 'light'; }
  const addStyle = (href, key) => {
    if (document.querySelector(`link[data-${key}]`)) return;
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; link.setAttribute(`data-${key}`, 'true'); document.head.append(link);
  };
  addStyle('css/sidebar.css', 'sidebar-theme'); addStyle('css/buttons.css', 'button-theme');
  if (document.body.classList.contains('surprise-page')) addStyle('css/confetti.css', 'confetti-theme');
  const nav = document.querySelector('.nav');
  if (nav) {
    nav.classList.add('site-sidebar'); nav.id = 'site-navigation'; nav.setAttribute('aria-label', 'Main navigation');
    const sections = [
      ['WELCOME', [['Home','index.html','⌂'],['Meet Steve','steve.html','☺']]],
      ['MEMORIES', [['Memories','memories.html','▧'],['Friendship','friendship.html','♡'],['Fun Zone','fun.html','✳']]],
      ['FROM THE HEART', [['Birthday','birthday.html','✿'],['Birthday Letter','letter.html','✉'],['Apology','apology.html','♥'],['Questions','questions.html','?']]],
      ['THE NEXT CHAPTER', [['Surprise','surprise.html','☆'],['Future Plans','future.html','↗']]]
    ];
    let links = nav.querySelector('.navlinks'); if (!links) { links=document.createElement('div'); links.className='navlinks'; nav.append(links); }
    links.replaceChildren();
    for (const [headingText, entries] of sections) {
      const heading=document.createElement('p'); heading.className='nav-heading'; heading.textContent=headingText; links.append(heading);
      for (const [label,href,icon] of entries) { const a=document.createElement('a'); a.href=href; a.title=label; a.setAttribute('aria-label',label); a.innerHTML=`<span class="nav-icon" aria-hidden="true">${icon}</span><span class="nav-label">${label}</span>`; if (location.pathname.toLowerCase().endsWith('/'+href)) a.setAttribute('aria-current','page'); links.append(a); }
    }
    const brand=nav.querySelector('.brand'); if(brand) brand.classList.add('sidebar-brand');
    if(!nav.querySelector('.sidebar-welcome')){const welcome=document.createElement('p');welcome.className='sidebar-welcome';welcome.textContent='✦ A little gift for Cess';(brand||nav).after(welcome);}
    let controls=nav.querySelector('.sidebar-controls');if(!controls){controls=document.createElement('div');controls.className='sidebar-controls';nav.append(controls);}
    let theme=controls.querySelector('.theme-toggle');if(!theme){theme=document.createElement('button');theme.className='theme-toggle';theme.type='button';theme.setAttribute('aria-label','Change colour theme');controls.append(theme);}
    const paintTheme=()=>{const dark=root.dataset.theme==='dark';theme.textContent=(dark?'☾ Dark theme':'☼ Light theme');theme.setAttribute('aria-pressed',String(dark));};paintTheme();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('missy-theme',root.dataset.theme);}catch{}paintTheme();});
    let close=nav.querySelector('.drawer-close');if(!close){close=document.createElement('button');close.className='drawer-close';close.type='button';close.setAttribute('aria-label','Close navigation');close.textContent='×';nav.append(close);}
    let scrim=document.querySelector('.sidebar-scrim');if(!scrim){scrim=document.createElement('button');scrim.className='sidebar-scrim';scrim.type='button';scrim.setAttribute('aria-label','Close navigation');document.body.append(scrim);}
    let open=document.querySelector('.sidebar-open');if(!open){open=document.createElement('button');open.className='sidebar-open';open.type='button';open.setAttribute('aria-label','Open navigation');open.textContent='☰';document.body.append(open);}
    let drawer=false;const mobile=()=>matchMedia('(max-width:760px)').matches;const paint=()=>{root.classList.toggle('drawer-open',mobile()&&drawer);open.hidden=!mobile()||drawer;open.setAttribute('aria-expanded',String(drawer));open.setAttribute('aria-controls','site-navigation');};
    const shut=()=>{drawer=false;paint();open.focus();};open.addEventListener('click',()=>{if(mobile()){drawer=true;paint();close.focus();}});close.addEventListener('click',shut);scrim.addEventListener('click',shut);links.addEventListener('click',e=>{if(e.target.closest('a')&&mobile()){drawer=false;paint();}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile()&&drawer)shut();});window.addEventListener('resize',()=>{if(!mobile())drawer=false;paint();},{passive:true});paint();
  }
  let audio=document.querySelector('#background-song');if(!audio){audio=document.createElement('audio');audio.id='background-song';audio.src='HOMEPAGE%20SONG.mp3';audio.preload='none';audio.loop=true;document.body.append(audio);}
  let music=document.querySelector('#music-toggle');if(!music){music=document.createElement('button');music.id='music-toggle';music.className='music';music.type='button';document.body.append(music);}
  let mute=document.querySelector('#music-mute');if(!mute){mute=document.createElement('button');mute.id='music-mute';mute.className='music-mute';mute.type='button';document.body.append(mute);}
  const paintMusic=()=>{music.innerHTML=`<span aria-hidden="true">${audio.paused?'♫':'♪'}</span> <span>${audio.paused?'Play a song':'Pause music'}</span>`;music.setAttribute('aria-pressed',String(!audio.paused));mute.textContent=audio.muted?'◌ Unmute song':'◖ Mute song';mute.setAttribute('aria-pressed',String(audio.muted));};
  music.addEventListener('click',async()=>{if(audio.paused){try{await audio.play();}catch{music.lastElementChild.textContent='Song unavailable';return;}}else audio.pause();paintMusic();});mute.addEventListener('click',()=>{audio.muted=!audio.muted;paintMusic();});audio.addEventListener('play',paintMusic);audio.addEventListener('pause',paintMusic);audio.addEventListener('error',()=>{music.lastElementChild.textContent='Song unavailable';});paintMusic();
})();
