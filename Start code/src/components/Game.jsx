import React from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);
  const [logs, setLogs] = React.useState([]);
  const [round, setRound] = React.useState(0);

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  //monster attack
  const monsterAttack = () => {
    const damage = getRandomValue(8, 18);
    setPlayerHealth((prev) => Math.max(0, prev - damage));
    setLogs((prev) => [createLogAttack(false, damage), ...prev]);
  };

  //player attack
  const handlePlayerAttack = () => {
    const damage = getRandomValue(5, 12);
    setMonsterHealth((prev) => Math.max(0, prev - damage));
    setLogs((prev) => [createLogAttack(true, damage), ...prev]);
    if (monsterHealth - damage > 0) {
      monsterAttack();
    }
    setRound((prev) => prev + 1);
  };
  // player heal
  const handlePlayerHeal = () => {
    const healing = getRandomValue(10, 15);
    setPlayerHealth((prev) => Math.min(100, prev + healing));
    setLogs((prev) => [createLogHeal(healing), ...prev]);
    monsterAttack();
    setRound((prev) => prev + 1);
  };
  //special attack
  const handlePlayerSpecialAttack = () => {
    const damage = getRandomValue(15, 25);
    setMonsterHealth((prev) => Math.max(0, prev - damage));
    setLogs((prev) => [createLogAttack(true, damage), ...prev]);
    if (monsterHealth - damage > 0) {
      monsterAttack();
    }
    setRound((prev) => prev + 1);
  };

  // PLayer kill himself
  const handleKill = () => {
    setPlayerHealth(0);
  };

  // NewGame
  const handleRestartGame = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setRound(0);
  };

  // Check if game is over and set round for special attack
  const isGameOver = playerHealth === 0 || monsterHealth === 0;
  const canUseSpecial = round % 3 === 0 && round !== 0;
  const canUseHeal = playerHealth < 100;
  // Game result
  let gameResult = "";
  if (playerHealth === 0 && monsterHealth === 0) {
    gameResult = "It's a draw!";
  } else if (playerHealth === 0) {
    gameResult = "You lost!";
  } else if (monsterHealth === 0) {
    gameResult = "You won!";
  }

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  // Display entity health
  function Entity({ name, health }) {
    return (
      <section className="container">
        <h2>{name} Health</h2>
        <div className="healthbar">
          <div
            className="healthbar__value"
            style={{ width: health + "%" }}
          ></div>
        </div>
      </section>
    );
  }

  // Start new game
  function GameOver({ title, restartGame }) {
    return (
      <section className="container">
        <h2>Game Over!</h2>
        <h3>{title}</h3>
        <button onClick={restartGame}>Start New Game</button>
      </section>
    );
  }

  // Battle log component
  function Log({ logs }) {
    return (
      <section id="log" className="container">
        <h2>Battle Log</h2>
        <ul>
          {logs.map((log, index) => (
            <li key={index}>
              <span className={log.isPlayer ? "log--player" : "log--monster"}>
                {log.isPlayer ? "Namkea" : "Gio"}
              </span>{" "}
              <span className={log.isDamage ? "log--damage" : "log--heal"}>
                {log.text}
              </span>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <>
      {/* ENTITIES */}
      <Entity name="Gio" health={monsterHealth} />
      <Entity name="Namkea" health={playerHealth} />

      {/* GAME OVER */}
      {isGameOver && (
        <GameOver title={gameResult} restartGame={handleRestartGame} />
      )}

      {/* CONTROLS */}
      {!isGameOver && (
        <section id="controls">
          <button onClick={handlePlayerAttack}>ATTACK</button>
          <button disabled={!canUseSpecial} onClick={handlePlayerSpecialAttack}>
            {" "}
            SPECIAL!{" "}
          </button>
           <button disabled={!canUseHeal} onClick={handlePlayerHeal}>HEAL</button>
          <button onClick={handleKill}>KILL YOURSELF</button>
        </section>
      )}

      {/* LOG */}
      <Log logs={logs} />
    </>
  );
}

export default Game;
