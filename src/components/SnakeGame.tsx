import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

export const SnakeGame: React.FC<{ 
  onScoreUpdate: (score: number) => void;
  onHighScoreUpdate: (score: number) => void;
}> = ({ onScoreUpdate, onHighScoreUpdate }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  useEffect(() => {
    onScoreUpdate(score);
  }, [score, onScoreUpdate]);

  useEffect(() => {
    onHighScoreUpdate(highScore);
  }, [highScore, onHighScoreUpdate]);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setFood(generateFood());
  };

  const moveSnake = useCallback(() => {
    if (isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const loop = (time: number) => {
      if (!lastUpdateRef.current) lastUpdateRef.current = time;
      const delta = time - lastUpdateRef.current;
      const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 5);

      if (delta > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, score]);

  return (
    <div id="snake-game-container" className="flex flex-col items-center gap-6">
      <div 
        id="snake-game-board"
        className="relative bg-black border-4 border-panel outline-2 outline-accent-primary shadow-[0_0_40px_rgba(0,255,170,0.15)] overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
        }}
      >
        {/* Grid Background */}
        <div id="grid-background" className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: `linear-gradient(to right, #00ffaa 1px, transparent 1px), linear-gradient(to bottom, #00ffaa 1px, transparent 1px)`,
               backgroundSize: '20px 20px' 
             }} 
        />
        
        {/* Snake Body */}
        {snake.map((segment, i) => (
          <div
            key={i}
            id={`snake-segment-${i}`}
            className="absolute"
            style={{
              width: 18,
              height: 18,
              left: segment.x * 20 + 1,
              top: segment.y * 20 + 1,
              backgroundColor: 'var(--color-accent-primary)',
              boxShadow: '0 0 10px var(--color-accent-primary)',
              zIndex: i === 0 ? 10 : 1,
              transition: 'all 0.1s linear',
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          id="snake-food"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute rounded-full"
          style={{
            width: 14,
            height: 14,
            left: food.x * 20 + 3,
            top: food.y * 20 + 3,
            backgroundColor: 'var(--color-accent-secondary)',
            boxShadow: '0 0 15px var(--color-accent-secondary)',
          }}
        />

        <AnimatePresence>
          {isGameOver && (
            <motion.div
              id="game-over-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-bg/90 flex flex-col items-center justify-center z-20 backdrop-blur-md"
            >
              <h2 id="game-over-title" className="text-3xl font-bold text-accent-secondary mb-2 tracking-widest">NEURAL_DECAY</h2>
              <p id="game-over-status" className="text-text-main/50 mb-8 font-mono text-sm uppercase">Connection Terminated</p>
              
              <button
                id="retry-button"
                onClick={resetGame}
                className="flex items-center gap-2 px-8 py-3 border border-accent-tertiary text-accent-tertiary hover:bg-accent-tertiary hover:text-black font-bold transition-all uppercase text-xs tracking-widest"
              >
                <RefreshCw size={14} />
                REBOOT_SYNC
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Internal Score for reference if needed, but we rely on App's display if possible */}
      <div id="snake-stats-footer" className="flex gap-10 mt-4 font-mono text-[10px] text-white/30 tracking-[0.2em]">
        <div id="stat-current-score" className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-accent-primary" />
          SCORE: {score.toString().padStart(6, '0')}
        </div>
        <div id="stat-high-score" className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-accent-secondary" />
          HIGH: {highScore.toString().padStart(6, '0')}
        </div>
      </div>
    </div>
  );
};
