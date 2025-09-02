import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const LoyaltySystemWindow = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userPoints, setUserPoints] = useState(0);
  const [userLevel, setUserLevel] = useState('Bronze');
  const [userTier, setUserTier] = useState(1);
  const [rewards, setRewards] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [availableRewards, setAvailableRewards] = useState([]);

  // Simular dados do usuário
  useEffect(() => {
    if (currentUser) {
      // Simular pontos baseados no ID do usuário
      const basePoints = currentUser.id * 150;
      setUserPoints(basePoints);
      
      // Calcular nível baseado nos pontos
      if (basePoints >= 1000) {
        setUserLevel('Diamante');
        setUserTier(4);
      } else if (basePoints >= 500) {
        setUserLevel('Ouro');
        setUserTier(3);
      } else if (basePoints >= 200) {
        setUserLevel('Prata');
        setUserTier(2);
      } else {
        setUserLevel('Bronze');
        setUserTier(1);
      }

      // Carregar recompensas resgatadas
      const userRewards = [
        {
          id: 1,
          name: 'Upgrade de Quarto',
          points: 200,
          date: '2024-01-15',
          status: 'usado'
        },
        {
          id: 2,
          name: 'Café da Manhã Grátis',
          points: 50,
          date: '2024-01-10',
          status: 'usado'
        }
      ];
      setRewards(userRewards);

      // Carregar transações
      const userTransactions = [
        {
          id: 1,
          type: 'earned',
          description: 'Check-in no hotel',
          points: 100,
          date: '2024-01-20',
          icon: '🏨'
        },
        {
          id: 2,
          type: 'earned',
          description: 'Uso do spa',
          points: 50,
          date: '2024-01-19',
          icon: '🧘'
        },
        {
          id: 3,
          type: 'redeemed',
          description: 'Upgrade de quarto',
          points: -200,
          date: '2024-01-15',
          icon: '⬆️'
        },
        {
          id: 4,
          type: 'earned',
          description: 'Jantar no restaurante',
          points: 75,
          date: '2024-01-14',
          icon: '🍽️'
        }
      ];
      setTransactions(userTransactions);
    }
  }, [currentUser]);

  // Recompensas disponíveis
  useEffect(() => {
    const rewards = [
      {
        id: 1,
        name: 'Upgrade de Quarto',
        description: 'Upgrade gratuito para quarto superior',
        points: 200,
        category: 'Quarto',
        icon: '⬆️',
        available: userPoints >= 200
      },
      {
        id: 2,
        name: 'Café da Manhã Grátis',
        description: 'Café da manhã para 2 pessoas',
        points: 50,
        category: 'Alimentação',
        icon: '☕',
        available: userPoints >= 50
      },
      {
        id: 3,
        name: 'Massagem Relaxante',
        description: 'Sessão de 60 minutos no spa',
        points: 300,
        category: 'Spa',
        icon: '💆‍♀️',
        available: userPoints >= 300
      },
      {
        id: 4,
        name: 'Late Check-out',
        description: 'Check-out até 16:00',
        points: 100,
        category: 'Quarto',
        icon: '🕐',
        available: userPoints >= 100
      },
      {
        id: 5,
        name: 'Jantar Romântico',
        description: 'Jantar para 2 no restaurante',
        points: 400,
        category: 'Alimentação',
        icon: '🍷',
        available: userPoints >= 400
      },
      {
        id: 6,
        name: 'Wi-Fi Premium',
        description: 'Wi-Fi de alta velocidade por 7 dias',
        points: 75,
        category: 'Tecnologia',
        icon: '📶',
        available: userPoints >= 75
      }
    ];
    setAvailableRewards(rewards);
  }, [userPoints]);

  const getTierColor = (tier) => {
    switch (tier) {
      case 1: return '#CD7F32'; // Bronze
      case 2: return '#C0C0C0'; // Prata
      case 3: return '#FFD700'; // Ouro
      case 4: return '#B9F2FF'; // Diamante
      default: return '#CD7F32';
    }
  };

  const getTierIcon = (tier) => {
    switch (tier) {
      case 1: return '🥉';
      case 2: return '🥈';
      case 3: return '🥇';
      case 4: return '💎';
      default: return '🥉';
    }
  };

  const getNextTierInfo = () => {
    const tiers = [
      { name: 'Bronze', points: 0, icon: '🥉' },
      { name: 'Prata', points: 200, icon: '🥈' },
      { name: 'Ouro', points: 500, icon: '🥇' },
      { name: 'Diamante', points: 1000, icon: '💎' }
    ];
    
    const currentTierIndex = tiers.findIndex(tier => tier.name === userLevel);
    if (currentTierIndex < tiers.length - 1) {
      const nextTier = tiers[currentTierIndex + 1];
      const pointsNeeded = nextTier.points - userPoints;
      return { ...nextTier, pointsNeeded };
    }
    return null;
  };

  const getTierBenefits = (tier) => {
    const benefits = {
      1: ['Check-in prioritário', 'Wi-Fi gratuito', 'Desconto 5% no spa'],
      2: ['Tudo do Bronze', 'Upgrade de quarto', 'Desconto 10% no restaurante', 'Late check-out'],
      3: ['Tudo da Prata', 'Suite upgrade', 'Desconto 15% em tudo', 'Concierge dedicado'],
      4: ['Tudo do Ouro', 'Suite presidencial', 'Desconto 20% em tudo', 'Butler pessoal', 'Acesso VIP']
    };
    return benefits[tier] || [];
  };

  const handleRedeemReward = (reward) => {
    if (userPoints >= reward.points) {
      const newReward = {
        id: Date.now(),
        name: reward.name,
        points: reward.points,
        date: new Date().toISOString().split('T')[0],
        status: 'pendente'
      };
      
      setRewards(prev => [...prev, newReward]);
      setUserPoints(prev => prev - reward.points);
      
      // Adicionar transação
      const newTransaction = {
        id: Date.now(),
        type: 'redeemed',
        description: reward.name,
        points: -reward.points,
        date: new Date().toISOString().split('T')[0],
        icon: reward.icon
      };
      setTransactions(prev => [newTransaction, ...prev]);
      
      alert(`Recompensa "${reward.name}" resgatada com sucesso!`);
    } else {
      alert('Pontos insuficientes para resgatar esta recompensa.');
    }
  };

  const renderDashboard = () => (
    <div className="loyalty-dashboard">
      <div className="user-tier-card">
        <div className="tier-header">
          <div className="tier-icon" style={{ color: getTierColor(userTier) }}>
            {getTierIcon(userTier)}
          </div>
          <div className="tier-info">
            <h2>{userLevel} Member</h2>
            <p>{userPoints} pontos</p>
          </div>
        </div>
        
        <div className="progress-section">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ 
                width: `${Math.min(100, (userPoints / 1000) * 100)}%`,
                backgroundColor: getTierColor(userTier)
              }}
            ></div>
          </div>
          <div className="progress-text">
            {getNextTierInfo() ? (
              <span>{getNextTierInfo().pointsNeeded} pontos para {getNextTierInfo().name}</span>
            ) : (
              <span>Nível máximo alcançado! 🎉</span>
            )}
          </div>
        </div>
      </div>

      <div className="benefits-section">
        <h3>🎁 Benefícios do Seu Nível</h3>
        <div className="benefits-list">
          {getTierBenefits(userTier).map((benefit, index) => (
            <div key={index} className="benefit-item">
              <span className="benefit-icon">✅</span>
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="quick-stats">
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <div className="stat-value">{userLevel}</div>
            <div className="stat-label">Nível Atual</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-info">
            <div className="stat-value">{userPoints}</div>
            <div className="stat-label">Pontos</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎁</div>
          <div className="stat-info">
            <div className="stat-value">{rewards.length}</div>
            <div className="stat-label">Recompensas</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRewards = () => (
    <div className="rewards-section">
      <h3>🎁 Recompensas Disponíveis</h3>
      <div className="rewards-grid">
        {availableRewards.map(reward => (
          <div key={reward.id} className={`reward-card ${!reward.available ? 'unavailable' : ''}`}>
            <div className="reward-header">
              <div className="reward-icon">{reward.icon}</div>
              <div className="reward-points">{reward.points} pts</div>
            </div>
            <div className="reward-content">
              <h4>{reward.name}</h4>
              <p>{reward.description}</p>
              <div className="reward-category">{reward.category}</div>
            </div>
            <button 
              className={`redeem-button ${!reward.available ? 'disabled' : ''}`}
              onClick={() => handleRedeemReward(reward)}
              disabled={!reward.available}
            >
              {reward.available ? 'Resgatar' : 'Pontos Insuficientes'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMyRewards = () => (
    <div className="my-rewards-section">
      <h3>🎁 Minhas Recompensas</h3>
      {rewards.length === 0 ? (
        <div className="no-rewards">
          <p>Você ainda não resgatou nenhuma recompensa.</p>
          <p>Acumule pontos e resgate recompensas incríveis!</p>
        </div>
      ) : (
        <div className="rewards-list">
          {rewards.map(reward => (
            <div key={reward.id} className="reward-item">
              <div className="reward-info">
                <h4>{reward.name}</h4>
                <p>Resgatado em: {reward.date}</p>
              </div>
              <div className="reward-status">
                <span className={`status-badge ${reward.status}`}>
                  {reward.status === 'usado' ? '✅ Usado' : '⏳ Pendente'}
                </span>
                <span className="reward-points">-{reward.points} pts</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderTransactions = () => (
    <div className="transactions-section">
      <h3>📊 Histórico de Pontos</h3>
      {transactions.length === 0 ? (
        <div className="no-transactions">
          <p>Nenhuma transação encontrada.</p>
        </div>
      ) : (
        <div className="transactions-list">
          {transactions.map(transaction => (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-icon">{transaction.icon}</div>
              <div className="transaction-info">
                <h4>{transaction.description}</h4>
                <p>{transaction.date}</p>
              </div>
              <div className={`transaction-points ${transaction.type}`}>
                {transaction.points > 0 ? '+' : ''}{transaction.points}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  if (!currentUser) {
    return (
      <div className="loyalty-container">
        <div className="login-prompt">
          <h2>🎯 Sistema de Fidelidade</h2>
          <p>🔐 Faça login para acessar o sistema de fidelidade</p>
          <p>Use o ícone "Login Hóspede" no desktop</p>
        </div>
      </div>
    );
  }

  return (
    <div className="loyalty-container">
      <div className="loyalty-header">
        <h2>🎯 Sistema de Fidelidade</h2>
        <div className="user-info">
          <span>👋 Olá, {currentUser.nome}!</span>
        </div>
      </div>

      <div className="loyalty-tabs">
        <button 
          className={activeTab === 'dashboard' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button 
          className={activeTab === 'rewards' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('rewards')}
        >
          🎁 Recompensas
        </button>
        <button 
          className={activeTab === 'my-rewards' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('my-rewards')}
        >
          🏆 Minhas Recompensas
        </button>
        <button 
          className={activeTab === 'transactions' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('transactions')}
        >
          📊 Histórico
        </button>
      </div>

      <div className="loyalty-content">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'rewards' && renderRewards()}
        {activeTab === 'my-rewards' && renderMyRewards()}
        {activeTab === 'transactions' && renderTransactions()}
      </div>
    </div>
  );
};

export default LoyaltySystemWindow;
