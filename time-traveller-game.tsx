import React, { useState, useEffect } from 'react';
import { Clock, Zap, Trophy, RotateCcw } from 'lucide-react';

const TimeTravellersDilemma = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [playerPos, setPlayerPos] = useState({ x: 0, y: 0 });
  const [timeState, setTimeState] = useState('present');
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [levelComplete, setLevelComplete] = useState(false);

  const levels = [
    {
      name: "The Beginning",
      grid: 5,
      start: { x: 0, y: 0 },
      goal: { x: 4, y: 4 },
      obstacles: {
        present: [{ x: 2, y: 1 }, { x: 2, y: 2 }, { x: 2, y: 3 }],
        past: [{ x: 1, y: 2 }, { x: 3, y: 2 }],
        future: [{ x: 2, y: 2 }]
      }
    },
    {
      name: "The Paradox",
      grid: 6,
      start: { x: 0, y: 0 },
      goal: { x: 5, y: 5 },
      obstacles: {
        present: [{ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 3, y: 3 }, { x: 4, y: 4 }],
        past: [{ x: 0, y: 3 }, { x: 1, y: 3 }, { x: 2, y: 3 }, { x: 3, y: 3 }],
        future: [{ x: 3, y: 0 }, { x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 3 }]
      }
    },
    {
      name: "The Final Timeline",
      grid: 7,
      start: { x: 0, y: 3 },
      goal: { x: 6, y: 3 },
      obstacles: {
        present: [{ x: 2, y: 2 }, { x: 2, y: 3 }, { x: 2, y: 4 }, { x: 4, y: 2 }, { x: 4, y: 3 }, { x: 4, y: 4 }],
        past: [{ x: 1, y: 1 }, { x: 1, y: 5 }, { x: 3, y: 1 }, { x: 3, y: 5 }, { x: 5, y: 1 }, { x: 5, y: 5 }],
        future: [{ x: 3, y: 2 }, { x: 3, y: 3 }, { x: 3, y: 4 }]
      }
    }
  ];

  const level = levels[currentLevel];

  useEffect(() => {
    setPlayerPos(level.start);
    setTimeState('present');
    setMoves(0);
    setLevelComplete(false);
  }, [currentLevel]);

  useEffect(() => {
    if (playerPos.x === level.goal.x && playerPos.y === level.goal.y) {
      setLevelComplete(true);
      if (currentLevel === levels.length - 1) {
        setGameWon(true);
      }
    }
  }, [playerPos]);

  const isObstacle = (x, y) => {
    return level.obstacles[timeState].some(obs => obs.x === x && obs.y === y);
  };

  const movePlayer = (dx, dy) => {
    const newX = playerPos.x + dx;
    const newY = playerPos.y + dy;

    if (newX >= 0 && newX < level.grid && newY >= 0 && newY < level.grid && !isObstacle(newX, newY)) {
      setPlayerPos({ x: newX, y: newY });
      setMoves(moves + 1);
    }
  };

  const changeTime = (newTime) => {
    if (newTime !== timeState && !isObstacle(playerPos.x, playerPos.y, newTime)) {
      setTimeState(newTime);
      setMoves(moves + 1);
    }
  };

  const resetLevel = () => {
    setPlayerPos(level.start);
    setTimeState('present');
    setMoves(0);
    setLevelComplete(false);
  };

  const nextLevel = () => {
    if (currentLevel < levels.length - 1) {
      setCurrentLevel(currentLevel + 1);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (levelComplete || gameWon) return;
      
      switch(e.key) {
        case 'ArrowUp':
        case 'w':
          e.preventDefault();
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
        case 's':
          e.preventDefault();
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
          e.preventDefault();
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
          e.preventDefault();
          movePlayer(1, 0);
          break;
        case '1':
          changeTime('past');
          break;
        case '2':
          changeTime('present');
          break;
        case '3':
          changeTime('future');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [playerPos, timeState, levelComplete, gameWon]);

  const getTimeColor = () => {
    switch(timeState) {
      case 'past': return 'from-amber-900 to-yellow-800';
      case 'present': return 'from-blue-900 to-cyan-800';
      case 'future': return 'from-purple-900 to-pink-800';
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getTimeColor()} flex items-center justify-center p-4`}>
      <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8 max-w-2xl w-full border-2 border-white/20">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            <Clock className="w-8 h-8" />
            Time Traveller's Dilemma
          </h1>
          <p className="text-white/80">Level {currentLevel + 1}: {level.name}</p>
        </div>

        <div className="mb-6 flex justify-between items-center text-white">
          <div className="flex gap-4">
            <div className="bg-white/10 px-4 py-2 rounded-lg">
              Moves: {moves}
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-lg capitalize">
              Era: {timeState}
            </div>
          </div>
          <button
            onClick={resetLevel}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        <div className="mb-6 flex justify-center">
          <div 
            className="inline-grid gap-1 p-4 bg-black/30 rounded-xl"
            style={{ 
              gridTemplateColumns: `repeat(${level.grid}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: level.grid * level.grid }).map((_, idx) => {
              const x = idx % level.grid;
              const y = Math.floor(idx / level.grid);
              const isPlayer = playerPos.x === x && playerPos.y === y;
              const isGoal = level.goal.x === x && level.goal.y === y;
              const isObs = isObstacle(x, y);

              return (
                <div
                  key={idx}
                  className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center transition-all ${
                    isPlayer
                      ? 'bg-green-500 border-green-300 shadow-lg shadow-green-500/50'
                      : isGoal
                      ? 'bg-yellow-500 border-yellow-300 shadow-lg shadow-yellow-500/50'
                      : isObs
                      ? 'bg-red-900 border-red-700'
                      : 'bg-white/10 border-white/20'
                  }`}
                >
                  {isPlayer && <div className="w-6 h-6 bg-white rounded-full"></div>}
                  {isGoal && <Trophy className="w-6 h-6 text-white" />}
                  {isObs && <div className="w-8 h-8 bg-red-600 rounded"></div>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-white/80 text-sm mb-3 text-center">Switch Time Periods:</p>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => changeTime('past')}
              className={`py-3 rounded-lg font-semibold transition ${
                timeState === 'past'
                  ? 'bg-amber-600 text-white'
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
              }`}
            >
              Past (1)
            </button>
            <button
              onClick={() => changeTime('present')}
              className={`py-3 rounded-lg font-semibold transition ${
                timeState === 'present'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
              }`}
            >
              Present (2)
            </button>
            <button
              onClick={() => changeTime('future')}
              className={`py-3 rounded-lg font-semibold transition ${
                timeState === 'future'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
              }`}
            >
              Future (3)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div></div>
          <button
            onClick={() => movePlayer(0, -1)}
            className="bg-white/20 hover:bg-white/30 text-white py-3 rounded-lg font-bold transition"
          >
            ↑
          </button>
          <div></div>
          <button
            onClick={() => movePlayer(-1, 0)}
            className="bg-white/20 hover:bg-white/30 text-white py-3 rounded-lg font-bold transition"
          >
            ←
          </button>
          <button
            onClick={() => movePlayer(0, 1)}
            className="bg-white/20 hover:bg-white/30 text-white py-3 rounded-lg font-bold transition"
          >
            ↓
          </button>
          <button
            onClick={() => movePlayer(1, 0)}
            className="bg-white/20 hover:bg-white/30 text-white py-3 rounded-lg font-bold transition"
          >
            →
          </button>
        </div>

        <p className="text-white/60 text-sm text-center">
          Use arrow keys or WASD to move • Use 1, 2, 3 to change time
        </p>

        {levelComplete && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-gradient-to-br from-green-600 to-blue-600 p-8 rounded-2xl text-center max-w-md border-4 border-white/30">
              <Trophy className="w-16 h-16 text-yellow-300 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white mb-2">
                {gameWon ? 'Game Complete!' : 'Level Complete!'}
              </h2>
              <p className="text-white/90 mb-4">
                Completed in {moves} moves!
              </p>
              {!gameWon ? (
                <button
                  onClick={nextLevel}
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-100 transition"
                >
                  Next Level
                </button>
              ) : (
                <button
                  onClick={() => {
                    setCurrentLevel(0);
                    setGameWon(false);
                  }}
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-100 transition"
                >
                  Play Again
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeTravellersDilemma;
