import React, { useState, useRef, useEffect, useCallback } from 'react';
import soundManager from '../utils/sounds';

const Window = ({ window, onClose, onUpdate, onBringToFront, children }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const windowRef = useRef(null);
  const headerRef = useRef(null);

  const handleMouseDown = (e) => {
    // Only allow dragging from the window header, not from controls
    if (e.target.closest('.window-controls')) return;
    
    console.log('Mouse down on window header - starting drag');
    e.preventDefault();
    e.stopPropagation();
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - window.x,
      y: e.clientY - window.y
    });
    
    onBringToFront();
  };

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      console.log('Dragging window...');
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;
      
      // Keep window within bounds
      const maxX = window.innerWidth - window.width;
      const maxY = window.innerHeight - 30 - window.height; // 30px for taskbar
      
      onUpdate({
        x: Math.max(0, Math.min(newX, maxX)),
        y: Math.max(0, Math.min(newY, maxY))
      });
    }
    
    if (isResizing) {
      const newWidth = Math.max(300, resizeStart.width + (e.clientX - resizeStart.x));
      const newHeight = Math.max(200, resizeStart.height + (e.clientY - resizeStart.y));
      
      onUpdate({
        width: newWidth,
        height: newHeight
      });
    }
  }, [isDragging, isResizing, dragStart, resizeStart, window.width, window.height, onUpdate, window.innerWidth, window.innerHeight]);

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  const handleResizeMouseDown = (e) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: window.width,
      height: window.height
    });
  };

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

  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, handleMouseMove]);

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
        ref={headerRef}
        className="window-header" 
        onMouseDown={handleMouseDown}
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
      <div
        className="resize-handle"
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '16px',
          height: '16px',
          cursor: 'nw-resize',
          background: 'transparent'
        }}
        onMouseDown={handleResizeMouseDown}
      />
    </div>
  );
};

export default Window;
