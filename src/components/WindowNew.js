import React, { useState, useRef, useEffect, useCallback } from 'react';
import soundManager from '../utils/sounds';

const WindowNew = ({ window, onClose, onUpdate, onBringToFront, children }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const windowRef = useRef(null);

  const handleHeaderMouseDown = (e) => {
    // Don't drag if clicking on controls
    if (e.target.closest('.window-controls')) return;
    
    e.preventDefault();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - window.x,
      y: e.clientY - window.y
    });
    onBringToFront();
  };

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;
      
      // Keep window within bounds
      const maxX = window.innerWidth - window.width;
      const maxY = window.innerHeight - 30 - window.height;
      
      onUpdate({
        x: Math.max(0, Math.min(newX, maxX)),
        y: Math.max(0, Math.min(newY, maxY))
      });
    }
  }, [isDragging, dragStart, window.width, window.height, onUpdate]);

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
    }
  }, [isDragging]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleMinimize = () => {
    soundManager.playMinimize();
    onUpdate({ minimized: !window.minimized });
  };

  const handleMaximize = () => {
    soundManager.playMaximize();
    if (window.maximized) {
      onUpdate({ 
        maximized: false,
        x: 50,
        y: 50,
        width: 600,
        height: 400
      });
    } else {
      onUpdate({ 
        maximized: true,
        x: 0,
        y: 0,
        width: window.innerWidth,
        height: window.innerHeight - 30
      });
    }
  };

  const handleClose = () => {
    soundManager.playWindowClose();
    onClose();
  };

  if (window.minimized) {
    return null;
  }

  const windowStyle = {
    left: window.x,
    top: window.y,
    width: window.width,
    height: window.height,
    zIndex: 100 + window.id
  };

  return (
    <div
      ref={windowRef}
      className="window"
      style={windowStyle}
    >
      <div 
        className="window-header" 
        onMouseDown={handleHeaderMouseDown}
        style={{ cursor: 'move' }}
      >
        <div className="window-title">
          <span>📄</span>
          <span>{window.title}</span>
        </div>
        <div className="window-controls">
          <button className="window-button" onClick={handleMinimize}>
            _
          </button>
          <button className="window-button" onClick={handleMaximize}>
            □
          </button>
          <button className="window-button" onClick={handleClose}>
            ×
          </button>
        </div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
};

export default WindowNew;
