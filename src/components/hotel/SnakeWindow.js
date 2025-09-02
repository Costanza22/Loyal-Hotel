import React, { useState, useEffect, useRef, useCallback } from 'react';
import soundManager from '../../utils/sounds';

const SnakeWindow = () => {
  const canvasRef = useRef(null);
  const gameLoopRef = useRef(null);
  const [gameState, setGameState] = useState('ready'); // ready, playing, paused, gameOver
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameSpeed, setGameSpeed] = useState(150); // milliseconds

  const gridSize = 20;
  const canvasWidth = 400;
  const canvasHeight = 400;
  const gridWidth = canvasWidth / gridSize;
  const gridHeight = canvasHeight / gridSize;

  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [direction, setDirection] = useState({ x: 0, y: 0 });
  const [food, setFood] = useState({ x: 15, y: 15 });

  const generateFood = () => {
    const newFood = {
      x: Math.floor(Math.random() * gridWidth),
      y: Math.floor(Math.random() * gridHeight)
    };
    
    // Make sure food doesn't spawn on snake
    const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    if (isOnSnake) {
      return generateFood();
    }
    
    return newFood;
  };

  const startGame = () => {
    setGameState('playing');
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 1, y: 0 });
    setFood(generateFood());
    setScore(0);
    soundManager.playClick();
  };

  const pauseGame = () => {
    if (gameState === 'playing') {
      setGameState('paused');
    } else if (gameState === 'paused') {
      setGameState('playing');
    }
    soundManager.playClick();
  };

  const resetGame = () => {
    setGameState('ready');
    setSnake([{ x: 10, y: 10 }]);
    setDirection({ x: 0, y: 0 });
    setScore(0);
    soundManager.playClick();
  };

  const updateGame = useCallback(() => {
    if (gameState !== 'playing') return;

    setSnake(prevSnake => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };
      
      // Move head
      head.x += direction.x;
      head.y += direction.y;
      
      // Check wall collision
      if (head.x < 0 || head.x >= gridWidth || head.y < 0 || head.y >= gridHeight) {
        setGameState('gameOver');
        if (score > highScore) {
          setHighScore(score);
        }
        soundManager.playError();
        return prevSnake;
      }
      
      // Check self collision
      if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameState('gameOver');
        if (score > highScore) {
          setHighScore(score);
        }
        soundManager.playError();
        return prevSnake;
      }
      
      newSnake.unshift(head);
      
      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore(prev => prev + 10);
        setFood(generateFood());
        soundManager.playSuccess();
      } else {
        newSnake.pop();
      }
      
      return newSnake;
    });
  }, [gameState, direction, food, score, highScore]);

  const handleKeyPress = useCallback((e) => {
    if (gameState !== 'playing') return;

    const key = e.key.toLowerCase();
    setDirection(prevDirection => {
      switch (key) {
        case 'arrowup':
        case 'w':
          if (prevDirection.y === 0) return { x: 0, y: -1 };
          break;
        case 'arrowdown':
        case 's':
          if (prevDirection.y === 0) return { x: 0, y: 1 };
          break;
        case 'arrowleft':
        case 'a':
          if (prevDirection.x === 0) return { x: -1, y: 0 };
          break;
        case 'arrowright':
        case 'd':
          if (prevDirection.x === 0) return { x: 1, y: 0 };
          break;
      }
      return prevDirection;
    });
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = setInterval(updateGame, gameSpeed);
    } else {
      clearInterval(gameLoopRef.current);
    }

    return () => clearInterval(gameLoopRef.current);
  }, [gameState, updateGame, gameSpeed]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    
    // Draw grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridWidth; i++) {
      ctx.beginPath();
      ctx.moveTo(i * gridSize, 0);
      ctx.lineTo(i * gridSize, canvasHeight);
      ctx.stroke();
    }
    for (let i = 0; i <= gridHeight; i++) {
      ctx.beginPath();
      ctx.moveTo(0, i * gridSize);
      ctx.lineTo(canvasWidth, i * gridSize);
      ctx.stroke();
    }
    
    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#0f0' : '#0a0'; // Head is brighter
      ctx.fillRect(
        segment.x * gridSize + 1,
        segment.y * gridSize + 1,
        gridSize - 2,
        gridSize - 2
      );
    });
    
    // Draw food
    ctx.fillStyle = '#f00';
    ctx.fillRect(
      food.x * gridSize + 1,
      food.y * gridSize + 1,
      gridSize - 2,
      gridSize - 2
    );
    
    // Draw game state messages
    ctx.fillStyle = '#fff';
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    
    if (gameState === 'ready') {
      ctx.fillText('Pressione ESPAÇO para começar', canvasWidth / 2, canvasHeight / 2);
    } else if (gameState === 'paused') {
      ctx.fillText('PAUSADO - Pressione P para continuar', canvasWidth / 2, canvasHeight / 2);
    } else if (gameState === 'gameOver') {
      ctx.fillText('GAME OVER!', canvasWidth / 2, canvasHeight / 2 - 20);
      ctx.fillText('Pressione R para reiniciar', canvasWidth / 2, canvasHeight / 2 + 20);
    }
  }, [snake, food, gameState]);

  useEffect(() => {
    draw();
  }, [draw]);

  const handleKeyDown = (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (gameState === 'ready' || gameState === 'gameOver') {
        startGame();
      }
    } else if (e.key.toLowerCase() === 'p') {
      e.preventDefault();
      pauseGame();
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      resetGame();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🐍 Snake</h3>
      
      {/* Game Controls */}
      <div style={{ 
        background: '#c0c0c0', 
        border: '2px inset #c0c0c0', 
        padding: '8px',
        marginBottom: '8px',
        borderRadius: '2px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>
            Pontuação: {score}
          </span>
          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>
            Recorde: {highScore}
          </span>
          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>
            Velocidade: {Math.round(200 - gameSpeed)}%
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="button" onClick={startGame}>
            ▶️ Iniciar
          </button>
          <button className="button" onClick={pauseGame}>
            ⏸️ Pausar
          </button>
          <button className="button" onClick={resetGame}>
            🔄 Reset
          </button>
        </div>
      </div>

      {/* Speed Control */}
      <div style={{ 
        background: '#f0f0f0', 
        border: '2px inset #c0c0c0', 
        padding: '8px',
        marginBottom: '8px',
        borderRadius: '2px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Velocidade:</span>
        <input
          type="range"
          min="50"
          max="300"
          value={gameSpeed}
          onChange={(e) => setGameSpeed(parseInt(e.target.value))}
          style={{ width: '100px' }}
        />
        <span style={{ fontSize: '10px' }}>{Math.round(200 - gameSpeed)}%</span>
      </div>

      {/* Game Canvas */}
      <div style={{ 
        background: '#000', 
        border: '2px outset #c0c0c0', 
        borderRadius: '4px',
        display: 'inline-block'
      }}>
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          style={{ display: 'block' }}
        />
      </div>

      {/* Instructions */}
      <div style={{ 
        marginTop: '12px',
        background: '#f0f0f0', 
        border: '2px inset #c0c0c0', 
        padding: '8px',
        borderRadius: '2px'
      }}>
        <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '4px' }}>
          🎮 Controles do Jogo
        </div>
        <div style={{ fontSize: '10px', color: '#666' }}>
          <strong>Movimento:</strong> WASD ou ↑↓←→<br />
          <strong>ESPAÇO:</strong> Iniciar/Reiniciar | <strong>P:</strong> Pausar | <strong>R:</strong> Reset<br />
          <strong>Objetivo:</strong> Coma a comida vermelha para crescer e ganhar pontos<br />
          <strong>⚠️ Cuidado:</strong> Não bata nas paredes ou no próprio corpo!
        </div>
      </div>

      <div className="status-bar">
        <span>Snake - {gameState === 'playing' ? 'Jogando' : gameState === 'paused' ? 'Pausado' : gameState === 'gameOver' ? 'Game Over' : 'Pronto'}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default SnakeWindow;
