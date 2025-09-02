import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const PagamentosWindow = () => {
  const [reservas, setReservas] = useState([]);
  const [, setCheckins] = useState([]);
  const [pagamentos, setPagamentos] = useState([]);
  const [activeTab, setActiveTab] = useState('receber');
  const [selectedReserva, setSelectedReserva] = useState(null);
  const [formData, setFormData] = useState({
    reservaId: '',
    valor: '',
    metodo: 'Dinheiro',
    observacoes: '',
    dataPagamento: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const savedReservas = localStorage.getItem('hotel-reservas');
    const savedCheckins = localStorage.getItem('hotel-checkins');
    const savedPagamentos = localStorage.getItem('hotel-pagamentos');

    if (savedReservas) setReservas(JSON.parse(savedReservas));
    if (savedCheckins) setCheckins(JSON.parse(savedCheckins));
    if (savedPagamentos) setPagamentos(JSON.parse(savedPagamentos));
  }, []);

  const savePagamentos = (newPagamentos) => {
    setPagamentos(newPagamentos);
    localStorage.setItem('hotel-pagamentos', JSON.stringify(newPagamentos));
  };

  const handleReceberPagamento = () => {
    if (!selectedReserva || !formData.valor) {
      alert('Selecione uma reserva e informe o valor');
      return;
    }

    const pagamento = {
      id: Date.now(),
      reservaId: selectedReserva.id,
      hospede: selectedReserva.hospede,
      quarto: selectedReserva.quarto,
      valor: parseFloat(formData.valor),
      metodo: formData.metodo,
      dataPagamento: formData.dataPagamento,
      observacoes: formData.observacoes,
      status: 'Pago',
      tipo: 'Recebimento'
    };

    // Atualizar status da reserva
    const updatedReservas = reservas.map(r => 
      r.id === selectedReserva.id ? { ...r, status: 'Paga' } : r
    );
    setReservas(updatedReservas);
    localStorage.setItem('hotel-reservas', JSON.stringify(updatedReservas));

    savePagamentos([...pagamentos, pagamento]);
    setSelectedReserva(null);
    setFormData({
      reservaId: '',
      valor: '',
      metodo: 'Dinheiro',
      observacoes: '',
      dataPagamento: new Date().toISOString().split('T')[0]
    });
    
    soundManager.playSuccess();
    alert('Pagamento registrado com sucesso!');
  };

  const handleEstorno = (pagamentoId) => {
    if (window.confirm('Confirmar estorno do pagamento?')) {
      const pagamento = pagamentos.find(p => p.id === pagamentoId);
      
      // Atualizar status da reserva
      const updatedReservas = reservas.map(r => 
        r.id === pagamento.reservaId ? { ...r, status: 'Pendente' } : r
      );
      setReservas(updatedReservas);
      localStorage.setItem('hotel-reservas', JSON.stringify(updatedReservas));

      // Marcar pagamento como estornado
      const updatedPagamentos = pagamentos.map(p => 
        p.id === pagamentoId ? { ...p, status: 'Estornado' } : p
      );
      savePagamentos(updatedPagamentos);
      
      soundManager.playError();
      alert('Estorno realizado com sucesso!');
    }
  };

  const reservasPendentes = reservas.filter(r => r.status === 'Confirmada' || r.status === 'Pendente');
  const pagamentosAtivos = pagamentos.filter(p => p.status === 'Pago');
  const totalRecebido = pagamentosAtivos.reduce((total, p) => total + p.valor, 0);

  const getMetodoIcon = (metodo) => {
    switch (metodo) {
      case 'Dinheiro': return '💵';
      case 'Cartão de Crédito': return '💳';
      case 'Cartão de Débito': return '💳';
      case 'PIX': return '📱';
      case 'Transferência': return '🏦';
      default: return '💰';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pago': return '#009900';
      case 'Pendente': return '#ff6600';
      case 'Estornado': return '#cc0000';
      default: return '#666';
    }
  };

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>💰 Sistema de Pagamentos</h3>
      
      {/* Tabs */}
      <div style={{ marginBottom: '16px', display: 'flex', gap: '4px' }}>
        <button 
          className="button" 
          onClick={() => setActiveTab('receber')}
          style={{ background: activeTab === 'receber' ? '#d4d0c8' : '#c0c0c0' }}
        >
          💰 Receber Pagamento
        </button>
        <button 
          className="button" 
          onClick={() => setActiveTab('historico')}
          style={{ background: activeTab === 'historico' ? '#d4d0c8' : '#c0c0c0' }}
        >
          📋 Histórico
        </button>
        <button 
          className="button" 
          onClick={() => setActiveTab('relatorio')}
          style={{ background: activeTab === 'relatorio' ? '#d4d0c8' : '#c0c0c0' }}
        >
          📊 Relatório Financeiro
        </button>
      </div>

      {activeTab === 'receber' && (
        <div>
          <h4 style={{ marginBottom: '16px', color: '#0a246a' }}>💰 Receber Pagamento</h4>
          
          {/* Reservas Pendentes */}
          <div style={{ 
            background: '#f0f0f0', 
            border: '2px inset #c0c0c0', 
            padding: '16px', 
            marginBottom: '16px',
            borderRadius: '4px'
          }}>
            <h5>Reservas Pendentes de Pagamento ({reservasPendentes.length})</h5>
            {reservasPendentes.length === 0 ? (
              <p style={{ color: '#666', fontStyle: 'italic' }}>Nenhuma reserva pendente</p>
            ) : (
              <div style={{ display: 'grid', gap: '8px' }}>
                {reservasPendentes.map((reserva) => (
                  <div 
                    key={reserva.id}
                    style={{ 
                      background: selectedReserva?.id === reserva.id ? '#d4d0c8' : 'white',
                      border: '1px solid #ccc',
                      padding: '12px',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                    onClick={() => {
                      setSelectedReserva(reserva);
                      setFormData({...formData, valor: reserva.valor, reservaId: reserva.id});
                    }}
                  >
                    <div>
                      <strong>{reserva.hospede}</strong> - Quarto {reserva.quarto}
                      <br />
                      <small>{reserva.checkIn} a {reserva.checkOut}</small>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '14px' }}>R$ {reserva.valor}</div>
                      <small style={{ color: '#666' }}>{reserva.status}</small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Formulário de Pagamento */}
          {selectedReserva && (
            <div style={{ 
              background: '#f0f0f0', 
              border: '2px inset #c0c0c0', 
              padding: '16px',
              borderRadius: '4px'
            }}>
              <h5>Registrar Pagamento</h5>
              <div style={{ marginBottom: '12px' }}>
                <strong>Hóspede:</strong> {selectedReserva.hospede}<br />
                <strong>Quarto:</strong> {selectedReserva.quarto}<br />
                <strong>Valor da Reserva:</strong> R$ {selectedReserva.valor}
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Valor Recebido:</label>
                  <input
                    type="number"
                    className="input"
                    value={formData.valor}
                    onChange={(e) => setFormData({...formData, valor: e.target.value})}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Método de Pagamento:</label>
                  <select
                    className="input"
                    value={formData.metodo}
                    onChange={(e) => setFormData({...formData, metodo: e.target.value})}
                  >
                    <option value="Dinheiro">💵 Dinheiro</option>
                    <option value="Cartão de Crédito">💳 Cartão de Crédito</option>
                    <option value="Cartão de Débito">💳 Cartão de Débito</option>
                    <option value="PIX">📱 PIX</option>
                    <option value="Transferência">🏦 Transferência</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Data do Pagamento:</label>
                <input
                  type="date"
                  className="input"
                  value={formData.dataPagamento}
                  onChange={(e) => setFormData({...formData, dataPagamento: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Observações:</label>
                <textarea
                  className="input"
                  value={formData.observacoes}
                  onChange={(e) => setFormData({...formData, observacoes: e.target.value})}
                  rows="3"
                  placeholder="Observações sobre o pagamento..."
                />
              </div>
              
              <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <button className="button" onClick={handleReceberPagamento}>
                  ✅ Confirmar Pagamento
                </button>
                <button className="button" onClick={() => setSelectedReserva(null)}>
                  ❌ Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'historico' && (
        <div>
          <h4 style={{ marginBottom: '16px', color: '#0a246a' }}>📋 Histórico de Pagamentos</h4>
          
          <div style={{ 
            background: '#f0f0f0', 
            border: '2px inset #c0c0c0', 
            padding: '16px',
            borderRadius: '4px'
          }}>
            <table className="table" style={{ fontSize: '11px' }}>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Hóspede</th>
                  <th>Quarto</th>
                  <th>Valor</th>
                  <th>Método</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {pagamentos.map((pagamento) => (
                  <tr key={pagamento.id}>
                    <td>{pagamento.dataPagamento}</td>
                    <td>{pagamento.hospede}</td>
                    <td>{pagamento.quarto}</td>
                    <td>R$ {pagamento.valor.toFixed(2)}</td>
                    <td>
                      {getMetodoIcon(pagamento.metodo)} {pagamento.metodo}
                    </td>
                    <td style={{ color: getStatusColor(pagamento.status) }}>
                      {pagamento.status}
                    </td>
                    <td>
                      {pagamento.status === 'Pago' && (
                        <button 
                          className="button" 
                          onClick={() => handleEstorno(pagamento.id)}
                          style={{ padding: '2px 6px', fontSize: '10px' }}
                        >
                          🔄 Estornar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'relatorio' && (
        <div>
          <h4 style={{ marginBottom: '16px', color: '#0a246a' }}>📊 Relatório Financeiro</h4>
          
          {/* Cards de Resumo */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '12px', 
            marginBottom: '20px' 
          }}>
            <div style={{ 
              background: '#f0f0f0', 
              border: '2px inset #c0c0c0', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: '0 0 8px 0', color: '#0a246a' }}>💰 Total Recebido</h5>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#009900' }}>
                R$ {totalRecebido.toFixed(2)}
              </div>
            </div>

            <div style={{ 
              background: '#f0f0f0', 
              border: '2px inset #c0c0c0', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: '0 0 8px 0', color: '#0a246a' }}>📋 Pagamentos</h5>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0066cc' }}>
                {pagamentosAtivos.length}
              </div>
            </div>

            <div style={{ 
              background: '#f0f0f0', 
              border: '2px inset #c0c0c0', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: '0 0 8px 0', color: '#0a246a' }}>⏳ Pendentes</h5>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ff6600' }}>
                {reservasPendentes.length}
              </div>
            </div>
          </div>

          {/* Métodos de Pagamento */}
          <div style={{ 
            background: '#f0f0f0', 
            border: '2px inset #c0c0c0', 
            padding: '16px',
            borderRadius: '4px'
          }}>
            <h5 style={{ margin: '0 0 12px 0', color: '#0a246a' }}>💳 Por Método de Pagamento</h5>
            <div style={{ display: 'grid', gap: '8px' }}>
              {['Dinheiro', 'Cartão de Crédito', 'Cartão de Débito', 'PIX', 'Transferência'].map(metodo => {
                const totalMetodo = pagamentosAtivos
                  .filter(p => p.metodo === metodo)
                  .reduce((total, p) => total + p.valor, 0);
                const countMetodo = pagamentosAtivos.filter(p => p.metodo === metodo).length;
                
                return (
                  <div key={metodo} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px',
                    background: 'white',
                    border: '1px solid #ccc',
                    borderRadius: '3px'
                  }}>
                    <span>{getMetodoIcon(metodo)} {metodo}</span>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 'bold' }}>R$ {totalMetodo.toFixed(2)}</div>
                      <small style={{ color: '#666' }}>{countMetodo} pagamento(s)</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Total recebido: R$ {totalRecebido.toFixed(2)}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default PagamentosWindow;
