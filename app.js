(() => {
  'use strict';

  const app = document.getElementById('app');
  const CHAVE_NOMES = 'noiteDeJogos.nomes';
  const CHAVE_HISTORICO = 'noiteDeJogos.sorteados';
  const CHAVE_CRONOMETRO = 'noiteDeJogos.cronometroMimica';
  const SEGUNDOS = 5;

  /* ---------- Armazenamento (tudo fica só neste navegador) ---------- */
  function ler(armazem, chave, padrao) {
    try { return JSON.parse(window[armazem].getItem(chave)) ?? padrao; } catch { return padrao; }
  }
  function gravar(armazem, chave, valor) {
    try { window[armazem].setItem(chave, JSON.stringify(valor)); return true; } catch { return false; }
  }

  let nomes = (() => {
    const salvo = ler('localStorage', CHAVE_NOMES, []);
    return Array.isArray(salvo) ? Sorteio.limparNomes(salvo) : [];
  })();
  // Palavras já usadas: duram enquanto a aba estiver aberta, mesmo se a página recarregar.
  const historico = ler('sessionStorage', CHAVE_HISTORICO, {});
  let cronometroMimica = ler('localStorage', CHAVE_CRONOMETRO, false) === true;

  /* ---------- Tema: noite, natal (21 a 30/12) e ano novo (1 a 10/01) ---------- */
  const TEMA = (() => {
    const hoje = new Date();
    const mes = hoje.getMonth() + 1, dia = hoje.getDate();
    if (mes === 12 && dia >= 21 && dia <= 30) return 'natal';
    if (mes === 1 && dia >= 1 && dia <= 10) return 'ano-novo';
    return 'noite';
  })();
  document.body.dataset.tema = TEMA;
  const metaTema = document.querySelector('meta[name="theme-color"]');
  if (metaTema) metaTema.content = { noite: '#12142b', natal: '#0d2b1f', 'ano-novo': '#14100a' }[TEMA];
  const decoracao = document.createElement('div');
  decoracao.className = 'decoracao';
  decoracao.setAttribute('aria-hidden', 'true');
  let seed = 7;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  if (TEMA === 'natal') {
    for (let i = 0; i < 90; i++) {
      const floco = document.createElement('i');
      floco.className = 'floco';
      const tam = 3 + rand() * 6;
      floco.style.width = floco.style.height = tam + 'px';
      floco.style.left = (rand() * 100) + '%';
      floco.style.animationDuration = (6 + rand() * 8) + 's';
      floco.style.animationDelay = (-rand() * 12) + 's';
      floco.style.opacity = 0.3 + rand() * 0.65;
      decoracao.appendChild(floco);
    }
    const luzes = document.createElement('div');
    luzes.className = 'pisca-pisca';
    const cores = ['#ff5a5a', '#ffd60a', '#3ddc84', '#4cc9f0', '#ff8fab'];
    for (let i = 0; i < 28; i++) {
      const luz = document.createElement('i');
      luz.style.background = cores[i % cores.length];
      luz.style.color = cores[i % cores.length];
      luz.style.animationDelay = (rand() * 1.4) + 's';
      luzes.appendChild(luz);
    }
    decoracao.appendChild(luzes);
  } else {
    for (let i = 0; i < 70; i++) {
      const estrela = document.createElement('i');
      estrela.className = 'estrela-fundo';
      const tam = 2 + rand() * 3;
      estrela.style.width = estrela.style.height = tam + 'px';
      estrela.style.left = (rand() * 100) + '%';
      estrela.style.top = (rand() * 100) + '%';
      estrela.style.animationDelay = (rand() * 3) + 's';
      decoracao.appendChild(estrela);
    }
  }
  document.body.prepend(decoracao);

  function sortear(chave, opcoes) {
    const r = Sorteio.proximo(opcoes, historico[chave] || {});
    historico[chave] = r.estado;
    gravar('sessionStorage', CHAVE_HISTORICO, historico);
    return r.item;
  }

  /* ---------- Ícones ---------- */
  const ICONES = {
    estrela: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.2 6-5.5-3-5.500 3 1.200-6L3.2 9.400l6.100-.8z"/>',
    balao: '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/>',
    pata: '<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14.500" cy="6" r="1.8"/><circle cx="18.500" cy="10" r="1.8"/><path d="M12.200 11c-3 0-5.700 4-5.200 6.500.6 2.600 3.200 1.200 5.200 1.200s4.600 1.400 5.200-1.200c.5-2.500-2.200-6.500-5.200-6.500z"/>',
    bola: '<circle cx="12" cy="12" r="9"/><path d="m12 8 3.800 2.800-1.500 4.500H9.700l-1.500-4.500zM12 8V3M15.800 10.800 20.500 9M14.300 15.300l2.900 4M9.700 15.300l-2.900 4M8.200 10.800 3.500 9"/>',
    claquete: '<path d="M4 10h16v10H4zM4 10 3.300 6.300 18.800 3l.7 3.700zM8 5.300l2.500 3.200M13 4.200l2.500 3.200"/>',
    maleta: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',
    casa: '<path d="m3 11 9-7 9 7M6 9.500V20h12V9.500M10 20v-5h4v5"/>',
    raio: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    pessoas: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-4 2.700-6 6-6s6 2 6 6M16 5a3.300 3.300 0 0 1 0 6.400M17.500 14.500c2.200.7 3.500 2.600 3.500 5.500"/>',
    pino: '<path d="M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
    interrogacao: '<path d="M8.500 8.500a3.500 3.500 0 1 1 5 3.200c-1 .5-1.500 1.200-1.500 2.300v.5M12 19h.01"/>',
    letras: '<path d="m3 18 5-12 5 12M5 14h6M16 7h5l-5 11h5"/>',
    mascara: '<path d="M4 4h16v7c0 6-4 9-8 9s-8-3-8-9zM8 9.500h2M14 9.500h2M8.500 14c2 2 5 2 7 0"/>',
    musica: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
    cidade: '<path d="M4 21V8h7v13M11 21V4h9v17M2 21h20M7 12h.01M7 16h.01M15 8h.01M15 12h.01M15 16h.01"/>',
    globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
    comida: '<path d="M7 3v8M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 11v10M17 3c-1.8 1.8-2.5 4.5-2.5 7 0 2 .8 3 2.5 3v8M17 3v18"/>',
    marca: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z"/><circle cx="8" cy="8" r="1.6"/>',
    tv: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="m8 3 4 4 4-4"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    olho: '<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>',
    compartilhar: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 14v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>',
    baixar: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 21h16"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    voltar: '<path d="m14 5-7 7 7 7"/>',
    fechar: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  const icone = nome => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`;

  /* ---------- Navegação ---------- */
  let timers = [];
  let trava = null;
  let atual = { tela: 'inicio', nivel: 0 };

  const esperar = (fn, ms) => timers.push(setTimeout(fn, ms));

  function limparTela() {
    timers.forEach(clearTimeout);
    timers = [];
    if (trava) { trava.release().catch(() => {}); trava = null; }
  }

  function guardar(metodo, estado) {
    try { history[metodo](estado, ''); } catch { /* visualizadores restritos */ }
  }

  function ir(tela, extra = {}, substituir = false) {
    atual = { tela, nivel: substituir ? atual.nivel : atual.nivel + 1, ...extra };
    guardar(substituir ? 'replaceState' : 'pushState', atual);
    mostrar();
  }

  function voltar(destino) {
    limparTela();
    if (history.state && history.state.nivel > 0) { history.back(); return; }
    atual = { tela: destino, nivel: 0 };
    mostrar();
  }

  window.addEventListener('popstate', e => {
    atual = e.state || { tela: 'inicio', nivel: 0 };
    mostrar();
  });

  function mostrar() {
    limparTela();
    (TELAS[atual.tela] || TELAS.inicio)(atual);
    window.scrollTo(0, 0);
  }

  function tela(classe, html) {
    app.innerHTML = `<section class="tela ${classe}">${html}</section>`;
    const titulo = app.querySelector('h1');
    if (titulo) { titulo.tabIndex = -1; titulo.focus({ preventScroll: true }); }
    return app.firstElementChild;
  }

  const topo = (titulo, sub) => `
    <header class="topo">
      <button class="redondo" data-voltar aria-label="Voltar ao início">${icone('voltar')}</button>
      <div><h1>${titulo}</h1><p>${sub}</p></div>
    </header>`;

  /* ---------- Telas ---------- */
  /* ---------- Compartilhar, instalar e modo offline ---------- */
  const LINK_SITE = 'https://m4t3u21.github.io/Noite-de-Jogos/';
  let conviteInstalacao = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    conviteInstalacao = e;
    if (atual.tela === 'inicio') mostrar();
  });
  async function compartilhar() {
    const texto = 'Bora jogar? Noite de Jogos: Quem sou eu?, Quem é mais pica?, Mímica e Quem é o impostor?';
    if (navigator.share) {
      try { await navigator.share({ title: 'Noite de Jogos', text: texto, url: LINK_SITE }); return; }
      catch { /* cancelou ou não deu: cai para o WhatsApp */ }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${texto} ${LINK_SITE}`)}`, '_blank');
  }
  async function instalar() {
    if (!conviteInstalacao) return;
    conviteInstalacao.prompt();
    await conviteInstalacao.userChoice;
    conviteInstalacao = null;
    mostrar();
  }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  function telaInicio() {
    const jogos = [
      ['quem', 'Quem sou eu?', 'Os amigos dão dicas e você descobre.', 'interrogacao'],
      ['pica', 'Quem é mais pica?', 'Duelo com fotos ou sorteie uma letra.', 'letras'],
      ['mimica', 'Mímica', 'Sem falar nada: só gestos.', 'mascara'],
      ['impostor', 'Quem é o impostor?', 'Um não sabe a palavra. Descubram quem.', 'olho']
    ];
    const el = tela('inicio', `
      <header class="marca"><h1>Noite de Jogos</h1><p>${{
        noite: 'Chama a galera e escolhe um jogo.',
        natal: 'Edição de Natal: chama a galera e escolhe um jogo.',
        'ano-novo': '🎆 Edição de Ano Novo: chama a galera e escolhe um jogo.'
      }[TEMA]}</p></header>
      <div class="jogos">
        ${jogos.map(([id, nome, desc, ic]) => `
          <button class="jogo ${id}" data-jogo="${id}">
            <span class="jogo-icone">${icone(ic)}</span>
            <span class="jogo-texto"><strong>${nome}</strong><small>${desc}</small></span><span class="jogo-seta" aria-hidden="true">›</span>
          </button>`).join('')}
      </div>
      <div class="acoes-inicio">
        <button class="acao-inicio compartilhar">${icone('compartilhar')}<span>Compartilhar no WhatsApp</span></button>
        ${conviteInstalacao ? `<button class="acao-inicio instalar">${icone('baixar')}<span>Adicionar à tela inicial</span></button>` : ''}
      </div>`);
    el.querySelectorAll('[data-jogo]').forEach(b => b.onclick = () => ir(b.dataset.jogo));
    el.querySelector('.compartilhar').onclick = compartilhar;
    const botaoInstalar = el.querySelector('.instalar');
    if (botaoInstalar) botaoInstalar.onclick = instalar;
  }

  function telaCategorias(jogo) {
    const mimica = jogo === 'mimica';
    const lista = mimica ? DADOS.mimica : DADOS.quemSouEu;
    const el = tela(`categorias ${jogo}`, `
      ${topo(mimica ? 'Mímica' : 'Quem sou eu?', 'Escolha uma categoria. A contagem começa na hora.')}
      ${mimica ? `<button class="opcao-cronometro" role="switch" aria-checked="${cronometroMimica}">
        ${icone('relogio')}<span>Cronômetro de 60 segundos</span>
        <span class="interruptor" aria-hidden="true"></span></button>` : ''}
      <div class="grade">
        ${lista.map(c => `
          <button class="categoria${c.personalizada ? ' especial' : ''}" data-id="${c.id}">
            <span class="categoria-icone">${icone(c.icone)}</span><span>${c.nome}</span>
            ${c.personalizada ? '<small>Com os nomes de vocês</small>' : ''}
          </button>`).join('')}
      </div>`);
    el.querySelector('[data-voltar]').onclick = () => voltar('inicio');
    const botaoCronometro = el.querySelector('.opcao-cronometro');
    if (botaoCronometro) botaoCronometro.onclick = () => {
      cronometroMimica = !cronometroMimica;
      gravar('localStorage', CHAVE_CRONOMETRO, cronometroMimica);
      botaoCronometro.setAttribute('aria-checked', String(cronometroMimica));
    };
    el.querySelectorAll('[data-id]').forEach(b => b.onclick = () => {
      const c = lista.find(x => x.id === b.dataset.id);
      if (c.personalizada) ir('sala');
      else iniciarRodada(jogo, c, sortear(`${jogo}.${c.id}`, c.opcoes));
    });
  }

  // A resposta fica só na memória: não entra na página nem no histórico antes da contagem.
  let rodada = null;

  function iniciarRodada(jogo, categoria, resposta, substituir = false) {
    rodada = { jogo, categoria, resposta };
    ir('rodada', { jogo }, substituir);
  }

  function telaRodada({ jogo }) {
    // Recarregou a página ou usou "avançar": volta para as categorias sem revelar nada.
    if (!rodada) { atual = { ...atual, tela: jogo }; guardar('replaceState', atual); mostrar(); return; }
    const { categoria, resposta } = rodada;
    rodada = null;

    const el = tela(`palco ${jogo}`, `
      <button class="redondo fechar" aria-label="Encerrar rodada">${icone('fechar')}</button>
      <p class="etiqueta">${categoria.nome}</p>
      <div class="centro" aria-live="assertive">
        <div class="numero"></div>
      </div>
      <p class="instrucao">Vire o celular para os amigos</p>`);
    el.querySelector('.fechar').onclick = () => voltar(jogo);

    if (navigator.wakeLock) {
      navigator.wakeLock.request('screen').then(t => {
        if (el.isConnected) trava = t; else t.release();
      }).catch(() => {});
    }

    const numero = el.querySelector('.numero');
    const inicio = performance.now();
    let mostrado = null;
    (function tique() {
      const passou = performance.now() - inicio;
      const resta = SEGUNDOS - Math.floor(passou / 1000);
      if (resta <= 0) return revelar();
      if (resta !== mostrado) {
        mostrado = resta;
        numero.textContent = resta;
        numero.classList.remove('pulo');
        void numero.offsetWidth;
        numero.classList.add('pulo');
      }
      esperar(tique, Math.max(10, 1000 - (passou % 1000)));
    })();

    function revelar() {
      const p = document.createElement('p');
      p.className = 'resposta';
      p.textContent = resposta;
      el.querySelector('.centro').replaceChildren(p);
      el.querySelector('.instrucao').textContent =
        jogo === 'mimica' ? 'Faça a mímica!' : 'Hora das dicas!';
      const proxima = document.createElement('button');
      proxima.className = 'principal proxima';
      proxima.textContent = 'PRÓXIMA RODADA';
      proxima.onclick = () => iniciarRodada(
        jogo, categoria, sortear(`${jogo}.${categoria.id}`, categoria.opcoes), true);
      el.appendChild(proxima);
      if (jogo === 'mimica') montarCronometro(el, proxima);
      ajustar(p);
    }
  }

  // Cronômetro opcional de 60s da mímica, com vibração no fim.
  function montarCronometro(el, antesDe, segundos = 60, automatico = cronometroMimica) {
    const caixa = document.createElement('div');
    caixa.className = 'cronometro';
    const visor = document.createElement('span');
    visor.className = 'cronometro-visor';
    visor.setAttribute('role', 'timer');
    const botao = document.createElement('button');
    botao.className = 'cronometro-botao';
    caixa.append(visor, botao);
    el.insertBefore(caixa, antesDe);
    let restante = segundos, rodando = false;
    const mostrarTempo = () => {
      visor.textContent = `⏱️ ${Math.floor(restante / 60)}:${String(restante % 60).padStart(2, '0')}`;
      caixa.classList.toggle('urgente', rodando && restante <= 10);
    };
    function terminar() {
      rodando = false;
      visor.textContent = '⏰ Tempo esgotado!';
      caixa.classList.remove('urgente');
      botao.textContent = 'Recomeçar cronômetro';
      if (navigator.vibrate) navigator.vibrate([250, 120, 250, 120, 450]);
    }
    function tique() {
      if (!rodando) return;
      restante--;
      mostrarTempo();
      if (restante <= 0) return terminar();
      if (restante <= 3 && navigator.vibrate) navigator.vibrate(60);
      esperar(tique, 1000);
    }
    botao.onclick = () => {
      if (rodando) { rodando = false; botao.textContent = 'Continuar cronômetro'; return; }
      if (restante <= 0) restante = segundos;
      rodando = true;
      botao.textContent = 'Pausar';
      mostrarTempo();
      esperar(tique, 1000);
    };
    mostrarTempo();
    if (automatico) botao.click();
    else botao.textContent = `Iniciar cronômetro (${segundos >= 60 ? `${segundos / 60} min` : `${segundos}s`})`;
  }

  // Maior tamanho de letra em que nenhuma palavra é cortada.
  function ajustar(p) {
    const caixa = p.parentElement;
    let tam = Math.min(120, Math.round(window.innerWidth * 0.2));
    p.style.fontSize = `${tam}px`;
    while (tam > 20 && (p.scrollWidth > caixa.clientWidth || p.offsetHeight > caixa.clientHeight)) {
      tam -= 2;
      p.style.fontSize = `${tam}px`;
    }
  }
  window.addEventListener('resize', () => {
    const p = app.querySelector('.resposta');
    if (p) ajustar(p);
  });

  function telaSala() {
    const el = tela('sala mimica', `
      <header class="topo">
        <button class="redondo" data-voltar aria-label="Voltar às categorias">${icone('voltar')}</button>
        <div><h1>Alguém da sala</h1><p>Escreva até 15 nomes. Eles ficam salvos só neste aparelho.</p></div>
      </header>
      <form novalidate>
        <div class="campos">
          ${Array.from({ length: 15 }, (_, i) => `
            <label><span>Nome ${i + 1}</span>
              <input type="text" maxlength="30" autocomplete="off" autocapitalize="words" enterkeyhint="next">
            </label>`).join('')}
        </div>
        <div class="acoes">
          <p class="aviso" role="status"></p>
          <button type="submit" class="principal">ENVIAR NOMES</button>
          <button type="button" class="secundario limpar">Limpar nomes</button>
        </div>
      </form>`);
    const campos = [...el.querySelectorAll('input')];
    const aviso = el.querySelector('.aviso');
    const limpar = el.querySelector('.limpar');
    campos.forEach((c, i) => {
      c.value = nomes[i] || '';
      c.onkeydown = e => {
        if (e.key === 'Enter' && i < campos.length - 1) { e.preventDefault(); campos[i + 1].focus(); }
      };
    });
    el.querySelector('[data-voltar]').onclick = () => voltar('mimica');

    el.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const lista = Sorteio.limparNomes(campos.map(c => c.value));
      if (lista.length === 0) {
        aviso.textContent = 'Preencha pelo menos um nome.';
        campos[0].focus();
        return;
      }
      nomes = lista;
      gravar('localStorage', CHAVE_NOMES, nomes);
      // A rodada ocupa o lugar do formulário: o X leva direto às categorias.
      iniciarRodada('mimica', { id: 'sala', nome: 'Alguém da sala', opcoes: nomes }, sortear('mimica.sala', nomes), true);
    };

    // Dois toques para apagar, evitando perder a lista sem querer.
    let confirmando = false;
    limpar.onclick = () => {
      if (!confirmando) {
        confirmando = true;
        limpar.textContent = 'Toque de novo para apagar tudo';
        esperar(() => { confirmando = false; limpar.textContent = 'Limpar nomes'; }, 4000);
        return;
      }
      confirmando = false;
      nomes = [];
      campos.forEach(c => { c.value = ''; });
      try { localStorage.removeItem(CHAVE_NOMES); } catch {}
      delete historico['mimica.sala'];
      gravar('sessionStorage', CHAVE_HISTORICO, historico);
      limpar.textContent = 'Limpar nomes';
      aviso.textContent = 'Nomes apagados.';
    };
  }

  /* ---------- Quem é mais pica? (categoria + letra de A a Z) ---------- */
  const CATEGORIAS_PICA = [
    ['livre', 'Livre', 'interrogacao'],
    ['animais', 'Animais', 'pata'],
    ['jogadores', 'Jogadores de futebol', 'bola'],
    ['atores-br', 'Atores e atrizes brasileiros', 'estrela'],
    ['atores-gringos', 'Atores e atrizes gringos', 'tv'],
    ['cantores', 'Cantores e cantoras', 'musica'],
    ['celebridades', 'Celebridades', 'mascara'],
    ['cidades', 'Cidades', 'cidade'],
    ['paises', 'Países', 'globo'],
    ['comidas', 'Comidas', 'comida'],
    ['marcas', 'Marcas', 'marca'],
    ['filmes', 'Filmes e séries', 'claquete'],
    ['profissoes', 'Profissões', 'maleta']
  ];
  let ultimaLetra = null;
  let categoriaPica = CATEGORIAS_PICA[0];

  const temDuelo = () => typeof DUELO !== 'undefined' && DUELO.categorias.length > 0;
  const online = () => navigator.onLine !== false;

  function telaCategoriasPica() {
    const duelo = temDuelo() && online();
    const el = tela('categorias pica', `
      ${topo('Quem é mais pica?', duelo
        ? 'Com internet, jogue o Duelo com fotos. Ou escolha uma categoria e jogue só com a letra.'
        : 'Sem internet: escolha uma categoria. Depois da letra, cada um fala um nome e vocês decidem juntos qual é o mais pica.')}
      ${duelo ? DUELO.categorias.map(c => `
        <button class="duelo-chamada" data-duelo="${c.id}">
          <span class="categoria-icone">${icone(c.icone)}</span>
          <span class="duelo-chamada-texto"><strong>⚔️ Modo Duelo — ${c.nome}</strong>
          <small>Dois nomes com foto, um contra o outro. Toquem no mais pica; o vencedor fica e enfrenta outro.</small></span>
          <span class="jogo-seta" aria-hidden="true">›</span>
        </button>`).join('') + '<p class="duelo-ou">Ou jogue só com a letra:</p>' : ''}
      <div class="grade">
        ${CATEGORIAS_PICA.map(([id, nome, ic]) => `
          <button class="categoria" data-pica="${id}"><span class="categoria-icone">${icone(ic)}</span><span>${nome}</span></button>`).join('')}
      </div>`);
    el.querySelector('[data-voltar]').onclick = () => voltar('inicio');
    el.querySelectorAll('[data-duelo]').forEach(b => b.onclick = () => iniciarDuelo(b.dataset.duelo));
    el.querySelectorAll('[data-pica]').forEach(b => b.onclick = () => {
      categoriaPica = CATEGORIAS_PICA.find(c => c[0] === b.dataset.pica);
      ultimaLetra = null;
      avisoLetra = null;
      ir('picaLetra');
    });
  }

  /* ---------- Modo Duelo: foto buscada na internet, nada salvo no aparelho ---------- */
  let duelo = null;
  let avisoLetra = null;

  function iniciarDuelo(categoriaId) {
    const categoria = DUELO.categorias.find(c => c.id === categoriaId) || DUELO.categorias[0];
    duelo = { categoria, campeao: null, desafiante: null, sequencia: 0, usados: new Set(), travado: false };
    duelo.campeao = sortearItemDuelo();
    duelo.desafiante = sortearItemDuelo();
    ir('picaDuelo');
  }

  function sortearItemDuelo() {
    const itens = duelo.categoria.itens;
    let livres = itens.filter(i => !duelo.usados.has(i.nome)
      && i !== duelo.campeao && i !== duelo.desafiante);
    if (livres.length === 0) {
      duelo.usados.clear();
      livres = itens.filter(i => i !== duelo.campeao && i !== duelo.desafiante);
    }
    const item = livres[Sorteio.inteiro(livres.length)];
    duelo.usados.add(item.nome);
    return item;
  }

  // Sem internet ou foto que não carrega: cai para o modo letra, sem travar.
  function cairParaLetra() {
    categoriaPica = CATEGORIAS_PICA.find(c => c[0] === duelo.categoria.id) || CATEGORIAS_PICA[0];
    ultimaLetra = null;
    avisoLetra = 'As fotos não carregaram (sem internet?). Bora no modo letra: sorteie e debatam falando os nomes.';
    duelo = null;
    ir('picaLetra', {}, true);
  }

  function telaDuelo() {
    if (!duelo) { atual = { tela: 'pica', nivel: 0 }; guardar('replaceState', atual); mostrar(); return; }
    if (!online()) { cairParaLetra(); return; }
    const { categoria, campeao, desafiante, sequencia } = duelo;
    const card = (item, lado) => `
      <button class="duelo-card" data-lado="${lado}" aria-label="Votar em ${item.nome}">
        <span class="duelo-foto"><img src="${item.foto}" alt="Foto de ${item.nome}" referrerpolicy="no-referrer"></span>
        <span class="duelo-nome">${item.nome}</span>
        ${lado === 'campeao' && sequencia > 0 ? `<span class="duelo-sequencia">🔥 ${sequencia} ${sequencia === 1 ? 'vitória seguida' : 'vitórias seguidas'}</span>` : ''}
      </button>`;
    const el = tela('palco pica duelo', `
      <button class="redondo fechar" aria-label="Voltar às categorias">${icone('fechar')}</button>
      <p class="etiqueta">⚔️ Modo Duelo · ${categoria.nome}</p>
      <h1 class="pergunta">Quem é mais pica?</h1>
      <div class="duelo-arena">
        ${card(campeao, 'campeao')}
        <span class="duelo-vs" aria-hidden="true">VS</span>
        ${card(desafiante, 'desafiante')}
      </div>
      <p class="instrucao instrucao-duelo">Debatam e toquem no vencedor. Ele fica e enfrenta outro.</p>
      <button class="principal trocar-duelo">TROCAR OS DOIS</button>
      <button class="trocar-categoria jogar-letra">Jogar só com a letra</button>`);
    el.querySelector('.fechar').onclick = () => voltar('pica');
    el.querySelector('.jogar-letra').onclick = () => {
      categoriaPica = CATEGORIAS_PICA.find(c => c[0] === categoria.id) || CATEGORIAS_PICA[0];
      ultimaLetra = null;
      avisoLetra = null;
      duelo = null;
      ir('picaLetra', {}, true);
    };
    el.querySelector('.trocar-duelo').onclick = () => {
      if (duelo.travado) return;
      if (!online()) { cairParaLetra(); return; }
      duelo.campeao = sortearItemDuelo();
      duelo.desafiante = sortearItemDuelo();
      duelo.sequencia = 0;
      mostrar();
    };
    el.querySelectorAll('.duelo-card img').forEach(img => {
      img.onerror = () => { if (duelo && el.isConnected) cairParaLetra(); };
    });
    el.querySelectorAll('.duelo-card').forEach(b => b.onclick = () => {
      if (duelo.travado) return;
      duelo.travado = true;
      const vencedor = b.dataset.lado === 'campeao' ? campeao : desafiante;
      el.querySelectorAll('.duelo-card').forEach(c => {
        c.classList.add(c === b ? 'vencedor' : 'perdedor');
        c.disabled = true;
      });
      el.querySelector('.instrucao-duelo').textContent = `${vencedor.nome} venceu! 👑`;
      if (navigator.vibrate) navigator.vibrate(80);
      esperar(() => {
        if (!duelo) return;
        if (!online()) { cairParaLetra(); return; }
        duelo.sequencia = vencedor === campeao ? sequencia + 1 : 1;
        duelo.campeao = vencedor;
        duelo.desafiante = sortearItemDuelo();
        duelo.travado = false;
        mostrar();
      }, 750);
    });
  }

  function telaPica() {
    const [, nomeCategoria] = categoriaPica;
    const el = tela('palco pica', `
      <button class="redondo fechar" aria-label="Voltar às categorias">${icone('fechar')}</button>
      <p class="etiqueta">${nomeCategoria}</p>
      <h1 class="pergunta">Quem é mais pica?</h1>
      <div class="centro"><div class="letra parada" aria-hidden="true">?</div></div>
      <p class="instrucao instrucao-pica">${avisoLetra || 'Sorteie a letra para começar a discussão.'}</p>
      <p class="so-leitor" role="status"></p>
      <button class="principal sortear">SORTEAR LETRA</button>
      <button class="trocar-categoria">Trocar categoria</button>`);
    el.querySelector('.fechar').onclick = () => voltar('pica');
    el.querySelector('.trocar-categoria').onclick = () => voltar('pica');
    const botao = el.querySelector('.sortear');
    const caixa = el.querySelector('.letra');
    const status = el.querySelector('[role=status]');

    botao.onclick = () => {
      botao.disabled = true;
      status.textContent = '';
      const final = Sorteio.letra(ultimaLetra);
      const alfabeto = Sorteio.ALFABETO;
      const passos = 34;
      const comeco = alfabeto.indexOf(final) - passos + 26 * 2;
      let i = 0;
      caixa.className = 'letra girando';
      (function girar() {
        i++;
        caixa.textContent = alfabeto[(comeco + i) % 26];
        if (i < passos) {
          // Começa rápido (45 ms por letra) e vai freando até ~450 ms.
          esperar(girar, 45 + 405 * Math.pow(i / passos, 3));
          return;
        }
        ultimaLetra = final;
        caixa.className = 'letra final';
        status.textContent = `Categoria ${nomeCategoria}. Letra sorteada: ${final}`;
        el.querySelector('.instrucao-pica').textContent = 'Cada um fala um nome com essa letra. Entrem em consenso: qual é o mais pica, o melhor de todos?';
        botao.textContent = 'SORTEAR OUTRA LETRA';
        botao.disabled = false;
        if (navigator.vibrate) navigator.vibrate(80);
      })();
    };
  }

  /* ---------- Quem é o impostor? ---------- */
  let impostorRodada = null;

  function telaCategoriasImpostor() {
    const el = tela('categorias impostor', `
      ${topo('Quem é o impostor?', 'Escolha a categoria da palavra secreta.')}
      <div class="grade">
        ${DADOS.quemSouEu.map(c => `
          <button class="categoria" data-impostor-cat="${c.id}"><span class="categoria-icone">${icone(c.icone)}</span><span>${c.nome}</span></button>`).join('')}
      </div>`);
    el.querySelector('[data-voltar]').onclick = () => voltar('inicio');
    el.querySelectorAll('[data-impostor-cat]').forEach(b => b.onclick = () => {
      const categoria = DADOS.quemSouEu.find(c => c.id === b.dataset.impostorCat);
      ir('impostorNomes', { categoriaId: categoria.id });
    });
  }

  function telaNomesImpostor({ categoriaId }) {
    const categoria = DADOS.quemSouEu.find(c => c.id === categoriaId) || DADOS.quemSouEu[0];
    const el = tela('sala impostor', `
      <header class="topo">
        <button class="redondo" data-voltar aria-label="Voltar às categorias">${icone('voltar')}</button>
        <div><h1>Quem vai jogar?</h1><p>Categoria: ${categoria.nome}. Mínimo de 3 jogadores. Os nomes ficam salvos só neste aparelho.</p></div>
      </header>
      <form novalidate>
        <div class="campos">
          ${Array.from({ length: 15 }, (_, i) => `
            <label><span>Jogador ${i + 1}</span>
              <input type="text" maxlength="30" autocomplete="off" autocapitalize="words" enterkeyhint="next">
            </label>`).join('')}
        </div>
        <div class="acoes">
          <p class="aviso" role="status"></p>
          <button type="submit" class="principal">COMEÇAR</button>
        </div>
      </form>`);
    const campos = [...el.querySelectorAll('input')];
    const aviso = el.querySelector('.aviso');
    campos.forEach((c, i) => {
      c.value = nomes[i] || '';
      c.onkeydown = e => {
        if (e.key === 'Enter' && i < campos.length - 1) { e.preventDefault(); campos[i + 1].focus(); }
      };
    });
    el.querySelector('[data-voltar]').onclick = () => voltar('impostor');
    el.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const lista = Sorteio.limparNomes(campos.map(c => c.value));
      if (lista.length < 3) {
        aviso.textContent = 'Precisa de pelo menos 3 jogadores.';
        campos[lista.length].focus();
        return;
      }
      nomes = lista;
      gravar('localStorage', CHAVE_NOMES, nomes);
      iniciarImpostor(categoria, lista, true);
    };
  }

  function iniciarImpostor(categoria, jogadores, substituir = false) {
    impostorRodada = {
      categoria,
      jogadores,
      palavra: sortear(`impostor.${categoria.id}`, categoria.opcoes),
      impostor: Sorteio.inteiro(jogadores.length),
      atual: 0,
      comeca: jogadores[Sorteio.inteiro(jogadores.length)]
    };
    ir('impostorPassar', {}, substituir);
  }

  function telaPassarImpostor() {
    if (!impostorRodada) { atual = { tela: 'impostor', nivel: 0 }; guardar('replaceState', atual); mostrar(); return; }
    const { jogadores, atual: indice, categoria, palavra, impostor } = impostorRodada;
    const nome = jogadores[indice];
    const el = tela('palco impostor', `
      <button class="redondo fechar" aria-label="Encerrar jogo">${icone('fechar')}</button>
      <p class="etiqueta">${categoria.nome} · Jogador ${indice + 1} de ${jogadores.length}</p>
      <div class="centro"><div class="passar">
        <p class="passar-titulo">Passe o celular para</p>
        <p class="passar-nome">${nome}</p>
        <p class="passar-aviso">Só ${nome} pode olhar a próxima tela.</p>
      </div></div>
      <button class="principal mostrar-segredo">SOU ${nome.toUpperCase()}, MOSTRAR</button>`);
    el.querySelector('.fechar').onclick = () => voltar('impostor');
    el.querySelector('.mostrar-segredo').onclick = () => {
      const souImpostor = indice === impostor;
      el.querySelector('.centro').innerHTML = souImpostor
        ? `<div class="passar"><p class="passar-titulo">🤫 Você é o</p>
           <p class="passar-nome">IMPOSTOR</p>
           <p class="passar-aviso">A categoria é ${categoria.nome}. Disfarce e tente descobrir a palavra.</p></div>`
        : `<div class="passar"><p class="passar-titulo">A palavra secreta é</p>
           <p class="passar-nome">${palavra}</p>
           <p class="passar-aviso">Guarde segredo. Dê dicas sem entregar a palavra.</p></div>`;
      const botao = el.querySelector('.mostrar-segredo');
      botao.textContent = indice + 1 < jogadores.length ? 'ESCONDER E PASSAR' : 'ESCONDER E COMEÇAR';
      botao.onclick = () => {
        impostorRodada.atual++;
        if (impostorRodada.atual < jogadores.length) ir('impostorPassar', {}, true);
        else ir('impostorDiscussao', {}, true);
      };
      if (navigator.vibrate) navigator.vibrate(souImpostor ? [80, 60, 80] : 50);
    };
  }


  function soltarConfete() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const caixa = document.createElement('div');
    caixa.className = 'confete';
    caixa.setAttribute('aria-hidden', 'true');
    const cores = ['#ffd250', '#3b5bff', '#d94f30', '#12805f', '#b388ff', '#ffffff'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('span');
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = cores[i % cores.length];
      p.style.animationDelay = `${Math.random() * .5}s`;
      p.style.animationDuration = `${2 + Math.random() * 1.6}s`;
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      caixa.appendChild(p);
    }
    document.body.appendChild(caixa);
    setTimeout(() => caixa.remove(), 4200);
  }

  function telaDiscussaoImpostor() {
    if (!impostorRodada) { atual = { tela: 'impostor', nivel: 0 }; guardar('replaceState', atual); mostrar(); return; }
    const { categoria, jogadores, impostor, palavra, comeca } = impostorRodada;
    const el = tela('palco impostor', `
      <button class="redondo fechar" aria-label="Encerrar jogo">${icone('fechar')}</button>
      <p class="etiqueta">${categoria.nome}</p>
      <div class="centro"><div class="passar">
        <p class="passar-titulo">Hora das dicas</p>
        <p class="passar-nome">${comeca} começa</p>
        <p class="passar-aviso">Cada um dá uma dica sobre a palavra. Depois, votem em quem é o impostor.</p>
      </div></div>
      <button class="principal revelar-impostor">REVELAR O IMPOSTOR</button>
      <button class="trocar-categoria nova-rodada" hidden>NOVA RODADA</button>`);
    el.querySelector('.fechar').onclick = () => voltar('impostor');
    const revelar = el.querySelector('.revelar-impostor');
    const nova = el.querySelector('.nova-rodada');
    montarCronometro(el, revelar, 180, false);
    let confirmando = false;
    revelar.onclick = () => {
      if (!confirmando) {
        confirmando = true;
        revelar.textContent = 'TOQUE DE NOVO PARA REVELAR';
        esperar(() => { confirmando = false; revelar.textContent = 'REVELAR O IMPOSTOR'; }, 4000);
        return;
      }
      el.querySelector('.centro').innerHTML = `
        <div class="passar"><p class="passar-titulo">O impostor era</p>
        <p class="passar-nome">${jogadores[impostor]}</p>
        <p class="passar-aviso">A palavra secreta era: <strong>${palavra}</strong></p></div>`;
      revelar.hidden = true;
      nova.hidden = false;
      nova.textContent = 'NOVA RODADA (MESMA CATEGORIA)';
      soltarConfete();
      if (navigator.vibrate) navigator.vibrate([120, 80, 200]);
    };
    nova.onclick = () => iniciarImpostor(categoria, jogadores, true);
  }

  const TELAS = {
    inicio: telaInicio,
    quem: () => telaCategorias('quem'),
    mimica: () => telaCategorias('mimica'),
    sala: telaSala,
    pica: telaCategoriasPica,
    picaLetra: telaPica,
    picaDuelo: telaDuelo,
    rodada: telaRodada,
    impostor: telaCategoriasImpostor,
    impostorNomes: telaNomesImpostor,
    impostorPassar: telaPassarImpostor,
    impostorDiscussao: telaDiscussaoImpostor
  };

  if (history.state && TELAS[history.state.tela]) atual = history.state;
  else guardar('replaceState', atual);
  mostrar();
})();
