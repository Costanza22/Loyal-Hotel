import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const MobileAppWindow = () => {
  const { currentUser } = useAuth();
  const [activeScreen, setActiveScreen] = useState('home');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [wifiConnected, setWifiConnected] = useState(true);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Check-in disponível', message: 'Seu quarto está pronto!', time: '10:30', unread: true },
    { id: 2, title: 'Spa agendado', message: 'Massagem às 15:00', time: '09:15', unread: true },
    { id: 3, title: 'Jantar confirmado', message: 'Reserva no restaurante às 19:30', time: '08:45', unread: false }
  ]);

  // Atualizar relógio
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simular consumo de bateria
  useEffect(() => {
    const batteryTimer = setInterval(() => {
      setBatteryLevel(prev => Math.max(20, prev - 0.1));
    }, 30000);
    return () => clearInterval(batteryTimer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('pt-BR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const getBatteryIcon = () => {
    if (batteryLevel > 75) return '🔋';
    if (batteryLevel > 50) return '🔋';
    if (batteryLevel > 25) return '🔋';
    return '🔋';
  };

  const getWifiIcon = () => {
    return wifiConnected ? '📶' : '📵';
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  const renderHomeScreen = () => (
    <div className="mobile-screen home-screen">
      <div className="mobile-header">
        <div className="status-bar">
          <span className="time">{formatTime(currentTime)}</span>
          <div className="status-icons">
            <span>{getWifiIcon()}</span>
            <span>{getBatteryIcon()}</span>
            <span>{batteryLevel.toFixed(0)}%</span>
          </div>
        </div>
        <div className="welcome-section">
          <h2>👋 Olá, {currentUser?.nome || 'Hóspede'}!</h2>
          <p>{formatDate(currentTime)}</p>
        </div>
      </div>

      <div className="quick-actions">
        <h3>⚡ Ações Rápidas</h3>
        <div className="action-grid">
          <button className="action-button" onClick={() => setActiveScreen('checkin')}>
            <span className="action-icon">🏨</span>
            <span>Check-in</span>
          </button>
          <button className="action-button" onClick={() => setActiveScreen('services')}>
            <span className="action-icon">🛎️</span>
            <span>Serviços</span>
          </button>
          <button className="action-button" onClick={() => setActiveScreen('restaurant')}>
            <span className="action-icon">🍽️</span>
            <span>Restaurante</span>
          </button>
          <button className="action-button" onClick={() => setActiveScreen('spa')}>
            <span className="action-icon">🧘</span>
            <span>Spa</span>
          </button>
        </div>
      </div>

      <div className="notifications-preview">
        <div className="section-header">
          <h3>🔔 Notificações</h3>
          {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
        </div>
        <div className="notification-list">
          {notifications.slice(0, 3).map(notification => (
            <div key={notification.id} className={`notification-item ${notification.unread ? 'unread' : ''}`}>
              <div className="notification-content">
                <h4>{notification.title}</h4>
                <p>{notification.message}</p>
              </div>
              <span className="notification-time">{notification.time}</span>
            </div>
          ))}
        </div>
        <button className="view-all-button" onClick={() => setActiveScreen('notifications')}>
          Ver todas as notificações
        </button>
      </div>

      <div className="weather-widget">
        <h3>🌤️ Clima</h3>
        <div className="weather-info">
          <div className="weather-main">
            <span className="weather-icon">☀️</span>
            <span className="weather-temp">28°C</span>
          </div>
          <div className="weather-details">
            <p>Ensolarado</p>
            <p>Sensação: 30°C</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCheckinScreen = () => (
    <div className="mobile-screen">
      <div className="screen-header">
        <button className="back-button" onClick={() => setActiveScreen('home')}>←</button>
        <h2>🏨 Check-in</h2>
      </div>
      
      <div className="checkin-content">
        <div className="room-info">
          <h3>Seu Quarto</h3>
          <div className="room-card">
            <div className="room-number">Suite 301</div>
            <div className="room-type">Suite Deluxe</div>
            <div className="room-status available">✅ Disponível</div>
          </div>
        </div>

        <div className="checkin-actions">
          <button className="primary-button">📱 Check-in Digital</button>
          <button className="secondary-button">🏢 Check-in na Recepção</button>
        </div>

        <div className="room-amenities">
          <h4>🏠 Comodidades do Quarto</h4>
          <ul>
            <li>🛏️ Cama King Size</li>
            <li>🛁 Banheira de Hidromassagem</li>
            <li>📺 Smart TV 55"</li>
            <li>❄️ Ar Condicionado</li>
            <li>📶 Wi-Fi Gratuito</li>
            <li>☕ Máquina de Café</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderServicesScreen = () => (
    <div className="mobile-screen">
      <div className="screen-header">
        <button className="back-button" onClick={() => setActiveScreen('home')}>←</button>
        <h2>🛎️ Serviços</h2>
      </div>
      
      <div className="services-content">
        <div className="service-category">
          <h3>🏠 Quarto</h3>
          <div className="service-list">
            <button className="service-item">
              <span>🧹 Limpeza</span>
              <span>→</span>
            </button>
            <button className="service-item">
              <span>🛏️ Troca de Roupas</span>
              <span>→</span>
            </button>
            <button className="service-item">
              <span>❄️ Manutenção</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="service-category">
          <h3>🍽️ Alimentação</h3>
          <div className="service-list">
            <button className="service-item">
              <span>🍳 Café da Manhã</span>
              <span>→</span>
            </button>
            <button className="service-item">
              <span>🍕 Room Service</span>
              <span>→</span>
            </button>
            <button className="service-item">
              <span>🍷 Bar</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="service-category">
          <h3>🚗 Transporte</h3>
          <div className="service-list">
            <button className="service-item">
              <span>🚕 Táxi</span>
              <span>→</span>
            </button>
            <button className="service-item">
              <span>🚗 Carro</span>
              <span>→</span>
            </button>
            <button className="service-item">
              <span>✈️ Aeroporto</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRestaurantScreen = () => (
    <div className="mobile-screen">
      <div className="screen-header">
        <button className="back-button" onClick={() => setActiveScreen('home')}>←</button>
        <h2>🍽️ Restaurante</h2>
      </div>
      
      <div className="restaurant-content">
        <div className="restaurant-info">
          <h3>🍴 Restaurante do Hotel</h3>
          <div className="restaurant-status">
            <span className="status-indicator open">🟢</span>
            <span>Aberto agora</span>
          </div>
        </div>

        <div className="menu-categories">
          <h4>📋 Categorias</h4>
          <div className="category-list">
            <button className="category-item">
              <span>🥗 Saladas</span>
              <span>→</span>
            </button>
            <button className="category-item">
              <span>🍝 Massas</span>
              <span>→</span>
            </button>
            <button className="category-item">
              <span>🥩 Carnes</span>
              <span>→</span>
            </button>
            <button className="category-item">
              <span>🐟 Frutos do Mar</span>
              <span>→</span>
            </button>
            <button className="category-item">
              <span>🍰 Sobremesas</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="reservation-section">
          <h4>📅 Reservas</h4>
          <button className="primary-button">Fazer Reserva</button>
          <button className="secondary-button">Ver Minhas Reservas</button>
        </div>
      </div>
    </div>
  );

  const renderSpaScreen = () => (
    <div className="mobile-screen">
      <div className="screen-header">
        <button className="back-button" onClick={() => setActiveScreen('home')}>←</button>
        <h2>🧘 Spa & Wellness</h2>
      </div>
      
      <div className="spa-content">
        <div className="spa-info">
          <h3>💆‍♀️ Spa do Hotel</h3>
          <div className="spa-status">
            <span className="status-indicator open">🟢</span>
            <span>Aberto: 8:00 - 22:00</span>
          </div>
        </div>

        <div className="spa-services">
          <h4>🛁 Serviços Disponíveis</h4>
          <div className="service-list">
            <button className="service-item">
              <span>💆‍♀️ Massagem Relaxante</span>
              <span>R$ 150</span>
            </button>
            <button className="service-item">
              <span>🧖‍♀️ Sauna</span>
              <span>R$ 80</span>
            </button>
            <button className="service-item">
              <span>🏊‍♀️ Piscina</span>
              <span>Grátis</span>
            </button>
            <button className="service-item">
              <span>💅 Manicure</span>
              <span>R$ 60</span>
            </button>
          </div>
        </div>

        <div className="booking-section">
          <h4>📅 Agendamentos</h4>
          <button className="primary-button">Agendar Serviço</button>
          <button className="secondary-button">Meus Agendamentos</button>
        </div>
      </div>
    </div>
  );

  const renderNotificationsScreen = () => (
    <div className="mobile-screen">
      <div className="screen-header">
        <button className="back-button" onClick={() => setActiveScreen('home')}>←</button>
        <h2>🔔 Notificações</h2>
      </div>
      
      <div className="notifications-content">
        {notifications.map(notification => (
          <div key={notification.id} className={`notification-card ${notification.unread ? 'unread' : ''}`}>
            <div className="notification-header">
              <h4>{notification.title}</h4>
              <span className="notification-time">{notification.time}</span>
            </div>
            <p>{notification.message}</p>
            {notification.unread && (
              <button 
                className="mark-read-button"
                onClick={() => {
                  setNotifications(prev => 
                    prev.map(n => n.id === notification.id ? {...n, unread: false} : n)
                  );
                }}
              >
                Marcar como lida
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderCurrentScreen = () => {
    switch (activeScreen) {
      case 'home': return renderHomeScreen();
      case 'checkin': return renderCheckinScreen();
      case 'services': return renderServicesScreen();
      case 'restaurant': return renderRestaurantScreen();
      case 'spa': return renderSpaScreen();
      case 'notifications': return renderNotificationsScreen();
      default: return renderHomeScreen();
    }
  };

  if (!currentUser) {
    return (
      <div className="mobile-app-container">
        <div className="login-prompt">
          <h2>📱 Hotel Mobile App</h2>
          <p>🔐 Faça login para acessar o app mobile</p>
          <p>Use o ícone "Login Hóspede" no desktop</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-app-container">
      <div className="mobile-phone">
        <div className="phone-frame">
          <div className="phone-screen">
            {renderCurrentScreen()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileAppWindow;
