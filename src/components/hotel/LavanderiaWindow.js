import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const LavanderiaWindow = () => {
  const [activeTab, setActiveTab] = useState('pedidos');
  const [pedidos, setPedidos] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [equipamentos, setEquipamentos] = useState([]);
  const [novoPedido, setNovoPedido] = useState({
    quarto: '',
    cliente: '',
    servico: '',
    quantidade: 1,
    observacoes: '',
    prioridade: 'Normal',
    status: 'Recebido'
  });

  useEffect(() => {
    // Simular carregamento de dados
    const loadData = () => {
      setServicos([
        {
          id: 'LAV001',
          nome: 'Lavagem Simples',
          descricao: 'Lavagem básica com detergente',
          preco: 15.00,
          duracao: 60,
          categoria: 'Lavagem',
          disponivel: true
        },
        {
          id: 'LAV002',
          nome: 'Lavagem Completa',
          descricao: 'Lavagem com amaciante e secagem',
          preco: 25.00,
          duracao: 90,
          categoria: 'Lavagem',
          disponivel: true
        },
        {
          id: 'LAV003',
          nome: 'Lavagem a Seco',
          descricao: 'Lavagem especial para roupas delicadas',
          preco: 35.00,
          duracao: 120,
          categoria: 'Lavagem',
          disponivel: true
        },
        {
          id: 'LAV004',
          nome: 'Passar Roupa',
          descricao: 'Passar e dobrar roupas',
          preco: 10.00,
          duracao: 30,
          categoria: 'Passar',
          disponivel: true
        },
        {
          id: 'LAV005',
          nome: 'Lavagem Express',
          descricao: 'Lavagem rápida em 30 minutos',
          preco: 20.00,
          duracao: 30,
          categoria: 'Express',
          disponivel: true
        },
        {
          id: 'LAV006',
          nome: 'Limpeza de Tênis',
          descricao: 'Limpeza e desodorização de calçados',
          preco: 18.00,
          duracao: 45,
          categoria: 'Calçados',
          disponivel: true
        }
      ]);

      setEquipamentos([
        { id: 'EQ001', nome: 'Máquina de Lavar 1', status: 'Disponível', proximaManutencao: '2024-08-15' },
        { id: 'EQ002', nome: 'Máquina de Lavar 2', status: 'Em Uso', proximaManutencao: '2024-08-20' },
        { id: 'EQ003', nome: 'Secadora 1', status: 'Disponível', proximaManutencao: '2024-08-25' },
        { id: 'EQ004', nome: 'Secadora 2', status: 'Em Uso', proximaManutencao: '2024-09-01' },
        { id: 'EQ005', nome: 'Máquina de Passar', status: 'Disponível', proximaManutencao: '2024-08-30' }
      ]);

      setPedidos([
        {
          id: 'LAV001',
          quarto: '101',
          cliente: 'Maria Silva',
          servico: 'Lavagem Completa',
          quantidade: 5,
          status: 'Recebido',
          prioridade: 'Normal',
          observacoes: 'Roupas de cama',
          dataRecebimento: '2024-07-21 10:00',
          dataEntrega: null,
          valor: 125.00
        },
        {
          id: 'LAV002',
          quarto: '203',
          cliente: 'João Santos',
          servico: 'Lavagem Express',
          quantidade: 3,
          status: 'Em Processo',
          prioridade: 'Alta',
          observacoes: 'Roupas para viagem',
          dataRecebimento: '2024-07-21 09:00',
          dataEntrega: null,
          valor: 60.00
        },
        {
          id: 'LAV003',
          quarto: '305',
          cliente: 'Ana Costa',
          servico: 'Lavagem a Seco',
          quantidade: 2,
          status: 'Pronto',
          prioridade: 'Normal',
          observacoes: 'Vestido de gala',
          dataRecebimento: '2024-07-20 14:00',
          dataEntrega: '2024-07-21 16:00',
          valor: 70.00
        }
      ]);
    };
    loadData();
  }, []);

  const handleSubmitPedido = (e) => {
    e.preventDefault();
    if (!novoPedido.quarto || !novoPedido.cliente || !novoPedido.servico) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const servico = servicos.find(s => s.id === novoPedido.servico);
    const newPedido = {
      id: `LAV${String(pedidos.length + 1).padStart(3, '0')}`,
      ...novoPedido,
      servico: servico.nome,
      valor: servico.preco * novoPedido.quantidade,
      dataRecebimento: new Date().toLocaleString('pt-BR'),
      dataEntrega: null
    };

    setPedidos(prev => [...prev, newPedido]);
    setNovoPedido({
      quarto: '',
      cliente: '',
      servico: '',
      quantidade: 1,
      observacoes: '',
      prioridade: 'Normal',
      status: 'Recebido'
    });
    
    soundManager.playSuccess();
    alert('Pedido de lavanderia registrado com sucesso!');
  };

  const updatePedidoStatus = (pedidoId, newStatus) => {
    soundManager.playClick();
    setPedidos(prev => prev.map(pedido =>
      pedido.id === pedidoId 
        ? { 
            ...pedido, 
            status: newStatus,
            dataEntrega: newStatus === 'Pronto' ? new Date().toLocaleString('pt-BR') : pedido.dataEntrega
          } 
        : pedido
    ));
  };

  const updateEquipamentoStatus = (equipamentoId, newStatus) => {
    soundManager.playClick();
    setEquipamentos(prev => prev.map(equipamento =>
      equipamento.id === equipamentoId ? { ...equipamento, status: newStatus } : equipamento
    ));
  };

  const getPedidosPorStatus = (status) => {
    return pedidos.filter(pedido => pedido.status === status).length;
  };

  const getReceitaTotal = () => {
    return pedidos
      .filter(pedido => pedido.status === 'Pronto')
      .reduce((total, pedido) => total + pedido.valor, 0)
      .toFixed(2);
  };

  const getPedidosPendentes = () => {
    return pedidos.filter(pedido => pedido.status !== 'Pronto').length;
  };

  return (
    <div className="window-content">
      <h3>🧺 Lavanderia</h3>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'pedidos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('pedidos')}
        >
          📋 Pedidos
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

      {activeTab === 'pedidos' && (
        <div className="tab-content">
          <div style={{ display: 'flex', gap: '20px' }}>
            {/* Lista de Pedidos */}
            <div style={{ flex: 2 }}>
              <h4>Pedidos de Lavanderia</h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
                gap: '16px',
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                {pedidos.map(pedido => (
                  <div 
                    key={pedido.id}
                    style={{
                      border: '2px outset #c0c0c0',
                      borderRadius: '4px',
                      padding: '12px',
                      background: '#fff'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h5 style={{ margin: 0, color: '#0a246a' }}>#{pedido.id}</h5>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <span style={{ 
                          fontSize: '10px', 
                          padding: '2px 6px',
                          background: pedido.status === 'Pronto' ? '#d4edda' : 
                                     pedido.status === 'Em Processo' ? '#fff3cd' : '#f8d7da',
                          border: '1px solid #ccc',
                          borderRadius: '2px'
                        }}>
                          {pedido.status}
                        </span>
                        <span style={{ 
                          fontSize: '10px', 
                          padding: '2px 6px',
                          background: pedido.prioridade === 'Alta' ? '#f8d7da' : 
                                     pedido.prioridade === 'Média' ? '#fff3cd' : '#d4edda',
                          border: '1px solid #ccc',
                          borderRadius: '2px'
                        }}>
                          {pedido.prioridade}
                        </span>
                      </div>
                    </div>
                    
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Quarto:</strong> {pedido.quarto}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Cliente:</strong> {pedido.cliente}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Serviço:</strong> {pedido.servico}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Quantidade:</strong> {pedido.quantidade} peças
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Recebido:</strong> {pedido.dataRecebimento}
                    </p>
                    
                    {pedido.dataEntrega && (
                      <p style={{ fontSize: '11px', margin: '4px 0' }}>
                        <strong>Entregue:</strong> {pedido.dataEntrega}
                      </p>
                    )}
                    
                    {pedido.observacoes && (
                      <p style={{ fontSize: '10px', margin: '4px 0' }}>
                        <strong>Obs:</strong> {pedido.observacoes}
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
                        R$ {pedido.valor.toFixed(2)}
                      </strong>
                      
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {pedido.status === 'Recebido' && (
                          <button 
                            className="button"
                            onClick={() => updatePedidoStatus(pedido.id, 'Em Processo')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            🔄 Processar
                          </button>
                        )}
                        {pedido.status === 'Em Processo' && (
                          <button 
                            className="button"
                            onClick={() => updatePedidoStatus(pedido.id, 'Pronto')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ✅ Finalizar
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Novo Pedido */}
            <div style={{ flex: 1 }}>
              <h4>Novo Pedido</h4>
              <form onSubmit={handleSubmitPedido} className="form-98">
                <div className="form-group">
                  <label>Quarto:</label>
                  <input 
                    type="text" 
                    value={novoPedido.quarto}
                    onChange={(e) => setNovoPedido(prev => ({ ...prev, quarto: e.target.value }))}
                    placeholder="Ex: 101"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Cliente:</label>
                  <input 
                    type="text" 
                    value={novoPedido.cliente}
                    onChange={(e) => setNovoPedido(prev => ({ ...prev, cliente: e.target.value }))}
                    placeholder="Nome do cliente"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Serviço:</label>
                  <select 
                    value={novoPedido.servico}
                    onChange={(e) => setNovoPedido(prev => ({ ...prev, servico: e.target.value }))}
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
                  <label>Quantidade:</label>
                  <input 
                    type="number" 
                    value={novoPedido.quantidade}
                    onChange={(e) => setNovoPedido(prev => ({ ...prev, quantidade: parseInt(e.target.value) }))}
                    min="1"
                    max="20"
                  />
                </div>

                <div className="form-group">
                  <label>Prioridade:</label>
                  <select 
                    value={novoPedido.prioridade}
                    onChange={(e) => setNovoPedido(prev => ({ ...prev, prioridade: e.target.value }))}
                  >
                    <option value="Normal">Normal</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Observações:</label>
                  <textarea 
                    value={novoPedido.observacoes}
                    onChange={(e) => setNovoPedido(prev => ({ ...prev, observacoes: e.target.value }))}
                    rows="3"
                    placeholder="Ex: Roupas de cama, manchas especiais, etc."
                  />
                </div>

                <button type="submit" className="button">
                  🧺 Registrar Pedido
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'servicos' && (
        <div className="tab-content">
          <h4>Serviços de Lavanderia</h4>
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
                    {servico.categoria === 'Lavagem' ? '🧺' :
                     servico.categoria === 'Passar' ? '👔' :
                     servico.categoria === 'Express' ? '⚡' : '👟'}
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
          <h4>Relatórios de Lavanderia</h4>
          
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
              <h5 style={{ margin: 0, color: '#856404' }}>📋 Recebidos</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#856404' }}>
                {getPedidosPorStatus('Recebido')}
              </p>
            </div>
            
            <div style={{ 
              background: '#cce5ff', 
              border: '1px solid #99d6ff', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#004085' }}>🔄 Em Processo</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#004085' }}>
                {getPedidosPorStatus('Em Processo')}
              </p>
            </div>
            
            <div style={{ 
              background: '#d1ecf1', 
              border: '1px solid #bee5eb', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#0c5460' }}>✅ Prontos</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#0c5460' }}>
                {getPedidosPorStatus('Pronto')}
              </p>
            </div>
          </div>

          <div style={{ 
            background: '#f8f9fa', 
            border: '1px solid #dee2e6', 
            padding: '12px',
            borderRadius: '4px'
          }}>
            <h5>📊 Serviços Mais Utilizados</h5>
            <div style={{ fontSize: '11px' }}>
              {servicos.map(servico => {
                const pedidosServico = pedidos.filter(p => p.servico === servico.nome).length;
                return (
                  <div key={servico.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '2px 0'
                  }}>
                    <span>{servico.nome}:</span>
                    <span>{pedidosServico} pedidos</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Lavanderia - {activeTab}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default LavanderiaWindow;
