import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const MarketingWindow = () => {
  const [activeTab, setActiveTab] = useState('campanhas');
  const [campanhas, setCampanhas] = useState([]);
  const [promocoes, setPromocoes] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [novaCampanha, setNovaCampanha] = useState({
    nome: '',
    tipo: '',
    descricao: '',
    dataInicio: '',
    dataFim: '',
    orcamento: 0,
    status: 'Planejada'
  });

  useEffect(() => {
    // Simular carregamento de dados
    const loadData = () => {
      setCampanhas([
        {
          id: 'CAMP001',
          nome: 'Promoção de Verão',
          tipo: 'Promocional',
          descricao: 'Desconto de 30% em estadias de 3 dias ou mais',
          dataInicio: '2024-12-01',
          dataFim: '2024-02-28',
          orcamento: 5000.00,
          status: 'Ativa',
          alcance: 1500,
          conversao: 8.5
        },
        {
          id: 'CAMP002',
          nome: 'Fidelidade Premium',
          tipo: 'Fidelidade',
          descricao: 'Programa de pontos para clientes frequentes',
          dataInicio: '2024-01-01',
          dataFim: '2024-12-31',
          orcamento: 2000.00,
          status: 'Ativa',
          alcance: 800,
          conversao: 12.3
        },
        {
          id: 'CAMP003',
          nome: 'Pacote Romântico',
          tipo: 'Produto',
          descricao: 'Pacote especial para casais com jantar e spa',
          dataInicio: '2024-02-01',
          dataFim: '2024-02-29',
          orcamento: 3000.00,
          status: 'Planejada',
          alcance: 0,
          conversao: 0
        }
      ]);

      setPromocoes([
        {
          id: 'PROM001',
          nome: 'Desconto de 20%',
          tipo: 'Desconto',
          valor: 20,
          condicoes: 'Estadia mínima de 2 dias',
          dataInicio: '2024-07-21',
          dataFim: '2024-07-31',
          status: 'Ativa',
          utilizacoes: 45
        },
        {
          id: 'PROM002',
          nome: '3ª Noite Grátis',
          tipo: 'Gratuidade',
          valor: 100,
          condicoes: 'Estadia mínima de 3 dias',
          dataInicio: '2024-07-15',
          dataFim: '2024-08-15',
          status: 'Ativa',
          utilizacoes: 23
        },
        {
          id: 'PROM003',
          nome: 'Pacote Família',
          tipo: 'Pacote',
          valor: 15,
          condicoes: 'Famílias com crianças até 12 anos',
          dataInicio: '2024-08-01',
          dataFim: '2024-08-31',
          status: 'Planejada',
          utilizacoes: 0
        }
      ]);

      setClientes([
        {
          id: 'CLI001',
          nome: 'Maria Silva',
          email: 'maria@email.com',
          telefone: '(11) 99999-1111',
          tipo: 'Frequente',
          pontos: 1250,
          ultimaVisita: '2024-07-15',
          totalGasto: 2500.00
        },
        {
          id: 'CLI002',
          nome: 'João Santos',
          email: 'joao@email.com',
          telefone: '(11) 99999-2222',
          tipo: 'VIP',
          pontos: 3500,
          ultimaVisita: '2024-07-20',
          totalGasto: 8500.00
        },
        {
          id: 'CLI003',
          nome: 'Ana Costa',
          email: 'ana@email.com',
          telefone: '(11) 99999-3333',
          tipo: 'Novo',
          pontos: 150,
          ultimaVisita: '2024-07-18',
          totalGasto: 800.00
        }
      ]);
    };
    loadData();
  }, []);

  const handleSubmitCampanha = (e) => {
    e.preventDefault();
    if (!novaCampanha.nome || !novaCampanha.tipo || !novaCampanha.dataInicio) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const newCampanha = {
      id: `CAMP${String(campanhas.length + 1).padStart(3, '0')}`,
      ...novaCampanha,
      alcance: 0,
      conversao: 0
    };

    setCampanhas(prev => [...prev, newCampanha]);
    setNovaCampanha({
      nome: '',
      tipo: '',
      descricao: '',
      dataInicio: '',
      dataFim: '',
      orcamento: 0,
      status: 'Planejada'
    });
    
    soundManager.playSuccess();
    alert('Campanha criada com sucesso!');
  };

  const updateCampanhaStatus = (campanhaId, newStatus) => {
    soundManager.playClick();
    setCampanhas(prev => prev.map(campanha =>
      campanha.id === campanhaId ? { ...campanha, status: newStatus } : campanha
    ));
  };

  const updatePromocaoStatus = (promocaoId, newStatus) => {
    soundManager.playClick();
    setPromocoes(prev => prev.map(promocao =>
      promocao.id === promocaoId ? { ...promocao, status: newStatus } : promocao
    ));
  };

  const getCampanhasPorStatus = (status) => {
    return campanhas.filter(campanha => campanha.status === status).length;
  };

  const getPromocoesAtivas = () => {
    return promocoes.filter(promocao => promocao.status === 'Ativa').length;
  };

  const getClientesVIP = () => {
    return clientes.filter(cliente => cliente.tipo === 'VIP').length;
  };

  const getReceitaTotal = () => {
    return clientes.reduce((total, cliente) => total + cliente.totalGasto, 0).toFixed(2);
  };

  return (
    <div className="window-content">
      <h3>📢 Marketing</h3>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'campanhas' ? 'active' : ''}`} 
          onClick={() => setActiveTab('campanhas')}
        >
          📢 Campanhas
        </button>
        <button 
          className={`tab-button ${activeTab === 'promocoes' ? 'active' : ''}`} 
          onClick={() => setActiveTab('promocoes')}
        >
          🎯 Promoções
        </button>
        <button 
          className={`tab-button ${activeTab === 'fidelidade' ? 'active' : ''}`} 
          onClick={() => setActiveTab('fidelidade')}
        >
          💎 Fidelidade
        </button>
        <button 
          className={`tab-button ${activeTab === 'relatorios' ? 'active' : ''}`} 
          onClick={() => setActiveTab('relatorios')}
        >
          📊 Relatórios
        </button>
      </div>

      {activeTab === 'campanhas' && (
        <div className="tab-content">
          <div style={{ display: 'flex', gap: '20px' }}>
            {/* Lista de Campanhas */}
            <div style={{ flex: 2 }}>
              <h4>Campanhas de Marketing</h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
                gap: '16px',
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                {campanhas.map(campanha => (
                  <div 
                    key={campanha.id}
                    style={{
                      border: '2px outset #c0c0c0',
                      borderRadius: '4px',
                      padding: '12px',
                      background: '#fff'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h5 style={{ margin: 0, color: '#0a246a' }}>#{campanha.id}</h5>
                      <span style={{ 
                        fontSize: '10px', 
                        padding: '2px 6px',
                        background: campanha.status === 'Ativa' ? '#d4edda' : 
                                   campanha.status === 'Pausada' ? '#fff3cd' : '#f8d7da',
                        border: '1px solid #ccc',
                        borderRadius: '2px'
                      }}>
                        {campanha.status}
                      </span>
                    </div>
                    
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Nome:</strong> {campanha.nome}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Tipo:</strong> {campanha.tipo}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Descrição:</strong> {campanha.descricao}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Período:</strong> {campanha.dataInicio} a {campanha.dataFim}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Orçamento:</strong> R$ {campanha.orcamento.toFixed(2)}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Alcance:</strong> {campanha.alcance} pessoas
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Conversão:</strong> {campanha.conversao}%
                    </p>
                    
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'flex-end',
                      marginTop: '8px',
                      paddingTop: '8px',
                      borderTop: '1px solid #ddd'
                    }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {campanha.status === 'Planejada' && (
                          <button 
                            className="button"
                            onClick={() => updateCampanhaStatus(campanha.id, 'Ativa')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ▶️ Ativar
                          </button>
                        )}
                        {campanha.status === 'Ativa' && (
                          <button 
                            className="button"
                            onClick={() => updateCampanhaStatus(campanha.id, 'Pausada')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ⏸️ Pausar
                          </button>
                        )}
                        {campanha.status === 'Pausada' && (
                          <button 
                            className="button"
                            onClick={() => updateCampanhaStatus(campanha.id, 'Ativa')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ▶️ Retomar
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nova Campanha */}
            <div style={{ flex: 1 }}>
              <h4>Nova Campanha</h4>
              <form onSubmit={handleSubmitCampanha} className="form-98">
                <div className="form-group">
                  <label>Nome da Campanha:</label>
                  <input 
                    type="text" 
                    value={novaCampanha.nome}
                    onChange={(e) => setNovaCampanha(prev => ({ ...prev, nome: e.target.value }))}
                    placeholder="Ex: Promoção de Verão"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Tipo:</label>
                  <select 
                    value={novaCampanha.tipo}
                    onChange={(e) => setNovaCampanha(prev => ({ ...prev, tipo: e.target.value }))}
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    <option value="Promocional">Promocional</option>
                    <option value="Fidelidade">Fidelidade</option>
                    <option value="Produto">Produto</option>
                    <option value="Branding">Branding</option>
                    <option value="Digital">Digital</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Descrição:</label>
                  <textarea 
                    value={novaCampanha.descricao}
                    onChange={(e) => setNovaCampanha(prev => ({ ...prev, descricao: e.target.value }))}
                    rows="3"
                    placeholder="Descreva os objetivos da campanha"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Data de Início:</label>
                  <input 
                    type="date" 
                    value={novaCampanha.dataInicio}
                    onChange={(e) => setNovaCampanha(prev => ({ ...prev, dataInicio: e.target.value }))}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Data de Fim:</label>
                  <input 
                    type="date" 
                    value={novaCampanha.dataFim}
                    onChange={(e) => setNovaCampanha(prev => ({ ...prev, dataFim: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label>Orçamento (R$):</label>
                  <input 
                    type="number" 
                    value={novaCampanha.orcamento}
                    onChange={(e) => setNovaCampanha(prev => ({ ...prev, orcamento: parseFloat(e.target.value) }))}
                    min="0"
                    step="0.01"
                  />
                </div>

                <button type="submit" className="button">
                  📢 Criar Campanha
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'promocoes' && (
        <div className="tab-content">
          <h4>Promoções Ativas</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '16px'
          }}>
            {promocoes.map(promocao => (
              <div 
                key={promocao.id}
                style={{
                  border: '2px outset #c0c0c0',
                  borderRadius: '4px',
                  padding: '12px',
                  background: '#fff'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h5 style={{ margin: 0, color: '#0a246a' }}>#{promocao.id}</h5>
                  <span style={{ 
                    fontSize: '10px', 
                    padding: '2px 6px',
                    background: promocao.status === 'Ativa' ? '#d4edda' : '#f8d7da',
                    border: '1px solid #ccc',
                    borderRadius: '2px'
                  }}>
                    {promocao.status}
                  </span>
                </div>
                
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Nome:</strong> {promocao.nome}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Tipo:</strong> {promocao.tipo}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Valor:</strong> {promocao.tipo === 'Desconto' ? `${promocao.valor}%` : `R$ ${promocao.valor.toFixed(2)}`}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Condições:</strong> {promocao.condicoes}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Período:</strong> {promocao.dataInicio} a {promocao.dataFim}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Utilizações:</strong> {promocao.utilizacoes}
                </p>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'flex-end',
                  marginTop: '8px',
                  paddingTop: '8px',
                  borderTop: '1px solid #ddd'
                }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {promocao.status === 'Planejada' && (
                      <button 
                        className="button"
                        onClick={() => updatePromocaoStatus(promocao.id, 'Ativa')}
                        style={{ fontSize: '10px', padding: '2px 6px' }}
                      >
                        ▶️ Ativar
                      </button>
                    )}
                    {promocao.status === 'Ativa' && (
                      <button 
                        className="button"
                        onClick={() => updatePromocaoStatus(promocao.id, 'Pausada')}
                        style={{ fontSize: '10px', padding: '2px 6px' }}
                      >
                        ⏸️ Pausar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'fidelidade' && (
        <div className="tab-content">
          <h4>Programa de Fidelidade</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '16px'
          }}>
            {clientes.map(cliente => (
              <div 
                key={cliente.id}
                style={{
                  border: '2px outset #c0c0c0',
                  borderRadius: '4px',
                  padding: '12px',
                  background: '#fff'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '24px', marginRight: '8px' }}>
                    {cliente.tipo === 'VIP' ? '💎' : cliente.tipo === 'Frequente' ? '⭐' : '🆕'}
                  </span>
                  <div>
                    <h5 style={{ margin: 0, color: '#0a246a' }}>{cliente.nome}</h5>
                    <span style={{ fontSize: '10px', color: '#666' }}>{cliente.tipo}</span>
                  </div>
                </div>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Email:</strong> {cliente.email}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Telefone:</strong> {cliente.telefone}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Pontos:</strong> {cliente.pontos}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Última Visita:</strong> {cliente.ultimaVisita}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Total Gasto:</strong> R$ {cliente.totalGasto.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'relatorios' && (
        <div className="tab-content">
          <h4>Relatórios de Marketing</h4>
          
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
              <h5 style={{ margin: 0, color: '#155724' }}>📢 Campanhas Ativas</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#155724' }}>
                {getCampanhasPorStatus('Ativa')}
              </p>
            </div>
            
            <div style={{ 
              background: '#fff3cd', 
              border: '1px solid #ffeaa7', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#856404' }}>🎯 Promoções Ativas</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#856404' }}>
                {getPromocoesAtivas()}
              </p>
            </div>
            
            <div style={{ 
              background: '#cce5ff', 
              border: '1px solid #99d6ff', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#004085' }}>💎 Clientes VIP</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#004085' }}>
                {getClientesVIP()}
              </p>
            </div>
            
            <div style={{ 
              background: '#d1ecf1', 
              border: '1px solid #bee5eb', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#0c5460' }}>💰 Receita Total</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#0c5460' }}>
                R$ {getReceitaTotal()}
              </p>
            </div>
          </div>

          <div style={{ 
            background: '#f8f9fa', 
            border: '1px solid #dee2e6', 
            padding: '12px',
            borderRadius: '4px'
          }}>
            <h5>📊 Tipos de Clientes</h5>
            <div style={{ fontSize: '11px' }}>
              {['VIP', 'Frequente', 'Novo'].map(tipo => {
                const clientesTipo = clientes.filter(c => c.tipo === tipo).length;
                return (
                  <div key={tipo} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '2px 0'
                  }}>
                    <span>{tipo}:</span>
                    <span>{clientesTipo} clientes</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Marketing - {activeTab}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default MarketingWindow;
