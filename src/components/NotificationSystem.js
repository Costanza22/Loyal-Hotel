import React, { useState, useEffect } from 'react';

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Verificar reservas que precisam de atenção
    const checkNotifications = () => {
      const reservas = JSON.parse(localStorage.getItem('hotel-reservas') || '[]');
      const quartos = JSON.parse(localStorage.getItem('hotel-quartos') || '[]');
      const checkins = JSON.parse(localStorage.getItem('hotel-checkins') || '[]');
      
      const newNotifications = [];

      // Verificar check-ins para hoje
      const hoje = new Date().toISOString().split('T')[0];
      const checkinsHoje = reservas.filter(r => r.checkIn === hoje && r.status === 'Confirmada');
      if (checkinsHoje.length > 0) {
        newNotifications.push({
          id: 'checkin-hoje',
          type: 'info',
          title: 'Check-ins para Hoje',
          message: `${checkinsHoje.length} hóspede(s) devem fazer check-in hoje`,
          icon: '🏨',
          timestamp: new Date()
        });
      }

      // Verificar check-outs para hoje
      const checkoutsHoje = checkins.filter(c => c.dataSaida === hoje && c.status === 'Ativo');
      if (checkoutsHoje.length > 0) {
        newNotifications.push({
          id: 'checkout-hoje',
          type: 'warning',
          title: 'Check-outs para Hoje',
          message: `${checkoutsHoje.length} hóspede(s) devem fazer check-out hoje`,
          icon: '🚪',
          timestamp: new Date()
        });
      }

      // Verificar quartos em manutenção
      const quartosManutencao = quartos.filter(q => q.status === 'Manutenção');
      if (quartosManutencao.length > 0) {
        newNotifications.push({
          id: 'manutencao',
          type: 'warning',
          title: 'Quartos em Manutenção',
          message: `${quartosManutencao.length} quarto(s) estão em manutenção`,
          icon: '🔧',
          timestamp: new Date()
        });
      }

      // Verificar reservas pendentes
      const reservasPendentes = reservas.filter(r => r.status === 'Pendente');
      if (reservasPendentes.length > 0) {
        newNotifications.push({
          id: 'reservas-pendentes',
          type: 'info',
          title: 'Reservas Pendentes',
          message: `${reservasPendentes.length} reserva(s) aguardando confirmação`,
          icon: '⏳',
          timestamp: new Date()
        });
      }

      // Verificar taxa de ocupação baixa
      const quartosDisponiveis = quartos.filter(q => q.status === 'Disponível').length;
      const totalQuartos = quartos.length;
      const taxaOcupacao = totalQuartos > 0 ? ((totalQuartos - quartosDisponiveis) / totalQuartos) * 100 : 0;
      
      if (taxaOcupacao < 30 && totalQuartos > 0) {
        newNotifications.push({
          id: 'ocupacao-baixa',
          type: 'warning',
          title: 'Taxa de Ocupação Baixa',
          message: `Apenas ${taxaOcupacao.toFixed(1)}% dos quartos estão ocupados`,
          icon: '📉',
          timestamp: new Date()
        });
      }

      setNotifications(newNotifications);
    };

    // Verificar notificações a cada 30 segundos
    checkNotifications();
    const interval = setInterval(checkNotifications, 30000);

    return () => clearInterval(interval);
  }, []);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getNotificationStyle = (type) => {
    switch (type) {
      case 'error':
        return { background: '#ffe6e6', border: '2px solid #ff0000', color: '#cc0000' };
      case 'warning':
        return { background: '#fff2e6', border: '2px solid #ff6600', color: '#cc6600' };
      case 'success':
        return { background: '#e6ffe6', border: '2px solid #009900', color: '#006600' };
      default:
        return { background: '#e6f3ff', border: '2px solid #0066cc', color: '#003d7a' };
    }
  };

  if (notifications.length === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: 2000,
      maxWidth: '300px'
    }}>
      {notifications.map((notification) => (
        <div
          key={notification.id}
          style={{
            ...getNotificationStyle(notification.type),
            padding: '12px',
            marginBottom: '8px',
            borderRadius: '4px',
            boxShadow: '2px 2px 4px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            animation: 'slideIn 0.3s ease-out'
          }}
        >
          <div style={{ fontSize: '20px', flexShrink: 0 }}>
            {notification.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'bold', fontSize: '12px', marginBottom: '4px' }}>
              {notification.title}
            </div>
            <div style={{ fontSize: '11px', lineHeight: '1.3' }}>
              {notification.message}
            </div>
            <div style={{ fontSize: '10px', color: '#666', marginTop: '4px' }}>
              {notification.timestamp.toLocaleTimeString('pt-BR')}
            </div>
          </div>
          <button
            onClick={() => removeNotification(notification.id)}
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: '14px',
              cursor: 'pointer',
              color: '#666',
              padding: '0',
              width: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ×
          </button>
        </div>
      ))}
      
      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default NotificationSystem;
