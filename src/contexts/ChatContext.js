import React, { createContext, useState, useContext, useEffect } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isOnline, setIsOnline] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [faqItems, setFaqItems] = useState([]);

  // Carregar dados do localStorage na inicialização
  useEffect(() => {
    const savedMessages = localStorage.getItem('chat_messages');
    const savedTickets = localStorage.getItem('support_tickets');
    const savedFaq = localStorage.getItem('faq_items');
    
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
    
    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    }
    
    if (savedFaq) {
      setFaqItems(JSON.parse(savedFaq));
    } else {
      // Inicializar FAQ com perguntas comuns
      const initialFaq = [
        {
          id: 1,
          question: "Como faço uma reserva?",
          answer: "Você pode fazer uma reserva através do sistema de reservas, clicando no ícone 'Reservas' no desktop ou menu Iniciar.",
          category: "Reservas"
        },
        {
          id: 2,
          question: "Quais são os horários de check-in e check-out?",
          answer: "Check-in: 14:00 | Check-out: 12:00. Para horários especiais, entre em contato conosco.",
          category: "Check-in/out"
        },
        {
          id: 3,
          question: "O hotel tem estacionamento?",
          answer: "Sim, temos estacionamento gratuito para hóspedes. Vagas limitadas, sujeitas à disponibilidade.",
          category: "Serviços"
        },
        {
          id: 4,
          question: "Posso cancelar minha reserva?",
          answer: "Sim, cancelamentos são aceitos até 24h antes do check-in. Taxa de cancelamento pode aplicar-se.",
          category: "Cancelamentos"
        },
        {
          id: 5,
          question: "O hotel tem Wi-Fi?",
          answer: "Sim, oferecemos Wi-Fi gratuito em todas as áreas do hotel.",
          category: "Serviços"
        },
        {
          id: 6,
          question: "Como faço login no sistema?",
          answer: "Use o ícone 'Login Hóspede' no desktop. Dados de teste: joao@email.com / 123456",
          category: "Sistema"
        }
      ];
      setFaqItems(initialFaq);
      localStorage.setItem('faq_items', JSON.stringify(initialFaq));
    }
  }, []);

  // Salvar dados no localStorage quando mudarem
  useEffect(() => {
    localStorage.setItem('chat_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('support_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const sendMessage = (message) => {
    const newMessage = {
      id: Date.now(),
      text: message.text,
      sender: message.sender,
      senderName: message.senderName,
      timestamp: new Date().toISOString(),
      type: message.type || 'user'
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    // Simular resposta automática se for uma pergunta comum
    setTimeout(() => {
      const autoResponse = generateAutoResponse(message.text);
      if (autoResponse) {
        const botMessage = {
          id: Date.now() + 1,
          text: autoResponse,
          sender: 'bot',
          senderName: 'Assistente Virtual',
          timestamp: new Date().toISOString(),
          type: 'bot'
        };
        setMessages(prev => [...prev, botMessage]);
      }
    }, 1000);
  };

  const generateAutoResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('reserva') || message.includes('quarto')) {
      return "Para fazer uma reserva, acesse o sistema de reservas no menu principal. Posso ajudá-lo com mais alguma coisa?";
    }
    
    if (message.includes('check-in') || message.includes('checkin')) {
      return "O horário de check-in é às 14:00. Você pode fazer o check-in antecipado se o quarto estiver disponível.";
    }
    
    if (message.includes('check-out') || message.includes('checkout')) {
      return "O horário de check-out é às 12:00. Para check-out tardio, entre em contato com a recepção.";
    }
    
    if (message.includes('wi-fi') || message.includes('internet')) {
      return "Oferecemos Wi-Fi gratuito em todas as áreas do hotel. A senha está disponível na recepção.";
    }
    
    if (message.includes('estacionamento')) {
      return "Temos estacionamento gratuito para hóspedes. Vagas limitadas, sujeitas à disponibilidade.";
    }
    
    if (message.includes('cancelar') || message.includes('cancelamento')) {
      return "Cancelamentos são aceitos até 24h antes do check-in. Taxa de cancelamento pode aplicar-se.";
    }
    
    if (message.includes('obrigado') || message.includes('obrigada')) {
      return "De nada! Estou aqui para ajudá-lo. Precisa de mais alguma coisa?";
    }
    
    return null; // Não há resposta automática
  };

  const createTicket = (ticketData) => {
    const newTicket = {
      id: Date.now(),
      ...ticketData,
      status: 'aberto',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setTickets(prev => [...prev, newTicket]);
    return newTicket;
  };

  const updateTicket = (ticketId, updates) => {
    setTickets(prev => prev.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, ...updates, updatedAt: new Date().toISOString() }
        : ticket
    ));
  };

  const getFaqByCategory = (category) => {
    return faqItems.filter(item => item.category === category);
  };

  const searchFaq = (query) => {
    const searchTerm = query.toLowerCase();
    return faqItems.filter(item => 
      item.question.toLowerCase().includes(searchTerm) ||
      item.answer.toLowerCase().includes(searchTerm)
    );
  };

  const clearChatHistory = () => {
    setMessages([]);
  };

  return (
    <ChatContext.Provider value={{
      messages,
      isOnline,
      currentUser,
      tickets,
      faqItems,
      sendMessage,
      createTicket,
      updateTicket,
      getFaqByCategory,
      searchFaq,
      clearChatHistory,
      setCurrentUser,
      setIsOnline
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat deve ser usado dentro de um ChatProvider');
  }
  return context;
};
