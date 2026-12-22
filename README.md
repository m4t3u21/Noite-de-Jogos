<p align="center"><img src="assets/banner-v2.svg" alt="Noite de Jogos" width="100%"></p>

<p align="center">
  <a href="https://m4t3u21.github.io/Noite-de-Jogos/"><strong>▶ Jogar agora</strong></a> ·
  Sem cadastro · Funciona offline depois da primeira abertura · Feito por <a href="https://github.com/m4t3u21">m4t3u21</a>
</p>

## Jogos

- ❓ **Quem sou eu?** — os amigos dão dicas e você descobre quem é.
- 🔤 **Quem é mais pica?** — escolha uma categoria e sorteie uma letra de A a Z. Cada um fala um nome com a letra e o grupo entra em consenso sobre qual é o mais pica, o melhor de todos.
- 🎭 **Mímica** — sem falar nada, só gestos, com cronômetro opcional de 60 segundos.
- 👁️ **Quem é o impostor?** — um jogador não sabe a palavra secreta. Descubram quem é.

Cada categoria tem 50 opções. O visual muda sozinho nas datas festivas: tema de Natal de 21 a 30 de dezembro e de Ano Novo de 1 a 10 de janeiro.

---

# Noite de Jogos

Site de mini-jogos: **Quem sou eu?**, **Quem é mais pica?** (com categorias e letra de A a Z) e **Mímica** (com cronômetro opcional de 60 segundos e vibração no fim) e **Quem é o impostor?** (celular passando de mão em mão, um jogador sem saber a palavra).
HTML, CSS e JavaScript puros: sem cadastro, sem servidor, sem serviços externos.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página principal |
| `style.css` | Visual |
| `dados.js` | Listas de palavras |
| `sorteio.js` | Regras de sorteio |
| `app.js` | Telas, contagem e nomes |
| `manifest.webmanifest` | Nome e ícone para adicionar à tela inicial |
| `sw.js` | Modo offline |
| `icon.svg` | Ícone do site |
| `.nojekyll` | Arquivo oculto para o GitHub Pages (opcional) |

## Testar no computador

Descompacte o .zip e dê dois cliques em `index.html`.

Roteiro rápido:
1. Abra cada jogo e cada categoria. A resposta só pode aparecer depois do 5, 4, 3, 2, 1.
2. Toque no X durante a contagem e depois dela.
3. Em Mímica > Alguém da sala, envie sem nomes (deve avisar), depois com nomes.
4. Feche o navegador, abra de novo e veja se os nomes continuam lá.
5. Edite um nome e use "Limpar nomes" (pede um segundo toque).

## Publicar de graça no GitHub Pages

É mais fácil fazer pelo computador.

1. Crie uma conta gratuita em https://github.com (só quem publica precisa).
2. Clique em **+** > **New repository**. Nome: `noite-de-jogos`. Marque **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**.
4. Descompacte o .zip, abra a pasta e arraste **o conteúdo dela** (`index.html`, `style.css`, `dados.js`, `sorteio.js` e `app.js`). O `index.html` precisa ficar na raiz, não dentro de outra pasta.
5. Clique em **Commit changes**.
6. Vá em **Settings** > **Pages**. Em **Source**, escolha **Deploy from a branch**; em **Branch**, escolha `main` e `/ (root)`. Clique em **Save**.
7. Espere alguns minutos e atualize a página: o link vai aparecer no topo.

## Compartilhar

O link terá este formato: `https://SEU-USUARIO.github.io/noite-de-jogos/`

Envie no WhatsApp. Quem receber abre direto no navegador, sem instalar nada nem criar conta.
No celular, dá para usar "Adicionar à tela inicial" no menu do navegador para criar um atalho.
Na primeira abertura precisa de internet. Depois disso, o site fica guardado no aparelho e funciona offline. Na tela inicial há botão para compartilhar no WhatsApp e, quando o navegador oferece, para adicionar à tela inicial como aplicativo.

**Alternativa sem GitHub:** em https://app.netlify.com/drop você arrasta a pasta e recebe um link. Crie a conta gratuita para o site não expirar.

## Visual e temas

O tema padrão é escuro, com cara de noite. Ele muda sozinho conforme a data do aparelho: de 21 a 30 de dezembro vira tema de Natal e de 1 a 10 de janeiro vira tema de Ano Novo. Fora desses períodos, volta ao tema normal.

## Como o sorteio e os nomes funcionam

- Cada categoria do Quem sou eu? e da Mímica tem 50 opções. Uma palavra só repete depois que toda a categoria foi usada. Esse controle vale enquanto a aba estiver aberta; fechando o site, começa um novo ciclo.
- Os nomes ficam no `localStorage` de cada navegador. Não vão para outros aparelhos nem para servidores. Aba anônima ou limpar os dados do navegador apaga a lista.
- Nomes escritos exatamente iguais contam uma vez só. Use "João pai" e "João filho".
- Com um único nome cadastrado, ele sempre será o sorteado.
- Para trocar palavras, edite `dados.js`. Para publicar a mudança, envie o arquivo de novo ao GitHub.
