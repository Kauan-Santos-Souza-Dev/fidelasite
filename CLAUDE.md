# CLAUDE.md — Fidela Web

Site institucional da Fidela Web, que cria sites para comércios, começando por Brasília.
Textos em português do Brasil.

## Estrutura

- `index.html`: página inicial (modelos, planos, perguntas e contato).
- `quem-somos.html`: empresa, fundador e tecnologias.
- `styles.css` e `script.js`: estilos e comportamento das duas páginas.
- `config.js`: WhatsApp, Instagram e e-mail. Mude os contatos só aqui.
- `assets/`: imagens e logos. Não renomeie nem apague sem pedido.
- `modelos/`: sites de exemplo, cada um em sua pasta, com HTML, CSS, JS, fontes e imagens
  próprios. `modelos/barbearia/` usa o `config.js` da raiz.

## Regras técnicas

- Somente HTML, CSS e JavaScript puro. Sem framework, back-end ou etapa de build.
- Pensado primeiro para celular, com HTML semântico, foco visível e bom contraste.
- Toda animação respeita `prefers-reduced-motion`.
- Reaproveite as variáveis CSS e as classes existentes.
- Caminhos relativos, com maiúsculas e minúsculas iguais às do arquivo (hospedagem na Cloudflare).
- Cabeçalho, menu e rodapé iguais em todas as páginas do site.
- Links de WhatsApp usam `data-wa`; `data-wa-msg` troca a mensagem de um botão.
- E-mail aparece como texto, com botão de copiar.
- Não invente clientes, depoimentos, números ou promessas de resultado.
- O repositório é público: nada de senhas, chaves ou anotações internas.

## Branches

- `main` publica o site oficial. Nunca faça commit, merge, rebase ou push nela.
- Trabalhe em outra branch e não faça push sem pedido. O merge é feito pelo dono do projeto.
- Commits pequenos, com mensagens em português.

## Como testar

```bash
python -m http.server 8000
```

Abra `http://localhost:8000` e confira em 375 px e 1280 px: sem rolagem lateral, menu, links
e botões funcionando, e cada mensagem do WhatsApp citando o plano ou o modelo certo.
