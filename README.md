# Timbila interativa

A timbila, o xilofone dos Chopes de Moçambique, para tocar no navegador. PWA estática: sem servidor, sem contas e sem recolha de dados. As gravações ficam só no aparelho de quem toca.

- Aplicação: https://carlosonipioguilengue.github.io/timbila/
- `index.html`: a fonte. `pwa/`: manifesto, service worker e ícone. `docs/`: o que o GitHub Pages serve, gerado por `build.mjs`.

## Publicar uma alteração

1. Editar `index.html` ou `pwa/`.
2. `node build.mjs` (gera `docs/` e muda a versão da cache). Os PNG em `docs/` vêm de `pwa/icon.svg`.
3. Commit e push para `main`. Para voltar atrás: `git revert` e novo push.

As únicas dependências externas são as letras do Google Fonts.
