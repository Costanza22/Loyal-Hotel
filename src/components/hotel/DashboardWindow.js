import React, { useState, useEffect } from 'react';

const DashboardWindow = () => {
  const [reservas, setReservas] = useState([]);
  const [hospedes, setHospedes] = useState([]);
  const [quartos, setQuartos] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Carregar dados do localStorage
    const savedReservas = localStorage.getItem('hotel-reservas');
    const savedHospedes = localStorage.getItem('hotel-hospedes');
    const savedQuartos = localStorage.getItem('hotel-quartos');

    if (savedReservas) setReservas(JSON.parse(savedReservas));
    if (savedHospedes) setHospedes(JSON.parse(savedHospedes));
    if (savedQuartos) setQuartos(JSON.parse(savedQuartos));

    // Atualizar relógio a cada segundo
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const calcularEstatisticas = () => {
    const hoje = new Date().toISOString().split('T')[0];
    
    const totalReservas = reservas.length;
    const reservasHoje = reservas.filter(r => r.checkIn === hoje || r.checkOut === hoje).length;
    const reservasConfirmadas = reservas.filter(r => r.status === 'Confirmada').length;
    const reservasPendentes = reservas.filter(r => r.status === 'Pendente').length;
    
    const totalHospedes = hospedes.length;
    const totalQuartos = quartos.length;
    const quartosDisponiveis = quartos.filter(q => q.status === 'Disponível').length;
    const quartosOcupados = quartos.filter(q => q.status === 'Ocupado').length;
    
    const receitaTotal = reservas.reduce((total, r) => total + parseFloat(r.valor || 0), 0);
    const receitaHoje = reservas
      .filter(r => r.checkIn === hoje)
      .reduce((total, r) => total + parseFloat(r.valor || 0), 0);

    return {
      totalReservas,
      reservasHoje,
      reservasConfirmadas,
      reservasPendentes,
      totalHospedes,
      totalQuartos,
      quartosDisponiveis,
      quartosOcupados,
      receitaTotal,
      receitaHoje,
      taxaOcupacao: totalQuartos > 0 ? ((quartosOcupados / totalQuartos) * 100).toFixed(1) : 0
    };
  };

  const stats = calcularEstatisticas();

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const reservasRecentes = reservas.slice(-5).reverse();

  return (
    <div>
      {/* Header com relógio */}
      <div style={{ 
        background: 'linear-gradient(90deg, #0a246a 0%, #a6caf0 100%)', 
        color: 'white', 
        padding: '12px 16px', 
        marginBottom: '16px',
        borderRadius: '4px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2 style={{ margin: 0, fontSize: '16px' }}>📊 Dashboard do Hotel</h2>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{formatTime(currentTime)}</div>
          <div style={{ fontSize: '12px' }}>{formatDate(currentTime)}</div>
        </div>
      </div>

      {/* Cards de estatísticas */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '12px', 
        marginBottom: '20px' 
      }}>
        {/* Reservas */}
        <div style={{ 
          background: '#f0f0f0', 
          border: '2px inset #c0c0c0', 
          padding: '12px',
          borderRadius: '4px'
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#0a246a', fontSize: '14px' }}>📅 Reservas</h3>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0066cc' }}>{stats.totalReservas}</div>
          <div style={{ fontSize: '11px', color: '#666' }}>
            Hoje: {stats.reservasHoje} | Confirmadas: {stats.reservasConfirmadas}
          </div>
        </div>

        {/* Hóspedes */}
        <div style={{ 
          background: '#f0f0f0', 
          border: '2px inset #c0c0c0', 
          padding: '12px',
          borderRadius: '4px'
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#0a246a', fontSize: '14px' }}>👥 Hóspedes</h3>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#009900' }}>{stats.totalHospedes}</div>
          <div style={{ fontSize: '11px', color: '#666' }}>
            Total cadastrados
          </div>
        </div>

        {/* Quartos */}
        <div style={{ 
          background: '#f0f0f0', 
          border: '2px inset #c0c0c0', 
          padding: '12px',
          borderRadius: '4px'
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#0a246a', fontSize: '14px' }}>🏨 Quartos</h3>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff6600' }}>{stats.totalQuartos}</div>
          <div style={{ fontSize: '11px', color: '#666' }}>
            Disponíveis: {stats.quartosDisponiveis} | Ocupados: {stats.quartosOcupados}
          </div>
        </div>

        {/* Taxa de Ocupação */}
        <div style={{ 
          background: '#f0f0f0', 
          border: '2px inset #c0c0c0', 
          padding: '12px',
          borderRadius: '4px'
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#0a246a', fontSize: '14px' }}>📈 Ocupação</h3>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#cc0066' }}>{stats.taxaOcupacao}%</div>
          <div style={{ fontSize: '11px', color: '#666' }}>
            Taxa atual
          </div>
        </div>

        {/* Receita */}
        <div style={{ 
          background: '#f0f0f0', 
          border: '2px inset #c0c0c0', 
          padding: '12px',
          borderRadius: '4px'
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#0a246a', fontSize: '14px' }}>💰 Receita</h3>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#009900' }}>
            R$ {stats.receitaTotal.toFixed(2)}
          </div>
          <div style={{ fontSize: '11px', color: '#666' }}>
            Hoje: R$ {stats.receitaHoje.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Status dos Quartos */}
      <div style={{ 
        background: '#f0f0f0', 
        border: '2px inset #c0c0c0', 
        padding: '16px', 
        marginBottom: '16px',
        borderRadius: '4px'
      }}>
        <h3 style={{ margin: '0 0 12px 0', color: '#0a246a' }}>🏨 Status dos Quartos</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '8px' }}>
          {quartos.map((quarto) => (
            <div 
              key={quarto.id}
              style={{ 
                background: quarto.status === 'Disponível' ? '#e6ffe6' : 
                           quarto.status === 'Ocupado' ? '#ffe6e6' : '#fff2e6',
                border: '1px solid #ccc',
                padding: '8px',
                borderRadius: '3px',
                textAlign: 'center',
                fontSize: '11px'
              }}
            >
              <div style={{ fontWeight: 'bold' }}>Quarto {quarto.numero}</div>
              <div style={{ 
                color: quarto.status === 'Disponível' ? '#009900' : 
                       quarto.status === 'Ocupado' ? '#cc0000' : '#ff6600'
              }}>
                {quarto.status}
              </div>
              <div style={{ fontSize: '10px', color: '#666' }}>{quarto.tipo}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reservas Recentes */}
      <div style={{ 
        background: '#f0f0f0', 
        border: '2px inset #c0c0c0', 
        padding: '16px',
        borderRadius: '4px'
      }}>
        <h3 style={{ margin: '0 0 12px 0', color: '#0a246a' }}>📋 Reservas Recentes</h3>
        <table className="table" style={{ fontSize: '11px' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Hóspede</th>
              <th>Quarto</th>
              <th>Check-in</th>
              <th>Status</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            {reservasRecentes.map((reserva) => (
              <tr key={reserva.id}>
                <td>{reserva.id}</td>
                <td>{reserva.hospede}</td>
                <td>{reserva.quarto}</td>
                <td>{reserva.checkIn}</td>
                <td style={{ 
                  color: reserva.status === 'Confirmada' ? '#009900' : 
                         reserva.status === 'Pendente' ? '#ff6600' : '#cc0000'
                }}>
                  {reserva.status}
                </td>
                <td>R$ {reserva.valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="status-bar">
        <span>Dashboard atualizado em tempo real</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default DashboardWindow;
