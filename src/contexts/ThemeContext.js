import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('windows98');

  const themes = {
    windows95: {
      name: 'Windows 95',
      colors: {
        primary: '#c0c0c0',
        secondary: '#808080',
        background: '#c0c0c0',
        windowBackground: '#c0c0c0',
        windowHeader: '#0a246a',
        text: '#000000',
        textInverse: '#ffffff',
        border: '#808080',
        borderLight: '#ffffff',
        borderDark: '#404040',
        button: '#c0c0c0',
        buttonHover: '#d4d0c8',
        buttonActive: '#a0a0a0',
        input: '#ffffff',
        inputBorder: '#808080',
        taskbar: '#c0c0c0',
        desktop: '#008080',
        startButton: '#c0c0c0',
        startButtonHover: '#d4d0c8'
      },
      fonts: {
        primary: 'MS Sans Serif, sans-serif',
        size: '11px'
      },
      effects: {
        borderRadius: '0px',
        shadow: 'none',
        gradient: 'none'
      }
    },
    windows98: {
      name: 'Windows 98',
      colors: {
        primary: '#c0c0c0',
        secondary: '#808080',
        background: '#c0c0c0',
        windowBackground: '#c0c0c0',
        windowHeader: 'linear-gradient(90deg, #0a246a 0%, #a6caf0 100%)',
        text: '#000000',
        textInverse: '#ffffff',
        border: '#808080',
        borderLight: '#ffffff',
        borderDark: '#404040',
        button: '#c0c0c0',
        buttonHover: '#d4d0c8',
        buttonActive: '#a0a0a0',
        input: '#ffffff',
        inputBorder: '#808080',
        taskbar: '#c0c0c0',
        desktop: '#008080',
        startButton: '#c0c0c0',
        startButtonHover: '#d4d0c8'
      },
      fonts: {
        primary: 'MS Sans Serif, sans-serif',
        size: '11px'
      },
      effects: {
        borderRadius: '2px',
        shadow: 'none',
        gradient: 'linear-gradient(90deg, #0a246a 0%, #a6caf0 100%)'
      }
    },
    windowsxp: {
      name: 'Windows XP',
      colors: {
        primary: '#ece9d8',
        secondary: '#d4d0c8',
        background: '#ece9d8',
        windowBackground: '#ffffff',
        windowHeader: 'linear-gradient(90deg, #0a246a 0%, #a6caf0 100%)',
        text: '#000000',
        textInverse: '#ffffff',
        border: '#d4d0c8',
        borderLight: '#ffffff',
        borderDark: '#a0a0a0',
        button: '#ece9d8',
        buttonHover: '#f5f5f5',
        buttonActive: '#d4d0c8',
        input: '#ffffff',
        inputBorder: '#d4d0c8',
        taskbar: '#ece9d8',
        desktop: '#008080',
        startButton: '#ece9d8',
        startButtonHover: '#f5f5f5'
      },
      fonts: {
        primary: 'Tahoma, sans-serif',
        size: '11px'
      },
      effects: {
        borderRadius: '4px',
        shadow: '0 1px 3px rgba(0,0,0,0.1)',
        gradient: 'linear-gradient(90deg, #0a246a 0%, #a6caf0 100%)'
      }
    },
    windowsvista: {
      name: 'Windows Vista',
      colors: {
        primary: '#f0f0f0',
        secondary: '#e0e0e0',
        background: '#f0f0f0',
        windowBackground: '#ffffff',
        windowHeader: 'linear-gradient(90deg, #4a90e2 0%, #7bb3f0 100%)',
        text: '#000000',
        textInverse: '#ffffff',
        border: '#d0d0d0',
        borderLight: '#ffffff',
        borderDark: '#a0a0a0',
        button: '#f0f0f0',
        buttonHover: '#ffffff',
        buttonActive: '#e0e0e0',
        input: '#ffffff',
        inputBorder: '#d0d0d0',
        taskbar: 'rgba(240, 240, 240, 0.9)',
        desktop: '#008080',
        startButton: '#f0f0f0',
        startButtonHover: '#ffffff'
      },
      fonts: {
        primary: 'Segoe UI, Tahoma, sans-serif',
        size: '12px'
      },
      effects: {
        borderRadius: '6px',
        shadow: '0 2px 8px rgba(0,0,0,0.15)',
        gradient: 'linear-gradient(90deg, #4a90e2 0%, #7bb3f0 100%)',
        glass: 'rgba(255, 255, 255, 0.1)',
        backdrop: 'blur(10px)'
      }
    },
    dark: {
      name: 'Modo Escuro',
      colors: {
        primary: '#2d2d2d',
        secondary: '#404040',
        background: '#1e1e1e',
        windowBackground: '#2d2d2d',
        windowHeader: 'linear-gradient(90deg, #1a1a1a 0%, #404040 100%)',
        text: '#ffffff',
        textInverse: '#000000',
        border: '#404040',
        borderLight: '#606060',
        borderDark: '#202020',
        button: '#404040',
        buttonHover: '#505050',
        buttonActive: '#303030',
        input: '#2d2d2d',
        inputBorder: '#404040',
        taskbar: '#1e1e1e',
        desktop: '#0a0a0a',
        startButton: '#404040',
        startButtonHover: '#505050'
      },
      fonts: {
        primary: 'Segoe UI, Tahoma, sans-serif',
        size: '12px'
      },
      effects: {
        borderRadius: '4px',
        shadow: '0 2px 8px rgba(0,0,0,0.3)',
        gradient: 'linear-gradient(90deg, #1a1a1a 0%, #404040 100%)'
      }
    }
  };

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('hotel-theme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    // Save theme to localStorage
    localStorage.setItem('hotel-theme', currentTheme);
    
    // Apply theme to document
    const theme = themes[currentTheme];
    const root = document.documentElement;
    
    // Set CSS custom properties
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--theme-${key}`, value);
    });
    
    Object.entries(theme.fonts).forEach(([key, value]) => {
      root.style.setProperty(`--theme-font-${key}`, value);
    });
    
    Object.entries(theme.effects).forEach(([key, value]) => {
      root.style.setProperty(`--theme-${key}`, value);
    });
    
    // Apply theme class to body
    document.body.className = `theme-${currentTheme}`;
  }, [currentTheme]);

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  const getCurrentThemeData = () => {
    return themes[currentTheme];
  };

  const value = {
    currentTheme,
    themes,
    changeTheme,
    getCurrentThemeData
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
