# Noite de Jogos

Site de mini-jogos: **Quem sou eu?**, **Quem é mais pica?** e **Mímica**.
HTML, CSS e JavaScript puros: sem cadastro, sem servidor, sem serviços externos.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página principal |
| `css/style.css` | Visual |
| `js/dados.js` | Listas de palavras |
| `js/sorteio.js` | Regras de sorteio |
| `js/app.js` | Telas, contagem e nomes |
| `testes/testar.py` | Testes automáticos (opcional) |
| `.nojekyll` | Arquivo oculto para o GitHub Pages (opcional) |

## Testar no computador

Descompacte o .zip e dê dois cliques em `index.html`.

Roteiro rápido:
1. Abra cada jogo e cada categoria. A resposta só pode aparecer depois do 5, 4, 3, 2, 1.
2. Toque no X durante a contagem e depois dela.
3. Em Mímica > Alguém da sala, envie sem nomes (deve avisar), depois com nomes.
4. Feche o navegador, abra de novo e veja se os nomes continuam lá.
5. Edite um nome e use "Limpar nomes" (pede um segundo toque).

Testes automáticos (precisa de Python):

    pip install playwright
    playwright install chromium
    python testes/testar.py

## Publicar de graça no GitHub Pages

É mais fácil fazer pelo computador.

1. Crie uma conta gratuita em https://github.com (só quem publica precisa).
2. Clique em **+** > **New repository**. Nome: `noite-de-jogos`. Marque **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**.
4. Descompacte o .zip, abra a pasta e arraste **o conteúdo dela** (`index.html`, `css`, `js` etc.). O `index.html` precisa ficar na raiz, não dentro de outra pasta.
5. Clique em **Commit changes**.
6. Vá em **Settings** > **Pages**. Em **Source**, escolha **Deploy from a branch**; em **Branch**, escolha `main` e `/ (root)`. Clique em **Save**.
7. Espere alguns minutos e atualize a página: o link vai aparecer no topo.

## Compartilhar

O link terá este formato: `https://SEU-USUARIO.github.io/noite-de-jogos/`

Envie no WhatsApp. Quem receber abre direto no navegador, sem instalar nada nem criar conta.
No celular, dá para usar "Adicionar à tela inicial" no menu do navegador para criar um atalho.
O site precisa de internet para abrir.

**Alternativa sem GitHub:** em https://app.netlify.com/drop você arrasta a pasta e recebe um link. Crie a conta gratuita para o site não expirar.

## Como o sorteio e os nomes funcionam

- Uma palavra só repete depois que toda a categoria foi usada. Esse controle vale enquanto a aba estiver aberta; fechando o site, começa um novo ciclo.
- Os nomes ficam no `localStorage` de cada navegador. Não vão para outros aparelhos nem para servidores. Aba anônima ou limpar os dados do navegador apaga a lista.
- Nomes escritos exatamente iguais contam uma vez só. Use "João pai" e "João filho".
- Com um único nome cadastrado, ele sempre será o sorteado.
- Para trocar palavras, edite `js/dados.js`. Para publicar a mudança, envie o arquivo de novo ao GitHub.
