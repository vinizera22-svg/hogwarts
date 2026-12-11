# Hogwarts Archives — Quiz Mágico

Quiz interativo sobre personagens do universo de Harry Potter, desenvolvido com HTML, CSS e JavaScript.

## O que o projeto faz?
- Busca personagens e imagens em uma API pública.
- Apresenta 10 perguntas por rodada.
- Mostra quatro alternativas para cada personagem.
- Informa se a resposta está correta ou incorreta.
- Soma os acertos e apresenta o resultado final.
- Permite jogar novamente.

## API utilizada
**Harry Potter API**  
https://hp-api.onrender.com/

## Onde está a chamada da API?
No arquivo `script.js`, dentro da função `carregarPersonagens()`, na linha que utiliza `fetch(API_URL)`. O endereço da API está definido na constante `API_URL`.

## Tecnologias
- HTML5
- CSS3
- JavaScript
- Fetch API

## Como executar
Abra o arquivo `index.html` no navegador. É necessário estar conectado à internet para carregar os personagens da API.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie `index.html`, `style.css`, `script.js` e `README.md`.
3. Acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.

## Observação
A API pode demorar alguns instantes para responder quando está inativa. O projeto possui uma mensagem de erro e uma opção para tentar novamente.
