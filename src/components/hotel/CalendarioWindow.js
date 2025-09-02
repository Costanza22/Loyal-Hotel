import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const CalendarioWindow = () => {
  const [reservas, setReservas] = useState([]);
  const [checkins, setCheckins] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // month, week, day
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    const savedReservas = localStorage.getItem('hotel-reservas');
    const savedCheckins = localStorage.getItem('hotel-checkins');

    if (savedReservas) setReservas(JSON.parse(savedReservas));
    if (savedCheckins) setCheckins(JSON.parse(savedCheckins));
  }, []);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Dias do mês anterior
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({
        date: prevDate,
        isCurrentMonth: false,
        isToday: false
      });
    }

    // Dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const today = new Date();
      days.push({
        date: date,
        isCurrentMonth: true,
        isToday: date.toDateString() === today.toDateString()
      });
    }

    // Dias do próximo mês para completar a grade
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const nextDate = new Date(year, month + 1, day);
      days.push({
        date: nextDate,
        isCurrentMonth: false,
        isToday: false
      });
    }

    return days;
  };

  const getReservasForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return reservas.filter(r => 
      r.checkIn === dateStr || 
      r.checkOut === dateStr ||
      (r.checkIn <= dateStr && r.checkOut >= dateStr)
    );
  };

  const getCheckinsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return checkins.filter(c => 
      c.dataEntrada === dateStr || 
      c.dataSaida === dateStr ||
      (c.dataEntrada <= dateStr && c.dataSaida >= dateStr)
    );
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
    soundManager.playClick();
  };

  const formatMonthYear = (date) => {
    return date.toLocaleDateString('pt-BR', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmada': return '#009900';
      case 'Pendente': return '#ff6600';
      case 'Cancelada': return '#cc0000';
      case 'Ativa': return '#0066cc';
      default: return '#666';
    }
  };

  const days = getDaysInMonth(currentDate);
  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>📅 Calendário de Reservas</h3>
      
      {/* Controles */}
      <div style={{ 
        background: '#f0f0f0', 
        border: '2px inset #c0c0c0', 
        padding: '12px', 
        marginBottom: '16px',
        borderRadius: '4px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button className="button" onClick={() => navigateMonth(-1)}>
            ◀
          </button>
          <h4 style={{ margin: 0, minWidth: '200px', textAlign: 'center' }}>
            {formatMonthYear(currentDate)}
          </h4>
          <button className="button" onClick={() => navigateMonth(1)}>
            ▶
          </button>
        </div>
        
        <div style={{ display: 'flex', gap: '4px' }}>
          <button 
            className="button" 
            onClick={() => setViewMode('month')}
            style={{ background: viewMode === 'month' ? '#d4d0c8' : '#c0c0c0' }}
          >
            Mês
          </button>
          <button 
            className="button" 
            onClick={() => setViewMode('week')}
            style={{ background: viewMode === 'week' ? '#d4d0c8' : '#c0c0c0' }}
          >
            Semana
          </button>
          <button 
            className="button" 
            onClick={() => setViewMode('day')}
            style={{ background: viewMode === 'day' ? '#d4d0c8' : '#c0c0c0' }}
          >
            Dia
          </button>
        </div>
      </div>

      {/* Calendário */}
      <div style={{ 
        background: 'white', 
        border: '2px inset #c0c0c0', 
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        {/* Cabeçalho dos dias da semana */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(7, 1fr)',
          background: '#c0c0c0',
          borderBottom: '1px solid #808080'
        }}>
          {weekDays.map(day => (
            <div key={day} style={{ 
              padding: '8px', 
              textAlign: 'center', 
              fontWeight: 'bold',
              fontSize: '11px',
              borderRight: '1px solid #808080'
            }}>
              {day}
            </div>
          ))}
        </div>

        {/* Dias do calendário */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(7, 1fr)',
          gridTemplateRows: 'repeat(6, 1fr)'
        }}>
                     {days.map((day, index) => {
             const dayReservas = getReservasForDate(day.date);
             const dayCheckins = getCheckinsForDate(day.date);

            return (
              <div
                key={index}
                style={{
                  minHeight: '80px',
                  border: '1px solid #e0e0e0',
                  padding: '4px',
                  background: day.isCurrentMonth ? 'white' : '#f5f5f5',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                onClick={() => {
                  setSelectedDate(day.date);
                  soundManager.playClick();
                }}
              >
                {/* Número do dia */}
                <div style={{
                  fontSize: '11px',
                  fontWeight: day.isToday ? 'bold' : 'normal',
                  color: day.isToday ? '#0066cc' : (day.isCurrentMonth ? '#000' : '#999'),
                  marginBottom: '2px'
                }}>
                  {day.date.getDate()}
                </div>

                {/* Eventos */}
                <div style={{ fontSize: '9px' }}>
                  {dayReservas.slice(0, 2).map((reserva, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: getStatusColor(reserva.status),
                        color: 'white',
                        padding: '1px 3px',
                        marginBottom: '1px',
                        borderRadius: '2px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                      title={`${reserva.hospede} - Quarto ${reserva.quarto}`}
                    >
                      {reserva.hospede} - Q{reserva.quarto}
                    </div>
                  ))}
                  
                  {dayCheckins.slice(0, 1).map((checkin, idx) => (
                    <div
                      key={`checkin-${idx}`}
                      style={{
                        background: '#0066cc',
                        color: 'white',
                        padding: '1px 3px',
                        marginBottom: '1px',
                        borderRadius: '2px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                      title={`Check-in: ${checkin.hospede} - Quarto ${checkin.quarto}`}
                    >
                      🏨 {checkin.hospede}
                    </div>
                  ))}

                  {(dayReservas.length + dayCheckins.length) > 3 && (
                    <div style={{
                      color: '#666',
                      fontSize: '8px',
                      fontStyle: 'italic'
                    }}>
                      +{(dayReservas.length + dayCheckins.length) - 3} mais
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detalhes do dia selecionado */}
      {selectedDate && (
        <div style={{ 
          background: '#f0f0f0', 
          border: '2px inset #c0c0c0', 
          padding: '16px', 
          marginTop: '16px',
          borderRadius: '4px'
        }}>
          <h4>Eventos para {selectedDate.toLocaleDateString('pt-BR')}</h4>
          
          <div style={{ display: 'grid', gap: '12px' }}>
            {/* Reservas */}
            {getReservasForDate(selectedDate).length > 0 && (
              <div>
                <h5 style={{ margin: '0 0 8px 0', color: '#0a246a' }}>📅 Reservas</h5>
                {getReservasForDate(selectedDate).map(reserva => (
                  <div key={reserva.id} style={{
                    background: 'white',
                    border: '1px solid #ccc',
                    padding: '8px',
                    borderRadius: '3px',
                    marginBottom: '4px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <strong>{reserva.hospede}</strong><br />
                        <small>Quarto {reserva.quarto} | {reserva.checkIn} a {reserva.checkOut}</small>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: getStatusColor(reserva.status) }}>
                          {reserva.status}
                        </div>
                        <div>R$ {reserva.valor}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Check-ins */}
            {getCheckinsForDate(selectedDate).length > 0 && (
              <div>
                <h5 style={{ margin: '0 0 8px 0', color: '#0a246a' }}>🏨 Check-ins</h5>
                {getCheckinsForDate(selectedDate).map(checkin => (
                  <div key={checkin.id} style={{
                    background: 'white',
                    border: '1px solid #ccc',
                    padding: '8px',
                    borderRadius: '3px',
                    marginBottom: '4px'
                  }}>
                    <div>
                      <strong>{checkin.hospede}</strong><br />
                      <small>Quarto {checkin.quarto} | Entrada: {checkin.dataEntrada} | Saída: {checkin.dataSaida}</small><br />
                      <span style={{ color: checkin.status === 'Ativo' ? '#009900' : '#666' }}>
                        Status: {checkin.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {getReservasForDate(selectedDate).length === 0 && getCheckinsForDate(selectedDate).length === 0 && (
              <p style={{ color: '#666', fontStyle: 'italic' }}>
                Nenhum evento para esta data
              </p>
            )}
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Calendário interativo</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default CalendarioWindow;
