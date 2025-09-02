import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import databaseService from '../../services/DatabaseService';

const PerfilHospedeWindow = () => {
  const { currentUser, updateUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('perfil');
  const [formData, setFormData] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [minhasReservas, setMinhasReservas] = useState([]);

  useEffect(() => {
    if (currentUser) {
      setFormData({
        nome: currentUser.nome || '',
        email: currentUser.email || '',
        cpf: currentUser.cpf || '',
        telefone: currentUser.telefone || '',
        endereco: currentUser.endereco || '',
        cidade: currentUser.cidade || '',
        estado: currentUser.estado || '',
        dataNascimento: currentUser.dataNascimento || ''
      });
      
      // Carregar reservas do hóspede
      // Garantir que Paula Fonseca tem reserva de suite
      databaseService.createReservaPaulaFonseca();
      const reservas = databaseService.getAllReservas();
      const reservasDoHospede = reservas.filter(r => r.hospedeId === currentUser.id);
      setMinhasReservas(reservasDoHospede);
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
    setSuccess('');
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const updatedUser = databaseService.updateHospede(currentUser.id, formData);
      if (updatedUser) {
        updateUser(updatedUser);
        setSuccess('Perfil atualizado com sucesso!');
      } else {
        setError('Erro ao atualizar perfil.');
      }
    } catch (error) {
      setError('Erro ao atualizar perfil. Tente novamente.');
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const { senhaAtual, novaSenha, confirmarSenha } = formData;

    if (!senhaAtual || !novaSenha || !confirmarSenha) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (senhaAtual !== currentUser.senha) {
      setError('Senha atual incorreta.');
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setError('As novas senhas não coincidem.');
      return;
    }

    if (novaSenha.length < 6) {
      setError('A nova senha deve ter pelo menos 6 caracteres.');
      return;
    }

    try {
      const updatedUser = databaseService.updateHospede(currentUser.id, { senha: novaSenha });
      if (updatedUser) {
        updateUser(updatedUser);
        setSuccess('Senha alterada com sucesso!');
        setFormData(prev => ({
          ...prev,
          senhaAtual: '',
          novaSenha: '',
          confirmarSenha: ''
        }));
      } else {
        setError('Erro ao alterar senha.');
      }
    } catch (error) {
      setError('Erro ao alterar senha. Tente novamente.');
    }
  };

  const handleLogout = () => {
    logout();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pendente': return '#ffa500';
      case 'confirmada': return '#008000';
      case 'cancelada': return '#ff0000';
      case 'concluida': return '#0000ff';
      default: return '#666';
    }
  };

  if (!currentUser) {
    return (
      <div className="perfil-container">
        <div className="error-message">
          Você precisa fazer login para acessar seu perfil.
        </div>
      </div>
    );
  }

  return (
    <div className="perfil-container">
      <div className="perfil-header">
        <h2>👤 Meu Perfil</h2>
        <div className="user-info">
          <span>Bem-vindo, <strong>{currentUser.nome}</strong>!</span>
          <button onClick={handleLogout} className="btn-logout">Sair</button>
        </div>
      </div>

      <div className="perfil-tabs">
        <button 
          className={activeTab === 'perfil' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('perfil')}
        >
          📝 Meus Dados
        </button>
        <button 
          className={activeTab === 'senha' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('senha')}
        >
          🔒 Alterar Senha
        </button>
        <button 
          className={activeTab === 'reservas' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('reservas')}
        >
          🏨 Minhas Reservas
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {activeTab === 'perfil' && (
        <form onSubmit={handleUpdateProfile} className="perfil-form">
          <div className="form-group">
            <label>Nome Completo</label>
            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>CPF</label>
            <input
              type="text"
              name="cpf"
              value={formData.cpf}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Telefone</label>
            <input
              type="text"
              name="telefone"
              value={formData.telefone}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Data de Nascimento</label>
            <input
              type="date"
              name="dataNascimento"
              value={formData.dataNascimento}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Endereço</label>
            <input
              type="text"
              name="endereco"
              value={formData.endereco}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Cidade</label>
              <input
                type="text"
                name="cidade"
                value={formData.cidade}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Estado</label>
              <input
                type="text"
                name="estado"
                value={formData.estado}
                onChange={handleInputChange}
                maxLength="2"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary">
            Salvar Alterações
          </button>
        </form>
      )}

      {activeTab === 'senha' && (
        <form onSubmit={handleChangePassword} className="perfil-form">
          <div className="form-group">
            <label>Senha Atual</label>
            <input
              type="password"
              name="senhaAtual"
              value={formData.senhaAtual || ''}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Nova Senha</label>
            <input
              type="password"
              name="novaSenha"
              value={formData.novaSenha || ''}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirmar Nova Senha</label>
            <input
              type="password"
              name="confirmarSenha"
              value={formData.confirmarSenha || ''}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Alterar Senha
          </button>
        </form>
      )}

      {activeTab === 'reservas' && (
        <div className="reservas-container">
          <h3>Minhas Reservas</h3>
          
          {minhasReservas.length === 0 ? (
            <div className="no-reservas">
              <p>Você ainda não possui reservas.</p>
              <p>Faça uma reserva através do sistema de reservas!</p>
            </div>
          ) : (
            <div className="reservas-list">
              {minhasReservas.map(reserva => (
                <div key={reserva.id} className="reserva-card">
                  <div className="reserva-header">
                    <span className="reserva-id">#{reserva.id}</span>
                    <span 
                      className="reserva-status"
                      style={{ color: getStatusColor(reserva.status) }}
                    >
                      {reserva.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="reserva-details">
                    <p><strong>Quarto:</strong> {reserva.quartoNumero}</p>
                    <p><strong>Check-in:</strong> {formatDate(reserva.dataCheckin)}</p>
                    <p><strong>Check-out:</strong> {formatDate(reserva.dataCheckout)}</p>
                    <p><strong>Valor:</strong> R$ {reserva.valorTotal?.toFixed(2) || '0,00'}</p>
                    <p><strong>Data da Reserva:</strong> {formatDate(reserva.dataCriacao)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PerfilHospedeWindow;
