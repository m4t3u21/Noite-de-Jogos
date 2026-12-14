/* Regras de sorteio, sem nada de tela. */
const Sorteio = (() => {
  // Inteiro de 0 a n-1, sem viés.
  function inteiro(n) {
    if (window.crypto && crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      const limite = Math.floor(0x100000000 / n) * n;
      do { crypto.getRandomValues(buf); } while (buf[0] >= limite);
      return buf[0] % n;
    }
    return Math.floor(Math.random() * n);
  }

  /*
   * Sorteia sem repetir até a lista acabar. "estado" = { usados: [], ultimo: null }.
   * Ao começar um novo ciclo, não repete o último sorteado.
   */
  function proximo(opcoes, estado) {
    let usados = (estado.usados || []).filter(x => opcoes.includes(x));
    let livres = opcoes.filter(x => !usados.includes(x));
    if (livres.length === 0) { usados = []; livres = opcoes.slice(); }
    if (livres.length > 1) livres = livres.filter(x => x !== estado.ultimo);
    const item = livres[inteiro(livres.length)];
    return { item, estado: { usados: [...usados, item], ultimo: item } };
  }

  const ALFABETO = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Letra aleatória de A a Z, diferente da anterior.
  function letra(anterior) {
    const livres = ALFABETO.filter(l => l !== anterior);
    return livres[inteiro(livres.length)];
  }

  // Remove vazios, espaços extras e nomes escritos em duplicidade.
  function limparNomes(lista) {
    const vistos = new Set();
    return lista
      .map(n => String(n).replace(/\s+/g, ' ').trim())
      .filter(n => {
        const chave = n.toLocaleLowerCase('pt-BR');
        if (!n || vistos.has(chave)) return false;
        vistos.add(chave);
        return true;
      })
      .slice(0, 15);
  }

  return { inteiro, proximo, letra, limparNomes, ALFABETO };
})();
