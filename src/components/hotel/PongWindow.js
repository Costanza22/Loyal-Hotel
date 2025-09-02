import React, { useState, useEffect, useRef, useCallback } from 'react';
import soundManager from '../../utils/sounds';

const PongWindow = () => {
  const canvasRef = useRef(null);
  const gameLoopRef = useRef(null);
  const [gameState, setGameState] = useState('ready'); // ready, playing, paused, gameOver
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const [gameSpeed, setGameSpeed] = useState(1);

  // Game objects
  const [ball, setBall] = useState({
    x: 300,
    y: 200,
    dx: 4,
    dy: 4,
    radius: 8
  });

  const [playerPaddle, setPlayerPaddle] = useState({
    x: 20,
    y: 150,
    width: 15,
    height: 80,
    speed: 5
  });

  const [computerPaddle, setComputerPaddle] = useState({
    x: 565,
    y: 150,
    width: 15,
    height: 80,
    speed: 3
  });

  const canvasWidth = 600;
  const canvasHeight = 400;

  const resetBall = () => {
    setBall({
      x: canvasWidth / 2,
      y: canvasHeight / 2,
      dx: (Math.random() > 0.5 ? 1 : -1) * 4 * gameSpeed,
      dy: (Math.random() - 0.5) * 4 * gameSpeed,
      radius: 8
    });
  };

  const startGame = () => {
    setGameState('playing');
    resetBall();
    setScore({ player: 0, computer: 0 });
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
    setScore({ player: 0, computer: 0 });
    resetBall();
    soundManager.playClick();
  };

  const updateGame = useCallback(() => {
    if (gameState !== 'playing') return;

    setBall(prevBall => {
      let newBall = { ...prevBall };
      
      // Move ball
      newBall.x += newBall.dx;
      newBall.y += newBall.dy;

      // Ball collision with top/bottom walls
      if (newBall.y - newBall.radius <= 0 || newBall.y + newBall.radius >= canvasHeight) {
        newBall.dy = -newBall.dy;
        soundManager.playClick();
      }

      // Ball collision with paddles
      const ballLeft = newBall.x - newBall.radius;
      const ballRight = newBall.x + newBall.radius;
      const ballTop = newBall.y - newBall.radius;
      const ballBottom = newBall.y + newBall.radius;

      // Player paddle collision
      if (ballLeft <= playerPaddle.x + playerPaddle.width &&
          ballRight >= playerPaddle.x &&
          ballTop <= playerPaddle.y + playerPaddle.height &&
          ballBottom >= playerPaddle.y) {
        newBall.dx = Math.abs(newBall.dx);
        newBall.dy += (newBall.y - (playerPaddle.y + playerPaddle.height / 2)) * 0.1;
        soundManager.playSuccess();
      }

      // Computer paddle collision
      if (ballLeft <= computerPaddle.x + computerPaddle.width &&
          ballRight >= computerPaddle.x &&
          ballTop <= computerPaddle.y + computerPaddle.height &&
          ballBottom >= computerPaddle.y) {
        newBall.dx = -Math.abs(newBall.dx);
        newBall.dy += (newBall.y - (computerPaddle.y + computerPaddle.height / 2)) * 0.1;
        soundManager.playSuccess();
      }

      // Score points
      if (newBall.x < 0) {
        setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
        resetBall();
        soundManager.playError();
        return { ...newBall, x: canvasWidth / 2, y: canvasHeight / 2 };
      }
      if (newBall.x > canvasWidth) {
        setScore(prev => ({ ...prev, player: prev.player + 1 }));
        resetBall();
        soundManager.playSuccess();
        return { ...newBall, x: canvasWidth / 2, y: canvasHeight / 2 };
      }

      return newBall;
    });

    // Update computer paddle AI
    setComputerPaddle(prevPaddle => {
      const paddleCenter = prevPaddle.y + prevPaddle.height / 2;
      const ballY = ball.y;
      
      let newY = prevPaddle.y;
      if (paddleCenter < ballY - 10) {
        newY = Math.min(prevPaddle.y + prevPaddle.speed, canvasHeight - prevPaddle.height);
      } else if (paddleCenter > ballY + 10) {
        newY = Math.max(prevPaddle.y - prevPaddle.speed, 0);
      }
      
      return { ...prevPaddle, y: newY };
    });
  }, [gameState, playerPaddle, computerPaddle, ball.y, gameSpeed]);

  const handleKeyPress = useCallback((e) => {
    if (gameState !== 'playing') return;

    const key = e.key.toLowerCase();
    setPlayerPaddle(prevPaddle => {
      let newY = prevPaddle.y;
      
      if (key === 'w' || key === 'arrowup') {
        newY = Math.max(prevPaddle.y - prevPaddle.speed, 0);
      } else if (key === 's' || key === 'arrowdown') {
        newY = Math.min(prevPaddle.y + prevPaddle.speed, canvasHeight - prevPaddle.height);
      }
      
      return { ...prevPaddle, y: newY };
    });
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = setInterval(updateGame, 16); // ~60 FPS
    } else {
      clearInterval(gameLoopRef.current);
    }

    return () => clearInterval(gameLoopRef.current);
  }, [gameState, updateGame]);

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
    
    // Draw center line
    ctx.setLineDash([10, 10]);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvasWidth / 2, 0);
    ctx.lineTo(canvasWidth / 2, canvasHeight);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw ball
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw paddles
    ctx.fillStyle = '#fff';
    ctx.fillRect(playerPaddle.x, playerPaddle.y, playerPaddle.width, playerPaddle.height);
    ctx.fillRect(computerPaddle.x, computerPaddle.y, computerPaddle.width, computerPaddle.height);
    
    // Draw score
    ctx.fillStyle = '#fff';
    ctx.font = '32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(score.player.toString(), canvasWidth / 4, 50);
    ctx.fillText(score.computer.toString(), 3 * canvasWidth / 4, 50);
    
    // Draw game state messages
    if (gameState === 'ready') {
      ctx.fillStyle = '#fff';
      ctx.font = '24px Arial';
      ctx.fillText('Pressione ESPAÇO para começar', canvasWidth / 2, canvasHeight / 2);
    } else if (gameState === 'paused') {
      ctx.fillStyle = '#fff';
      ctx.font = '24px Arial';
      ctx.fillText('PAUSADO - Pressione P para continuar', canvasWidth / 2, canvasHeight / 2);
    }
  }, [ball, playerPaddle, computerPaddle, score, gameState]);

  useEffect(() => {
    draw();
  }, [draw]);

  const handleKeyDown = (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (gameState === 'ready') {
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
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🏓 Pong</h3>
      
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
            Velocidade: {gameSpeed}x
          </span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button 
              className="button" 
              onClick={() => setGameSpeed(Math.max(0.5, gameSpeed - 0.5))}
              style={{ fontSize: '10px', padding: '2px 6px' }}
            >
              -
            </button>
            <button 
              className="button" 
              onClick={() => setGameSpeed(Math.min(3, gameSpeed + 0.5))}
              style={{ fontSize: '10px', padding: '2px 6px' }}
            >
              +
            </button>
          </div>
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
          <strong>Jogador (Esquerda):</strong> W/S ou ↑/↓ para mover<br />
          <strong>Computador (Direita):</strong> IA automática<br />
          <strong>ESPAÇO:</strong> Iniciar jogo | <strong>P:</strong> Pausar | <strong>R:</strong> Reset<br />
          <strong>Objetivo:</strong> Fazer a bola passar pela raquete do oponente
        </div>
      </div>

      <div className="status-bar">
        <span>Pong - {gameState === 'playing' ? 'Jogando' : gameState === 'paused' ? 'Pausado' : 'Pronto'}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default PongWindow;
