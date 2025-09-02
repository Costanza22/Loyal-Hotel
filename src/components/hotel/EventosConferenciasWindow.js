import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const EventosConferenciasWindow = () => {
  const [activeTab, setActiveTab] = useState('eventos');
  const [eventos, setEventos] = useState([]);
  const [salas, setSalas] = useState([]);
  const [equipamentos, setEquipamentos] = useState([]);
  const [buffet, setBuffet] = useState([]);
  const [novoEvento, setNovoEvento] = useState({
    nome: '',
    tipo: '',
    sala: '',
    data: '',
    horarioInicio: '',
    horarioFim: '',
    participantes: 0,
    buffet: [],
    equipamentos: [],
    observacoes: '',
    status: 'Agendado'
  });

  useEffect(() => {
    // Simular carregamento de dados
    const loadData = () => {
      setSalas([
        {
          id: 'SALA001',
          nome: 'Auditório Principal',
          capacidade: 200,
          tipo: 'Auditório',
          equipamentos: ['Projetor', 'Som', 'Ar Condicionado', 'Palco'],
          preco: 500.00,
          disponivel: true
        },
        {
          id: 'SALA002',
          nome: 'Sala de Reunião A',
          capacidade: 20,
          tipo: 'Reunião',
          equipamentos: ['TV', 'Flipchart', 'Ar Condicionado'],
          preco: 150.00,
          disponivel: true
        },
        {
          id: 'SALA003',
          nome: 'Sala de Reunião B',
          capacidade: 15,
          tipo: 'Reunião',
          equipamentos: ['TV', 'Flipchart', 'Ar Condicionado'],
          preco: 120.00,
          disponivel: true
        },
        {
          id: 'SALA004',
          nome: 'Sala de Treinamento',
          capacidade: 50,
          tipo: 'Treinamento',
          equipamentos: ['Projetor', 'Som', 'Flipchart', 'Ar Condicionado'],
          preco: 250.00,
          disponivel: true
        },
        {
          id: 'SALA005',
          nome: 'Espaço para Coquetel',
          capacidade: 100,
          tipo: 'Social',
          equipamentos: ['Som', 'Iluminação', 'Ar Condicionado'],
          preco: 300.00,
          disponivel: true
        }
      ]);

      setEquipamentos([
        { id: 'EQ001', nome: 'Projetor HD', preco: 50.00, disponivel: true },
        { id: 'EQ002', nome: 'Sistema de Som', preco: 80.00, disponivel: true },
        { id: 'EQ003', nome: 'Microfone Sem Fio', preco: 30.00, disponivel: true },
        { id: 'EQ004', nome: 'Flipchart', preco: 20.00, disponivel: true },
        { id: 'EQ005', nome: 'TV 55"', preco: 40.00, disponivel: true },
        { id: 'EQ006', nome: 'Iluminação Especial', preco: 60.00, disponivel: true }
      ]);

      setBuffet([
        { id: 'BUF001', nome: 'Coffee Break Executivo', preco: 25.00, descricao: 'Café, chá, biscoitos e frutas' },
        { id: 'BUF002', nome: 'Almoço de Negócios', preco: 45.00, descricao: 'Buffet completo com pratos quentes' },
        { id: 'BUF003', nome: 'Coquetel de Recepção', preco: 35.00, descricao: 'Petiscos e bebidas' },
        { id: 'BUF004', nome: 'Jantar de Gala', preco: 80.00, descricao: 'Menu completo com sobremesa' },
        { id: 'BUF005', nome: 'Lanche da Tarde', preco: 20.00, descricao: 'Sanduíches e bebidas' }
      ]);

      setEventos([
        {
          id: 'EVT001',
          nome: 'Conferência de Tecnologia',
          tipo: 'Conferência',
          sala: 'Auditório Principal',
          data: '2024-07-25',
          horarioInicio: '09:00',
          horarioFim: '17:00',
          participantes: 150,
          buffet: ['Coffee Break Executivo', 'Almoço de Negócios'],
          equipamentos: ['Projetor HD', 'Sistema de Som', 'Microfone Sem Fio'],
          status: 'Agendado',
          observacoes: 'Evento corporativo',
          valorTotal: 1250.00
        },
        {
          id: 'EVT002',
          nome: 'Reunião de Diretoria',
          tipo: 'Reunião',
          sala: 'Sala de Reunião A',
          data: '2024-07-22',
          horarioInicio: '14:00',
          horarioFim: '16:00',
          participantes: 12,
          buffet: ['Coffee Break Executivo'],
          equipamentos: ['TV 55"'],
          status: 'Em Andamento',
          observacoes: 'Reunião mensal',
          valorTotal: 200.00
        }
      ]);
    };
    loadData();
  }, []);

  const handleSubmitEvento = (e) => {
    e.preventDefault();
    if (!novoEvento.nome || !novoEvento.sala || !novoEvento.data || !novoEvento.horarioInicio) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const sala = salas.find(s => s.id === novoEvento.sala);
    const valorBuffet = novoEvento.buffet.reduce((total, buffetId) => {
      const item = buffet.find(b => b.id === buffetId);
      return total + (item ? item.preco : 0);
    }, 0);
    const valorEquipamentos = novoEvento.equipamentos.reduce((total, equipId) => {
      const item = equipamentos.find(e => e.id === equipId);
      return total + (item ? item.preco : 0);
    }, 0);

    const newEvento = {
      id: `EVT${String(eventos.length + 1).padStart(3, '0')}`,
      ...novoEvento,
      sala: sala.nome,
      valorTotal: sala.preco + valorBuffet + valorEquipamentos,
      status: 'Agendado'
    };

    setEventos(prev => [...prev, newEvento]);
    setNovoEvento({
      nome: '',
      tipo: '',
      sala: '',
      data: '',
      horarioInicio: '',
      horarioFim: '',
      participantes: 0,
      buffet: [],
      equipamentos: [],
      observacoes: '',
      status: 'Agendado'
    });
    
    soundManager.playSuccess();
    alert('Evento agendado com sucesso!');
  };

  const updateEventoStatus = (eventoId, newStatus) => {
    soundManager.playClick();
    setEventos(prev => prev.map(evento =>
      evento.id === eventoId ? { ...evento, status: newStatus } : evento
    ));
  };

  const toggleBuffet = (buffetId) => {
    setNovoEvento(prev => ({
      ...prev,
      buffet: prev.buffet.includes(buffetId)
        ? prev.buffet.filter(id => id !== buffetId)
        : [...prev.buffet, buffetId]
    }));
  };

  const toggleEquipamento = (equipId) => {
    setNovoEvento(prev => ({
      ...prev,
      equipamentos: prev.equipamentos.includes(equipId)
        ? prev.equipamentos.filter(id => id !== equipId)
        : [...prev.equipamentos, equipId]
    }));
  };

  const getEventosPorStatus = (status) => {
    return eventos.filter(evento => evento.status === status).length;
  };

  const getReceitaTotal = () => {
    return eventos
      .filter(evento => evento.status === 'Concluído')
      .reduce((total, evento) => total + evento.valorTotal, 0)
      .toFixed(2);
  };

  return (
    <div className="window-content">
      <h3>🎪 Eventos & Conferências</h3>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'eventos' ? 'active' : ''}`} 
          onClick={() => setActiveTab('eventos')}
        >
          📅 Eventos
        </button>
        <button 
          className={`tab-button ${activeTab === 'salas' ? 'active' : ''}`} 
          onClick={() => setActiveTab('salas')}
        >
          🏢 Salas
        </button>
        <button 
          className={`tab-button ${activeTab === 'buffet' ? 'active' : ''}`} 
          onClick={() => setActiveTab('buffet')}
        >
          🍽️ Buffet
        </button>
        <button 
          className={`tab-button ${activeTab === 'relatorios' ? 'active' : ''}`} 
          onClick={() => setActiveTab('relatorios')}
        >
          📊 Relatórios
        </button>
      </div>

      {activeTab === 'eventos' && (
        <div className="tab-content">
          <div style={{ display: 'flex', gap: '20px' }}>
            {/* Lista de Eventos */}
            <div style={{ flex: 2 }}>
              <h4>Eventos Agendados</h4>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
                gap: '16px',
                maxHeight: '400px',
                overflowY: 'auto'
              }}>
                {eventos.map(evento => (
                  <div 
                    key={evento.id}
                    style={{
                      border: '2px outset #c0c0c0',
                      borderRadius: '4px',
                      padding: '12px',
                      background: '#fff'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h5 style={{ margin: 0, color: '#0a246a' }}>#{evento.id}</h5>
                      <span style={{ 
                        fontSize: '10px', 
                        padding: '2px 6px',
                        background: evento.status === 'Concluído' ? '#d4edda' : 
                                   evento.status === 'Em Andamento' ? '#fff3cd' : '#f8d7da',
                        border: '1px solid #ccc',
                        borderRadius: '2px'
                      }}>
                        {evento.status}
                      </span>
                    </div>
                    
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Evento:</strong> {evento.nome}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Tipo:</strong> {evento.tipo}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Sala:</strong> {evento.sala}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Data:</strong> {evento.data} - {evento.horarioInicio} às {evento.horarioFim}
                    </p>
                    <p style={{ fontSize: '11px', margin: '4px 0' }}>
                      <strong>Participantes:</strong> {evento.participantes}
                    </p>
                    
                    {evento.buffet.length > 0 && (
                      <p style={{ fontSize: '10px', margin: '4px 0' }}>
                        <strong>Buffet:</strong> {evento.buffet.join(', ')}
                      </p>
                    )}
                    
                    {evento.observacoes && (
                      <p style={{ fontSize: '10px', margin: '4px 0' }}>
                        <strong>Obs:</strong> {evento.observacoes}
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
                        R$ {evento.valorTotal.toFixed(2)}
                      </strong>
                      
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {evento.status === 'Agendado' && (
                          <button 
                            className="button"
                            onClick={() => updateEventoStatus(evento.id, 'Em Andamento')}
                            style={{ fontSize: '10px', padding: '2px 6px' }}
                          >
                            ▶️ Iniciar
                          </button>
                        )}
                        {evento.status === 'Em Andamento' && (
                          <button 
                            className="button"
                            onClick={() => updateEventoStatus(evento.id, 'Concluído')}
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

            {/* Novo Evento */}
            <div style={{ flex: 1 }}>
              <h4>Novo Evento</h4>
              <form onSubmit={handleSubmitEvento} className="form-98">
                <div className="form-group">
                  <label>Nome do Evento:</label>
                  <input 
                    type="text" 
                    value={novoEvento.nome}
                    onChange={(e) => setNovoEvento(prev => ({ ...prev, nome: e.target.value }))}
                    placeholder="Ex: Conferência de Tecnologia"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Tipo:</label>
                  <select 
                    value={novoEvento.tipo}
                    onChange={(e) => setNovoEvento(prev => ({ ...prev, tipo: e.target.value }))}
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    <option value="Conferência">Conferência</option>
                    <option value="Reunião">Reunião</option>
                    <option value="Treinamento">Treinamento</option>
                    <option value="Social">Evento Social</option>
                    <option value="Coquetel">Coquetel</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Sala:</label>
                  <select 
                    value={novoEvento.sala}
                    onChange={(e) => setNovoEvento(prev => ({ ...prev, sala: e.target.value }))}
                    required
                  >
                    <option value="">Selecione uma sala</option>
                    {salas.map(sala => (
                      <option key={sala.id} value={sala.id}>
                        {sala.nome} - {sala.capacidade} pessoas - R$ {sala.preco.toFixed(2)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Data:</label>
                  <input 
                    type="date" 
                    value={novoEvento.data}
                    onChange={(e) => setNovoEvento(prev => ({ ...prev, data: e.target.value }))}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Início:</label>
                    <input 
                      type="time" 
                      value={novoEvento.horarioInicio}
                      onChange={(e) => setNovoEvento(prev => ({ ...prev, horarioInicio: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label>Fim:</label>
                    <input 
                      type="time" 
                      value={novoEvento.horarioFim}
                      onChange={(e) => setNovoEvento(prev => ({ ...prev, horarioFim: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Nº de Participantes:</label>
                  <input 
                    type="number" 
                    value={novoEvento.participantes}
                    onChange={(e) => setNovoEvento(prev => ({ ...prev, participantes: parseInt(e.target.value) }))}
                    min="1"
                  />
                </div>

                <div className="form-group">
                  <label>Buffet:</label>
                  <div style={{ maxHeight: '100px', overflowY: 'auto', border: '1px solid #ccc', padding: '4px' }}>
                    {buffet.map(item => (
                      <label key={item.id} style={{ display: 'block', fontSize: '10px', margin: '2px 0' }}>
                        <input 
                          type="checkbox" 
                          checked={novoEvento.buffet.includes(item.id)}
                          onChange={() => toggleBuffet(item.id)}
                          style={{ marginRight: '4px' }}
                        />
                        {item.nome} - R$ {item.preco.toFixed(2)}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Equipamentos Extras:</label>
                  <div style={{ maxHeight: '100px', overflowY: 'auto', border: '1px solid #ccc', padding: '4px' }}>
                    {equipamentos.map(item => (
                      <label key={item.id} style={{ display: 'block', fontSize: '10px', margin: '2px 0' }}>
                        <input 
                          type="checkbox" 
                          checked={novoEvento.equipamentos.includes(item.id)}
                          onChange={() => toggleEquipamento(item.id)}
                          style={{ marginRight: '4px' }}
                        />
                        {item.nome} - R$ {item.preco.toFixed(2)}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Observações:</label>
                  <textarea 
                    value={novoEvento.observacoes}
                    onChange={(e) => setNovoEvento(prev => ({ ...prev, observacoes: e.target.value }))}
                    rows="3"
                  />
                </div>

                <button type="submit" className="button">
                  📅 Agendar Evento
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'salas' && (
        <div className="tab-content">
          <h4>Salas Disponíveis</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '16px'
          }}>
            {salas.map(sala => (
              <div 
                key={sala.id}
                style={{
                  border: '2px outset #c0c0c0',
                  borderRadius: '4px',
                  padding: '12px',
                  background: sala.disponivel ? '#fff' : '#f0f0f0',
                  opacity: sala.disponivel ? 1 : 0.6
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '24px', marginRight: '8px' }}>
                    {sala.tipo === 'Auditório' ? '🎭' :
                     sala.tipo === 'Reunião' ? '💼' :
                     sala.tipo === 'Treinamento' ? '📚' : '🥂'}
                  </span>
                  <div>
                    <h5 style={{ margin: 0, color: '#0a246a' }}>{sala.nome}</h5>
                    <span style={{ fontSize: '10px', color: '#666' }}>{sala.tipo}</span>
                  </div>
                </div>
                <p style={{ fontSize: '11px', margin: '8px 0', color: '#333' }}>
                  <strong>Capacidade:</strong> {sala.capacidade} pessoas
                </p>
                <p style={{ fontSize: '11px', margin: '8px 0', color: '#333' }}>
                  <strong>Equipamentos:</strong> {sala.equipamentos.join(', ')}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', color: '#0a246a' }}>
                    R$ {sala.preco.toFixed(2)}
                  </span>
                  <span style={{ 
                    fontSize: '10px',
                    padding: '2px 4px',
                    background: sala.disponivel ? '#d4edda' : '#f8d7da',
                    border: '1px solid #ccc',
                    borderRadius: '2px'
                  }}>
                    {sala.disponivel ? 'Disponível' : 'Ocupada'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'buffet' && (
        <div className="tab-content">
          <h4>Opções de Buffet</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '16px'
          }}>
            {buffet.map(item => (
              <div 
                key={item.id}
                style={{
                  border: '2px outset #c0c0c0',
                  borderRadius: '4px',
                  padding: '12px',
                  background: '#fff'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '24px', marginRight: '8px' }}>🍽️</span>
                  <div>
                    <h5 style={{ margin: 0, color: '#0a246a' }}>{item.nome}</h5>
                  </div>
                </div>
                <p style={{ fontSize: '11px', margin: '8px 0', color: '#333' }}>
                  {item.descricao}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', color: '#0a246a' }}>
                    R$ {item.preco.toFixed(2)}
                  </span>
                  <span style={{ fontSize: '10px', color: '#666' }}>
                    por pessoa
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'relatorios' && (
        <div className="tab-content">
          <h4>Relatórios de Eventos</h4>
          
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
                {getEventosPorStatus('Agendado')}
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
                {getEventosPorStatus('Em Andamento')}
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
                {getEventosPorStatus('Concluído')}
              </p>
            </div>
          </div>

          <div style={{ 
            background: '#f8f9fa', 
            border: '1px solid #dee2e6', 
            padding: '12px',
            borderRadius: '4px'
          }}>
            <h5>📊 Tipos de Eventos Mais Populares</h5>
            <div style={{ fontSize: '11px' }}>
              {['Conferência', 'Reunião', 'Treinamento', 'Social', 'Coquetel'].map(tipo => {
                const eventosTipo = eventos.filter(e => e.tipo === tipo).length;
                return (
                  <div key={tipo} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    padding: '2px 0'
                  }}>
                    <span>{tipo}:</span>
                    <span>{eventosTipo} eventos</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Eventos & Conferências - {activeTab}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default EventosConferenciasWindow;
