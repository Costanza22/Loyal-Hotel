import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const BuscaWindow = () => {
  const [reservas, setReservas] = useState([]);
  const [hospedes, setHospedes] = useState([]);
  const [quartos, setQuartos] = useState([]);
  const [checkins, setCheckins] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [results, setResults] = useState([]);
  const [activeTab, setActiveTab] = useState('reservas');

  useEffect(() => {
    const savedReservas = localStorage.getItem('hotel-reservas');
    const savedHospedes = localStorage.getItem('hotel-hospedes');
    const savedQuartos = localStorage.getItem('hotel-quartos');
    const savedCheckins = localStorage.getItem('hotel-checkins');

    if (savedReservas) setReservas(JSON.parse(savedReservas));
    if (savedHospedes) setHospedes(JSON.parse(savedHospedes));
    if (savedQuartos) setQuartos(JSON.parse(savedQuartos));
    if (savedCheckins) setCheckins(JSON.parse(savedCheckins));
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setResults([]);
      return;
    }

    const term = searchTerm.toLowerCase();
    const newResults = [];

    if (searchType === 'all' || searchType === 'reservas') {
      const reservasResults = reservas.filter(r => 
        r.hospede.toLowerCase().includes(term) ||
        r.quarto.toLowerCase().includes(term) ||
        r.status.toLowerCase().includes(term) ||
        r.checkIn.includes(term) ||
        r.checkOut.includes(term)
      );
      newResults.push(...reservasResults.map(r => ({ ...r, type: 'reserva' })));
    }

    if (searchType === 'all' || searchType === 'hospedes') {
      const hospedesResults = hospedes.filter(h => 
        h.nome.toLowerCase().includes(term) ||
        h.cpf.includes(term) ||
        h.email.toLowerCase().includes(term) ||
        h.telefone.includes(term) ||
        h.cidade.toLowerCase().includes(term)
      );
      newResults.push(...hospedesResults.map(h => ({ ...h, type: 'hospede' })));
    }

    if (searchType === 'all' || searchType === 'quartos') {
      const quartosResults = quartos.filter(q => 
        q.numero.toLowerCase().includes(term) ||
        q.tipo.toLowerCase().includes(term) ||
        q.status.toLowerCase().includes(term) ||
        q.descricao.toLowerCase().includes(term)
      );
      newResults.push(...quartosResults.map(q => ({ ...q, type: 'quarto' })));
    }

    if (searchType === 'all' || searchType === 'checkins') {
      const checkinsResults = checkins.filter(c => 
        c.hospede.toLowerCase().includes(term) ||
        c.quarto.toLowerCase().includes(term) ||
        c.status.toLowerCase().includes(term) ||
        c.dataEntrada.includes(term) ||
        c.dataSaida.includes(term)
      );
      newResults.push(...checkinsResults.map(c => ({ ...c, type: 'checkin' })));
    }

    setResults(newResults);
  }, [searchTerm, searchType, reservas, hospedes, quartos, checkins]);

  const handleSearch = () => {
    soundManager.playClick();
  };

  const renderResult = (result) => {
    switch (result.type) {
      case 'reserva':
        return (
          <div key={`reserva-${result.id}`} style={{
            background: 'white',
            border: '1px solid #ccc',
            padding: '12px',
            borderRadius: '3px',
            marginBottom: '8px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>📅 Reserva #{result.id}</strong><br />
                <span>Hóspede: {result.hospede}</span><br />
                <span>Quarto: {result.quarto} | {result.checkIn} a {result.checkOut}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ 
                  color: result.status === 'Confirmada' ? '#009900' : 
                         result.status === 'Pendente' ? '#ff6600' : '#cc0000'
                }}>
                  {result.status}
                </div>
                <div>R$ {result.valor}</div>
              </div>
            </div>
          </div>
        );

      case 'hospede':
        return (
          <div key={`hospede-${result.id}`} style={{
            background: 'white',
            border: '1px solid #ccc',
            padding: '12px',
            borderRadius: '3px',
            marginBottom: '8px'
          }}>
            <div>
              <strong>👤 {result.nome}</strong><br />
              <span>CPF: {result.cpf}</span><br />
              <span>Telefone: {result.telefone}</span><br />
              <span>E-mail: {result.email}</span><br />
              <span>Cidade: {result.cidade}/{result.estado}</span>
            </div>
          </div>
        );

      case 'quarto':
        return (
          <div key={`quarto-${result.id}`} style={{
            background: 'white',
            border: '1px solid #ccc',
            padding: '12px',
            borderRadius: '3px',
            marginBottom: '8px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>🏠 Quarto {result.numero}</strong><br />
                <span>Tipo: {result.tipo}</span><br />
                <span>Capacidade: {result.capacidade} pessoa(s)</span><br />
                <span>Descrição: {result.descricao}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ 
                  color: result.status === 'Disponível' ? '#009900' : 
                         result.status === 'Ocupado' ? '#cc0000' : '#ff6600'
                }}>
                  {result.status}
                </div>
                <div>R$ {result.preco}</div>
              </div>
            </div>
          </div>
        );

      case 'checkin':
        return (
          <div key={`checkin-${result.id}`} style={{
            background: 'white',
            border: '1px solid #ccc',
            padding: '12px',
            borderRadius: '3px',
            marginBottom: '8px'
          }}>
            <div>
              <strong>🏨 Check-in #{result.id}</strong><br />
              <span>Hóspede: {result.hospede}</span><br />
              <span>Quarto: {result.quarto}</span><br />
              <span>Entrada: {result.dataEntrada}</span><br />
              <span>Saída: {result.dataSaida}</span><br />
              <span style={{ color: result.status === 'Ativo' ? '#009900' : '#666' }}>
                Status: {result.status}
              </span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const groupedResults = results.reduce((acc, result) => {
    if (!acc[result.type]) {
      acc[result.type] = [];
    }
    acc[result.type].push(result);
    return acc;
  }, {});

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🔍 Busca Avançada</h3>
      
      {/* Barra de busca */}
      <div style={{ 
        background: '#f0f0f0', 
        border: '2px inset #c0c0c0', 
        padding: '16px', 
        marginBottom: '16px',
        borderRadius: '4px'
      }}>
        <div className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label className="form-label">Termo de Busca:</label>
            <input
              type="text"
              className="input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Digite o que você está procurando..."
              style={{ width: '100%' }}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Tipo:</label>
            <select
              className="input"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="all">Todos</option>
              <option value="reservas">Reservas</option>
              <option value="hospedes">Hóspedes</option>
              <option value="quartos">Quartos</option>
              <option value="checkins">Check-ins</option>
            </select>
          </div>
        </div>
        
        <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
          <button className="button" onClick={handleSearch}>
            🔍 Buscar
          </button>
          <button 
            className="button" 
            onClick={() => {
              setSearchTerm('');
              setResults([]);
            }}
          >
            🗑️ Limpar
          </button>
        </div>
      </div>

      {/* Resultados */}
      {searchTerm && (
        <div style={{ 
          background: '#f0f0f0', 
          border: '2px inset #c0c0c0', 
          padding: '16px',
          borderRadius: '4px'
        }}>
          <h4>Resultados da Busca ({results.length})</h4>
          
          {results.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>
              Nenhum resultado encontrado para "{searchTerm}"
            </p>
          ) : (
            <div>
              {/* Tabs para diferentes tipos de resultado */}
              <div style={{ marginBottom: '12px', display: 'flex', gap: '4px' }}>
                {Object.keys(groupedResults).map(type => (
                  <button
                    key={type}
                    className="button"
                    onClick={() => setActiveTab(type)}
                    style={{ 
                      background: activeTab === type ? '#d4d0c8' : '#c0c0c0',
                      fontSize: '10px',
                      padding: '4px 8px'
                    }}
                  >
                    {type === 'reserva' ? '📅 Reservas' :
                     type === 'hospede' ? '👤 Hóspedes' :
                     type === 'quarto' ? '🏠 Quartos' :
                     type === 'checkin' ? '🏨 Check-ins' : type}
                    ({groupedResults[type].length})
                  </button>
                ))}
              </div>

              {/* Mostrar resultados do tipo ativo */}
              {activeTab && groupedResults[activeTab] && (
                <div>
                  {groupedResults[activeTab].map(result => renderResult(result))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="status-bar">
        <span>Busca em tempo real</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default BuscaWindow;
