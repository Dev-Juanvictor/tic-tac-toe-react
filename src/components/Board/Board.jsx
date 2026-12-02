import { useState } from 'react';
import Square from '../Square/Square.jsx';
import './Board.css';

// As oito combinações vencedoras: 3 linhas, 3 colunas e 2 diagonais.
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// Board controla o tabuleiro e as regras da partida.
function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);

  function handleClick(index) {
    // Jogada inválida: casa ocupada ou partida encerrada.
    // Não altera o tabuleiro nem alterna o jogador.
    if (squares[index] || winner) {
      return;
    }

    // Imutabilidade: cria uma cópia do array antes de alterar.
    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? 'X' : 'O';

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function handleNewGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (winner) {
    status = `Vencedor: ${winner}`;
  } else if (isDraw) {
    status = 'Empate';
  } else {
    status = `Próximo jogador: ${xIsNext ? 'X' : 'O'}`;
  }

  const statusClass = winner ? 'status--winner' : isDraw ? 'status--draw' : '';

  return (
    <div className="board">
      <p className={`status ${statusClass}`}>{status}</p>

      <div className="board-grid">
        {squares.map((value, index) => (
          <Square key={index} value={value} onSquareClick={() => handleClick(index)} />
        ))}
      </div>

      <button type="button" className="new-game-button" onClick={handleNewGame}>
        Novo Jogo
      </button>
    </div>
  );
}

export default Board;
