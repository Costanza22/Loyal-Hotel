import React, { useState, useEffect, useCallback } from 'react';
import soundManager from '../../utils/sounds';

const CampoMinadoWindow = () => {
  const [gameState, setGameState] = useState('ready'); // ready, playing, won, lost
  const [board, setBoard] = useState([]);
  const [mines, setMines] = useState([]);
  const [flagged, setFlagged] = useState(new Set());
  const [revealed, setRevealed] = useState(new Set());
  const [time, setTime] = useState(0);
  const [minesLeft, setMinesLeft] = useState(10);
  const [difficulty, setDifficulty] = useState('beginner'); // beginner, intermediate, expert

  const difficulties = {
    beginner: { rows: 9, cols: 9, mines: 10 },
    intermediate: { rows: 16, cols: 16, mines: 40 },
    expert: { rows: 16, cols: 30, mines: 99 }
  };

  const initializeBoard = useCallback(() => {
    const { rows, cols, mines: mineCount } = difficulties[difficulty];
    const newBoard = Array(rows).fill().map(() => Array(cols).fill(0));
    const newMines = new Set();
    
    // Place mines randomly
    while (newMines.size < mineCount) {
      const row = Math.floor(Math.random() * rows);
      const col = Math.floor(Math.random() * cols);
      newMines.add(`${row}-${col}`);
    }
    
    // Calculate numbers for each cell
    newMines.forEach(mine => {
      const [row, col] = mine.split('-').map(Number);
      newBoard[row][col] = -1; // -1 represents mine
      
      // Increment adjacent cells
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const newRow = row + i;
          const newCol = col + j;
          if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols && newBoard[newRow][newCol] !== -1) {
            newBoard[newRow][newCol]++;
          }
        }
      }
    });
    
    setBoard(newBoard);
    setMines(newMines);
    setFlagged(new Set());
    setRevealed(new Set());
    setMinesLeft(mineCount);
    setTime(0);
    setGameState('ready');
  }, [difficulty]);

  useEffect(() => {
    initializeBoard();
  }, [initializeBoard]);

  useEffect(() => {
    let interval = null;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTime(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  const revealCell = (row, col) => {
    if (gameState === 'won' || gameState === 'lost') return;
    if (flagged.has(`${row}-${col}`)) return;
    if (revealed.has(`${row}-${col}`)) return;

    if (gameState === 'ready') {
      setGameState('playing');
    }

    const newRevealed = new Set(revealed);
    const { rows, cols } = difficulties[difficulty];

    const revealRecursive = (r, c) => {
      if (r < 0 || r >= rows || c < 0 || c >= cols) return;
      if (newRevealed.has(`${r}-${c}`)) return;
      if (flagged.has(`${r}-${c}`)) return;

      newRevealed.add(`${r}-${c}`);

      if (board[r][c] === 0) {
        // Reveal adjacent cells if current cell is empty
        for (let i = -1; i <= 1; i++) {
          for (let j = -1; j <= 1; j++) {
            revealRecursive(r + i, c + j);
          }
        }
      }
    };

    revealRecursive(row, col);
    setRevealed(newRevealed);

    // Check for mine hit
    if (mines.has(`${row}-${col}`)) {
      setGameState('lost');
      soundManager.playError();
      // Reveal all mines
      const allMines = new Set(mines);
      setRevealed(prev => new Set([...prev, ...allMines]));
    } else {
      soundManager.playClick();
      // Check for win condition
      const totalCells = rows * cols;
      if (newRevealed.size === totalCells - mines.size) {
        setGameState('won');
        soundManager.playSuccess();
      }
    }
  };

  const toggleFlag = (row, col) => {
    if (gameState === 'won' || gameState === 'lost') return;
    if (revealed.has(`${row}-${col}`)) return;

    const newFlagged = new Set(flagged);
    const cellKey = `${row}-${col}`;
    
    if (newFlagged.has(cellKey)) {
      newFlagged.delete(cellKey);
      setMinesLeft(prev => prev + 1);
    } else {
      newFlagged.add(cellKey);
      setMinesLeft(prev => prev - 1);
    }
    
    setFlagged(newFlagged);
    soundManager.playClick();
  };

  const getCellDisplay = (row, col) => {
    const cellKey = `${row}-${col}`;
    
    if (flagged.has(cellKey)) {
      return '🚩';
    }
    
    if (!revealed.has(cellKey)) {
      return '';
    }
    
    if (mines.has(cellKey)) {
      return '💣';
    }
    
    const value = board[row][col];
    if (value === 0) return '';
    
    const colors = ['', '🔵', '🟢', '🔴', '🟣', '🟤', '🟡', '⚫', '⚪'];
    return colors[value] || value;
  };

  const getCellClass = (row, col) => {
    const cellKey = `${row}-${col}`;
    let className = 'mine-cell';
    
    if (revealed.has(cellKey)) {
      className += ' revealed';
      if (mines.has(cellKey)) {
        className += ' mine';
      }
    } else if (flagged.has(cellKey)) {
      className += ' flagged';
    }
    
    return className;
  };

  const formatTime = (seconds) => {
    return seconds.toString().padStart(3, '0');
  };

  const getSmiley = () => {
    switch (gameState) {
      case 'won': return '😎';
      case 'lost': return '😵';
      case 'playing': return '😊';
      default: return '🙂';
    }
  };

  const { rows, cols } = difficulties[difficulty];

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>💣 Campo Minado</h3>
      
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
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Dificuldade:</span>
          <select 
            className="input" 
            value={difficulty} 
            onChange={(e) => setDifficulty(e.target.value)}
            style={{ fontSize: '11px', padding: '2px' }}
          >
            <option value="beginner">Iniciante (9x9)</option>
            <option value="intermediate">Intermediário (16x16)</option>
            <option value="expert">Especialista (16x30)</option>
          </select>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ fontSize: '12px', fontWeight: 'bold' }}>
            Minas: {minesLeft}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 'bold' }}>
            Tempo: {formatTime(time)}
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div style={{ 
        background: '#c0c0c0', 
        border: '2px outset #c0c0c0', 
        padding: '8px',
        borderRadius: '2px',
        display: 'inline-block'
      }}>
        {/* Smiley Button */}
        <div style={{ textAlign: 'center', marginBottom: '8px' }}>
          <button 
            className="button"
            onClick={initializeBoard}
            style={{ 
              fontSize: '20px', 
              width: '40px', 
              height: '40px',
              padding: '0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {getSmiley()}
          </button>
        </div>

        {/* Minefield */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: `repeat(${cols}, 20px)`,
          gap: '1px',
          background: '#808080',
          border: '2px inset #c0c0c0',
          padding: '2px'
        }}>
          {Array(rows).fill().map((_, row) =>
            Array(cols).fill().map((_, col) => (
              <button
                key={`${row}-${col}`}
                className={getCellClass(row, col)}
                onClick={() => revealCell(row, col)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  toggleFlag(row, col);
                }}
                style={{
                  width: '20px',
                  height: '20px',
                  border: '1px outset #c0c0c0',
                  background: '#c0c0c0',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  padding: '0'
                }}
              >
                {getCellDisplay(row, col)}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Game Status */}
      <div style={{ 
        marginTop: '12px',
        background: '#f0f0f0', 
        border: '2px inset #c0c0c0', 
        padding: '8px',
        borderRadius: '2px'
      }}>
        <div style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '4px' }}>
          {gameState === 'won' && '🎉 Parabéns! Você ganhou!'}
          {gameState === 'lost' && '💥 Game Over! Você perdeu!'}
          {gameState === 'playing' && '🎮 Jogo em andamento...'}
          {gameState === 'ready' && '👆 Clique em uma célula para começar'}
        </div>
        <div style={{ fontSize: '10px', color: '#666' }}>
          <strong>Como jogar:</strong><br />
          • Clique esquerdo: Revelar célula<br />
          • Clique direito: Marcar/desmarcar bandeira<br />
          • Números indicam quantas minas estão próximas<br />
          • Encontre todas as minas sem explodir!
        </div>
      </div>

      <div className="status-bar">
        <span>Campo Minado - {difficulty}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default CampoMinadoWindow;
