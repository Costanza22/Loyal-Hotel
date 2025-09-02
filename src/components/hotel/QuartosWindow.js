import React, { useState, useEffect } from 'react';

const QuartosWindow = () => {
  const [quartos, setQuartos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingQuarto, setEditingQuarto] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    numero: '',
    tipo: 'Simples',
    capacidade: '1',
    preco: '',
    status: 'Disponível',
    descricao: ''
  });

  useEffect(() => {
    const savedQuartos = localStorage.getItem('hotel-quartos');
    if (savedQuartos) {
      setQuartos(JSON.parse(savedQuartos));
    } else {
      // Dados de exemplo
      const exemploQuartos = [
        {
          id: 1,
          numero: '101',
          tipo: 'Simples',
          capacidade: '1',
          preco: '150.00',
          status: 'Disponível',
          descricao: 'Quarto simples com cama de solteiro'
        },
        {
          id: 2,
          numero: '102',
          tipo: 'Duplo',
          capacidade: '2',
          preco: '250.00',
          status: 'Ocupado',
          descricao: 'Quarto duplo com duas camas de solteiro'
        },
        {
          id: 3,
          numero: '201',
          tipo: 'Suite',
          capacidade: '2',
          preco: '400.00',
          status: 'Disponível',
          descricao: 'Suíte com cama de casal e sala'
        }
      ];
      setQuartos(exemploQuartos);
      localStorage.setItem('hotel-quartos', JSON.stringify(exemploQuartos));
    }
  }, []);

  const saveQuartos = (newQuartos) => {
    setQuartos(newQuartos);
    localStorage.setItem('hotel-quartos', JSON.stringify(newQuartos));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingQuarto) {
      const updatedQuartos = quartos.map(q => 
        q.id === editingQuarto.id ? { ...formData, id: editingQuarto.id } : q
      );
      saveQuartos(updatedQuartos);
    } else {
      const newQuarto = {
        ...formData,
        id: Date.now()
      };
      saveQuartos([...quartos, newQuarto]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      id: '',
      numero: '',
      tipo: 'Simples',
      capacidade: '1',
      preco: '',
      status: 'Disponível',
      descricao: ''
    });
    setShowForm(false);
    setEditingQuarto(null);
  };

  const handleEdit = (quarto) => {
    setFormData(quarto);
    setEditingQuarto(quarto);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este quarto?')) {
      const updatedQuartos = quartos.filter(q => q.id !== id);
      saveQuartos(updatedQuartos);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Disponível': return '#00ff00';
      case 'Ocupado': return '#ff0000';
      case 'Manutenção': return '#ffff00';
      case 'Reservado': return '#ffa500';
      default: return '#000000';
    }
  };

  const getTipoColor = (tipo) => {
    switch (tipo) {
      case 'Simples': return '#87CEEB';
      case 'Duplo': return '#98FB98';
      case 'Suite': return '#DDA0DD';
      case 'Luxo': return '#FFD700';
      default: return '#FFFFFF';
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px' }}>
        <button 
          className="button" 
          onClick={() => setShowForm(true)}
        >
          Novo Quarto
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
            {editingQuarto ? 'Editar Quarto' : 'Novo Quarto'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Número do Quarto:</label>
                <input
                  type="text"
                  className="input"
                  value={formData.numero}
                  onChange={(e) => setFormData({...formData, numero: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Tipo:</label>
                <select
                  className="input"
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                  required
                >
                  <option value="Simples">Simples</option>
                  <option value="Duplo">Duplo</option>
                  <option value="Suite">Suíte</option>
                  <option value="Luxo">Luxo</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Capacidade:</label>
                <select
                  className="input"
                  value={formData.capacidade}
                  onChange={(e) => setFormData({...formData, capacidade: e.target.value})}
                  required
                >
                  <option value="1">1 pessoa</option>
                  <option value="2">2 pessoas</option>
                  <option value="3">3 pessoas</option>
                  <option value="4">4 pessoas</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Preço (R$):</label>
                <input
                  type="number"
                  step="0.01"
                  className="input"
                  value={formData.preco}
                  onChange={(e) => setFormData({...formData, preco: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Status:</label>
              <select
                className="input"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                required
              >
                <option value="Disponível">Disponível</option>
                <option value="Ocupado">Ocupado</option>
                <option value="Reservado">Reservado</option>
                <option value="Manutenção">Manutenção</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Descrição:</label>
              <textarea
                className="input"
                value={formData.descricao}
                onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                rows="3"
                style={{ resize: 'vertical' }}
              />
            </div>
            
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <button type="submit" className="button">
                {editingQuarto ? 'Atualizar' : 'Salvar'}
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
              <th>Número</th>
              <th>Tipo</th>
              <th>Capacidade</th>
              <th>Preço</th>
              <th>Status</th>
              <th>Descrição</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {quartos.map((quarto) => (
              <tr key={quarto.id}>
                <td>{quarto.numero}</td>
                <td>
                  <span style={{ 
                    background: getTipoColor(quarto.tipo),
                    padding: '2px 6px',
                    borderRadius: '3px',
                    fontSize: '10px'
                  }}>
                    {quarto.tipo}
                  </span>
                </td>
                <td>{quarto.capacidade} pessoa(s)</td>
                <td>R$ {quarto.preco}</td>
                <td>
                  <span style={{ color: getStatusColor(quarto.status) }}>
                    {quarto.status}
                  </span>
                </td>
                <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {quarto.descricao}
                </td>
                <td>
                  <button 
                    className="button" 
                    onClick={() => handleEdit(quarto)}
                    style={{ marginRight: '4px', padding: '1px 4px', fontSize: '10px' }}
                  >
                    Editar
                  </button>
                  <button 
                    className="button" 
                    onClick={() => handleDelete(quarto.id)}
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
        <span>Total de quartos: {quartos.length}</span>
        <span>Disponíveis: {quartos.filter(q => q.status === 'Disponível').length}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default QuartosWindow;
