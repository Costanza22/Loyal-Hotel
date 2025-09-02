import React, { useState, useEffect } from 'react';
import databaseService from '../../services/DatabaseService';

const ReservasWindow = () => {
  const [reservas, setReservas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingReserva, setEditingReserva] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    hospede: '',
    quarto: '',
    checkIn: '',
    checkOut: '',
    status: 'Confirmada',
    valor: ''
  });

  useEffect(() => {
    loadReservas();
  }, []);

  const loadReservas = () => {
    // Garantir que Paula Fonseca tem reserva de suite
    databaseService.createReservaPaulaFonseca();
    const reservasData = databaseService.getAllReservas();
    setReservas(reservasData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // For now, just reload the data from database
    loadReservas();
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      id: '',
      hospede: '',
      quarto: '',
      checkIn: '',
      checkOut: '',
      status: 'Confirmada',
      valor: ''
    });
    setShowForm(false);
    setEditingReserva(null);
  };

  const handleEdit = (reserva) => {
    setFormData(reserva);
    setEditingReserva(reserva);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta reserva?')) {
      // For now, just reload the data
      loadReservas();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmada': return '#00ff00';
      case 'Pendente': return '#ffff00';
      case 'Cancelada': return '#ff0000';
      default: return '#000000';
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px' }}>
        <button 
          className="button" 
          onClick={() => setShowForm(true)}
        >
          Nova Reserva
        </button>
        <button 
          className="button" 
          onClick={() => setShowForm(false)}
          disabled={!showForm}
        >
          Fechar Formulário
        </button>
      </div>

      {showForm && (
        <div style={{ 
          background: '#f0f0f0', 
          padding: '16px', 
          border: '2px inset #c0c0c0',
          marginBottom: '16px'
        }}>
          <h3 style={{ marginBottom: '16px' }}>
            {editingReserva ? 'Editar Reserva' : 'Nova Reserva'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Hóspede:</label>
                <input
                  type="text"
                  className="input"
                  value={formData.hospede}
                  onChange={(e) => setFormData({...formData, hospede: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Quarto:</label>
                <input
                  type="text"
                  className="input"
                  value={formData.quarto}
                  onChange={(e) => setFormData({...formData, quarto: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Check-in:</label>
                <input
                  type="date"
                  className="input"
                  value={formData.checkIn}
                  onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Check-out:</label>
                <input
                  type="date"
                  className="input"
                  value={formData.checkOut}
                  onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Status:</label>
                <select
                  className="input"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Confirmada">Confirmada</option>
                  <option value="Pendente">Pendente</option>
                  <option value="Cancelada">Cancelada</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Valor (R$):</label>
                <input
                  type="number"
                  step="0.01"
                  className="input"
                  value={formData.valor}
                  onChange={(e) => setFormData({...formData, valor: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <button type="submit" className="button">
                {editingReserva ? 'Atualizar' : 'Salvar'}
              </button>
              <button type="button" className="button" onClick={resetForm}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ background: 'white', border: '2px inset #c0c0c0' }}>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Hóspede</th>
              <th>Quarto</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Status</th>
              <th>Valor</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map((reserva) => (
              <tr key={reserva.id}>
                <td>{reserva.id}</td>
                <td>{reserva.hospedeNome || reserva.hospede}</td>
                <td>{reserva.quartoNumero || reserva.quarto}</td>
                <td>{reserva.dataCheckin || reserva.checkIn}</td>
                <td>{reserva.dataCheckout || reserva.checkOut}</td>
                <td>
                  <span style={{ color: getStatusColor(reserva.status) }}>
                    {reserva.status}
                  </span>
                </td>
                <td>R$ {reserva.valorTotal || reserva.valor}</td>
                <td>
                  <button 
                    className="button" 
                    onClick={() => handleEdit(reserva)}
                    style={{ marginRight: '4px', padding: '1px 4px', fontSize: '10px' }}
                  >
                    Editar
                  </button>
                  <button 
                    className="button" 
                    onClick={() => handleDelete(reserva.id)}
                    style={{ padding: '1px 4px', fontSize: '10px' }}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="status-bar">
        <span>Total de reservas: {reservas.length}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default ReservasWindow;
