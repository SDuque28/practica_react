import { useState, useEffect } from "react";
import "./PPT.css";
import Paper from "./images/paper.png";
import Rock from "./images/rock.png";
import Scissors from "./images/scissors.png";
import Data from "./images/data.png";

// Game choices
type Choice = "rock" | "paper" | "scissors";

interface GameStats {
  wins: number;
  losses: number;
  ties: number;
  total: number;
}

function PPT() {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [gameStats, setGameStats] = useState<GameStats>({
    wins: 0,
    losses: 0,
    ties: 0,
    total: 0
  });
  const [streak, setStreak] = useState<number>(0);
  const [lastResults, setLastResults] = useState<string[]>([]);

  // Initialize stats from localStorage
  useEffect(() => {
    const savedStats = localStorage.getItem("rps_stats");
    if (savedStats) {
      setGameStats(JSON.parse(savedStats));
    }
    
    const savedLastResults = localStorage.getItem("rps_last_results");
    if (savedLastResults) {
      setLastResults(JSON.parse(savedLastResults));
    }
  }, []);

  // Save stats to localStorage when they change
  useEffect(() => {
    localStorage.setItem("rps_stats", JSON.stringify(gameStats));
    localStorage.setItem("rps_last_results", JSON.stringify(lastResults.slice(-5)));
  }, [gameStats, lastResults]);

  const choices: Choice[] = ["rock", "paper", "scissors"];
  
  const getRandomChoice = (): Choice => {
    return choices[Math.floor(Math.random() * choices.length)];
  };

  const determineWinner = (player: Choice, computer: Choice): string => {
    if (player === computer) return "tie";
    
    const winningCombinations: Record<Choice, Choice> = {
      rock: "scissors",
      paper: "rock",
      scissors: "paper"
    };
    
    return winningCombinations[player] === computer ? "win" : "lose";
  };

  const playGame = (choice: Choice) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setPlayerChoice(choice);
    
    // Animation delay
    setTimeout(() => {
      const computer = getRandomChoice();
      setComputerChoice(computer);
      
      const result = determineWinner(choice, computer);
      const resultText = result === "win" ? "¡Ganaste!" : 
                        result === "lose" ? "Perdiste " : 
                        "¡Empate! ";
      setResult(resultText);
      
      // Update stats
      setGameStats(prev => {
        const newStats = { ...prev, total: prev.total + 1 };
        if (result === "win") {
          newStats.wins = prev.wins + 1;
          setStreak(prevStreak => prevStreak + 1);
        } else if (result === "lose") {
          newStats.losses = prev.losses + 1;
          setStreak(0);
        } else {
          newStats.ties = prev.ties + 1;
          setStreak(0);
        }
        return newStats;
      });
      
      // Update last results
      setLastResults(prev => {
        const newResults = [...prev, result === "win" ? "W" : result === "lose" ? "L" : "T"];
        return newResults.slice(-10); // Keep only last 10 results
      });
      
      setIsAnimating(false);
    }, 800);
  };

  const resetStats = () => {
    if (window.confirm("¿Estás seguro de que quieres reiniciar todas las estadísticas?")) {
      setGameStats({ wins: 0, losses: 0, ties: 0, total: 0 });
      setStreak(0);
      setLastResults([]);
      setPlayerChoice(null);
      setComputerChoice(null);
      setResult("");
    }
  };

  const getChoiceIcon = (choice: Choice | null) => {
    if (!choice) return  Data;
    switch (choice) {
      case "rock": return Rock;
      case "paper": return Paper;
      case "scissors": return Scissors;
      default: return Data;
    }
  };

  const getChoiceColor = (choice: Choice | null) => {
    if (!choice) return "#666";
    switch (choice) {
      case "rock": return "#FF6B6B";
      case "paper": return "#4CAF50";
      case "scissors": return "#2196F3";
      default: return "#666";
    }
  };

  const getWinRate = () => {
    if (gameStats.total === 0) return 0;
    return Math.round((gameStats.wins / gameStats.total) * 100);
  };

  const getResultColor = () => {
    if (result.includes("Ganaste")) return "#4CAF50";
    if (result.includes("Perdiste")) return "#FF5252";
    return "#9e98da";
  };

  return (
    <div className="rps-container">
      <div className="rps-header">
        <h1 style={{ marginTop: "0px" }}>Piedra, Papel o Tijeras</h1>
      </div>

      <div className="rps-content">
        {/* Left side: Game area */}
        <div className="game-section">
          <div className="game-board">
            {/* Player side */}
            <div className="player-side">
              <h3 className="side-title">TÚ</h3>
              <div 
                className="choice-display"
                style={{ 
                  borderColor: getChoiceColor(playerChoice),
                  backgroundColor: `${getChoiceColor(playerChoice)}20`
                }}
              >
                <div className="choice-icon">{<img 
                    src={getChoiceIcon(playerChoice)} 
                    alt={"data"}
                    className="choice-image"
                  />}
                </div>
                <div className="choice-name">
                  {playerChoice ? playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1) : ""}
                </div>
              </div>
            </div>

            {/* VS middle */}
            <div className="vs-section">
              <div className="vs-circle">VS</div>
              <div 
                className="result-display"
                style={{ backgroundColor: getResultColor() }}
              >
                {isAnimating ? "..." : result || "Resultado"}
              </div>
            </div>

            {/* Computer side */}
            <div className="computer-side">
              <h3 className="side-title">MÁQUINA</h3>
              <div 
                className="choice-display computer"
                style={{ 
                  borderColor: getChoiceColor(computerChoice),
                  backgroundColor: `${getChoiceColor(computerChoice)}20`
                }}
              >
                {isAnimating ? (
                  <div className="thinking-animation">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </div>
                ) : (
                  <>
                    <div className="choice-icon">{<img 
                      src={getChoiceIcon(computerChoice)} 
                      alt={"data"}
                      className="choice-image"
                    />}</div>
                    <div className="choice-name">
                      {computerChoice ? computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) : ""}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Player choices */}
          <div className="choices-section">
            <h3>Elige tu movimiento:</h3>
            <div className="choices-grid">
              {choices.map((choice) => (
                <button
                  key={choice}
                  className={`choice-btn ${choice} ${playerChoice === choice ? 'selected' : ''}`}
                  onClick={() => playGame(choice)}
                  disabled={isAnimating}
                >
                  <span className="btn-icon">{<img 
                    src={getChoiceIcon(choice)} 
                    alt={"data"}
                    className="choice-image"
                  />}</span>
                  <span className="btn-text">
                    {choice.charAt(0).toUpperCase() + choice.slice(1)}
                  </span>
                </button>
              ))}
            </div>
            
          </div>
        </div>

        {/* Right side: Stats */}
        <div className="stats-section">
          <div className="stats-header">
            <h2> Estadísticas</h2>
            <button className="reset-btn" onClick={resetStats}>
               Reiniciar
            </button>
          </div>

          {/* Main stats */}
          <div className="main-stats">
            <div className="stat-card wins">
              <div className="stat-values">{gameStats.wins}</div>
              <div className="stat-labels">Victorias</div>
              <div className="stat-percentage">{getWinRate()}% de tasa de victorias</div>
            </div>
            
            <div className="stat-card losses">
              <div className="stat-values">{gameStats.losses}</div>
              <div className="stat-labels">Derrotas</div>
              <div className="stat-percentage">{gameStats.total > 0 ? Math.round((gameStats.losses / gameStats.total) * 100) : 0}%</div>
            </div>
            
            <div className="stat-card ties">
              <div className="stat-values">{gameStats.ties}</div>
              <div className="stat-labels">Empates</div>
              <div className="stat-percentage">{gameStats.total > 0 ? Math.round((gameStats.ties / gameStats.total) * 100) : 0}%</div>
            </div>
          </div>

          {/* Streak and total */}
          <div className="secondary-stats">
            <div className="streak-card">
              <div className="streak-value">{streak}</div>
              <div className="streak-label">Racha actual</div>
            </div>
            
            <div className="total-card">
              <div className="total-value">{gameStats.total}</div>
              <div className="total-label">Total de partidas</div>
            </div>
          </div>

          {/* Last games history */}
          <div className="history-section">
            <h3> Últimas 10 partidas:</h3>
            <div className="history-bars">
              {lastResults.length === 0 ? (
                <p className="no-history">Aún no hay historial de partidas</p>
              ) : (
                <div className="history-chart">
                  {lastResults.map((result, index) => (
                    <div 
                      key={index}
                      className={`history-bar ${result === 'W' ? 'win' : result === 'L' ? 'loss' : 'tie'}`}
                      title={`Partida ${index + 1}: ${result === 'W' ? 'Victoria' : result === 'L' ? 'Derrota' : 'Empate'}`}
                    >
                      {result}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="history-legend">
              <div className="legend-item">
                <div className="legend-color win"></div>
                <span>Victoria</span>
              </div>
              <div className="legend-item">
                <div className="legend-color loss"></div>
                <span>Derrota</span>
              </div>
              <div className="legend-item">
                <div className="legend-color tie"></div>
                <span>Empate</span>
              </div>
            </div>
          </div>    
        </div>
      </div>
    </div>
  );
}

export default PPT;
