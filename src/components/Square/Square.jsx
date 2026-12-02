import './Square.css';

// Square representa uma única casa do tabuleiro.
// Recebe por props o valor a exibir (X, O ou null) e a função de clique.
function Square({ value, onSquareClick }) {
  const valueClass = value ? `square--${value.toLowerCase()}` : '';

  return (
    <button type="button" className={`square ${valueClass}`} onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default Square;
