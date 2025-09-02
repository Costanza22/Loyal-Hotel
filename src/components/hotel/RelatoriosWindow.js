import React, { useState, useEffect } from 'react';

const RelatoriosWindow = () => {
  const [reservas, setReservas] = useState([]);
  const [hospedes, setHospedes] = useState([]);
  const [quartos, setQuartos] = useState([]);
  const [relatorioSelecionado, setRelatorioSelecionado] = useState('');

  useEffect(() => {
    // Carregar dados do localStorage
    const savedReservas = localStorage.getItem('hotel-reservas');
    const savedHospedes = localStorage.getItem('hotel-hospedes');
    const savedQuartos = localStorage.getItem('hotel-quartos');

    if (savedReservas) setReservas(JSON.parse(savedReservas));
    if (savedHospedes) setHospedes(JSON.parse(savedHospedes));
    if (savedQuartos) setQuartos(JSON.parse(savedQuartos));
  }, []);

  const calcularEstatisticas = () => {
    const totalReservas = reservas.length;
    const reservasConfirmadas = reservas.filter(r => r.status === 'Confirmada').length;
    const reservasPendentes = reservas.filter(r => r.status === 'Pendente').length;
    const reservasCanceladas = reservas.filter(r => r.status === 'Cancelada').length;
    
    const totalHospedes = hospedes.length;
    const totalQuartos = quartos.length;
    const quartosDisponiveis = quartos.filter(q => q.status === 'Disponível').length;
    const quartosOcupados = quartos.filter(q => q.status === 'Ocupado').length;
    
    const receitaTotal = reservas.reduce((total, r) => total + parseFloat(r.valor || 0), 0);
    const receitaMedia = totalReservas > 0 ? receitaTotal / totalReservas : 0;

    return {
      totalReservas,
      reservasConfirmadas,
      reservasPendentes,
      reservasCanceladas,
      totalHospedes,
      totalQuartos,
      quartosDisponiveis,
      quartosOcupados,
      receitaTotal,
      receitaMedia
    };
  };

  const gerarRelatorioReservas = () => {
    const stats = calcularEstatisticas();
    
    return (
      <div style={{ background: 'white', padding: '16px', border: '2px inset #c0c0c0' }}>
        <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>📊 Relatório de Reservas</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
            <h4>Reservas por Status</h4>
            <p>Total: {stats.totalReservas}</p>
            <p style={{ color: '#00ff00' }}>✓ Confirmadas: {stats.reservasConfirmadas}</p>
            <p style={{ color: '#ffff00' }}>⏳ Pendentes: {stats.reservasPendentes}</p>
            <p style={{ color: '#ff0000' }}>✗ Canceladas: {stats.reservasCanceladas}</p>
          </div>
          
          <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
            <h4>Receita</h4>
            <p><strong>Total: R$ {stats.receitaTotal.toFixed(2)}</strong></p>
            <p>Média por reserva: R$ {stats.receitaMedia.toFixed(2)}</p>
          </div>
        </div>

        <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
          <h4>Reservas Recentes</h4>
          <table className="table" style={{ fontSize: '10px' }}>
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
              {reservas.slice(-10).map((reserva) => (
                <tr key={reserva.id}>
                  <td>{reserva.id}</td>
                  <td>{reserva.hospede}</td>
                  <td>{reserva.quarto}</td>
                  <td>{reserva.checkIn}</td>
                  <td style={{ color: reserva.status === 'Confirmada' ? '#00ff00' : 
                                      reserva.status === 'Pendente' ? '#ffff00' : '#ff0000' }}>
                    {reserva.status}
                  </td>
                  <td>R$ {reserva.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const gerarRelatorioHospedes = () => {
    const stats = calcularEstatisticas();
    
    return (
      <div style={{ background: 'white', padding: '16px', border: '2px inset #c0c0c0' }}>
        <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>👥 Relatório de Hóspedes</h3>
        
        <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0', marginBottom: '16px' }}>
          <h4>Estatísticas Gerais</h4>
          <p><strong>Total de hóspedes cadastrados: {stats.totalHospedes}</strong></p>
        </div>

        <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
          <h4>Lista de Hóspedes</h4>
          <table className="table" style={{ fontSize: '10px' }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>CPF</th>
                <th>Telefone</th>
                <th>Cidade</th>
              </tr>
            </thead>
            <tbody>
              {hospedes.map((hospede) => (
                <tr key={hospede.id}>
                  <td>{hospede.id}</td>
                  <td>{hospede.nome}</td>
                  <td>{hospede.cpf}</td>
                  <td>{hospede.telefone}</td>
                  <td>{hospede.cidade}/{hospede.estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const gerarRelatorioQuartos = () => {
    const stats = calcularEstatisticas();
    
    return (
      <div style={{ background: 'white', padding: '16px', border: '2px inset #c0c0c0' }}>
        <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🏨 Relatório de Quartos</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
            <h4>Status dos Quartos</h4>
            <p>Total: {stats.totalQuartos}</p>
            <p style={{ color: '#00ff00' }}>✓ Disponíveis: {stats.quartosDisponiveis}</p>
            <p style={{ color: '#ff0000' }}>🔒 Ocupados: {stats.quartosOcupados}</p>
            <p>Taxa de ocupação: {stats.totalQuartos > 0 ? 
              ((stats.quartosOcupados / stats.totalQuartos) * 100).toFixed(1) : 0}%</p>
          </div>
          
          <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
            <h4>Tipos de Quarto</h4>
            {['Simples', 'Duplo', 'Suite', 'Luxo'].map(tipo => {
              const count = quartos.filter(q => q.tipo === tipo).length;
              return (
                <p key={tipo}>{tipo}: {count} quarto(s)</p>
              );
            })}
          </div>
        </div>

        <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
          <h4>Lista de Quartos</h4>
          <table className="table" style={{ fontSize: '10px' }}>
            <thead>
              <tr>
                <th>Número</th>
                <th>Tipo</th>
                <th>Capacidade</th>
                <th>Preço</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {quartos.map((quarto) => (
                <tr key={quarto.id}>
                  <td>{quarto.numero}</td>
                  <td>{quarto.tipo}</td>
                  <td>{quarto.capacidade} pessoa(s)</td>
                  <td>R$ {quarto.preco}</td>
                  <td style={{ color: quarto.status === 'Disponível' ? '#00ff00' : 
                                      quarto.status === 'Ocupado' ? '#ff0000' : '#ffff00' }}>
                    {quarto.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const gerarRelatorioCompleto = () => {
    const stats = calcularEstatisticas();
    
    return (
      <div style={{ background: 'white', padding: '16px', border: '2px inset #c0c0c0' }}>
        <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>📈 Relatório Completo do Hotel</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
            <h4>📊 Reservas</h4>
            <p>Total: {stats.totalReservas}</p>
            <p>Confirmadas: {stats.reservasConfirmadas}</p>
            <p>Pendentes: {stats.reservasPendentes}</p>
            <p>Canceladas: {stats.reservasCanceladas}</p>
          </div>
          
          <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
            <h4>👥 Hóspedes</h4>
            <p>Total cadastrados: {stats.totalHospedes}</p>
          </div>
          
          <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
            <h4>🏨 Quartos</h4>
            <p>Total: {stats.totalQuartos}</p>
            <p>Disponíveis: {stats.quartosDisponiveis}</p>
            <p>Ocupados: {stats.quartosOcupados}</p>
            <p>Taxa ocupação: {stats.totalQuartos > 0 ? 
              ((stats.quartosOcupados / stats.totalQuartos) * 100).toFixed(1) : 0}%</p>
          </div>
        </div>

        <div style={{ background: '#f0f0f0', padding: '12px', border: '1px solid #c0c0c0' }}>
          <h4>💰 Receita</h4>
          <p><strong>Receita Total: R$ {stats.receitaTotal.toFixed(2)}</strong></p>
          <p>Receita Média por Reserva: R$ {stats.receitaMedia.toFixed(2)}</p>
        </div>
      </div>
    );
  };

  const renderRelatorio = () => {
    switch (relatorioSelecionado) {
      case 'reservas':
        return gerarRelatorioReservas();
      case 'hospedes':
        return gerarRelatorioHospedes();
      case 'quartos':
        return gerarRelatorioQuartos();
      case 'completo':
        return gerarRelatorioCompleto();
      default:
        return (
          <div style={{ 
            background: 'white', 
            padding: '32px', 
            border: '2px inset #c0c0c0',
            textAlign: 'center',
            color: '#666'
          }}>
            <h3>📊 Sistema de Relatórios</h3>
            <p>Selecione um tipo de relatório para visualizar</p>
          </div>
        );
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button 
          className="button" 
          onClick={() => setRelatorioSelecionado('completo')}
          style={{ background: relatorioSelecionado === 'completo' ? '#d4d0c8' : '#c0c0c0' }}
        >
          📈 Relatório Completo
        </button>
        <button 
          className="button" 
          onClick={() => setRelatorioSelecionado('reservas')}
          style={{ background: relatorioSelecionado === 'reservas' ? '#d4d0c8' : '#c0c0c0' }}
        >
          📊 Reservas
        </button>
        <button 
          className="button" 
          onClick={() => setRelatorioSelecionado('hospedes')}
          style={{ background: relatorioSelecionado === 'hospedes' ? '#d4d0c8' : '#c0c0c0' }}
        >
          👥 Hóspedes
        </button>
        <button 
          className="button" 
          onClick={() => setRelatorioSelecionado('quartos')}
          style={{ background: relatorioSelecionado === 'quartos' ? '#d4d0c8' : '#c0c0c0' }}
        >
          🏨 Quartos
        </button>
      </div>

      {renderRelatorio()}
      
      <div className="status-bar">
        <span>Relatórios atualizados em tempo real</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default RelatoriosWindow;
