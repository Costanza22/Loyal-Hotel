import React from 'react';
import WindowNew from './WindowNew';
import ReservasWindow from './hotel/ReservasWindow';
import HospedesWindow from './hotel/HospedesWindow';
import QuartosWindow from './hotel/QuartosWindow';
import RelatoriosWindow from './hotel/RelatoriosWindow';
import DashboardWindow from './hotel/DashboardWindow';
import CheckinWindow from './hotel/CheckinWindow';
import BuscaWindow from './hotel/BuscaWindow';
import CalendarioWindow from './hotel/CalendarioWindow';
import PagamentosWindow from './hotel/PagamentosWindow';
import CalculadoraWindow from './hotel/CalculadoraWindow';
import BlocoNotasWindow from './hotel/BlocoNotasWindow';
import CampoMinadoWindow from './hotel/CampoMinadoWindow';
import SolitaireWindow from './hotel/SolitaireWindow';
import PongWindow from './hotel/PongWindow';
import SnakeWindow from './hotel/SnakeWindow';
import RestauranteWindow from './hotel/RestauranteWindow';
import ConfiguracoesWindow from './hotel/ConfiguracoesWindow';
import SpaWellnessWindow from './hotel/SpaWellnessWindow';
import EventosConferenciasWindow from './hotel/EventosConferenciasWindow';
import LavanderiaWindow from './hotel/LavanderiaWindow';
import ManutencaoWindow from './hotel/ManutencaoWindow';
import MarketingWindow from './hotel/MarketingWindow';
import LoginWindow from './hotel/LoginWindow';
import PerfilHospedeWindow from './hotel/PerfilHospedeWindow';
import ChatWindow from './hotel/ChatWindow';
import MusicPlayerWindow from './hotel/MusicPlayerWindow';
import MobileAppWindow from './hotel/MobileAppWindow';
import LoyaltySystemWindow from './hotel/LoyaltySystemWindow';
import soundManager from '../utils/sounds';

const Desktop = ({ windows, onOpenWindow, onCloseWindow, onUpdateWindow, onBringToFront }) => {
  const desktopIcons = [
    { name: 'Dashboard', type: 'dashboard', icon: '📊' },
    { name: 'Check-in/out', type: 'checkin', icon: '🏨' },
    { name: 'Reservas', type: 'reservas', icon: '📅' },
    { name: 'Hóspedes', type: 'hospedes', icon: '👥' },
    { name: 'Quartos', type: 'quartos', icon: '🏠' },
    { name: 'Login Hóspede', type: 'login', icon: '🔐' },
    { name: 'Meu Perfil', type: 'perfil-hospede', icon: '👤' },
    { name: 'Chat & Suporte', type: 'chat', icon: '💬' },
    { name: 'Player de Música', type: 'music-player', icon: '🎵' },
    { name: 'App Mobile', type: 'mobile-app', icon: '📱' },
    { name: 'Fidelidade', type: 'loyalty', icon: '🎯' },
    { name: 'Pagamentos', type: 'pagamentos', icon: '💰' },
    { name: 'Calendário', type: 'calendario', icon: '📆' },
    { name: 'Busca', type: 'busca', icon: '🔍' },
    { name: 'Calculadora', type: 'calculadora', icon: '🧮' },
    { name: 'Bloco de Notas', type: 'bloco-notas', icon: '📝' },
    { name: 'Campo Minado', type: 'campo-minado', icon: '💣' },
    { name: 'Solitário', type: 'solitaire', icon: '🃏' },
    { name: 'Pong', type: 'pong', icon: '🏓' },
    { name: 'Snake', type: 'snake', icon: '🐍' },
    { name: 'Restaurante', type: 'restaurante', icon: '🍽️' },
    { name: 'Configurações', type: 'configuracoes', icon: '⚙️' },
    { name: 'Spa & Wellness', type: 'spa-wellness', icon: '🧘‍♀️' },
    { name: 'Eventos', type: 'eventos-conferencias', icon: '🎪' },
    { name: 'Lavanderia', type: 'lavanderia', icon: '🧺' },
    { name: 'Manutenção', type: 'manutencao', icon: '🔧' },
    { name: 'Marketing', type: 'marketing', icon: '📢' },
    { name: 'Relatórios', type: 'relatorios', icon: '📈' }
  ];

  const renderWindowContent = (window) => {
    switch (window.type) {
      case 'dashboard':
        return <DashboardWindow />;
      case 'checkin':
        return <CheckinWindow />;
      case 'reservas':
        return <ReservasWindow />;
      case 'hospedes':
        return <HospedesWindow />;
      case 'quartos':
        return <QuartosWindow />;
      case 'login':
        return <LoginWindow />;
      case 'perfil-hospede':
        return <PerfilHospedeWindow />;
      case 'chat':
        return <ChatWindow />;
      case 'music-player':
        return <MusicPlayerWindow />;
      case 'mobile-app':
        return <MobileAppWindow />;
      case 'loyalty':
        return <LoyaltySystemWindow />;
      case 'pagamentos':
        return <PagamentosWindow />;
      case 'calendario':
        return <CalendarioWindow />;
      case 'busca':
        return <BuscaWindow />;
      case 'calculadora':
        return <CalculadoraWindow />;
      case 'bloco-notas':
        return <BlocoNotasWindow />;
      case 'campo-minado':
        return <CampoMinadoWindow />;
      case 'solitaire':
        return <SolitaireWindow />;
      case 'pong':
        return <PongWindow />;
      case 'snake':
        return <SnakeWindow />;
      case 'restaurante':
        return <RestauranteWindow />;
      case 'configuracoes':
        return <ConfiguracoesWindow />;
      case 'spa-wellness':
        return <SpaWellnessWindow />;
      case 'eventos-conferencias':
        return <EventosConferenciasWindow />;
      case 'lavanderia':
        return <LavanderiaWindow />;
      case 'manutencao':
        return <ManutencaoWindow />;
      case 'marketing':
        return <MarketingWindow />;
      case 'relatorios':
        return <RelatoriosWindow />;
      default:
        return <div>Janela não encontrada</div>;
    }
  };

  return (
    <div className="desktop">
      {/* Desktop Icons */}
      <div className="desktop-icons">
        {desktopIcons.map((icon, index) => (
          <div
            key={index}
            className="desktop-icon"
            onDoubleClick={() => {
              soundManager.playWindowOpen();
              onOpenWindow(icon.type, icon.name);
            }}
          >
            <div style={{ fontSize: '32px' }}>{icon.icon}</div>
            <span>{icon.name}</span>
          </div>
        ))}
      </div>

      {/* Windows */}
              {windows.map((window) => (
          <WindowNew
            key={window.id}
            window={window}
            onClose={() => onCloseWindow(window.id)}
            onUpdate={(updates) => onUpdateWindow(window.id, updates)}
            onBringToFront={() => onBringToFront(window.id)}
          >
            {renderWindowContent(window)}
          </WindowNew>
        ))}
    </div>
  );
};

export default Desktop;
