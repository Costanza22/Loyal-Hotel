import React, { useState } from 'react';
import soundManager from '../../utils/sounds';

const CalculadoraWindow = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num) => {
    soundManager.playClick();
    
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    soundManager.playClick();
    
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    soundManager.playClick();
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    soundManager.playClick();
    
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    soundManager.playSuccess();
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const handleBackspace = () => {
    soundManager.playClick();
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const formatDisplay = (value) => {
    const num = parseFloat(value);
    if (isNaN(num)) return '0';
    
    // Limitar a 10 dígitos para não quebrar o layout
    if (num.toString().length > 10) {
      return num.toExponential(6);
    }
    
    return num.toString();
  };

  return (
    <div>
      <h3 style={{ marginBottom: '16px', color: '#0a246a' }}>🧮 Calculadora</h3>
      
      <div style={{ 
        background: '#c0c0c0', 
        border: '2px outset #c0c0c0', 
        padding: '16px',
        borderRadius: '4px',
        width: 'fit-content',
        margin: '0 auto'
      }}>
        {/* Display */}
        <div style={{
          background: '#000',
          color: '#0f0',
          padding: '8px 12px',
          marginBottom: '8px',
          borderRadius: '2px',
          fontFamily: 'Courier New, monospace',
          fontSize: '18px',
          textAlign: 'right',
          minHeight: '30px',
          border: '2px inset #c0c0c0'
        }}>
          {formatDisplay(display)}
        </div>

        {/* Botões */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '2px',
          width: '200px'
        }}>
          {/* Linha 1 */}
          <button className="calc-button calc-button-function" onClick={clear}>
            C
          </button>
          <button className="calc-button calc-button-function" onClick={handleBackspace}>
            ⌫
          </button>
          <button className="calc-button calc-button-function" onClick={() => performOperation('÷')}>
            ÷
          </button>
          <button className="calc-button calc-button-operator" onClick={() => performOperation('×')}>
            ×
          </button>

          {/* Linha 2 */}
          <button className="calc-button" onClick={() => inputNumber(7)}>
            7
          </button>
          <button className="calc-button" onClick={() => inputNumber(8)}>
            8
          </button>
          <button className="calc-button" onClick={() => inputNumber(9)}>
            9
          </button>
          <button className="calc-button calc-button-operator" onClick={() => performOperation('-')}>
            -
          </button>

          {/* Linha 3 */}
          <button className="calc-button" onClick={() => inputNumber(4)}>
            4
          </button>
          <button className="calc-button" onClick={() => inputNumber(5)}>
            5
          </button>
          <button className="calc-button" onClick={() => inputNumber(6)}>
            6
          </button>
          <button className="calc-button calc-button-operator" onClick={() => performOperation('+')}>
            +
          </button>

          {/* Linha 4 */}
          <button className="calc-button" onClick={() => inputNumber(1)}>
            1
          </button>
          <button className="calc-button" onClick={() => inputNumber(2)}>
            2
          </button>
          <button className="calc-button" onClick={() => inputNumber(3)}>
            3
          </button>
          <button 
            className="calc-button calc-button-equals" 
            onClick={handleEquals}
            style={{ gridRow: 'span 2' }}
          >
            =
          </button>

          {/* Linha 5 */}
          <button 
            className="calc-button" 
            onClick={() => inputNumber(0)}
            style={{ gridColumn: 'span 2' }}
          >
            0
          </button>
          <button className="calc-button" onClick={inputDecimal}>
            .
          </button>
        </div>

        {/* Informações */}
        <div style={{ 
          marginTop: '12px', 
          fontSize: '10px', 
          color: '#666',
          textAlign: 'center'
        }}>
          Calculadora do Windows 98
        </div>
      </div>

      <div className="status-bar">
        <span>Calculadora pronta</span>
        <span>Sistema de Hotel v1.0</span>
      </div>
    </div>
  );
};

export default CalculadoraWindow;
