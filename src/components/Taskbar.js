import React, { useState, useEffect } from 'react';
import soundManager from '../utils/sounds';

const Taskbar = ({ windows, onOpenWindow, onBringToFront, onUpdateWindow }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showStartMenu, setShowStartMenu] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const openStartMenu = () => {
    soundManager.playClick();
    setShowStartMenu(!showStartMenu);
  };

  const closeStartMenu = () => {
    setShowStartMenu(false);
  };

  const handleMenuClick = (action) => {
    soundManager.playClick();
    closeStartMenu();
    
    switch (action) {
      case 'dashboard':
        onOpenWindow('dashboard', 'Dashboard');
        break;
      case 'reservas':
        onOpenWindow('reservas', 'Reservas');
        break;
      case 'hospedes':
        onOpenWindow('hospedes', 'Hóspedes');
        break;
      case 'quartos':
        onOpenWindow('quartos', 'Quartos');
        break;
      case 'pagamentos':
        onOpenWindow('pagamentos', 'Pagamentos');
        break;
      case 'checkin':
        onOpenWindow('checkin', 'Check-in/out');
        break;
      case 'calendario':
        onOpenWindow('calendario', 'Calendário');
        break;
      case 'busca':
        onOpenWindow('busca', 'Busca');
        break;
      case 'calculadora':
        onOpenWindow('calculadora', 'Calculadora');
        break;
      case 'bloco-notas':
        onOpenWindow('bloco-notas', 'Bloco de Notas');
        break;
      case 'campo-minado':
        onOpenWindow('campo-minado', 'Campo Minado');
        break;
      case 'solitaire':
        onOpenWindow('solitaire', 'Solitário');
        break;
      case 'pong':
        onOpenWindow('pong', 'Pong');
        break;
      case 'snake':
        onOpenWindow('snake', 'Snake');
        break;
      case 'restaurante':
        onOpenWindow('restaurante', 'Restaurante');
        break;
      case 'login':
        onOpenWindow('login', 'Login Hóspede');
        break;
      case 'perfil-hospede':
        onOpenWindow('perfil-hospede', 'Meu Perfil');
        break;
      case 'chat':
        onOpenWindow('chat', 'Chat & Suporte');
        break;
      case 'music-player':
        onOpenWindow('music-player', 'Player de Música');
        break;
      case 'mobile-app':
        onOpenWindow('mobile-app', 'App Mobile');
        break;
      case 'loyalty':
        onOpenWindow('loyalty', 'Sistema de Fidelidade');
        break;
      case 'configuracoes':
        onOpenWindow('configuracoes', 'Configurações');
        break;
      case 'spa-wellness':
        onOpenWindow('spa-wellness', 'Spa & Wellness');
        break;
      case 'eventos-conferencias':
        onOpenWindow('eventos-conferencias', 'Eventos & Conferências');
        break;
      case 'lavanderia':
        onOpenWindow('lavanderia', 'Lavanderia');
        break;
      case 'manutencao':
        onOpenWindow('manutencao', 'Manutenção');
        break;
      case 'marketing':
        onOpenWindow('marketing', 'Marketing');
        break;
      case 'relatorios':
        onOpenWindow('relatorios', 'Relatórios');
        break;
      case 'sobre':
        alert('Sistema de Hotel v1.0\n\nDesenvolvido com React.js\nInterface Windows 98/XP\n\n© 2024 - Todos os direitos reservados');
        break;
      case 'sair':
        if (window.confirm('Deseja realmente sair do sistema?')) {
          soundManager.playLogout();
          alert('Obrigado por usar o Sistema de Hotel!');
        }
        break;
      default:
        break;
    }
  };

  // Fechar menu ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showStartMenu && !event.target.closest('.start-menu') && !event.target.closest('.start-button')) {
        closeStartMenu();
      }
    };

    if (showStartMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showStartMenu]);

  return (
    <div className="taskbar">
      <button className="start-button" onClick={openStartMenu}>
        <span>🪟</span>
        <span>Iniciar</span>
      </button>
      
      {/* Menu Iniciar */}
      {showStartMenu && (
        <div className="start-menu">
          <div className="start-menu-header">
            <div className="start-menu-title">
              <span>🪟</span>
              <span>Sistema de Hotel</span>
            </div>
          </div>
          
          <div className="start-menu-content">
            {/* Programas */}
            <div className="start-menu-section">
              <div className="start-menu-section-title">📊 Programas</div>
              <div className="start-menu-item" onClick={() => handleMenuClick('dashboard')}>
                <span>📊</span>
                <span>Dashboard</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('reservas')}>
                <span>📅</span>
                <span>Reservas</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('hospedes')}>
                <span>👥</span>
                <span>Hóspedes</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('quartos')}>
                <span>🏠</span>
                <span>Quartos</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('login')}>
                <span>🔐</span>
                <span>Login Hóspede</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('perfil-hospede')}>
                <span>👤</span>
                <span>Meu Perfil</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('chat')}>
                <span>💬</span>
                <span>Chat & Suporte</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('music-player')}>
                <span>🎵</span>
                <span>Player de Música</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('mobile-app')}>
                <span>📱</span>
                <span>App Mobile</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('loyalty')}>
                <span>🎯</span>
                <span>Sistema de Fidelidade</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('pagamentos')}>
                <span>💰</span>
                <span>Pagamentos</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('checkin')}>
                <span>🏨</span>
                <span>Check-in/out</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('calendario')}>
                <span>📆</span>
                <span>Calendário</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('busca')}>
                <span>🔍</span>
                <span>Busca</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('calculadora')}>
                <span>🧮</span>
                <span>Calculadora</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('bloco-notas')}>
                <span>📝</span>
                <span>Bloco de Notas</span>
              </div>
            </div>

            {/* Jogos */}
            <div className="start-menu-section">
              <div className="start-menu-section-title">🎮 Jogos</div>
              <div className="start-menu-item" onClick={() => handleMenuClick('campo-minado')}>
                <span>💣</span>
                <span>Campo Minado</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('solitaire')}>
                <span>🃏</span>
                <span>Solitário</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('pong')}>
                <span>🏓</span>
                <span>Pong</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('snake')}>
                <span>🐍</span>
                <span>Snake</span>
              </div>
            </div>

            {/* Restaurante */}
            <div className="start-menu-section">
              <div className="start-menu-section-title">🍽️ Restaurante</div>
              <div className="start-menu-item" onClick={() => handleMenuClick('restaurante')}>
                <span>🍽️</span>
                <span>Restaurante</span>
              </div>
            </div>

            {/* Serviços Avançados */}
            <div className="start-menu-section">
              <div className="start-menu-section-title">🏨 Serviços Avançados</div>
              <div className="start-menu-item" onClick={() => handleMenuClick('spa-wellness')}>
                <span>🧘‍♀️</span>
                <span>Spa & Wellness</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('eventos-conferencias')}>
                <span>🎪</span>
                <span>Eventos & Conferências</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('lavanderia')}>
                <span>🧺</span>
                <span>Lavanderia</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('manutencao')}>
                <span>🔧</span>
                <span>Manutenção</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('marketing')}>
                <span>📢</span>
                <span>Marketing</span>
              </div>
            </div>

            {/* Relatórios */}
            <div className="start-menu-section">
              <div className="start-menu-section-title">📊 Relatórios</div>
              <div className="start-menu-item" onClick={() => handleMenuClick('relatorios')}>
                <span>📈</span>
                <span>Relatórios</span>
              </div>
            </div>

            {/* Configurações */}
            <div className="start-menu-section">
              <div className="start-menu-section-title">⚙️ Configurações</div>
              <div className="start-menu-item" onClick={() => handleMenuClick('configuracoes')}>
                <span>⚙️</span>
                <span>Configurações</span>
              </div>
              <div className="start-menu-item" onClick={() => handleMenuClick('sobre')}>
                <span>ℹ️</span>
                <span>Sobre o Sistema</span>
              </div>
            </div>

            {/* Sair */}
            <div className="start-menu-section">
              <div className="start-menu-item start-menu-exit" onClick={() => handleMenuClick('sair')}>
                <span>🚪</span>
                <span>Sair do Sistema</span>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Window buttons */}
      {windows
        .filter(window => !window.minimized)
        .map((window) => (
          <button
            key={window.id}
            className="window-taskbar-button"
            onClick={() => onBringToFront(window.id)}
          >
            <span>📄</span>
            <span>{window.title}</span>
          </button>
        ))}
      
      <div className="taskbar-time">
        {formatTime(currentTime)}<br />
        {formatDate(currentTime)}
      </div>
    </div>
  );
};

export default Taskbar;
