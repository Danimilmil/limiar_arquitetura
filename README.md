# LIMIAR Arquitetura

Site estático (HTML, CSS e JS puros), responsivo para mobile.

## Rodar localmente

Opção 1 (Node.js):
    npm start
    # abre em http://localhost:3000

Opção 2 (Python):
    python3 -m http.server 3000
    # abre em http://localhost:3000

Opção 3: abra o index.html direto no navegador.

## Estrutura

    index.html          conteúdo
    css/style.css       estilos e paleta (variáveis em :root)
    js/main.js          abertura do hero, menu, projetos, formulários
    images/             fotos dos projetos (jpg)

## Editar

- Projetos: array `P` em js/main.js (nome, local, ano, área, texto).
- Imagens: pasta `images/` e mapa `IMG` em js/main.js (chave `k` de cada projeto).
- Cores: variáveis no topo de css/style.css.
- Formulário e newsletter só mostram confirmação; conecte a um serviço (Formspree, Netlify Forms) para enviar de verdade.

## Publicar

Arraste a pasta para netlify.com/drop, ou use `npx vercel` dentro da pasta.
