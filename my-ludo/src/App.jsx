import { useState } from "react";
import "./App.css";

const players = ["Red", "Blue", "Green", "Yellow"];
const WINNING_POSITION = 10; 

export default function App() {
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [dice, setDice] = useState(null);
  const [positions, setPositions] = useState([0, 0, 0, 0]);
  const [winner, setWinner] = useState(null);

  const rollDice = () => {
    if (winner) return; 

    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);

    setPositions((prev) => {
      const newPos = [...prev];
      newPos[currentPlayer] += roll;

      if (newPos[currentPlayer] >= WINNING_POSITION) {
        setWinner(players[currentPlayer]); 
      } else {
        
        setCurrentPlayer((prevPlayer) => (prevPlayer + 1) % 4);
      }

      return newPos;
    });

    
    setTimeout(() => setDice(null), 1000);
  };

  const resetGame = () => {
    setPositions([0, 0, 0, 0]);
    setCurrentPlayer(0);
    setDice(null);
    setWinner(null);
  };

  return (
    <div className="container">
      <h1>🎲 Ludo Game</h1>

      {!winner ? (
        <h2 style={{ color: players[currentPlayer].toLowerCase() }}>
          Turn: {players[currentPlayer]}
        </h2>
      ) : (
        <h2 style={{ color: winner.toLowerCase() }}>
          🏆 Winner: {winner}!
        </h2>
      )}

      <button onClick={rollDice} disabled={!!winner}>
        Roll Dice
      </button>
      <button onClick={resetGame} style={{ marginLeft: "10px" }}>
        Reset Game
      </button>

      {dice && !winner && <h3>Dice: {dice}</h3>}

      <div className="board">
        {players.map((player, index) => (
          <div
            key={player}
            className="player"
            style={{
              borderColor: winner === player ? "#FFD700" : "#444", 
              boxShadow:
                winner === player
                  ? "0 0 20px #FFD700"
                  : "0 6px 15px rgba(0, 0, 0, 0.7)",
            }}
          >
            <strong style={{ color: player.toLowerCase() }}>{player}</strong>
            <p>Position: {positions[index]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
