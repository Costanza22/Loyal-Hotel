import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../../contexts/ChatContext';
import { useAuth } from '../../contexts/AuthContext';

const ChatWindow = () => {
  const { messages, sendMessage, isOnline, currentUser, setCurrentUser } = useChat();
  const { currentUser: authUser } = useAuth();
  const [newMessage, setNewMessage] = useState('');
  const [activeTab, setActiveTab] = useState('chat');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (authUser) {
      setCurrentUser(authUser);
    }
  }, [authUser, setCurrentUser]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() && currentUser) {
      sendMessage({
        text: newMessage,
        sender: currentUser.id,
        senderName: currentUser.nome
      });
      setNewMessage('');
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = () => {
    return isOnline ? '#00ff00' : '#ff0000';
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>💬 Chat & Suporte</h2>
        <div className="chat-status">
          <span 
            className="status-indicator" 
            style={{ backgroundColor: getStatusColor() }}
          ></span>
          <span>{isOnline ? 'Online' : 'Offline'}</span>
        </div>
      </div>

      <div className="chat-tabs">
        <button 
          className={activeTab === 'chat' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('chat')}
        >
          💬 Chat
        </button>
        <button 
          className={activeTab === 'faq' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('faq')}
        >
          ❓ FAQ
        </button>
        <button 
          className={activeTab === 'tickets' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('tickets')}
        >
          🎫 Tickets
        </button>
      </div>

      {activeTab === 'chat' && (
        <div className="chat-content">
          {!currentUser ? (
            <div className="login-prompt">
              <p>🔐 Faça login para usar o chat</p>
              <p>Use o ícone "Login Hóspede" no desktop</p>
            </div>
          ) : (
            <>
              <div className="chat-messages">
                {messages.length === 0 ? (
                  <div className="no-messages">
                    <p>👋 Olá, {currentUser.nome}!</p>
                    <p>Como posso ajudá-lo hoje?</p>
                  </div>
                ) : (
                  messages.map((message) => (
                    <div 
                      key={message.id} 
                      className={`message ${message.type === 'bot' ? 'bot-message' : 'user-message'}`}
                    >
                      <div className="message-header">
                        <span className="sender-name">{message.senderName}</span>
                        <span className="message-time">{formatTime(message.timestamp)}</span>
                      </div>
                      <div className="message-text">{message.text}</div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="chat-input-form">
                <div className="chat-input-container">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Digite sua mensagem..."
                    className="chat-input"
                    disabled={!isOnline}
                  />
                  <button 
                    type="submit" 
                    className="send-button"
                    disabled={!newMessage.trim() || !isOnline}
                  >
                    📤
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      )}

      {activeTab === 'faq' && (
        <FAQTab searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      )}

      {activeTab === 'tickets' && (
        <TicketsTab currentUser={currentUser} />
      )}
    </div>
  );
};

// Componente FAQ
const FAQTab = ({ searchQuery, setSearchQuery }) => {
  const { faqItems, searchFaq, getFaqByCategory } = useChat();
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const categories = ['Todas', 'Reservas', 'Check-in/out', 'Serviços', 'Cancelamentos', 'Sistema'];
  
  const filteredFaq = searchQuery 
    ? searchFaq(searchQuery)
    : selectedCategory === 'Todas' 
      ? faqItems 
      : getFaqByCategory(selectedCategory);

  return (
    <div className="faq-content">
      <div className="faq-search">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar no FAQ..."
          className="faq-search-input"
        />
      </div>

      <div className="faq-categories">
        {categories.map(category => (
          <button
            key={category}
            className={selectedCategory === category ? 'category-active' : 'category-button'}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="faq-list">
        {filteredFaq.length === 0 ? (
          <div className="no-faq">
            <p>Nenhuma pergunta encontrada.</p>
          </div>
        ) : (
          filteredFaq.map(item => (
            <div key={item.id} className="faq-item">
              <div className="faq-question">
                <strong>❓ {item.question}</strong>
                <span className="faq-category">{item.category}</span>
              </div>
              <div className="faq-answer">
                💡 {item.answer}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Componente Tickets
const TicketsTab = ({ currentUser }) => {
  const { tickets, createTicket } = useChat();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [ticketForm, setTicketForm] = useState({
    title: '',
    description: '',
    priority: 'normal',
    category: 'geral'
  });

  const userTickets = currentUser 
    ? tickets.filter(ticket => ticket.userId === currentUser.id)
    : [];

  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (currentUser) {
      createTicket({
        ...ticketForm,
        userId: currentUser.id,
        userName: currentUser.nome
      });
      setTicketForm({ title: '', description: '', priority: 'normal', category: 'geral' });
      setShowCreateForm(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'alta': return '#ff0000';
      case 'normal': return '#ffa500';
      case 'baixa': return '#00ff00';
      default: return '#666';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'aberto': return '#ff0000';
      case 'em_andamento': return '#ffa500';
      case 'fechado': return '#00ff00';
      default: return '#666';
    }
  };

  if (!currentUser) {
    return (
      <div className="login-prompt">
        <p>🔐 Faça login para gerenciar tickets</p>
        <p>Use o ícone "Login Hóspede" no desktop</p>
      </div>
    );
  }

  return (
    <div className="tickets-content">
      <div className="tickets-header">
        <h3>Meus Tickets de Suporte</h3>
        <button 
          className="create-ticket-button"
          onClick={() => setShowCreateForm(true)}
        >
          ➕ Novo Ticket
        </button>
      </div>

      {showCreateForm && (
        <div className="ticket-form">
          <h4>Criar Novo Ticket</h4>
          <form onSubmit={handleCreateTicket}>
            <div className="form-group">
              <label>Título:</label>
              <input
                type="text"
                value={ticketForm.title}
                onChange={(e) => setTicketForm({...ticketForm, title: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Descrição:</label>
              <textarea
                value={ticketForm.description}
                onChange={(e) => setTicketForm({...ticketForm, description: e.target.value})}
                rows="4"
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Prioridade:</label>
                <select
                  value={ticketForm.priority}
                  onChange={(e) => setTicketForm({...ticketForm, priority: e.target.value})}
                >
                  <option value="baixa">Baixa</option>
                  <option value="normal">Normal</option>
                  <option value="alta">Alta</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Categoria:</label>
                <select
                  value={ticketForm.category}
                  onChange={(e) => setTicketForm({...ticketForm, category: e.target.value})}
                >
                  <option value="geral">Geral</option>
                  <option value="reserva">Reserva</option>
                  <option value="quarto">Quarto</option>
                  <option value="pagamento">Pagamento</option>
                  <option value="tecnico">Técnico</option>
                </select>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn-primary">Criar Ticket</button>
              <button type="button" onClick={() => setShowCreateForm(false)} className="btn-secondary">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="tickets-list">
        {userTickets.length === 0 ? (
          <div className="no-tickets">
            <p>Você ainda não possui tickets de suporte.</p>
            <p>Crie um novo ticket para obter ajuda!</p>
          </div>
        ) : (
          userTickets.map(ticket => (
            <div key={ticket.id} className="ticket-item">
              <div className="ticket-header">
                <span className="ticket-title">{ticket.title}</span>
                <div className="ticket-badges">
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(ticket.priority) }}
                  >
                    {ticket.priority.toUpperCase()}
                  </span>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(ticket.status) }}
                  >
                    {ticket.status.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
              
              <div className="ticket-details">
                <p><strong>Descrição:</strong> {ticket.description}</p>
                <p><strong>Categoria:</strong> {ticket.category}</p>
                <p><strong>Criado em:</strong> {new Date(ticket.createdAt).toLocaleString('pt-BR')}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ChatWindow;
