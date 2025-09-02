import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const SpaWellnessWindow = () => {
  const [activeTab, setActiveTab] = useState('agendamentos');
  const [agendamentos, setAgendamentos] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [equipamentos, setEquipamentos] = useState([]);
  const [novoAgendamento, setNovoAgendamento] = useState({
    cliente: '',
    servico: '',
    data: '',
    horario: '',
    duracao: 60,
    observacoes: '',
    status: 'Agendado'
  });

  useEffect(() => {
    // Simular carregamento de dados
    const loadData = () => {
      setServicos([
        {
          id: 'SPA001',
          nome: 'Massagem Relaxante',
          descricao: 'Massagem terapêutica para relaxamento total',
          duracao: 60,
          preco: 120.00,
          categoria: 'Massagens',
          disponivel: true
        },
        {
          id: 'SPA002',
          nome: 'Sauna Seca',
          descricao: 'Sauna tradicional para detox e relaxamento',
          duracao: 30,
          preco: 50.00,
          categoria: 'Sauna',
          disponivel: true
        },
        {
          id: 'SPA003',
          nome: 'Hidromassagem',
          descricao: 'Banho de hidromassagem com jatos terapêuticos',
          duracao: 45,
          preco: 80.00,
          categoria: 'Hidroterapia',
          disponivel: true
        },
        {
          id: 'SPA004',
          nome: 'Tratamento Facial',
          descricao: 'Limpeza e hidratação facial profunda',
          duracao: 90,
          preco: 150.00,
          categoria: 'Estética',
          disponivel: true
        },
        {
          id: 'SPA005',
          nome: 'Piscina Aquecida',
          descricao: 'Acesso à piscina aquecida com vista panorâmica',
          duracao: 120,
          preco: 40.00,
          categoria: 'Piscina',
          disponivel: true
        },
        {
          id: 'SPA006',
          nome: 'Yoga & Meditação',
          descricao: 'Sessão de yoga e meditação guiada',
          duracao: 60,
          preco: 70.00,
          categoria: 'Bem-estar',
          disponivel: true
        }
      ]);

      setEquipamentos([
        { id: 'EQ001', nome: 'Mesa de Massagem', status: 'Disponível', proximaManutencao: '2024-08-15' },
        { id: 'EQ002', nome: 'Sauna Seca', status: 'Em Uso', proximaManutencao: '2024-08-20' },
        { id: 'EQ003', nome: 'Hidromassagem', status: 'Disponível', proximaManutencao: '2024-08-25' },
        { id: 'EQ004', nome: 'Piscina Aquecida', status: 'Disponível', proximaManutencao: '2024-09-01' },
        { id: 'EQ005', nome: 'Sala de Yoga', status: 'Disponível', proximaManutencao: '2024-08-30' }
      ]);

      setAgendamentos([
        {
          id: 'AGD001',
          cliente: 'Maria Silva',
          servico: 'Massagem Relaxante',
          data: '2024-07-21',
          horario: '14:00',
          duracao: 60,
          status: 'Agendado',
          observacoes: 'Preferência por massagem suave',
          valor: 120.00
        },
        {
          id: 'AGD002',
          cliente: 'João Santos',
          servico: 'Sauna Seca',
          data: '2024-07-21',
          horario: '16:00',
          duracao: 30,
          status: 'Em Andamento',
          observacoes: '',
          valor: 50.00
        }
      ]);
    };
    loadData();
  }, []);

  const handleSubmitAgendamento = (e) => {
    e.preventDefault();
    if (!novoAgendamento.cliente || !novoAgendamento.servico || !novoAgendamento.data || !novoAgendamento.horario) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const servico = servicos.find(s => s.id === novoAgendamento.servico);
    const newAgendamento = {
      id: `AGD${String(agendamentos.length + 1).padStart(3, '0')}`,
      ...novoAgendamento,
      servico: servico.nome,
      valor: servico.preco,
      status: 'Agendado'
    };

    setAgendamentos(prev => [...prev, newAgendamento]);
    setNovoAgendamento({
      cliente: '',
      servico: '',
      data: '',
      horario: '',
      duracao: 60,
      observacoes: '',
      status: 'Agendado'
    });
    
    soundManager.playSuccess();
    alert('Agendamento realizado com sucesso!');
  };

  const updateAgendamentoStatus = (agendamentoId, newStatus) => {
    soundManager.playClick();
    setAgendamentos(prev => prev.map(agendamento =>
      agendamento.id === agendamentoId ? { ...agendamento, status: newStatus } : agendamento
    ));
  };

  const updateEquipamentoStatus = (equipamentoId, newStatus) => {
    soundManager.playClick();
    setEquipamentos(prev => prev.map(equipamento =>
      equipamento.id === equipamentoId ? { ...equipamento, status: newStatus } : equipamento
    ));
  };

  const getAgendamentosPorStatus = (status) => {
    return agendamentos.filter(agendamento => agendamento.status === status).length;
  };

  const getReceitaTotal = () => {
    return agendamentos
      .filter(agendamento => agendamento.status === 'Concluído')
      .reduce((total, agendamento) => total + agendamento.valor, 0)
      .toFixed(2);
  };

  return (
    <div className="window-content">
      <h3>🧘‍♀️ Spa & Wellness</h3>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'agendamentos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('agendamentos')}
        >
          📅 Agendamentos
        </button>
        <button 
          className={`tab-button ${activeTab === 'servicos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('servicos')}
        >
          🛁 Serviços
        </button>
        <button 
          className={`tab-button ${activeTab === 'equipamentos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('equipamentos')}
        >
          🔧 Equipamentos
        </button>
        <button 
          className={`tab-button ${activeTab === 'relatorios' ? 'active' : ''}`} 
          onClick={() => setActiveTab('relatorios')}
        >
          📊 Relatórios
        </button>
      </div>

      {activeTab === 'agendamentos' && (
        <div className="tab-content">
          <div style={{ display: 'flex', gap: '20px' }}>
            {/* Lista de Agendamentos */}
            <div style={{ flex: 2 }}>
              <h4>Agendamentos do Dia</h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
                gap: '16px',
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                {agendamentos.map(agendamento => (
                  <div 
                    key={agendamento.id}
                    style={{
                      border: '2px outset #c0c0c0',
                      borderRadius: '4px',
                      padding: '12px',
                      background: '#fff'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h5 style={{ margin: 0, color: '#0a246a' }}>#{agendamento.id}</h5>
                      <span style={{ 
                        fontSize: '10px', 
                        padding: '2px 6px',
                        background: agendamento.status === 'Concluído' ? '#d4edda' : 
                                   agendamento.status === 'Em Andamento' ? '#fff3cd' : '#f8d7da',
                        border: '1px solid #ccc',
                        borderRadius: '2px'
                      }}>
                        {agendamento.status}
                      </span>
                    </div>
                    
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Cliente:</strong> {agendamento.cliente}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Serviço:</strong> {agendamento.servico}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Data:</strong> {agendamento.data} às {agendamento.horario}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Duração:</strong> {agendamento.duracao} min
                    </p>
                    
                    {agendamento.observacoes && (
                      <p style={{ fontSize: '10px', margin: '4px 0' }}>
                        <strong>Obs:</strong> {agendamento.observacoes}
                      </p>
                    )}
                    
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      marginTop: '8px',
                      paddingTop: '8px',
                      borderTop: '1px solid #ddd'
                    }}>
                      <strong style={{ fontSize: '12px' }}>
                        R$ {agendamento.valor.toFixed(2)}
                      </strong>
                      
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {agendamento.status === 'Agendado' && (
                          <button 
                            className="button"
                            onClick={() => updateAgendamentoStatus(agendamento.id, 'Em Andamento')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ▶️ Iniciar
                          </button>
                        )}
                        {agendamento.status === 'Em Andamento' && (
                          <button 
                            className="button"
                            onClick={() => updateAgendamentoStatus(agendamento.id, 'Concluído')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ✅ Concluir
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Novo Agendamento */}
            <div style={{ flex: 1 }}>
              <h4>Novo Agendamento</h4>
              <form onSubmit={handleSubmitAgendamento} className="form-98">
                <div className="form-group">
                  <label>Cliente:</label>
                  <input 
                    type="text" 
                    value={novoAgendamento.cliente}
                    onChange={(e) => setNovoAgendamento(prev => ({ ...prev, cliente: e.target.value }))}
                    placeholder="Nome do cliente"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Serviço:</label>
                  <select 
                    value={novoAgendamento.servico}
                    onChange={(e) => {
                      const servico = servicos.find(s => s.id === e.target.value);
                      setNovoAgendamento(prev => ({ 
                        ...prev, 
                        servico: e.target.value,
                        duracao: servico ? servico.duracao : 60
                      }));
                    }}
                    required
                  >
                    <option value="">Selecione um serviço</option>
                    {servicos.map(servico => (
                      <option key={servico.id} value={servico.id}>
                        {servico.nome} - R$ {servico.preco.toFixed(2)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Data:</label>
                  <input 
                    type="date" 
                    value={novoAgendamento.data}
                    onChange={(e) => setNovoAgendamento(prev => ({ ...prev, data: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Horário:</label>
                  <input 
                    type="time" 
                    value={novoAgendamento.horario}
                    onChange={(e) => setNovoAgendamento(prev => ({ ...prev, horario: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Duração (min):</label>
                  <input 
                    type="number" 
                    value={novoAgendamento.duracao}
                    onChange={(e) => setNovoAgendamento(prev => ({ ...prev, duracao: parseInt(e.target.value) }))}
                    min="15"
                    max="180"
                  />
                </div>

                <div className="form-group">
                  <label>Observações:</label>
                  <textarea 
                    value={novoAgendamento.observacoes}
                    onChange={(e) => setNovoAgendamento(prev => ({ ...prev, observacoes: e.target.value }))}
                    rows="3"
                  />
                </div>

                <button type="submit" className="button">
                  📅 Agendar
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'servicos' && (
        <div className="tab-content">
          <h4>Catálogo de Serviços</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '16px'
          }}>
            {servicos.map(servico => (
              <div 
                key={servico.id}
                style={{
                  border: '2px outset #c0c0c0',
                  borderRadius: '4px',
                  padding: '12px',
                  background: servico.disponivel ? '#fff' : '#f0f0f0',
                  opacity: servico.disponivel ? 1 : 0.6
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '24px', marginRight: '8px' }}>
                    {servico.categoria === 'Massagens' ? '💆‍♀️' :
                     servico.categoria === 'Sauna' ? '🔥' :
                     servico.categoria === 'Hidroterapia' ? '💧' :
                     servico.categoria === 'Estética' ? '✨' :
                     servico.categoria === 'Piscina' ? '🏊‍♀️' : '🧘‍♀️'}
                  </span>
                  <div>
                    <h5 style={{ margin: 0, color: '#0a246a' }}>{servico.nome}</h5>
                    <span style={{ fontSize: '10px', color: '#666' }}>{servico.categoria}</span>
                  </div>
                </div>
                <p style={{ fontSize: '11px', margin: '8px 0', color: '#333' }}>
                  {servico.descricao}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', color: '#0a246a' }}>
                    R$ {servico.preco.toFixed(2)}
                  </span>
                  <span style={{ fontSize: '10px', color: '#666' }}>
                    {servico.duracao} min
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'equipamentos' && (
        <div className="tab-content">
          <h4>Controle de Equipamentos</h4>
          <table className="table-98">
            <thead>
              <tr>
                <th>Equipamento</th>
                <th>Status</th>
                <th>Próxima Manutenção</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {equipamentos.map(equipamento => (
                <tr key={equipamento.id}>
                  <td>{equipamento.nome}</td>
                  <td>
                    <span style={{ 
                      fontSize: '10px',
                      padding: '2px 4px',
                      background: equipamento.status === 'Disponível' ? '#d4edda' : '#f8d7da',
                      border: '1px solid #ccc',
                      borderRadius: '2px'
                    }}>
                      {equipamento.status}
                    </span>
                  </td>
                  <td>{equipamento.proximaManutencao}</td>
                  <td>
                    <button 
                      className="button"
                      onClick={() => updateEquipamentoStatus(equipamento.id, 
                        equipamento.status === 'Disponível' ? 'Em Uso' : 'Disponível')}
                      style={{ fontSize: '10px', padding: '2px 6px' }}
                    >
                      {equipamento.status === 'Disponível' ? '🔒 Ocupar' : '🔓 Liberar'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'relatorios' && (
        <div className="tab-content">
          <h4>Relatórios de Spa & Wellness</h4>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '16px',
            marginBottom: '20px'
          }}>
            <div style={{ 
              background: '#d4edda', 
              border: '1px solid #c3e6cb', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#155724' }}>💰 Receita Total</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#155724' }}>
                R$ {getReceitaTotal()}
              </p>
            </div>
            
            <div style={{ 
              background: '#fff3cd', 
              border: '1px solid #ffeaa7', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#856404' }}>📅 Agendados</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#856404' }}>
                {getAgendamentosPorStatus('Agendado')}
              </p>
            </div>
            
            <div style={{ 
              background: '#cce5ff', 
              border: '1px solid #99d6ff', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#004085' }}>🔄 Em Andamento</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#004085' }}>
                {getAgendamentosPorStatus('Em Andamento')}
              </p>
            </div>
            
            <div style={{ 
              background: '#d1ecf1', 
              border: '1px solid #bee5eb', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#0c5460' }}>✅ Concluídos</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#0c5460' }}>
                {getAgendamentosPorStatus('Concluído')}
              </p>
            </div>
          </div>

          <div style={{ 
            background: '#f8f9fa', 
            border: '1px solid #dee2e6', 
            padding: '12px',
            borderRadius: '4px'
          }}>
            <h5>📊 Serviços Mais Populares</h5>
            <div style={{ fontSize: '11px' }}>
              {servicos.map(servico => {
                const agendamentosServico = agendamentos.filter(a => a.servico === servico.nome).length;
                return (
                  <div key={servico.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '2px 0'
                  }}>
                    <span>{servico.nome}:</span>
                    <span>{agendamentosServico} agendamentos</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Spa & Wellness - {activeTab}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default SpaWellnessWindow;
