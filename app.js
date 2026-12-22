(() => {
  'use strict';

  const app = document.getElementById('app');
  const CHAVE_NOMES = 'noiteDeJogos.nomes';
  const CHAVE_HISTORICO = 'noiteDeJogos.sorteados';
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
  function telaInicio() {
    const jogos = [
      ['quem', 'Quem sou eu?', 'Os amigos dão dicas e você descobre.', 'interrogacao'],
      ['pica', 'Quem é mais pica?', 'Sorteie uma letra e deixe a conversa rolar.', 'letras'],
      ['mimica', 'Mímica', 'Sem falar nada: só gestos.', 'mascara']
    ];
    const el = tela('inicio', `
      <header class="marca"><h1>Noite de Jogos</h1><p>Chama a galera e escolhe um jogo.</p></header>
      <div class="jogos">
        ${jogos.map(([id, nome, desc, ic]) => `
          <button class="jogo ${id}" data-jogo="${id}">
            <span class="jogo-icone">${icone(ic)}</span>
            <span><strong>${nome}</strong><small>${desc}</small></span>
          </button>`).join('')}
        <div class="jogo futuro">
          <span class="jogo-icone">${icone('mais')}</span>
          <span><strong>Em breve</strong><small>Espaço para um novo jogo.</small></span>
        </div>
      </div>`);
    el.querySelectorAll('[data-jogo]').forEach(b => b.onclick = () => ir(b.dataset.jogo));
  }

  function telaCategorias(jogo) {
    const mimica = jogo === 'mimica';
    const lista = mimica ? DADOS.mimica : DADOS.quemSouEu;
    const el = tela(`categorias ${jogo}`, `
      ${topo(mimica ? 'Mímica' : 'Quem sou eu?', 'Escolha uma categoria. A contagem começa na hora.')}
      <div class="grade">
        ${lista.map(c => `
          <button class="categoria${c.personalizada ? ' especial' : ''}" data-id="${c.id}">
            ${icone(c.icone)}<span>${c.nome}</span>
            ${c.personalizada ? '<small>Com os nomes de vocês</small>' : ''}
          </button>`).join('')}
      </div>`);
    el.querySelector('[data-voltar]').onclick = () => voltar('inicio');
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
      ajustar(p);
    }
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

  /* ---------- Quem é mais pica? (só sorteia uma letra) ---------- */
  let ultimaLetra = null;

  function telaPica() {
    const el = tela('palco pica', `
      <button class="redondo fechar" aria-label="Voltar ao início">${icone('fechar')}</button>
      <h1 class="pergunta">Vamos descobrir quem é mais pica?</h1>
      <div class="centro"><div class="letra parada" aria-hidden="true">?</div></div>
      <p class="so-leitor" role="status"></p>
      <button class="principal sortear">SORTEAR LETRA</button>`);
    el.querySelector('.fechar').onclick = () => voltar('inicio');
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
        status.textContent = `Letra sorteada: ${final}`;
        botao.textContent = 'SORTEAR OUTRA LETRA';
        botao.disabled = false;
      })();
    };
  }

  const TELAS = {
    inicio: telaInicio,
    quem: () => telaCategorias('quem'),
    mimica: () => telaCategorias('mimica'),
    sala: telaSala,
    pica: telaPica,
    rodada: telaRodada
  };

  if (history.state && TELAS[history.state.tela]) atual = history.state;
  else guardar('replaceState', atual);
  mostrar();
})();
