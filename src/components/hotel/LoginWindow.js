import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import databaseService from '../../services/DatabaseService';

const LoginWindow = () => {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    cpf: '',
    telefone: '',
    endereco: '',
    cidade: '',
    estado: '',
    dataNascimento: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
    setSuccess('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.email || !formData.senha) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    const user = databaseService.authenticateUser(formData.email, formData.senha);
    
    if (user) {
      login(user);
      setSuccess('Login realizado com sucesso!');
      setTimeout(() => {
        // Fechar janela após login bem-sucedido
        window.close();
      }, 1500);
    } else {
      setError('Email ou senha incorretos.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validações
    if (!formData.nome || !formData.email || !formData.senha || !formData.cpf) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (formData.senha !== formData.confirmarSenha) {
      setError('As senhas não coincidem.');
      return;
    }

    if (formData.senha.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    // Verificar se email já existe
    const existingUser = databaseService.getHospedeByEmail(formData.email);
    if (existingUser) {
      setError('Este email já está cadastrado.');
      return;
    }

    try {
      const novoHospede = databaseService.createHospede({
        nome: formData.nome,
        email: formData.email,
        senha: formData.senha,
        cpf: formData.cpf,
        telefone: formData.telefone,
        endereco: formData.endereco,
        cidade: formData.cidade,
        estado: formData.estado,
        dataNascimento: formData.dataNascimento
      });

      setSuccess('Cadastro realizado com sucesso! Faça login para continuar.');
      setIsLogin(true);
      setFormData({
        nome: '',
        email: '',
        senha: '',
        confirmarSenha: '',
        cpf: '',
        telefone: '',
        endereco: '',
        cidade: '',
        estado: '',
        dataNascimento: ''
      });
    } catch (error) {
      setError('Erro ao criar cadastro. Tente novamente.');
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setFormData({
      nome: '',
      email: '',
      senha: '',
      confirmarSenha: '',
      cpf: '',
      telefone: '',
      endereco: '',
      cidade: '',
      estado: '',
      dataNascimento: ''
    });
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <h2>🏨 Sistema Hotel - {isLogin ? 'Login' : 'Cadastro'}</h2>
        <p>{isLogin ? 'Faça login para acessar sua conta' : 'Crie sua conta de hóspede'}</p>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={isLogin ? handleLogin : handleRegister} className="login-form">
        {!isLogin && (
          <>
            <div className="form-group">
              <label>Nome Completo *</label>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleInputChange}
                placeholder="Digite seu nome completo"
                required
              />
            </div>

            <div className="form-group">
              <label>CPF *</label>
              <input
                type="text"
                name="cpf"
                value={formData.cpf}
                onChange={handleInputChange}
                placeholder="000.000.000-00"
                required
              />
            </div>

            <div className="form-group">
              <label>Telefone</label>
              <input
                type="text"
                name="telefone"
                value={formData.telefone}
                onChange={handleInputChange}
                placeholder="(11) 99999-9999"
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
                placeholder="Rua, número, bairro"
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
                  placeholder="Cidade"
                />
              </div>
              <div className="form-group">
                <label>Estado</label>
                <input
                  type="text"
                  name="estado"
                  value={formData.estado}
                  onChange={handleInputChange}
                  placeholder="UF"
                  maxLength="2"
                />
              </div>
            </div>
          </>
        )}

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="seu@email.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Senha *</label>
          <input
            type="password"
            name="senha"
            value={formData.senha}
            onChange={handleInputChange}
            placeholder="Digite sua senha"
            required
          />
        </div>

        {!isLogin && (
          <div className="form-group">
            <label>Confirmar Senha *</label>
            <input
              type="password"
              name="confirmarSenha"
              value={formData.confirmarSenha}
              onChange={handleInputChange}
              placeholder="Confirme sua senha"
              required
            />
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {isLogin ? 'Entrar' : 'Cadastrar'}
          </button>
          
          <button type="button" onClick={toggleMode} className="btn-secondary">
            {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça login'}
          </button>
        </div>
      </form>

      <div className="login-footer">
        <p>💡 Dica: Use os dados de exemplo para testar:</p>
        <p><strong>Email:</strong> joao@email.com | <strong>Senha:</strong> 123456</p>
        <p><strong>Email:</strong> maria@email.com | <strong>Senha:</strong> 123456</p>
        <p><strong>Email:</strong> paula.fonseca@email.com | <strong>Senha:</strong> 123456</p>
      </div>
    </div>
  );
};

export default LoginWindow;
