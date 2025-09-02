import React, { useState, useEffect } from 'react';

const CheckinWindow = () => {
  const [reservas, setReservas] = useState([]);
  const [, setHospedes] = useState([]);
  const [quartos, setQuartos] = useState([]);
  const [checkins, setCheckins] = useState([]);
  const [activeTab, setActiveTab] = useState('checkin');
  const [selectedReserva, setSelectedReserva] = useState(null);
  const [formData, setFormData] = useState({
    reservaId: '',
    hospedeId: '',
    quartoId: '',
    dataEntrada: '',
    dataSaida: '',
    observacoes: ''
  });

  useEffect(() => {
    const savedReservas = localStorage.getItem('hotel-reservas');
    const savedHospedes = localStorage.getItem('hotel-hospedes');
    const savedQuartos = localStorage.getItem('hotel-quartos');
    const savedCheckins = localStorage.getItem('hotel-checkins');

    if (savedReservas) setReservas(JSON.parse(savedReservas));
    if (savedHospedes) setHospedes(JSON.parse(savedHospedes));
    if (savedQuartos) setQuartos(JSON.parse(savedQuartos));
    if (savedCheckins) setCheckins(JSON.parse(savedCheckins));
  }, []);

  const saveCheckins = (newCheckins) => {
    setCheckins(newCheckins);
    localStorage.setItem('hotel-checkins', JSON.stringify(newCheckins));
  };

  const handleCheckin = () => {
    if (!selectedReserva) {
      alert('Selecione uma reserva para fazer check-in');
      return;
    }

    const checkin = {
      id: Date.now(),
      reservaId: selectedReserva.id,
      hospede: selectedReserva.hospede,
      quarto: selectedReserva.quarto,
      dataEntrada: new Date().toISOString().split('T')[0],
      dataSaida: selectedReserva.checkOut,
      status: 'Ativo',
      observacoes: formData.observacoes
    };

    // Atualizar status do quarto para ocupado
    const updatedQuartos = quartos.map(q => 
      q.numero === selectedReserva.quarto ? { ...q, status: 'Ocupado' } : q
    );
    setQuartos(updatedQuartos);
    localStorage.setItem('hotel-quartos', JSON.stringify(updatedQuartos));

    // Atualizar status da reserva
    const updatedReservas = reservas.map(r => 
      r.id === selectedReserva.id ? { ...r, status: 'Ativa' } : r
    );
    setReservas(updatedReservas);
    localStorage.setItem('hotel-reservas', JSON.stringify(updatedReservas));

    saveCheckins([...checkins, checkin]);
    setSelectedReserva(null);
    setFormData({ ...formData, observacoes: '' });
    alert('Check-in realizado com sucesso!');
  };

  const handleCheckout = (checkinId) => {
    if (window.confirm('Confirmar check-out?')) {
      const checkin = checkins.find(c => c.id === checkinId);
      
      // Atualizar status do quarto para disponível
      const updatedQuartos = quartos.map(q => 
        q.numero === checkin.quarto ? { ...q, status: 'Disponível' } : q
      );
      setQuartos(updatedQuartos);
      localStorage.setItem('hotel-quartos', JSON.stringify(updatedQuartos));

      // Atualizar check-in
      const updatedCheckins = checkins.map(c => 
        c.id === checkinId ? { ...c, status: 'Finalizado', dataSaidaReal: new Date().toISOString().split('T')[0] } : c
      );
      saveCheckins(updatedCheckins);
      alert('Check-out realizado com sucesso!');
    }
  };

  const reservasPendentes = reservas.filter(r => r.status === 'Confirmada' && r.checkIn === new Date().toISOString().split('T')[0]);
  const checkinsAtivos = checkins.filter(c => c.status === 'Ativo');

  return (
    <div>
      {/* Tabs */}
      <div style={{ marginBottom: '16px', display: 'flex', gap: '4px' }}>
        <button 
          className="button" 
          onClick={() => setActiveTab('checkin')}
          style={{ background: activeTab === 'checkin' ? '#d4d0c8' : '#c0c0c0' }}
        >
          🏨 Check-in
        </button>
        <button 
          className="button" 
          onClick={() => setActiveTab('checkout')}
          style={{ background: activeTab === 'checkout' ? '#d4d0c8' : '#c0c0c0' }}
        >
          🚪 Check-out
        </button>
        <button 
          className="button" 
          onClick={() => setActiveTab('hospedes')}
          style={{ background: activeTab === 'hospedes' ? '#d4d0c8' : '#c0c0c0' }}
        >
          👥 Hóspedes Ativos
        </button>
      </div>

      {activeTab === 'checkin' && (
        <div>
          <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🏨 Check-in de Hóspedes</h3>
          
          {/* Reservas para Check-in Hoje */}
          <div style={{ 
            background: '#f0f0f0', 
            border: '2px inset #c0c0c0', 
            padding: '16px', 
            marginBottom: '16px',
            borderRadius: '4px'
          }}>
            <h4>Reservas para Check-in Hoje ({reservasPendentes.length})</h4>
            {reservasPendentes.length === 0 ? (
              <p style={{ color: '#666', fontStyle: 'italic' }}>Nenhuma reserva para check-in hoje</p>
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
                    onClick={() => setSelectedReserva(reserva)}
                  >
                    <div>
                      <strong>{reserva.hospede}</strong> - Quarto {reserva.quarto}
                      <br />
                      <small>Check-in: {reserva.checkIn} | Check-out: {reserva.checkOut}</small>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 'bold' }}>R$ {reserva.valor}</div>
                      <small style={{ color: '#666' }}>{reserva.status}</small>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Formulário de Check-in */}
          {selectedReserva && (
            <div style={{ 
              background: '#f0f0f0', 
              border: '2px inset #c0c0c0', 
              padding: '16px',
              borderRadius: '4px'
            }}>
              <h4>Confirmar Check-in</h4>
              <div style={{ marginBottom: '12px' }}>
                <strong>Hóspede:</strong> {selectedReserva.hospede}<br />
                <strong>Quarto:</strong> {selectedReserva.quarto}<br />
                <strong>Período:</strong> {selectedReserva.checkIn} a {selectedReserva.checkOut}
              </div>
              
              <div className="form-group">
                <label className="form-label">Observações:</label>
                <textarea
                  className="input"
                  value={formData.observacoes}
                  onChange={(e) => setFormData({...formData, observacoes: e.target.value})}
                  rows="3"
                  placeholder="Observações sobre o check-in..."
                />
              </div>
              
              <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <button className="button" onClick={handleCheckin}>
                  ✅ Confirmar Check-in
                </button>
                <button className="button" onClick={() => setSelectedReserva(null)}>
                  ❌ Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'checkout' && (
        <div>
          <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🚪 Check-out de Hóspedes</h3>
          
          <div style={{ 
            background: '#f0f0f0', 
            border: '2px inset #c0c0c0', 
            padding: '16px',
            borderRadius: '4px'
          }}>
            <h4>Hóspedes para Check-out ({checkinsAtivos.length})</h4>
            {checkinsAtivos.length === 0 ? (
              <p style={{ color: '#666', fontStyle: 'italic' }}>Nenhum hóspede para check-out</p>
            ) : (
              <table className="table" style={{ fontSize: '11px' }}>
                <thead>
                  <tr>
                    <th>Hóspede</th>
                    <th>Quarto</th>
                    <th>Entrada</th>
                    <th>Saída Prevista</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {checkinsAtivos.map((checkin) => (
                    <tr key={checkin.id}>
                      <td>{checkin.hospede}</td>
                      <td>{checkin.quarto}</td>
                      <td>{checkin.dataEntrada}</td>
                      <td>{checkin.dataSaida}</td>
                      <td style={{ color: '#009900' }}>{checkin.status}</td>
                      <td>
                        <button 
                          className="button" 
                          onClick={() => handleCheckout(checkin.id)}
                          style={{ padding: '2px 6px', fontSize: '10px' }}
                        >
                          🚪 Check-out
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === 'hospedes' && (
        <div>
          <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>👥 Hóspedes Ativos no Hotel</h3>
          
          <div style={{ 
            background: '#f0f0f0', 
            border: '2px inset #c0c0c0', 
            padding: '16px',
            borderRadius: '4px'
          }}>
            <table className="table" style={{ fontSize: '11px' }}>
              <thead>
                <tr>
                  <th>Hóspede</th>
                  <th>Quarto</th>
                  <th>Entrada</th>
                  <th>Saída</th>
                  <th>Observações</th>
                </tr>
              </thead>
              <tbody>
                {checkinsAtivos.map((checkin) => (
                  <tr key={checkin.id}>
                    <td>{checkin.hospede}</td>
                    <td>{checkin.quarto}</td>
                    <td>{checkin.dataEntrada}</td>
                    <td>{checkin.dataSaida}</td>
                    <td>{checkin.observacoes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Check-ins ativos: {checkinsAtivos.length}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default CheckinWindow;
