import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import soundManager from '../../utils/sounds';

const ConfiguracoesWindow = () => {
  const { currentTheme, themes, changeTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('tema');
  const [volume, setVolume] = useState(50);
  const [idioma, setIdioma] = useState('pt-BR');
  const [notificacoes, setNotificacoes] = useState(true);

  const handleThemeChange = (themeName) => {
    soundManager.playClick();
    changeTheme(themeName);
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    soundManager.setVolume(newVolume / 100);
  };

  const handleSaveSettings = () => {
    soundManager.playSuccess();
    localStorage.setItem('hotel-volume', volume);
    localStorage.setItem('hotel-idioma', idioma);
    localStorage.setItem('hotel-notificacoes', notificacoes);
    alert('Configurações salvas com sucesso!');
  };

  const handleResetSettings = () => {
    soundManager.playClick();
    if (window.confirm('Deseja realmente resetar todas as configurações?')) {
      setVolume(50);
      setIdioma('pt-BR');
      setNotificacoes(true);
      changeTheme('windows98');
      soundManager.setVolume(0.5);
      alert('Configurações resetadas!');
    }
  };

  return (
    <div className="window-content">
      <h3>⚙️ Configurações do Sistema</h3>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'tema' ? 'active' : ''}`} 
          onClick={() => setActiveTab('tema')}
        >
          🎨 Tema
        </button>
        <button 
          className={`tab-button ${activeTab === 'audio' ? 'active' : ''}`} 
          onClick={() => setActiveTab('audio')}
        >
          🔊 Áudio
        </button>
        <button 
          className={`tab-button ${activeTab === 'geral' ? 'active' : ''}`} 
          onClick={() => setActiveTab('geral')}
        >
          🔧 Geral
        </button>
        <button 
          className={`tab-button ${activeTab === 'sobre' ? 'active' : ''}`} 
          onClick={() => setActiveTab('sobre')}
        >
          ℹ️ Sobre
        </button>
      </div>

      {activeTab === 'tema' && (
        <div className="tab-content">
          <h4>🎨 Personalização de Tema</h4>
          
          <div style={{ marginBottom: '20px' }}>
            <h5>Tema Atual: {themes[currentTheme].name}</h5>
            <p style={{ fontSize: '11px', color: '#666' }}>
              Escolha um tema para personalizar a aparência do sistema
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '16px'
          }}>
            {Object.entries(themes).map(([key, theme]) => (
              <div 
                key={key}
                className={`theme-preview ${currentTheme === key ? 'selected' : ''}`}
                onClick={() => handleThemeChange(key)}
                style={{
                  border: currentTheme === key ? '3px solid #0a246a' : '2px solid #ccc',
                  borderRadius: '8px',
                  padding: '16px',
                  cursor: 'pointer',
                  background: theme.colors.background,
                  color: theme.colors.text,
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  marginBottom: '12px' 
                }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: theme.effects.borderRadius,
                    background: theme.colors.windowHeader,
                    marginRight: '8px'
                  }} />
                  <h5 style={{ margin: 0, color: theme.colors.text }}>
                    {theme.name}
                  </h5>
                </div>
                
                <div style={{ 
                  background: theme.colors.windowBackground,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.effects.borderRadius,
                  padding: '8px',
                  marginBottom: '8px'
                }}>
                  <div style={{
                    background: theme.colors.windowHeader,
                    color: theme.colors.textInverse,
                    padding: '4px 8px',
                    borderRadius: theme.effects.borderRadius,
                    fontSize: '10px',
                    marginBottom: '4px'
                  }}>
                    Janela de Exemplo
                  </div>
                  <div style={{ fontSize: '10px', color: theme.colors.text }}>
                    Conteúdo da janela
                  </div>
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  gap: '4px',
                  marginTop: '8px'
                }}>
                  <button 
                    style={{
                      background: theme.colors.button,
                      border: `1px solid ${theme.colors.border}`,
                      borderRadius: theme.effects.borderRadius,
                      padding: '2px 6px',
                      fontSize: '9px',
                      color: theme.colors.text
                    }}
                  >
                    Botão
                  </button>
                  <input 
                    type="text" 
                    placeholder="Input"
                    style={{
                      background: theme.colors.input,
                      border: `1px solid ${theme.colors.inputBorder}`,
                      borderRadius: theme.effects.borderRadius,
                      padding: '2px 4px',
                      fontSize: '9px',
                      color: theme.colors.text
                    }}
                  />
                </div>
                
                {currentTheme === key && (
                  <div style={{ 
                    textAlign: 'center', 
                    marginTop: '8px',
                    fontSize: '10px',
                    color: '#0a246a',
                    fontWeight: 'bold'
                  }}>
                    ✓ Tema Ativo
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ 
            marginTop: '20px',
            padding: '12px',
            background: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}>
            <h5 style={{ margin: '0 0 8px 0' }}>💡 Dicas de Temas:</h5>
            <ul style={{ fontSize: '11px', margin: 0, paddingLeft: '20px' }}>
              <li><strong>Windows 95:</strong> Interface clássica e minimalista</li>
              <li><strong>Windows 98:</strong> Visual nostálgico com gradientes</li>
              <li><strong>Windows XP:</strong> Design moderno e limpo</li>
              <li><strong>Windows Vista:</strong> Efeitos visuais avançados</li>
              <li><strong>Modo Escuro:</strong> Ideal para uso noturno</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'audio' && (
        <div className="tab-content">
          <h4>🔊 Configurações de Áudio</h4>
          
          <div className="form-group">
            <label>Volume dos Sons:</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '11px' }}>🔇</span>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
                style={{ flex: 1 }}
              />
              <span style={{ fontSize: '11px' }}>🔊</span>
              <span style={{ fontSize: '11px', fontWeight: 'bold', minWidth: '30px' }}>
                {volume}%
              </span>
            </div>
          </div>

          <div style={{ 
            marginTop: '16px',
            padding: '12px',
            background: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}>
            <h5 style={{ margin: '0 0 8px 0' }}>🎵 Teste de Som:</h5>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className="button"
                onClick={() => soundManager.playClick()}
                style={{ fontSize: '11px' }}
              >
                🔊 Clique
              </button>
              <button 
                className="button"
                onClick={() => soundManager.playSuccess()}
                style={{ fontSize: '11px' }}
              >
                ✅ Sucesso
              </button>
              <button 
                className="button"
                onClick={() => soundManager.playError()}
                style={{ fontSize: '11px' }}
              >
                ❌ Erro
              </button>
              <button 
                className="button"
                onClick={() => soundManager.playWindowOpen()}
                style={{ fontSize: '11px' }}
              >
                🪟 Janela
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'geral' && (
        <div className="tab-content">
          <h4>🔧 Configurações Gerais</h4>
          
          <div className="form-group">
            <label>Idioma do Sistema:</label>
            <select 
              value={idioma} 
              onChange={(e) => setIdioma(e.target.value)}
              className="input"
            >
              <option value="pt-BR">Português (Brasil)</option>
              <option value="en-US">English (US)</option>
              <option value="es-ES">Español</option>
              <option value="fr-FR">Français</option>
            </select>
          </div>

          <div className="form-group">
            <label>
              <input 
                type="checkbox" 
                checked={notificacoes}
                onChange={(e) => setNotificacoes(e.target.checked)}
                style={{ marginRight: '8px' }}
              />
              Ativar Notificações do Sistema
            </label>
          </div>

          <div style={{ 
            marginTop: '20px',
            padding: '12px',
            background: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}>
            <h5 style={{ margin: '0 0 8px 0' }}>🔄 Ações do Sistema:</h5>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className="button"
                onClick={handleSaveSettings}
                style={{ fontSize: '11px' }}
              >
                💾 Salvar Configurações
              </button>
              <button 
                className="button"
                onClick={handleResetSettings}
                style={{ fontSize: '11px' }}
              >
                🔄 Resetar Tudo
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sobre' && (
        <div className="tab-content">
          <h4>ℹ️ Sobre o Sistema</h4>
          
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            marginBottom: '20px' 
          }}>
            <div style={{ 
              fontSize: '48px', 
              marginRight: '16px' 
            }}>
              🏨
            </div>
            <div>
              <h3 style={{ margin: 0, color: '#0a246a' }}>
                Sistema de Hotel v1.0
              </h3>
              <p style={{ margin: '4px 0', fontSize: '12px', color: '#666' }}>
                Desenvolvido com React.js
              </p>
            </div>
          </div>

          <div style={{ 
            background: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: '4px',
            padding: '12px',
            marginBottom: '16px'
          }}>
            <h5 style={{ margin: '0 0 8px 0' }}>🚀 Funcionalidades:</h5>
            <ul style={{ fontSize: '11px', margin: 0, paddingLeft: '20px' }}>
              <li>Gestão completa de reservas e hóspedes</li>
              <li>Sistema de check-in/check-out</li>
              <li>Controle de quartos e pagamentos</li>
              <li>Restaurante com cardápio digital</li>
              <li>Relatórios e análises</li>
              <li>4 jogos clássicos do Windows</li>
              <li>5 temas personalizáveis</li>
              <li>Sistema de notificações</li>
            </ul>
          </div>

          <div style={{ 
            background: '#e8f4fd',
            border: '1px solid #b3d9ff',
            borderRadius: '4px',
            padding: '12px',
            marginBottom: '16px'
          }}>
            <h5 style={{ margin: '0 0 8px 0', color: '#0066cc' }}>👨‍💻 Desenvolvimento:</h5>
            <p style={{ fontSize: '11px', margin: 0, color: '#0066cc' }}>
              <strong>Framework:</strong> React.js 18+<br />
              <strong>Estilo:</strong> CSS3 com temas dinâmicos<br />
              <strong>Áudio:</strong> Web Audio API<br />
              <strong>Armazenamento:</strong> LocalStorage<br />
              <strong>Interface:</strong> Windows 98/XP/95/Vista + Modo Escuro
            </p>
          </div>

          <div style={{ 
            background: '#f0f8e8',
            border: '1px solid #c8e6c9',
            borderRadius: '4px',
            padding: '12px'
          }}>
            <h5 style={{ margin: '0 0 8px 0', color: '#2e7d32' }}>📄 Licença:</h5>
            <p style={{ fontSize: '11px', margin: 0, color: '#2e7d32' }}>
              © 2024 - Todos os direitos reservados<br />
              Sistema desenvolvido para fins educacionais e demonstrativos
            </p>
          </div>
        </div>
      )}

      <div className="status-bar">
        <span>Configurações - {activeTab}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default ConfiguracoesWindow;
