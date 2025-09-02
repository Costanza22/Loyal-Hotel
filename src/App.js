import React, { useState } from 'react';
import './App.css';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import NotificationSystem from './components/NotificationSystem';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { ChatProvider } from './contexts/ChatContext';

function App() {
  const [windows, setWindows] = useState([]);
  const [nextWindowId, setNextWindowId] = useState(1);

  const openWindow = (type, title, props = {}) => {
    const newWindow = {
      id: nextWindowId,
      type,
      title,
      x: 50 + (nextWindowId * 30),
      y: 50 + (nextWindowId * 30),
      width: 600,
      height: 400,
      minimized: false,
      maximized: false,
      ...props
    };
    
    setWindows(prev => [...prev, newWindow]);
    setNextWindowId(prev => prev + 1);
  };

  const closeWindow = (id) => {
    setWindows(prev => prev.filter(w => w.id !== id));
  };

  const updateWindow = (id, updates) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, ...updates } : w
    ));
  };

  const bringToFront = (id) => {
    setWindows(prev => {
      const window = prev.find(w => w.id === id);
      if (!window) return prev;
      
      const otherWindows = prev.filter(w => w.id !== id);
      return [...otherWindows, window];
    });
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <ChatProvider>
          <div className="App">
            <Desktop 
              windows={windows}
              onOpenWindow={openWindow}
              onCloseWindow={closeWindow}
              onUpdateWindow={updateWindow}
              onBringToFront={bringToFront}
            />
            <Taskbar 
              windows={windows}
              onOpenWindow={openWindow}
              onBringToFront={bringToFront}
              onUpdateWindow={updateWindow}
            />
            <NotificationSystem />
          </div>
        </ChatProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
