/* Arcadia-Lab — lógica da plataforma (JavaScript puro). Dados dos jogos: games/registry.js */
(() => {
  'use strict';
  const GAMES = window.GAMES || [];
  const CATEGORIES = ['Ação', 'Aventura', 'Estratégia', 'Corrida', 'Quebra-cabeça', 'Esportes'];
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------- Armazenamento seguro (localStorage pode estar bloqueado) ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('arcadia.' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('arcadia.' + k, JSON.stringify(v)); } catch { /* ignora */ } }
  };
  const state = {
    favs: store.get('favs', []), history: store.get('history', []), plays: store.get('plays', {}),
    remote: null, query: '', category: 'Todos', mode: 'Todos', sort: 'name', favOnly: false
  };
  const byId = id => GAMES.find(g => g.id === id);
  const isFav = id => state.favs.includes(id);

  function toggleFav(id) {
    state.favs = isFav(id) ? state.favs.filter(f => f !== id) : [...state.favs, id];
    store.set('favs', state.favs);
    toast((isFav(id) ? 'Adicionado aos favoritos: ' : 'Removido dos favoritos: ') + byId(id).name);
    route(); // redesenha a tela atual
  }
  function registerPlay(id) {
    state.history = [id, ...state.history.filter(h => h !== id)].slice(0, 8);
    state.plays[id] = (state.plays[id] || 0) + 1;
    store.set('history', state.history); store.set('plays', state.plays);
    sendHit(id);
  }

  /* ---------- Acessos globais: stats/stats.php (servidor) — soma os acessos de todas as pessoas ---------- */
  // Usa stats/stats.php por padrão; em games/registry.js, window.STATS_URL troca o endereço ('off' desliga).
  const STATS = window.STATS_URL === 'off' ? '' : (window.STATS_URL || 'stats/stats.php?i=1');
  let remoteAt = 0;
  const statsUrl = q => STATS + (STATS.includes('?') ? '&' : '?') + q; // aceita URL com ?i=1 (InfinityFree)
  function statsStatus(ok) { // linha no rodapé: mostra se o contador global está funcionando
    const n = $('#statsStatus'); if (!n) return;
    n.textContent = ok ? '🌐 Contador global de acessos: ativo (soma de todas as pessoas).'
      : '⚠ Contador global indisponível: mostrando só as partidas deste aparelho.';
  }
  async function getStats(query) { // pede ao servidor e devolve { game: acessos }
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch(statsUrl(query), { signal: ctl.signal, cache: 'no-store', keepalive: query.startsWith('action=hit') });
      const d = await r.json();
      return d && d.counts && typeof d.counts === 'object' ? d.counts : null;
    } finally { clearTimeout(t); }
  }
  async function refreshRemote() {
    if (!STATS || Date.now() - remoteAt < 30000) return false;
    remoteAt = Date.now();
    try {
      const c = await getStats('action=top');
      if (c) { state.remote = c; statsStatus(true); return true; }
    } catch { /* cai para os números locais */ }
    statsStatus(false);
    return false;
  }
  function sendHit(id) { // registra o acesso no servidor e passa a mostrar o número do servidor
    if (!STATS) return;
    getStats('action=hit&game=' + encodeURIComponent(id))
      .then(c => { if (c) { state.remote = c; statsStatus(true); } else statsStatus(false); })
      .catch(() => statsStatus(false));
  }
  const count = id => state.remote ? (state.remote[id] || 0) : (state.plays[id] || 0);
  // Mais acessados; empate mantém a ordem do cadastro
  const topGames = n => GAMES.map((g, i) => [g, i]).sort((a, b) => count(b[0].id) - count(a[0].id) || a[1] - b[1]).slice(0, n).map(x => x[0]);

  /* ---------- Helpers de DOM (textContent evita injeção de HTML) ---------- */
  function el(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => k in n ? n[k] = v : n.setAttribute(k, v));
    kids.flat().forEach(k => n.append(k));
    return n;
  }
  // Classificação: offline = roda dentro do próprio site; online = depende de servidor/internet externos
  const MODE = { online: 'Online', offline: 'Offline', records: 'Recordes', rpg: 'RPG' };
  const MODE_ICON = { online: 'online', offline: 'offline', records: 'recorde', rpg: 'rpg' };
  const CAT_ICON = { 'Ação': 'acao', 'Aventura': 'aventura', 'Estratégia': 'estrategia', 'Corrida': 'corrida', 'Quebra-cabeça': 'quebra-cabeca', 'Esportes': 'esportes' };
  const ico = (name, cls = 'ico-img') => el('img', { src: 'assets/icons/' + name + '.png', alt: '', className: cls, draggable: false });
  const modeOf = g => g.mode || (g.type === 'iframe' ? 'online' : 'offline');
  // selo exibido: jogos com ranking mostram "Recordes" no lugar de Online/Offline
  const sealOf = g => g.rpg ? 'rpg' : g.records ? 'records' : modeOf(g);
  // 'records' é um filtro de Modo de Jogo: jogos marcados com records: true no registry
  const inMode = (g, m) => m === 'Todos' || (m === 'rpg' ? !!g.rpg : m === 'records' ? (!!g.records && !g.rpg) : (!g.records && !g.rpg && modeOf(g) === m)); // jogos com recorde ficam só em Recordes
  const CAT = { 'Ação': ['acao', 262], 'Aventura': ['aventura', 215], 'Estratégia': ['estrategia', 278], 'Corrida': ['corrida', 200], 'Quebra-cabeça': ['quebra-cabeca', 292], 'Esportes': ['esportes', 235] };
  function badges(g) {
    const b = el('div', { className: 'badges' });
    b.append(el('span', { className: 'badge ' + sealOf(g) }, ico(MODE_ICON[sealOf(g)], 'ico-mini'), MODE[sealOf(g)]));
    if (count(g.id)) b.append(el('span', { className: 'badge', title: 'Acessos', textContent: '▶ ' + count(g.id) })); // acessos de todas as pessoas (ou deste aparelho, sem STATS_URL)
    return b;
  }
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }
  function card(g) {
    const fav = el('button', { className: 'fav', type: 'button', textContent: isFav(g.id) ? '♥' : '♡',
      title: isFav(g.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos',
      ariaLabel: (isFav(g.id) ? 'Remover dos favoritos: ' : 'Adicionar aos favoritos: ') + g.name });
    fav.setAttribute('aria-pressed', isFav(g.id));
    fav.onclick = () => toggleFav(g.id);
    const img = el('img', { src: g.cover, alt: 'Capa de ' + g.name, loading: 'lazy', decoding: 'async' });
    img.onerror = () => { img.style.visibility = 'hidden'; }; // capa ausente não quebra o card
    return el('article', { className: 'card' }, badges(g), img,
      el('div', { className: 'card-body' },
        el('span', { className: 'tag', 'data-cat': g.category, textContent: g.category, style: 'align-self:flex-start' }),
        el('h3', { textContent: g.name }),
        el('p', { textContent: g.description }),
        el('div', { className: 'card-actions' },
          el('a', { className: 'btn', href: '#/jogo/' + g.id, textContent: 'Jogar' }), fav)));
  }
  function fill(container, list, emptyMsg) {
    container.replaceChildren(...(list.length ? list.map(card) : [el('div', { className: 'empty', textContent: emptyMsg })]));
  }

  /* ---------- Ordenação / filtros ---------- */
  /* Máximo de jogadores: usa g.players (número) se existir; senão lê da descrição/instruções ("De 2 a 16 jogadores", "até 8 jogadores"). */
  const _mp = new WeakMap();
  const maxPlayers = g => { if (!_mp.has(g)) _mp.set(g, calcPlayers(g)); return _mp.get(g); };
  const calcPlayers = g => {
    if (Number.isFinite(g.players)) return g.players;
    const t = (g.description || '') + ' ' + (g.instructions || '');
    let mx = 0, m;
    const re = /(\d+)\s*(?:a|à|-|–|ou|até)\s*(\d+)\s*(?:jogadores|pessoas)/gi;
    while ((m = re.exec(t))) mx = Math.max(mx, +m[2]);
    const re2 = /até\s*(\d+)\s*(?:jogadores|pessoas)/gi;
    while ((m = re2.exec(t))) mx = Math.max(mx, +m[1]);
    const re3 = /(\d+)\s*(?:jogadores|pessoas)/gi;
    while ((m = re3.exec(t))) mx = Math.max(mx, +m[1]);
    return mx;
  };
  const sorters = {
    players5: (a, b) => maxPlayers(b) - maxPlayers(a) || sorters.name(a, b),
    name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
    recent: (a, b) => (b.added || '').localeCompare(a.added || ''),
    popular: (a, b) => count(b.id) - count(a.id) || sorters.name(a, b)
  };
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function filtered() {
    const q = norm(state.query.trim());
    return GAMES.filter(g =>
      (state.category === 'Todos' || g.category === state.category) &&
      inMode(g, state.mode) &&
      (state.sort !== 'players5' || maxPlayers(g) > 5) &&
      (!state.favOnly || isFav(g.id)) &&
      (!q || norm(g.name + ' ' + g.description + ' ' + g.category).includes(q))
    ).sort(sorters[state.sort]);
  }

  /* ---------- Views ---------- */
  function renderHome() {
    // Banner fixo da marca (fundo aurora + estrelas + grade), sem capa de jogo
    const hero = $('#hero');
    hero.style.backgroundImage = '';
    hero.replaceChildren(el('div', { className: 'hero-inner' },
      el('h1', { textContent: 'Arcadia-Lab' }),
      el('p', { textContent: 'Jogue direto no navegador: biblioteca de jogos com favoritos e histórico.' }),
      el('a', { className: 'btn', href: '#/biblioteca', textContent: 'Ver biblioteca' })));
    const stat = (n, l, cls) => el('div', { className: 'stat' + (cls ? ' ' + cls : '') }, el('b', { textContent: n }), el('span', { textContent: l }));
    const total = Object.values(state.remote || state.plays).reduce((a, b) => a + b, 0);
    $('#hero .hero-inner').append(el('div', { className: 'stats' }, stat(GAMES.length, 'jogos', 'gold'), stat(state.favs.length, 'favoritos'), stat(total, 'acessos')));
    const modeInfo = [['online', 'online', 'Jogos Online', 'Dependem da internet ou de servidores externos'],
                      ['offline', 'offline', 'Jogos Off-Line', 'Rodam dentro do próprio site, sem servidores externos'],
                      ['records', 'recorde', 'Recordes', 'Jogos com ranking: bata o recorde e entre no placar'],
                      ['rpg', 'rpg', 'RPG', 'Aventuras com personagem, missões e evolução']];
    $('#homeModes').replaceChildren(...modeInfo.map(([v, icoName, t, d]) => {
      const n = GAMES.filter(g => inMode(g, v)).length;
      return el('a', { className: 'mode-tile ' + v, 'data-mode': v, href: '#/biblioteca', onclick: () => { state.mode = v; state.category = 'Todos'; } },
        el('span', { className: 'ico' }, ico(icoName)), el('b', { textContent: t }),
        el('small', { textContent: d }), el('em', { textContent: n + (n === 1 ? ' jogo' : ' jogos') }));
    }));
    $('#homeCats').replaceChildren(...CATEGORIES.map(c => {
      const n = GAMES.filter(x => x.category === c).length;
      return el('a', { className: 'cat-tile', 'data-cat': c, href: '#/biblioteca', style: '--h:' + CAT[c][1], onclick: () => { state.category = c; state.mode = 'Todos'; } },
        el('span', { className: 'ico' }, ico(CAT[c][0])), el('b', { textContent: c }),
        el('small', { textContent: n + (n === 1 ? ' jogo' : ' jogos') }));
    }));
    fill($('#popular'), topGames(3), 'Nenhum jogo cadastrado.');
    refreshRemote().then(ok => { if (ok && !$('[data-view="home"]').hidden) renderHome(); }); // redesenha com os números globais
    // Recordes: jogos com ranking/recorde (marcados com records: true em games/registry.js)
    fill($('#records'), GAMES.filter(x => x.records), 'Nenhum jogo com recordes ainda.');
    const hist = state.history.map(byId).filter(Boolean);
    $('#historyBlock').hidden = !hist.length;
    fill($('#history'), hist, '');
  }

  function renderLibrary(favOnly) {
    state.favOnly = favOnly;
    refreshRemote().then(ok => { if (ok && !$('[data-view="library"]').hidden) renderLibrary(favOnly); });
    $('#libTitle').textContent = favOnly ? 'Favoritos' : 'Biblioteca';
    $('#sort').value = state.sort;
    $('#libCats').replaceChildren(...['Todos', ...CATEGORIES].map(c => {
      const b = el('button', { className: 'chip', type: 'button', textContent: c });
      if (c !== 'Todos') b.dataset.cat = c;
      b.setAttribute('aria-pressed', state.category === c);
      b.onclick = () => { state.category = c; renderLibrary(favOnly); };
      return b;
    }));
    $('#modeFilter').replaceChildren(...[['Todos', 'Todos', null], ['online', 'Jogos Online', 'online'], ['offline', 'Jogos Off-Line', 'offline'], ['records', 'Recordes', 'recorde'], ['rpg', 'RPG', 'rpg']].map(([v, l, ic]) => {
      const n = GAMES.filter(g => inMode(g, v)).length;
      const b = el('button', { className: 'chip', type: 'button' }, ...(ic ? [ico(ic, 'ico-mini')] : []), `${l} (${n})`);
      if (v !== 'Todos') b.dataset.mode = v;
      b.setAttribute('aria-pressed', state.mode === v);
      b.onclick = () => { state.mode = v; renderLibrary(favOnly); };
      return b;
    }));
    const list = filtered();
    $('#count').textContent = list.length + (list.length === 1 ? ' jogo encontrado' : ' jogos encontrados');
    fill($('#libGrid'), list, favOnly && !state.favs.length
      ? 'Você ainda não tem favoritos. Toque em ♡ em qualquer jogo.'
      : state.mode === 'rpg' && !state.query.trim() && state.category === 'Todos'
        ? 'Nenhum RPG por aqui ainda. Em breve!'
        : 'Nenhum jogo encontrado. Limpe a busca ou escolha outra categoria.');
  }

  let currentGame = null;
  function renderGame(id) {
    const g = byId(id);
    if (!g) return show('notfound');
    currentGame = g;
    $('#gameInfo').replaceChildren(el('span', { className: 'tag', 'data-cat': g.category, textContent: g.category }), ' ', el('span', { className: 'tag', 'data-mode': sealOf(g) }, ico(MODE_ICON[sealOf(g)], 'ico-mini'), MODE[sealOf(g)]),
      el('h1', { textContent: g.name }), el('p', { className: 'muted', textContent: g.description }));
    $('#howto').textContent = g.instructions || 'Sem instruções cadastradas.';
    resetStage();
    const fb = $('#favBtn');
    fb.textContent = isFav(g.id) ? '♥ Nos favoritos' : '♡ Favoritar';
    fb.onclick = () => { toggleFav(g.id); };
    const nt = !!g.newTab; // jogo que abre em nova aba (hospedagem externa que não funciona dentro de iframe)
    $('#playBtn').textContent = nt ? 'Jogar em nova aba ↗' : 'Iniciar jogo';
    $('#idleNote').textContent = nt ? 'Este jogo abre em uma nova aba para o ranking funcionar.' : '';
    $('#fsBtn').hidden = nt;
    document.title = g.name + ' — Arcadia-Lab';
  }
  function resetStage() {
    $('#stage').classList.remove('is-fs'); document.body.classList.remove('no-scroll'); $('#fsBtn').textContent = 'Tela cheia';
    $('#stage').querySelector('iframe')?.remove();
    $('#stageIdle').hidden = false; $('#stageLoad').hidden = true; $('#stageErr').hidden = true;
  }
  function startGame() {
    const g = currentGame; if (!g) return;
    if (modeOf(g) === 'online' && navigator.onLine === false) {
      $('#stageIdle').hidden = true; const e = $('#stageErr');
      e.textContent = 'Este é um jogo online e você está sem conexão com a internet. Conecte-se e recarregue a página.'; e.hidden = false; return;
    }
    if (g.newTab) { // abre direto na página do jogo (clique do usuário = sem bloqueio de pop-up)
      registerPlay(g.id);
      const w = window.open(g.path, '_blank');
      if (w) { try { w.opener = null; } catch (e) {} } else location.href = g.path;
      return;
    }
    $('#stageIdle').hidden = true; $('#stageLoad').hidden = false; $('#stageErr').hidden = true;
    const f = el('iframe', { title: g.name, src: g.path, allow: 'fullscreen; gamepad; clipboard-write; web-share',
      sandbox: g.sandbox || 'allow-scripts allow-same-origin' });
    // Jogos externos (hospedagem gratuita, ex.: InfinityFree) podem levar bem mais que 10 s no 1º acesso:
    // esperamos mais e, se demorar, NÃO derrubamos o jogo — mostramos opções e ele segue carregando por baixo.
    const external = g.type === 'iframe';
    const timer = setTimeout(() => external ? stall() : fail('O jogo está demorando para carregar. Verifique o caminho em games/registry.js ou sua conexão.'), external ? 30000 : 10000);
    f.onload = () => { clearTimeout(timer); $('#stageLoad').hidden = true; $('#stageErr').hidden = true; registerPlay(g.id); f.focus(); };
    f.onerror = () => fail('Não foi possível abrir o jogo.');
    function fail(msg) { clearTimeout(timer); f.remove(); $('#stageLoad').hidden = true; const e = $('#stageErr'); e.textContent = msg; e.hidden = false; }
    function stall() {
      $('#stageLoad').hidden = true; const e = $('#stageErr');
      e.replaceChildren(el('div', { style: 'max-width:30rem;display:flex;flex-direction:column;align-items:center;gap:1rem' },
        el('p', { style: 'margin:0', textContent: 'O jogo está demorando para carregar. Hospedagens gratuitas podem ser lentas no primeiro acesso.' }),
        el('div', { className: 'row', style: 'justify-content:center' },
          el('button', { className: 'btn', type: 'button', textContent: 'Tentar de novo', onclick: () => { resetStage(); startGame(); } }),
          el('a', { className: 'btn ghost', href: g.path, target: '_blank', rel: 'noopener', textContent: 'Abrir em nova aba' }))));
      e.hidden = false; // o iframe continua carregando; se terminar, o onload acima fecha este aviso
    }
    $('#stage').append(f);
  }
  function fullscreen() {
    const s = $('#stage');
    if (document.fullscreenEnabled) { document.fullscreenElement ? document.exitFullscreen() : s.requestFullscreen(); return; }
    // iPhone/Safari sem API de tela cheia: simula ocupando toda a janela
    const on = s.classList.toggle('is-fs');
    document.body.classList.toggle('no-scroll', on);
    $('#fsBtn').textContent = on ? 'Sair da tela cheia' : 'Tela cheia';
  }

  /* ---------- Roteador por hash: #/ · #/biblioteca · #/favoritos · #/jogo/<id> ---------- */
  function show(name) {
    document.querySelectorAll('[data-view]').forEach(s => s.hidden = s.dataset.view !== name);
    const navKey = name === 'library' ? (state.favOnly ? 'favorites' : 'library') : name;
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === navKey));
  }
  function route() {
    const [, page, arg] = location.hash.split('/');
    document.title = 'Arcadia-Lab — Plataforma de jogos';
    if (!page) { show('home'); renderHome(); }
    else if (page === 'biblioteca') { renderLibrary(false); show('library'); }
    else if (page === 'favoritos') { renderLibrary(true); show('library'); }
    else if (page === 'jogo') { if (!currentGame || currentGame.id !== arg || $('#stage').querySelector('iframe') === null) renderGame(arg); else { const fb = $('#favBtn'); fb.textContent = isFav(arg) ? '♥ Nos favoritos' : '♡ Favoritar'; } show(byId(arg) ? 'game' : 'notfound'); }
    else show('notfound');
    if (page !== 'jogo') { currentGame = null; resetStage(); }
  }

  /* ---------- Eventos ---------- */
  let searchT = 0;
  $('#search').addEventListener('input', e => {
    state.query = e.target.value;
    clearTimeout(searchT);
    searchT = setTimeout(() => { // espera o usuário parar de digitar antes de redesenhar a lista
      if (!location.hash.startsWith('#/biblioteca') && !location.hash.startsWith('#/favoritos')) location.hash = '#/biblioteca';
      else route();
    }, 160);
  });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; route(); });
  $('#playBtn').addEventListener('click', startGame);
  $('#fsBtn').addEventListener('click', fullscreen);
  $('#fsExit').addEventListener('click', fullscreen);
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('#stage').classList.contains('is-fs')) fullscreen(); });
  $('#themeBtn').addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t; store.set('theme', t);
  });
  window.addEventListener('hashchange', route);

  document.documentElement.dataset.theme = store.get('theme',
    matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  /* ---------- Detalhes visuais ---------- */
  function stars() { // partículas leves no banner (desligadas com "reduzir movimento")
    const cv = $('#stars'), c = cv.getContext('2d');
    if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w = 0, h = 0, p = [], seen = true;
    new IntersectionObserver(es => { seen = es[0].isIntersecting; }).observe(cv);
    const size = () => { w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
      p = Array.from({ length: Math.min(70, w / 14 | 0) }, () => ({ x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.6 + .4, v: Math.random() * .25 + .05, c: Math.random() < .5 ? '96,165,250' : '192,132,252' })); };
    (function loop() {
      if (!seen) { setTimeout(loop, 250); return; }
      if (cv.offsetWidth && cv.offsetWidth !== w) size();
      c.clearRect(0, 0, w, h);
      for (const s of p) { s.y -= s.v; if (s.y < 0) { s.y = h; s.x = Math.random() * w; }
        c.fillStyle = `rgba(${s.c},.7)`; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.3); c.fill(); }
      document.hidden ? setTimeout(loop, 500) : requestAnimationFrame(loop);
    })();
  }
  function galaxy() { // desenha a espiral (leve); o giro é feito só por CSS. Redesenha ao trocar o tema.
    const cv = $('#galaxy'), c = cv && cv.getContext('2d');
    if (!c) return;
    const light = document.documentElement.dataset.theme === 'light';
    const S = 640, cx = S / 2, R = 300, rnd = Math.random;
    const g = () => rnd() + rnd() + rnd() - 1.5;                  // ruído quase gaussiano
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    const core = light ? [236, 110, 40] : [255, 222, 176], mid = light ? [37, 99, 235] : [140, 182, 255], out = light ? [124, 58, 237] : [196, 132, 255];
    const col = t => t < .35 ? mix(core, mid, t / .35) : mix(mid, out, Math.min(1, (t - .35) / .65));
    c.clearRect(0, 0, S, S);
    c.globalCompositeOperation = light ? 'source-over' : 'lighter';
    const gasA = light ? .07 : .09, starA = light ? .35 : .3, starB = light ? .6 : .6;
    // gás suave ao longo dos braços
    for (let i = 0; i < 70; i++) {
      const t = rnd() * .95 + .05, r = 30 + t * R, a = (i % 2) * Math.PI + r * .021, k = col(t);
      const x = cx + Math.cos(a) * r + g() * 14, y = cx + Math.sin(a) * r + g() * 14, rad = 26 + rnd() * 44;
      const gr = c.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, `rgba(${k[0]|0},${k[1]|0},${k[2]|0},${gasA})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = gr; c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // estrelas dos braços
    for (let i = 0; i < 5600; i++) {
      const t = Math.pow(rnd(), .75), r = 24 + t * R, a = (i % 2) * Math.PI + r * .021, sp = 5 + r * .11, k = col(t);
      const x = cx + Math.cos(a) * r + g() * sp, y = cx + Math.sin(a) * r + g() * sp;
      c.fillStyle = `rgba(${k[0]|0},${k[1]|0},${k[2]|0},${(starA + rnd() * starB).toFixed(2)})`;
      c.beginPath(); c.arc(x, y, .4 + rnd() * 1.1, 0, 6.3); c.fill();
    }
    // halo de estrelas espalhadas
    for (let i = 0; i < 380; i++) {
      const r = rnd() * R * 1.05, a = rnd() * 6.3;
      c.fillStyle = light ? `rgba(90,80,200,${(.15 + rnd() * .4).toFixed(2)})` : `rgba(200,215,255,${(.1 + rnd() * .35).toFixed(2)})`;
      c.fillRect(cx + Math.cos(a) * r, cx + Math.sin(a) * r, 1, 1);
    }
    // núcleo brilhante
    for (const [rad, a0] of [[120, .55], [58, .8], [22, 1]]) {
      const gr = c.createRadialGradient(cx, cx, 0, cx, cx, rad);
      if (light) { gr.addColorStop(0, `rgba(245,120,40,${a0})`); gr.addColorStop(.4, `rgba(236,72,153,${a0 * .3})`); }
      else { gr.addColorStop(0, `rgba(255,238,205,${a0})`); gr.addColorStop(.4, `rgba(255,190,140,${a0 * .35})`); }
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = gr; c.fillRect(cx - rad, cx - rad, rad * 2, rad * 2);
    }
  }
  new MutationObserver(() => galaxy()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const wrap = $('.hero-wrap'), prog = $('#progress'), toTop = $('#toTop');
  let mv = 0;
  wrap.addEventListener('pointermove', e => { if (mv) return; const cx = e.clientX, cy = e.clientY;
    mv = requestAnimationFrame(() => { mv = 0; const r = wrap.getBoundingClientRect();
      wrap.style.setProperty('--mx', (cx - r.left) + 'px'); wrap.style.setProperty('--my', (cy - r.top) + 'px'); }); }, { passive: true });
  let tk = 0;
  addEventListener('scroll', () => { if (tk) return; tk = requestAnimationFrame(() => { tk = 0;
    const m = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, scrollY / m) : 0) + ')'; toTop.classList.toggle('show', scrollY > 600); }); }, { passive: true });
  toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  addEventListener('keydown', e => { // "/" foca a busca
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#search').focus(); } });
  /* ---------- QR Code (botão do rodapé) ---------- */
  const qrModal = $('#qrModal'), qrBtn = $('#qrBtn');
  const qrToggle = open => { qrModal.hidden = !open; if (open) $('#qrClose').focus(); else qrBtn.focus(); };
  qrBtn.onclick = () => qrToggle(true);
  $('#qrClose').onclick = () => qrToggle(false);
  qrModal.addEventListener('click', e => { if (e.target === qrModal) qrToggle(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !qrModal.hidden) qrToggle(false); });
  galaxy();
  stars();
  route();
})();
