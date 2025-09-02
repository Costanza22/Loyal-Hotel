import React, { useState, useEffect } from 'react';
import databaseService from '../../services/DatabaseService';

const HospedesWindow = () => {
  const [hospedes, setHospedes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingHospede, setEditingHospede] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    nome: '',
    cpf: '',
    telefone: '',
    email: '',
    endereco: '',
    cidade: '',
    estado: '',
    dataNascimento: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadHospedes();
  }, []);

  const loadHospedes = () => {
    // Garantir que Paula Fonseca existe no banco
    databaseService.addPaulaFonseca();
    // Criar reserva de suite para Paula Fonseca
    databaseService.createReservaPaulaFonseca();
    const hospedesData = databaseService.getAllHospedes();
    setHospedes(hospedesData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingHospede) {
        // Atualizar hóspede existente
        const updatedHospede = databaseService.updateHospede(editingHospede.id, formData);
        if (updatedHospede) {
          setSuccess('Hóspede atualizado com sucesso!');
          loadHospedes();
          resetForm();
        } else {
          setError('Erro ao atualizar hóspede.');
        }
      } else {
        // Criar novo hóspede
        const newHospede = databaseService.createHospede(formData);
        if (newHospede) {
          setSuccess('Hóspede cadastrado com sucesso!');
          loadHospedes();
          resetForm();
        } else {
          setError('Erro ao cadastrar hóspede.');
        }
      }
    } catch (error) {
      setError('Erro ao processar solicitação. Tente novamente.');
    }
  };

  const resetForm = () => {
    setFormData({
      id: '',
      nome: '',
      cpf: '',
      telefone: '',
      email: '',
      endereco: '',
      cidade: '',
      estado: '',
      dataNascimento: ''
    });
    setShowForm(false);
    setEditingHospede(null);
    setError('');
    setSuccess('');
  };

  const handleEdit = (hospede) => {
    setFormData(hospede);
    setEditingHospede(hospede);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este hóspede?')) {
      try {
        const success = databaseService.deleteHospede(id);
        if (success) {
          setSuccess('Hóspede excluído com sucesso!');
          loadHospedes();
        } else {
          setError('Erro ao excluir hóspede.');
        }
      } catch (error) {
        setError('Erro ao excluir hóspede. Tente novamente.');
      }
    }
  };

  return (
    <div>
      {error && <div className="error-message" style={{ marginBottom: '16px' }}>{error}</div>}
      {success && <div className="success-message" style={{ marginBottom: '16px' }}>{success}</div>}
      
      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px' }}>
        <button 
          className="button" 
          onClick={() => setShowForm(true)}
        >
          Novo Hóspede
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
            {editingHospede ? 'Editar Hóspede' : 'Novo Hóspede'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nome Completo:</label>
                <input
                  type="text"
                  className="input"
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">CPF:</label>
                <input
                  type="text"
                  className="input"
                  value={formData.cpf}
                  onChange={(e) => setFormData({...formData, cpf: e.target.value})}
                  placeholder="000.000.000-00"
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Telefone:</label>
                <input
                  type="text"
                  className="input"
                  value={formData.telefone}
                  onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                  placeholder="(00) 00000-0000"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">E-mail:</label>
                <input
                  type="email"
                  className="input"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Data de Nascimento:</label>
              <input
                type="date"
                className="input"
                value={formData.dataNascimento}
                onChange={(e) => setFormData({...formData, dataNascimento: e.target.value})}
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Endereço:</label>
              <input
                type="text"
                className="input"
                value={formData.endereco}
                onChange={(e) => setFormData({...formData, endereco: e.target.value})}
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Cidade:</label>
                <input
                  type="text"
                  className="input"
                  value={formData.cidade}
                  onChange={(e) => setFormData({...formData, cidade: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Estado:</label>
                <select
                  className="input"
                  value={formData.estado}
                  onChange={(e) => setFormData({...formData, estado: e.target.value})}
                  required
                >
                  <option value="">Selecione</option>
                  <option value="AC">AC</option>
                  <option value="AL">AL</option>
                  <option value="AP">AP</option>
                  <option value="AM">AM</option>
                  <option value="BA">BA</option>
                  <option value="CE">CE</option>
                  <option value="DF">DF</option>
                  <option value="ES">ES</option>
                  <option value="GO">GO</option>
                  <option value="MA">MA</option>
                  <option value="MT">MT</option>
                  <option value="MS">MS</option>
                  <option value="MG">MG</option>
                  <option value="PA">PA</option>
                  <option value="PB">PB</option>
                  <option value="PR">PR</option>
                  <option value="PE">PE</option>
                  <option value="PI">PI</option>
                  <option value="RJ">RJ</option>
                  <option value="RN">RN</option>
                  <option value="RS">RS</option>
                  <option value="RO">RO</option>
                  <option value="RR">RR</option>
                  <option value="SC">SC</option>
                  <option value="SP">SP</option>
                  <option value="SE">SE</option>
                  <option value="TO">TO</option>
                </select>
              </div>
            </div>
            
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <button type="submit" className="button">
                {editingHospede ? 'Atualizar' : 'Salvar'}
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
              <th>Nome</th>
              <th>CPF</th>
              <th>Telefone</th>
              <th>E-mail</th>
              <th>Cidade</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {hospedes.map((hospede) => (
              <tr key={hospede.id}>
                <td>{hospede.id}</td>
                <td>{hospede.nome}</td>
                <td>{hospede.cpf}</td>
                <td>{hospede.telefone}</td>
                <td>{hospede.email}</td>
                <td>{hospede.cidade}/{hospede.estado}</td>
                <td>
                  <button 
                    className="button" 
                    onClick={() => handleEdit(hospede)}
                    style={{ marginRight: '4px', padding: '1px 4px', fontSize: '10px' }}
                  >
                    Editar
                  </button>
                  <button 
                    className="button" 
                    onClick={() => handleDelete(hospede.id)}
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
        <span>Total de hóspedes: {hospedes.length}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default HospedesWindow;
