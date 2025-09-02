import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const ManutencaoWindow = () => {
  const [activeTab, setActiveTab] = useState('ordens');
  const [ordens, setOrdens] = useState([]);
  const [tecnicos, setTecnicos] = useState([]);
  const [equipamentos, setEquipamentos] = useState([]);
  const [novaOrdem, setNovaOrdem] = useState({
    tipo: '',
    local: '',
    equipamento: '',
    descricao: '',
    prioridade: 'Média',
    tecnico: '',
    status: 'Aberta'
  });

  useEffect(() => {
    // Simular carregamento de dados
    const loadData = () => {
      setTecnicos([
        {
          id: 'TEC001',
          nome: 'Carlos Silva',
          especialidade: 'Elétrica',
          disponivel: true,
          telefone: '(11) 99999-1111'
        },
        {
          id: 'TEC002',
          nome: 'Ana Santos',
          especialidade: 'Hidráulica',
          disponivel: true,
          telefone: '(11) 99999-2222'
        },
        {
          id: 'TEC003',
          nome: 'Pedro Costa',
          especialidade: 'Ar Condicionado',
          disponivel: false,
          telefone: '(11) 99999-3333'
        },
        {
          id: 'TEC004',
          nome: 'Maria Oliveira',
          especialidade: 'Geral',
          disponivel: true,
          telefone: '(11) 99999-4444'
        }
      ]);

      setEquipamentos([
        { id: 'EQ001', nome: 'Ar Condicionado Quarto 101', tipo: 'Ar Condicionado', status: 'Funcionando', proximaManutencao: '2024-08-15' },
        { id: 'EQ002', nome: 'Elevador Principal', tipo: 'Elevador', status: 'Funcionando', proximaManutencao: '2024-08-20' },
        { id: 'EQ003', nome: 'Caldeira', tipo: 'Aquecimento', status: 'Funcionando', proximaManutencao: '2024-08-25' },
        { id: 'EQ004', nome: 'Sistema de Incêndio', tipo: 'Segurança', status: 'Funcionando', proximaManutencao: '2024-09-01' },
        { id: 'EQ005', nome: 'Gerador', tipo: 'Energia', status: 'Funcionando', proximaManutencao: '2024-08-30' },
        { id: 'EQ006', nome: 'Bomba de Água', tipo: 'Hidráulica', status: 'Funcionando', proximaManutencao: '2024-09-05' }
      ]);

      setOrdens([
        {
          id: 'MAN001',
          tipo: 'Corretiva',
          local: 'Quarto 205',
          equipamento: 'Ar Condicionado',
          descricao: 'Ar condicionado não está resfriando',
          prioridade: 'Alta',
          tecnico: 'Pedro Costa',
          status: 'Em Andamento',
          dataAbertura: '2024-07-21 09:00',
          dataConclusao: null,
          observacoes: 'Verificar gás refrigerante'
        },
        {
          id: 'MAN002',
          tipo: 'Preventiva',
          local: 'Elevador Principal',
          equipamento: 'Elevador',
          descricao: 'Manutenção preventiva mensal',
          prioridade: 'Média',
          tecnico: 'Carlos Silva',
          status: 'Aberta',
          dataAbertura: '2024-07-21 08:00',
          dataConclusao: null,
          observacoes: 'Agendada para amanhã'
        },
        {
          id: 'MAN003',
          tipo: 'Corretiva',
          local: 'Cozinha',
          equipamento: 'Fogão Industrial',
          descricao: 'Fogão não está acendendo',
          prioridade: 'Alta',
          tecnico: 'Ana Santos',
          status: 'Concluída',
          dataAbertura: '2024-07-20 14:00',
          dataConclusao: '2024-07-20 16:30',
          observacoes: 'Válvula de gás substituída'
        }
      ]);
    };
    loadData();
  }, []);

  const handleSubmitOrdem = (e) => {
    e.preventDefault();
    if (!novaOrdem.tipo || !novaOrdem.local || !novaOrdem.descricao) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const newOrdem = {
      id: `MAN${String(ordens.length + 1).padStart(3, '0')}`,
      ...novaOrdem,
      dataAbertura: new Date().toLocaleString('pt-BR'),
      dataConclusao: null
    };

    setOrdens(prev => [...prev, newOrdem]);
    setNovaOrdem({
      tipo: '',
      local: '',
      equipamento: '',
      descricao: '',
      prioridade: 'Média',
      tecnico: '',
      status: 'Aberta'
    });
    
    soundManager.playSuccess();
    alert('Ordem de serviço criada com sucesso!');
  };

  const updateOrdemStatus = (ordemId, newStatus) => {
    soundManager.playClick();
    setOrdens(prev => prev.map(ordem =>
      ordem.id === ordemId 
        ? { 
            ...ordem, 
            status: newStatus,
            dataConclusao: newStatus === 'Concluída' ? new Date().toLocaleString('pt-BR') : ordem.dataConclusao
          } 
        : ordem
    ));
  };

  const updateEquipamentoStatus = (equipamentoId, newStatus) => {
    soundManager.playClick();
    setEquipamentos(prev => prev.map(equipamento =>
      equipamento.id === equipamentoId ? { ...equipamento, status: newStatus } : equipamento
    ));
  };

  const getOrdensPorStatus = (status) => {
    return ordens.filter(ordem => ordem.status === status).length;
  };

  const getOrdensPorPrioridade = (prioridade) => {
    return ordens.filter(ordem => ordem.prioridade === prioridade).length;
  };

  const getTecnicosDisponiveis = () => {
    return tecnicos.filter(tecnico => tecnico.disponivel).length;
  };

  return (
    <div className="window-content">
      <h3>🔧 Manutenção</h3>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'ordens' ? 'active' : ''}`} 
          onClick={() => setActiveTab('ordens')}
        >
          📋 Ordens
        </button>
        <button 
          className={`tab-button ${activeTab === 'tecnicos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('tecnicos')}
        >
          👨‍🔧 Técnicos
        </button>
        <button 
          className={`tab-button ${activeTab === 'equipamentos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('equipamentos')}
        >
          ⚙️ Equipamentos
        </button>
        <button 
          className={`tab-button ${activeTab === 'relatorios' ? 'active' : ''}`} 
          onClick={() => setActiveTab('relatorios')}
        >
          📊 Relatórios
        </button>
      </div>

      {activeTab === 'ordens' && (
        <div className="tab-content">
          <div style={{ display: 'flex', gap: '20px' }}>
            {/* Lista de Ordens */}
            <div style={{ flex: 2 }}>
              <h4>Ordens de Serviço</h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
                gap: '16px',
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                {ordens.map(ordem => (
                  <div 
                    key={ordem.id}
                    style={{
                      border: '2px outset #c0c0c0',
                      borderRadius: '4px',
                      padding: '12px',
                      background: '#fff'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h5 style={{ margin: 0, color: '#0a246a' }}>#{ordem.id}</h5>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <span style={{ 
                          fontSize: '10px', 
                          padding: '2px 6px',
                          background: ordem.status === 'Concluída' ? '#d4edda' : 
                                     ordem.status === 'Em Andamento' ? '#fff3cd' : '#f8d7da',
                          border: '1px solid #ccc',
                          borderRadius: '2px'
                        }}>
                          {ordem.status}
                        </span>
                        <span style={{ 
                          fontSize: '10px', 
                          padding: '2px 6px',
                          background: ordem.prioridade === 'Alta' ? '#f8d7da' : 
                                     ordem.prioridade === 'Média' ? '#fff3cd' : '#d4edda',
                          border: '1px solid #ccc',
                          borderRadius: '2px'
                        }}>
                          {ordem.prioridade}
                        </span>
                      </div>
                    </div>
                    
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Tipo:</strong> {ordem.tipo}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Local:</strong> {ordem.local}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Equipamento:</strong> {ordem.equipamento}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Descrição:</strong> {ordem.descricao}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Técnico:</strong> {ordem.tecnico || 'Não atribuído'}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Aberta em:</strong> {ordem.dataAbertura}
                    </p>
                    
                    {ordem.dataConclusao && (
                      <p style={{ fontSize: '11px', margin: '4px 0' }}>
                        <strong>Concluída em:</strong> {ordem.dataConclusao}
                      </p>
                    )}
                    
                    {ordem.observacoes && (
                      <p style={{ fontSize: '10px', margin: '4px 0' }}>
                        <strong>Obs:</strong> {ordem.observacoes}
                      </p>
                    )}
                    
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'flex-end',
                      marginTop: '8px',
                      paddingTop: '8px',
                      borderTop: '1px solid #ddd'
                    }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {ordem.status === 'Aberta' && (
                          <button 
                            className="button"
                            onClick={() => updateOrdemStatus(ordem.id, 'Em Andamento')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ▶️ Iniciar
                          </button>
                        )}
                        {ordem.status === 'Em Andamento' && (
                          <button 
                            className="button"
                            onClick={() => updateOrdemStatus(ordem.id, 'Concluída')}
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

            {/* Nova Ordem */}
            <div style={{ flex: 1 }}>
              <h4>Nova Ordem de Serviço</h4>
              <form onSubmit={handleSubmitOrdem} className="form-98">
                <div className="form-group">
                  <label>Tipo:</label>
                  <select 
                    value={novaOrdem.tipo}
                    onChange={(e) => setNovaOrdem(prev => ({ ...prev, tipo: e.target.value }))}
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    <option value="Corretiva">Corretiva</option>
                    <option value="Preventiva">Preventiva</option>
                    <option value="Preditiva">Preditiva</option>
                    <option value="Emergencial">Emergencial</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Local:</label>
                  <input 
                    type="text" 
                    value={novaOrdem.local}
                    onChange={(e) => setNovaOrdem(prev => ({ ...prev, local: e.target.value }))}
                    placeholder="Ex: Quarto 101, Cozinha, etc."
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Equipamento:</label>
                  <select 
                    value={novaOrdem.equipamento}
                    onChange={(e) => setNovaOrdem(prev => ({ ...prev, equipamento: e.target.value }))}
                  >
                    <option value="">Selecione o equipamento</option>
                    {equipamentos.map(equipamento => (
                      <option key={equipamento.id} value={equipamento.nome}>
                        {equipamento.nome}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Descrição do Problema:</label>
                  <textarea 
                    value={novaOrdem.descricao}
                    onChange={(e) => setNovaOrdem(prev => ({ ...prev, descricao: e.target.value }))}
                    rows="3"
                    placeholder="Descreva o problema ou serviço necessário"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Prioridade:</label>
                  <select 
                    value={novaOrdem.prioridade}
                    onChange={(e) => setNovaOrdem(prev => ({ ...prev, prioridade: e.target.value }))}
                  >
                    <option value="Baixa">Baixa</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                    <option value="Crítica">Crítica</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Técnico:</label>
                  <select 
                    value={novaOrdem.tecnico}
                    onChange={(e) => setNovaOrdem(prev => ({ ...prev, tecnico: e.target.value }))}
                  >
                    <option value="">Selecione um técnico</option>
                    {tecnicos.filter(tecnico => tecnico.disponivel).map(tecnico => (
                      <option key={tecnico.id} value={tecnico.nome}>
                        {tecnico.nome} - {tecnico.especialidade}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="button">
                  🔧 Criar Ordem
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tecnicos' && (
        <div className="tab-content">
          <h4>Equipe de Técnicos</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '16px'
          }}>
            {tecnicos.map(tecnico => (
              <div 
                key={tecnico.id}
                style={{
                  border: '2px outset #c0c0c0',
                  borderRadius: '4px',
                  padding: '12px',
                  background: '#fff'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '24px', marginRight: '8px' }}>👨‍🔧</span>
                  <div>
                    <h5 style={{ margin: 0, color: '#0a246a' }}>{tecnico.nome}</h5>
                    <span style={{ fontSize: '10px', color: '#666' }}>{tecnico.especialidade}</span>
                  </div>
                </div>
                <p style={{ fontSize: '11px', margin: '8px 0', color: '#333' }}>
                  <strong>Telefone:</strong> {tecnico.telefone}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ 
                    fontSize: '10px',
                    padding: '2px 4px',
                    background: tecnico.disponivel ? '#d4edda' : '#f8d7da',
                    border: '1px solid #ccc',
                    borderRadius: '2px'
                  }}>
                    {tecnico.disponivel ? 'Disponível' : 'Ocupado'}
                  </span>
                  <span style={{ fontSize: '10px', color: '#666' }}>
                    {ordens.filter(ordem => ordem.tecnico === tecnico.nome && ordem.status !== 'Concluída').length} ordens ativas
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
                <th>Tipo</th>
                <th>Status</th>
                <th>Próxima Manutenção</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {equipamentos.map(equipamento => (
                <tr key={equipamento.id}>
                  <td>{equipamento.nome}</td>
                  <td>{equipamento.tipo}</td>
                  <td>
                    <span style={{ 
                      fontSize: '10px',
                      padding: '2px 4px',
                      background: equipamento.status === 'Funcionando' ? '#d4edda' : '#f8d7da',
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
                        equipamento.status === 'Funcionando' ? 'Com Problema' : 'Funcionando')}
                      style={{ fontSize: '10px', padding: '2px 6px' }}
                    >
                      {equipamento.status === 'Funcionando' ? '⚠️ Reportar' : '✅ Corrigir'}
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
          <h4>Relatórios de Manutenção</h4>
          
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
              <h5 style={{ margin: 0, color: '#155724' }}>📋 Ordens Abertas</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#155724' }}>
                {getOrdensPorStatus('Aberta')}
              </p>
            </div>
            
            <div style={{ 
              background: '#fff3cd', 
              border: '1px solid #ffeaa7', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#856404' }}>🔄 Em Andamento</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#856404' }}>
                {getOrdensPorStatus('Em Andamento')}
              </p>
            </div>
            
            <div style={{ 
              background: '#cce5ff', 
              border: '1px solid #99d6ff', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#004085' }}>✅ Concluídas</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#004085' }}>
                {getOrdensPorStatus('Concluída')}
              </p>
            </div>
            
            <div style={{ 
              background: '#d1ecf1', 
              border: '1px solid #bee5eb', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#0c5460' }}>👨‍🔧 Técnicos Disponíveis</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#0c5460' }}>
                {getTecnicosDisponiveis()}
              </p>
            </div>
          </div>

          <div style={{ 
            background: '#f8f9fa', 
            border: '1px solid #dee2e6', 
            padding: '12px',
            borderRadius: '4px'
          }}>
            <h5>📊 Ordens por Prioridade</h5>
            <div style={{ fontSize: '11px' }}>
              {['Crítica', 'Alta', 'Média', 'Baixa'].map(prioridade => {
                const ordensPrioridade = getOrdensPorPrioridade(prioridade);
                return (
                  <div key={prioridade} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '2px 0'
                  }}>
                    <span>{prioridade}:</span>
                    <span>{ordensPrioridade} ordens</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Manutenção - {activeTab}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default ManutencaoWindow;
