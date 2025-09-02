import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const RestauranteWindow = () => {
  const [activeTab, setActiveTab] = useState('cardapio');
  const [cardapio, setCardapio] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [estoque, setEstoque] = useState([]);
  const [novoPedido, setNovoPedido] = useState({
    quarto: '',
    itens: [],
    observacoes: '',
    total: 0
  });

  useEffect(() => {
    // Simular carregamento de dados
    const loadData = () => {
      setCardapio([
        {
          id: 'PRATO001',
          nome: 'Picanha Grelhada',
          descricao: 'Picanha grelhada com arroz, feijão e batata frita',
          preco: 45.90,
          categoria: 'Carnes',
          imagem: '🥩',
          ingredientes: ['Picanha', 'Arroz', 'Feijão', 'Batata'],
          disponivel: true
        },
        {
          id: 'PRATO002',
          nome: 'Salmão ao Molho de Maracujá',
          descricao: 'Salmão grelhado com molho de maracujá e legumes',
          preco: 52.50,
          categoria: 'Peixes',
          imagem: '🐟',
          ingredientes: ['Salmão', 'Maracujá', 'Legumes', 'Arroz'],
          disponivel: true
        },
        {
          id: 'PRATO003',
          nome: 'Risotto de Cogumelos',
          descricao: 'Risotto cremoso com cogumelos porcini e parmesão',
          preco: 38.90,
          categoria: 'Vegetariano',
          imagem: '🍄',
          ingredientes: ['Arroz Arbóreo', 'Cogumelos', 'Parmesão', 'Cebola'],
          disponivel: true
        },
        {
          id: 'PRATO004',
          nome: 'Hambúrguer Artesanal',
          descricao: 'Hambúrguer de carne artesanal com queijo e bacon',
          preco: 28.90,
          categoria: 'Lanches',
          imagem: '🍔',
          ingredientes: ['Carne', 'Pão', 'Queijo', 'Bacon', 'Alface'],
          disponivel: true
        },
        {
          id: 'PRATO005',
          nome: 'Caesar Salad',
          descricao: 'Salada Caesar com frango grelhado e croutons',
          preco: 24.90,
          categoria: 'Saladas',
          imagem: '🥗',
          ingredientes: ['Alface', 'Frango', 'Croutons', 'Parmesão'],
          disponivel: true
        },
        {
          id: 'PRATO006',
          nome: 'Tiramisu',
          descricao: 'Sobremesa italiana com café e mascarpone',
          preco: 18.90,
          categoria: 'Sobremesas',
          imagem: '🍰',
          ingredientes: ['Mascarpone', 'Café', 'Biscoito', 'Cacau'],
          disponivel: true
        }
      ]);

      setEstoque([
        { id: 'ING001', nome: 'Picanha', quantidade: 15, unidade: 'kg', minimo: 5 },
        { id: 'ING002', nome: 'Salmão', quantidade: 8, unidade: 'kg', minimo: 3 },
        { id: 'ING003', nome: 'Arroz', quantidade: 50, unidade: 'kg', minimo: 10 },
        { id: 'ING004', nome: 'Feijão', quantidade: 25, unidade: 'kg', minimo: 5 },
        { id: 'ING005', nome: 'Batata', quantidade: 30, unidade: 'kg', minimo: 8 },
        { id: 'ING006', nome: 'Cogumelos', quantidade: 5, unidade: 'kg', minimo: 2 },
        { id: 'ING007', nome: 'Parmesão', quantidade: 3, unidade: 'kg', minimo: 1 },
        { id: 'ING008', nome: 'Carne', quantidade: 20, unidade: 'kg', minimo: 5 },
        { id: 'ING009', nome: 'Pão', quantidade: 50, unidade: 'un', minimo: 10 },
        { id: 'ING010', nome: 'Queijo', quantidade: 12, unidade: 'kg', minimo: 3 }
      ]);

      setPedidos([
        {
          id: 'PED001',
          quarto: '101',
          itens: [
            { prato: 'Picanha Grelhada', quantidade: 1, preco: 45.90 },
            { prato: 'Caesar Salad', quantidade: 1, preco: 24.90 }
          ],
          total: 70.80,
          status: 'Preparando',
          data: '2024-07-20 14:30',
          observacoes: 'Sem cebola na salada'
        },
        {
          id: 'PED002',
          quarto: '203',
          itens: [
            { prato: 'Salmão ao Molho de Maracujá', quantidade: 2, preco: 52.50 }
          ],
          total: 105.00,
          status: 'Entregue',
          data: '2024-07-20 13:15',
          observacoes: ''
        }
      ]);
    };
    loadData();
  }, []);

  const handleAddToOrder = (prato) => {
    soundManager.playClick();
    const existingItem = novoPedido.itens.find(item => item.prato === prato.nome);
    
    if (existingItem) {
      setNovoPedido(prev => ({
        ...prev,
        itens: prev.itens.map(item =>
          item.prato === prato.nome
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        ),
        total: prev.total + prato.preco
      }));
    } else {
      setNovoPedido(prev => ({
        ...prev,
        itens: [...prev.itens, { prato: prato.nome, quantidade: 1, preco: prato.preco }],
        total: prev.total + prato.preco
      }));
    }
  };

  const handleRemoveFromOrder = (pratoNome) => {
    soundManager.playClick();
    const item = novoPedido.itens.find(item => item.prato === pratoNome);
    
    if (item.quantidade > 1) {
      setNovoPedido(prev => ({
        ...prev,
        itens: prev.itens.map(item =>
          item.prato === pratoNome
            ? { ...item, quantidade: item.quantidade - 1 }
            : item
        ),
        total: prev.total - item.preco
      }));
    } else {
      setNovoPedido(prev => ({
        ...prev,
        itens: prev.itens.filter(item => item.prato !== pratoNome),
        total: prev.total - item.preco
      }));
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!novoPedido.quarto || novoPedido.itens.length === 0) {
      alert('Por favor, selecione um quarto e adicione itens ao pedido.');
      return;
    }

    const newOrder = {
      id: `PED${String(pedidos.length + 1).padStart(3, '0')}`,
      ...novoPedido,
      status: 'Recebido',
      data: new Date().toLocaleString('pt-BR')
    };

    setPedidos(prev => [...prev, newOrder]);
    setNovoPedido({
      quarto: '',
      itens: [],
      observacoes: '',
      total: 0
    });
    
    soundManager.playSuccess();
    alert('Pedido realizado com sucesso!');
  };

  const updateOrderStatus = (orderId, newStatus) => {
    soundManager.playClick();
    setPedidos(prev => prev.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const updateStock = (ingredienteId, newQuantity) => {
    soundManager.playClick();
    setEstoque(prev => prev.map(item =>
      item.id === ingredienteId ? { ...item, quantidade: newQuantity } : item
    ));
  };

  const getTotalVendas = () => {
    return pedidos
      .filter(pedido => pedido.status === 'Entregue')
      .reduce((total, pedido) => total + pedido.total, 0)
      .toFixed(2);
  };

  const getPedidosPorStatus = (status) => {
    return pedidos.filter(pedido => pedido.status === status).length;
  };

  const getIngredientesBaixos = () => {
    return estoque.filter(item => item.quantidade <= item.minimo);
  };

  return (
    <div className="window-content">
      <h3>🍽️ Sistema de Restaurante</h3>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'cardapio' ? 'active' : ''}`} 
          onClick={() => setActiveTab('cardapio')}
        >
          📋 Cardápio
        </button>
        <button 
          className={`tab-button ${activeTab === 'pedidos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('pedidos')}
        >
          🛒 Pedidos
        </button>
        <button 
          className={`tab-button ${activeTab === 'estoque' ? 'active' : ''}`} 
          onClick={() => setActiveTab('estoque')}
        >
          📦 Estoque
        </button>
        <button 
          className={`tab-button ${activeTab === 'relatorios' ? 'active' : ''}`} 
          onClick={() => setActiveTab('relatorios')}
        >
          📊 Relatórios
        </button>
      </div>

      {activeTab === 'cardapio' && (
        <div className="tab-content">
          <div style={{ display: 'flex', gap: '20px' }}>
            {/* Cardápio */}
            <div style={{ flex: 2 }}>
              <h4>Cardápio Digital</h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                gap: '16px',
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                {cardapio.map(prato => (
                  <div 
                    key={prato.id}
                    className="card-prato"
                    style={{
                      border: '2px outset #c0c0c0',
                      borderRadius: '4px',
                      padding: '12px',
                      background: prato.disponivel ? '#fff' : '#f0f0f0',
                      opacity: prato.disponivel ? 1 : 0.6
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '24px', marginRight: '8px' }}>{prato.imagem}</span>
                      <div>
                        <h5 style={{ margin: 0, color: '#0a246a' }}>{prato.nome}</h5>
                        <span style={{ fontSize: '10px', color: '#666' }}>{prato.categoria}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: '11px', margin: '8px 0', color: '#333' }}>
                      {prato.descricao}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 'bold', color: '#0a246a' }}>
                        R$ {prato.preco.toFixed(2)}
                      </span>
                      <button 
                        className="button"
                        onClick={() => handleAddToOrder(prato)}
                        disabled={!prato.disponivel}
                        style={{ fontSize: '10px', padding: '4px 8px' }}
                      >
                        ➕ Adicionar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Novo Pedido */}
            <div style={{ flex: 1 }}>
              <h4>Novo Pedido</h4>
              <form onSubmit={handleSubmitOrder} className="form-98">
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
                  <label>Itens do Pedido:</label>
                  <div style={{ 
                    border: '1px solid #ccc', 
                    padding: '8px', 
                    minHeight: '150px',
                    background: '#f9f9f9'
                  }}>
                    {novoPedido.itens.length === 0 ? (
                      <p style={{ fontSize: '11px', color: '#666', textAlign: 'center', margin: '20px 0' }}>
                        Nenhum item adicionado
                      </p>
                    ) : (
                      novoPedido.itens.map((item, index) => (
                        <div key={index} style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center',
                          padding: '4px 0',
                          borderBottom: '1px solid #ddd'
                        }}>
                          <span style={{ fontSize: '11px' }}>
                            {item.quantidade}x {item.prato}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <button 
                              type="button"
                              className="button"
                              onClick={() => handleRemoveFromOrder(item.prato)}
                              style={{ fontSize: '10px', padding: '2px 4px' }}
                            >
                              ➖
                            </button>
                            <span style={{ fontSize: '10px', fontWeight: 'bold' }}>
                              R$ {(item.preco * item.quantidade).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label>Observações:</label>
                  <textarea 
                    value={novoPedido.observacoes}
                    onChange={(e) => setNovoPedido(prev => ({ ...prev, observacoes: e.target.value }))}
                    rows="3"
                  />
                </div>

                <div style={{ 
                  background: '#f0f0f0', 
                  padding: '8px', 
                  border: '1px solid #ccc',
                  marginBottom: '8px'
                }}>
                  <strong>Total: R$ {novoPedido.total.toFixed(2)}</strong>
                </div>

                <button type="submit" className="button">
                  🛒 Finalizar Pedido
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pedidos' && (
        <div className="tab-content">
          <h4>Gestão de Pedidos</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '16px'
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
                  <h5 style={{ margin: 0, color: '#0a246a' }}>Pedido #{pedido.id}</h5>
                  <span style={{ 
                    fontSize: '10px', 
                    padding: '2px 6px',
                    background: pedido.status === 'Entregue' ? '#d4edda' : 
                               pedido.status === 'Preparando' ? '#fff3cd' : '#f8d7da',
                    border: '1px solid #ccc',
                    borderRadius: '2px'
                  }}>
                    {pedido.status}
                  </span>
                </div>
                
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Quarto:</strong> {pedido.quarto}
                </p>
                <p style={{ fontSize: '11px', margin: '4px 0' }}>
                  <strong>Data:</strong> {pedido.data}
                </p>
                
                <div style={{ margin: '8px 0' }}>
                  <strong style={{ fontSize: '11px' }}>Itens:</strong>
                  {pedido.itens.map((item, index) => (
                    <div key={index} style={{ fontSize: '10px', marginLeft: '8px' }}>
                      {item.quantidade}x {item.prato} - R$ {(item.preco * item.quantidade).toFixed(2)}
                    </div>
                  ))}
                </div>
                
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
                    Total: R$ {pedido.total.toFixed(2)}
                  </strong>
                  
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {pedido.status === 'Recebido' && (
                      <button 
                        className="button"
                        onClick={() => updateOrderStatus(pedido.id, 'Preparando')}
                        style={{ fontSize: '10px', padding: '2px 6px' }}
                      >
                        👨‍🍳 Preparar
                      </button>
                    )}
                    {pedido.status === 'Preparando' && (
                      <button 
                        className="button"
                        onClick={() => updateOrderStatus(pedido.id, 'Entregue')}
                        style={{ fontSize: '10px', padding: '2px 6px' }}
                      >
                        ✅ Entregar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'estoque' && (
        <div className="tab-content">
          <h4>Controle de Estoque</h4>
          
          {/* Alertas de Estoque Baixo */}
          {getIngredientesBaixos().length > 0 && (
            <div style={{ 
              background: '#f8d7da', 
              border: '1px solid #f5c6cb', 
              padding: '8px',
              marginBottom: '16px',
              borderRadius: '4px'
            }}>
              <strong style={{ color: '#721c24' }}>⚠️ Estoque Baixo:</strong>
              {getIngredientesBaixos().map(item => (
                <span key={item.id} style={{ 
                  fontSize: '11px', 
                  marginLeft: '8px',
                  color: '#721c24'
                }}>
                  {item.nome} ({item.quantidade} {item.unidade})
                </span>
              ))}
            </div>
          )}

          <table className="table-98">
            <thead>
              <tr>
                <th>Ingrediente</th>
                <th>Quantidade</th>
                <th>Unidade</th>
                <th>Mínimo</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {estoque.map(item => (
                <tr key={item.id}>
                  <td>{item.nome}</td>
                  <td>
                    <input 
                      type="number" 
                      value={item.quantidade}
                      onChange={(e) => updateStock(item.id, parseInt(e.target.value))}
                      style={{ width: '60px', fontSize: '11px' }}
                    />
                  </td>
                  <td>{item.unidade}</td>
                  <td>{item.minimo}</td>
                  <td>
                    <span style={{ 
                      fontSize: '10px',
                      padding: '2px 4px',
                      background: item.quantidade <= item.minimo ? '#f8d7da' : '#d4edda',
                      border: '1px solid #ccc',
                      borderRadius: '2px'
                    }}>
                      {item.quantidade <= item.minimo ? 'Baixo' : 'OK'}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="button"
                      onClick={() => updateStock(item.id, item.quantidade + 1)}
                      style={{ fontSize: '10px', padding: '2px 4px' }}
                    >
                      ➕
                    </button>
                    <button 
                      className="button"
                      onClick={() => updateStock(item.id, Math.max(0, item.quantidade - 1))}
                      style={{ fontSize: '10px', padding: '2px 4px', marginLeft: '2px' }}
                    >
                      ➖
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
          <h4>Relatórios de Vendas</h4>
          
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
              <h5 style={{ margin: 0, color: '#155724' }}>💰 Total de Vendas</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#155724' }}>
                R$ {getTotalVendas()}
              </p>
            </div>
            
            <div style={{ 
              background: '#fff3cd', 
              border: '1px solid #ffeaa7', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#856404' }}>📋 Pedidos Recebidos</h5>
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
              <h5 style={{ margin: 0, color: '#004085' }}>👨‍🍳 Em Preparo</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#004085' }}>
                {getPedidosPorStatus('Preparando')}
              </p>
            </div>
            
            <div style={{ 
              background: '#d1ecf1', 
              border: '1px solid #bee5eb', 
              padding: '12px',
              borderRadius: '4px'
            }}>
              <h5 style={{ margin: 0, color: '#0c5460' }}>✅ Entregues</h5>
              <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '4px 0', color: '#0c5460' }}>
                {getPedidosPorStatus('Entregue')}
              </p>
            </div>
          </div>

          <div style={{ 
            background: '#f8f9fa', 
            border: '1px solid #dee2e6', 
            padding: '12px',
            borderRadius: '4px'
          }}>
            <h5>📊 Resumo de Vendas por Categoria</h5>
            <div style={{ fontSize: '11px' }}>
              {['Carnes', 'Peixes', 'Vegetariano', 'Lanches', 'Saladas', 'Sobremesas'].map(categoria => {
                const vendas = pedidos
                  .filter(pedido => pedido.status === 'Entregue')
                  .flatMap(pedido => pedido.itens)
                  .filter(item => {
                    const prato = cardapio.find(p => p.nome === item.prato);
                    return prato && prato.categoria === categoria;
                  })
                  .reduce((total, item) => total + (item.preco * item.quantidade), 0);
                
                return (
                  <div key={categoria} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '2px 0'
                  }}>
                    <span>{categoria}:</span>
                    <span>R$ {vendas.toFixed(2)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Restaurante - {activeTab}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default RestauranteWindow;
