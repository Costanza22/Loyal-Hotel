import React, { useState, useEffect, useCallback } from 'react';
import soundManager from '../../utils/sounds';

const SolitaireWindow = () => {
  const [gameState, setGameState] = useState('ready');
  const [deck, setDeck] = useState([]);
  const [foundations, setFoundations] = useState([[], [], [], []]); // Hearts, Diamonds, Clubs, Spades
  const [tableau, setTableau] = useState([[], [], [], [], [], [], []]);
  const [waste, setWaste] = useState([]);
  const [stock, setStock] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);

  const suits = ['♥', '♦', '♣', '♠'];
  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const colors = { '♥': 'red', '♦': 'red', '♣': 'black', '♠': 'black' };

  const createDeck = () => {
    const newDeck = [];
    suits.forEach(suit => {
      ranks.forEach(rank => {
        newDeck.push({ suit, rank, color: colors[suit], id: `${suit}-${rank}` });
      });
    });
    return shuffleDeck(newDeck);
  };

  const shuffleDeck = (deck) => {
    const shuffled = [...deck];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const initializeGame = useCallback(() => {
    const newDeck = createDeck();
    const newTableau = [[], [], [], [], [], [], []];
    const newFoundations = [[], [], [], []];
    
    // Deal cards to tableau
    let cardIndex = 0;
    for (let col = 0; col < 7; col++) {
      for (let row = 0; row <= col; row++) {
        const card = newDeck[cardIndex++];
        if (row === col) {
          card.faceUp = true;
        }
        newTableau[col].push(card);
      }
    }
    
    // Remaining cards go to stock
    const newStock = newDeck.slice(cardIndex);
    
    setTableau(newTableau);
    setFoundations(newFoundations);
    setStock(newStock);
    setWaste([]);
    setSelectedCard(null);
    setScore(0);
    setTime(0);
    setGameState('playing');
  }, []);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    let interval = null;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTime(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  const canPlaceOnFoundation = (card, foundationIndex) => {
    const foundation = foundations[foundationIndex];
    if (foundation.length === 0) {
      return card.rank === 'A';
    }
    const topCard = foundation[foundation.length - 1];
    return card.suit === topCard.suit && 
           ranks.indexOf(card.rank) === ranks.indexOf(topCard.rank) + 1;
  };

  const canPlaceOnTableau = (card, tableauIndex) => {
    const column = tableau[tableauIndex];
    if (column.length === 0) {
      return card.rank === 'K';
    }
    const topCard = column[column.length - 1];
    return card.color !== topCard.color && 
           ranks.indexOf(card.rank) === ranks.indexOf(topCard.rank) - 1;
  };

  const handleCardClick = (card, source, index) => {
    soundManager.playClick();
    
    if (selectedCard) {
      // Try to place the selected card
      if (source === 'foundation' && canPlaceOnFoundation(selectedCard.card, index)) {
        moveCard(selectedCard, { type: 'foundation', index });
        setSelectedCard(null);
        return;
      }
      if (source === 'tableau' && canPlaceOnTableau(selectedCard.card, index)) {
        moveCard(selectedCard, { type: 'tableau', index });
        setSelectedCard(null);
        return;
      }
    }
    
    // Select the card
    if (card.faceUp) {
      setSelectedCard({ card, source, index });
    }
  };

  const moveCard = (from, to) => {
    // Implementation would be complex, simplified for demo
    setScore(prev => prev + 10);
    soundManager.playSuccess();
  };

  const drawFromStock = () => {
    if (stock.length === 0) {
      // Reset stock from waste
      setStock([...waste.reverse()]);
      setWaste([]);
    } else {
      const drawnCard = stock[stock.length - 1];
      drawnCard.faceUp = true;
      setWaste(prev => [...prev, drawnCard]);
      setStock(prev => prev.slice(0, -1));
    }
    soundManager.playClick();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderCard = (card, isSelected = false) => {
    if (!card) return null;
    
    return (
      <div
        className={`card ${isSelected ? 'selected' : ''}`}
        style={{
          width: '60px',
          height: '84px',
          background: card.faceUp ? 'white' : '#0066cc',
          border: '1px solid #333',
          borderRadius: '4px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '4px',
          fontSize: '12px',
          cursor: 'pointer',
          marginBottom: '-60px',
          position: 'relative',
          zIndex: 1
        }}
      >
        {card.faceUp ? (
          <>
            <div style={{ 
              color: card.color, 
              fontWeight: 'bold',
              fontSize: '14px'
            }}>
              {card.rank}
            </div>
            <div style={{ 
              color: card.color, 
              fontSize: '20px',
              textAlign: 'center'
            }}>
              {card.suit}
            </div>
            <div style={{ 
              color: card.color, 
              fontWeight: 'bold',
              fontSize: '14px',
              transform: 'rotate(180deg)'
            }}>
              {card.rank}
            </div>
          </>
        ) : (
          <div style={{ 
            color: 'white',
            fontSize: '10px',
            textAlign: 'center',
            marginTop: '30px'
          }}>
            ♠♥♦♣
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🃏 Solitário</h3>
      
      {/* Game Info */}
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
            Tempo: {formatTime(time)}
          </span>
        </div>
        <button className="button" onClick={initializeGame}>
          🎮 Novo Jogo
        </button>
      </div>

      {/* Game Board */}
      <div style={{ 
        background: '#008000', 
        border: '2px outset #c0c0c0', 
        padding: '16px',
        borderRadius: '4px',
        minHeight: '500px'
      }}>
        {/* Top Row - Stock, Waste, Foundations */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          marginBottom: '20px'
        }}>
          {/* Stock and Waste */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <div 
              className="card-slot"
              onClick={drawFromStock}
              style={{
                width: '60px',
                height: '84px',
                border: '2px dashed #666',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                background: 'rgba(255,255,255,0.1)'
              }}
            >
              {stock.length > 0 ? (
                <div style={{ fontSize: '12px', color: 'white' }}>
                  {stock.length}
                </div>
              ) : (
                <div style={{ fontSize: '20px' }}>🔄</div>
              )}
            </div>
            
            <div className="card-slot" style={{
              width: '60px',
              height: '84px',
              border: '2px dashed #666',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.1)'
            }}>
              {waste.length > 0 && renderCard(waste[waste.length - 1])}
            </div>
          </div>

          {/* Foundations */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {foundations.map((foundation, index) => (
              <div
                key={index}
                className="card-slot"
                onClick={() => handleCardClick(null, 'foundation', index)}
                style={{
                  width: '60px',
                  height: '84px',
                  border: '2px dashed #666',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  background: 'rgba(255,255,255,0.1)'
                }}
              >
                {foundation.length > 0 ? (
                  renderCard(foundation[foundation.length - 1])
                ) : (
                  <div style={{ fontSize: '20px', color: 'white' }}>
                    {suits[index]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tableau */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {tableau.map((column, colIndex) => (
            <div
              key={colIndex}
              className="tableau-column"
              style={{
                width: '60px',
                minHeight: '200px',
                border: '2px dashed #666',
                borderRadius: '4px',
                padding: '4px',
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}
            >
              {column.map((card, cardIndex) => (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card, 'tableau', colIndex)}
                  style={{ zIndex: cardIndex + 1 }}
                >
                  {renderCard(card, selectedCard?.card?.id === card.id)}
                </div>
              ))}
            </div>
          ))}
        </div>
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
          🎯 Objetivo: Organizar todas as cartas por naipe de Ás ao Rei
        </div>
        <div style={{ fontSize: '10px', color: '#666' }}>
          <strong>Como jogar:</strong><br />
          • Clique no estoque para virar cartas<br />
          • Arraste cartas para as fundações (por naipe) ou tableau (alternando cores)<br />
          • Cartas do tableau devem ser organizadas em ordem decrescente<br />
          • Vire as cartas viradas para baixo quando possível
        </div>
      </div>

      <div className="status-bar">
        <span>Solitário - {gameState === 'playing' ? 'Jogando' : 'Pronto'}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default SolitaireWindow;
