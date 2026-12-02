# Jogo da Velha (Tic-Tac-Toe) — React

Aplicação de Jogo da Velha para dois jogadores, desenvolvida com React como atividade avaliativa (AV2 — Lista de Exercícios 1) da disciplina **Frontend Frameworks**.

O jogador **X** sempre inicia a partida e os jogadores se alternam a cada jogada válida. O jogo identifica automaticamente o vencedor (linhas, colunas e diagonais) ou o empate, bloqueia jogadas após o fim da partida e permite reiniciar com o botão **Novo Jogo**.

![Captura de tela do jogo](./screenshot.png)

## Funcionalidades

- Tabuleiro 3x3 com nove casas inicialmente vazias
- Alternância automática entre X e O, com indicação do próximo jogador
- Bloqueio de casas já preenchidas
- Identificação das oito combinações vencedoras (3 linhas, 3 colunas e 2 diagonais)
- Mensagem de vitória (`Vencedor: X` / `Vencedor: O`) e de `Empate`
- Bloqueio de novas jogadas após o fim da partida
- Botão **Novo Jogo** que limpa o tabuleiro e reinicia com X

## Tecnologias utilizadas

- [React 18](https://react.dev/)
- JavaScript (ES6+)
- JSX
- CSS
- [Vite](https://vitejs.dev/) (ferramenta de build e servidor de desenvolvimento)

## Estrutura do projeto

```
tic-tac-toe-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Board/
│   │   │   ├── Board.jsx     # Estado da partida e regras do jogo
│   │   │   └── Board.css
│   │   └── Square/
│   │       ├── Square.jsx    # Uma casa do tabuleiro (recebe value e onSquareClick por props)
│   │       └── Square.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (instalado junto com o Node.js)

## Como executar

1. Clone o repositório:

```bash
git clone https://github.com/Dev-Juanvictor/tic-tac-toe-react.git
cd tic-tac-toe-react
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação:

```bash
npm run dev
```

4. Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Estudante

**Nome completo:** NOME COMPLETO AQUI
