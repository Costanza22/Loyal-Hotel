import React, { useState, useEffect } from 'react';
import soundManager from '../../utils/sounds';

const BlocoNotasWindow = () => {
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('Sem título');
  const [isModified, setIsModified] = useState(false);
  const [fontSize, setFontSize] = useState(12);
  const [wordWrap, setWordWrap] = useState(true);

  useEffect(() => {
    // Carregar conteúdo salvo do localStorage
    const savedContent = localStorage.getItem('bloco-notas-content');
    const savedFileName = localStorage.getItem('bloco-notas-filename');
    const savedFontSize = localStorage.getItem('bloco-notas-fontsize');
    const savedWordWrap = localStorage.getItem('bloco-notas-wordwrap');

    if (savedContent) setContent(savedContent);
    if (savedFileName) setFileName(savedFileName);
    if (savedFontSize) setFontSize(parseInt(savedFontSize));
    if (savedWordWrap !== null) setWordWrap(savedWordWrap === 'true');
  }, []);

  useEffect(() => {
    // Salvar automaticamente no localStorage
    localStorage.setItem('bloco-notas-content', content);
    localStorage.setItem('bloco-notas-filename', fileName);
    localStorage.setItem('bloco-notas-fontsize', fontSize.toString());
    localStorage.setItem('bloco-notas-wordwrap', wordWrap.toString());
  }, [content, fileName, fontSize, wordWrap]);

  const handleContentChange = (e) => {
    setContent(e.target.value);
    setIsModified(true);
  };

  const handleNew = () => {
    soundManager.playClick();
    if (isModified && content.trim()) {
      if (window.confirm('Deseja salvar as alterações?')) {
        handleSave();
      }
    }
    setContent('');
    setFileName('Sem título');
    setIsModified(false);
  };

  const handleSave = () => {
    soundManager.playSuccess();
    // Simular salvamento
    alert(`Arquivo "${fileName}" salvo com sucesso!`);
    setIsModified(false);
  };

  const handleSaveAs = () => {
    soundManager.playClick();
    const newFileName = prompt('Nome do arquivo:', fileName);
    if (newFileName) {
      setFileName(newFileName);
      handleSave();
    }
  };

  const handleOpen = () => {
    soundManager.playClick();
    // Simular abertura de arquivo
    const fileContent = prompt('Cole o conteúdo do arquivo:');
    if (fileContent !== null) {
      setContent(fileContent);
      setFileName('Arquivo importado');
      setIsModified(false);
    }
  };

  const handleFind = () => {
    soundManager.playClick();
    const searchTerm = prompt('Digite o texto a procurar:');
    if (searchTerm) {
      const index = content.toLowerCase().indexOf(searchTerm.toLowerCase());
      if (index !== -1) {
        alert(`Texto encontrado na posição ${index + 1}`);
      } else {
        alert('Texto não encontrado');
      }
    }
  };

  const handleReplace = () => {
    soundManager.playClick();
    const searchTerm = prompt('Digite o texto a substituir:');
    if (searchTerm) {
      const replaceTerm = prompt('Digite o texto substituto:');
      if (replaceTerm !== null) {
        const newContent = content.replace(new RegExp(searchTerm, 'gi'), replaceTerm);
        setContent(newContent);
        setIsModified(true);
        alert('Substituição concluída');
      }
    }
  };

  const handleSelectAll = () => {
    soundManager.playClick();
    // Selecionar todo o texto
    const textarea = document.querySelector('.notepad-textarea');
    if (textarea) {
      textarea.select();
    }
  };

  const handleTimeDate = () => {
    soundManager.playClick();
    const now = new Date();
    const timeDate = now.toLocaleString('pt-BR');
    setContent(content + timeDate);
    setIsModified(true);
  };

  const handleFont = () => {
    soundManager.playClick();
    const newSize = prompt('Tamanho da fonte (8-72):', fontSize);
    if (newSize && newSize >= 8 && newSize <= 72) {
      setFontSize(parseInt(newSize));
    }
  };

  const handleWordWrap = () => {
    soundManager.playClick();
    setWordWrap(!wordWrap);
  };

  const getStatusText = () => {
    const lines = content.split('\n').length;
    const chars = content.length;
    return `Linha ${lines}, Coluna ${chars > 0 ? content.split('\n')[lines - 1].length + 1 : 1} | ${chars} caracteres`;
  };

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>📝 Bloco de Notas</h3>
      
      {/* Menu Bar */}
      <div style={{ 
        background: '#c0c0c0', 
        border: '2px inset #c0c0c0', 
        padding: '4px',
        marginBottom: '4px',
        borderRadius: '2px',
        display: 'flex',
        gap: '4px',
        flexWrap: 'wrap'
      }}>
        {/* Arquivo */}
        <div style={{ position: 'relative' }}>
          <button 
            className="button" 
            style={{ fontSize: '11px', padding: '2px 6px' }}
            onMouseEnter={(e) => {
              e.target.style.background = '#d4d0c8';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#c0c0c0';
            }}
          >
            Arquivo
          </button>
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            background: '#c0c0c0',
            border: '2px outset #c0c0c0',
            padding: '4px',
            minWidth: '120px',
            display: 'none',
            zIndex: 1000
          }}>
            <div className="menu-item" onClick={handleNew}>Novo</div>
            <div className="menu-item" onClick={handleOpen}>Abrir...</div>
            <div className="menu-item" onClick={handleSave}>Salvar</div>
            <div className="menu-item" onClick={handleSaveAs}>Salvar como...</div>
          </div>
        </div>

        {/* Editar */}
        <div style={{ position: 'relative' }}>
          <button 
            className="button" 
            style={{ fontSize: '11px', padding: '2px 6px' }}
          >
            Editar
          </button>
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            background: '#c0c0c0',
            border: '2px outset #c0c0c0',
            padding: '4px',
            minWidth: '120px',
            display: 'none',
            zIndex: 1000
          }}>
            <div className="menu-item" onClick={handleSelectAll}>Selecionar tudo</div>
            <div className="menu-item" onClick={handleFind}>Localizar...</div>
            <div className="menu-item" onClick={handleReplace}>Substituir...</div>
            <div className="menu-item" onClick={handleTimeDate}>Data/Hora</div>
          </div>
        </div>

        {/* Formatar */}
        <div style={{ position: 'relative' }}>
          <button 
            className="button" 
            style={{ fontSize: '11px', padding: '2px 6px' }}
          >
            Formatar
          </button>
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            background: '#c0c0c0',
            border: '2px outset #c0c0c0',
            padding: '4px',
            minWidth: '120px',
            display: 'none',
            zIndex: 1000
          }}>
            <div className="menu-item" onClick={handleWordWrap}>
              {wordWrap ? '✓' : '○'} Quebra automática de linha
            </div>
            <div className="menu-item" onClick={handleFont}>Fonte...</div>
          </div>
        </div>

        {/* Ajuda */}
        <div style={{ position: 'relative' }}>
          <button 
            className="button" 
            style={{ fontSize: '11px', padding: '2px 6px' }}
            onClick={() => {
              soundManager.playClick();
              alert('Bloco de Notas v1.0\n\nSistema de Hotel\n\nPara obter ajuda, consulte a documentação do sistema.');
            }}
          >
            Ajuda
          </button>
        </div>
      </div>

      {/* Text Area */}
      <div style={{ 
        background: 'white', 
        border: '2px inset #c0c0c0', 
        borderRadius: '2px',
        height: '400px',
        overflow: 'hidden'
      }}>
        <textarea
          className="notepad-textarea"
          value={content}
          onChange={handleContentChange}
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            outline: 'none',
            fontFamily: 'Courier New, monospace',
            fontSize: `${fontSize}px`,
            padding: '8px',
            resize: 'none',
            whiteSpace: wordWrap ? 'pre-wrap' : 'pre',
            overflow: wordWrap ? 'auto' : 'scroll'
          }}
          placeholder="Digite seu texto aqui..."
        />
      </div>

      {/* Status Bar */}
      <div style={{ 
        background: '#c0c0c0', 
        border: '2px inset #c0c0c0', 
        padding: '2px 8px',
        marginTop: '4px',
        borderRadius: '2px',
        fontSize: '11px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span>{getStatusText()}</span>
        <span>{fileName} {isModified ? '*' : ''}</span>
      </div>

      <div className="status-bar">
        <span>Bloco de Notas - {fileName}</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default BlocoNotasWindow;
