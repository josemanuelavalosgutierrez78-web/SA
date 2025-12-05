import { useState, useEffect } from 'react';
import { Volume2, VolumeX, Eye, ArrowLeft } from 'lucide-react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState([]);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [lastResult, setLastResult] = useState(0);

  // Sistema de voz
  const speak = (text) => {
    if (!voiceEnabled) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 1.2;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  };

  // Pronunciaciones personalizadas
  const pronunciations = {
    'C': 'limpiar',
    '√': 'raíz',
    'x²': 'al cuadrado',
    'xʸ': 'potencia',
    'log': 'logaritmo',
    'sin': 'seno',
    'cos': 'coseno',
    'tan': 'tangente',
    'π': 'pi',
    '(': 'abre paréntesis',
    ')': 'cierra paréntesis',
    '÷': 'dividir',
    '×': 'multiplicar',
    '-': 'menos',
    '+': 'más',
    '.': 'punto',
    '=': 'igual'
  };

  // Insertar valor
  const insert = (value) => {
    const newExpr = expression === '0' ? value : expression + value;
    setExpression(newExpr);
    setDisplay(newExpr);
    speak(pronunciations[value] || value);
  };

  // Limpiar
  const clear = () => {
    setExpression('0');
    setDisplay('0');
    speak('Limpiado');
  };

  // Borrar último
  const backspace = () => {
    const newExpr = expression.length > 1 ? expression.slice(0, -1) : '0';
    setExpression(newExpr);
    setDisplay(newExpr);
    speak('Borrado');
  };

  // Calcular resultado
  const calculate = () => {
    if (!expression || expression === '0') {
      speak('No hay expresión para calcular');
      return;
    }

    try {
      let expr = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, Math.PI.toString());

      // Reemplazar raíz cuadrada
      expr = expr.replace(/√\(([^)]+)\)/g, (match, p1) => {
        return `Math.sqrt(${p1})`;
      });

      // Funciones científicas
      expr = expr.replace(/sin\(/g, 'Math.sin(');
      expr = expr.replace(/cos\(/g, 'Math.cos(');
      expr = expr.replace(/tan\(/g, 'Math.tan(');
      expr = expr.replace(/log\(/g, 'Math.log10(');
      expr = expr.replace(/ln\(/g, 'Math.log(');

      // Reemplazar potencias x**2 o **
      expr = expr.replace(/x/g, lastResult.toString());
      expr = expr.replace(/\*\*/g, '**');

      const result = eval(expr);
      setLastResult(result);
      
      const resultStr = typeof result === 'number' 
        ? (Math.abs(result) < 0.0001 || Math.abs(result) > 9999999 
          ? result.toExponential(6) 
          : result.toFixed(8).replace(/\.?0+$/, ''))
        : result.toString();

      setDisplay(resultStr);
      setExpression(resultStr);
      setHistory(prev => [{expr: expression, result: resultStr}, ...prev.slice(0, 49)]);
      
      // Narrar resultado de manera más natural
      const narratedResult = resultStr.replace('.', ' punto ').replace('-', 'menos ');
      speak(`El resultado es ${narratedResult}`);
    } catch (error) {
      setDisplay('Error');
      speak('Error en el cálculo');
    }
  };

  // Navegación con teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      // No interferir con Tab para navegación
      if (e.key === 'Tab') {
        return;
      }
      
      if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
      } else if (e.key === 'Escape') {
        clear();
      } else if (e.key === 'Backspace') {
        backspace();
      } else if (!isNaN(e.key) || ['+', '-', '*', '/', '.', '(', ')'].includes(e.key)) {
        e.preventDefault();
        insert(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expression, display]);

  // Anunciar cuando un botón recibe foco con Tab
  const handleButtonFocus = (label, ariaLabel) => {
    if (voiceEnabled) {
      speak(ariaLabel || label);
    }
  };

  // Calcular derivada
  const calculateDerivative = () => {
    if (!expression || expression === '0') {
      speak('No hay expresión para derivar');
      return;
    }

    try {
      let result = '';
      const expr = expression.trim();

      // Limpiar la expresión para análisis
      const cleanExpr = expr
        .replace(/√\(/g, 'sqrt(')
        .replace(/π/g, String(Math.PI))
        .replace(/×/g, '*')
        .replace(/÷/g, '/');

      // Derivadas básicas
      if (cleanExpr === 'x') {
        result = '1';
      } else if (!cleanExpr.includes('x')) {
        // Constante
        result = '0';
      } else if (cleanExpr.match(/^(\d+\.?\d*)\*?x$/)) {
        // ax -> a
        const coef = cleanExpr.match(/^(\d+\.?\d*)/);
        result = coef ? coef[1] : '1';
      } else if (cleanExpr === 'x**2' || cleanExpr === 'x²') {
        result = '2*x';
      } else if (cleanExpr.match(/^x\*\*(\d+)$/)) {
        // x^n -> n*x^(n-1)
        const n = parseInt(cleanExpr.match(/^x\*\*(\d+)$/)[1]);
        if (n === 2) {
          result = '2*x';
        } else if (n === 3) {
          result = '3*x**2';
        } else {
          result = `${n}*x**${n-1}`;
        }
      } else if (cleanExpr.match(/^(\d+\.?\d*)\*x\*\*(\d+)$/)) {
        // a*x^n -> a*n*x^(n-1)
        const match = cleanExpr.match(/^(\d+\.?\d*)\*x\*\*(\d+)$/);
        const a = parseFloat(match[1]);
        const n = parseInt(match[2]);
        const newCoef = a * n;
        if (n === 2) {
          result = `${newCoef}*x`;
        } else {
          result = `${newCoef}*x**${n-1}`;
        }
      } else if (cleanExpr.includes('sin(x)')) {
        result = 'cos(x)';
      } else if (cleanExpr.includes('cos(x)')) {
        result = '-sin(x)';
      } else if (cleanExpr.includes('tan(x)')) {
        result = '1/(cos(x)**2)';
      } else if (cleanExpr.includes('ln(x)') || cleanExpr.includes('log(x)')) {
        result = '1/x';
      } else if (cleanExpr.match(/^Math\.exp\(x\)$/) || cleanExpr.match(/^e\^x$/)) {
        result = 'e^x';
      } else {
        result = `d/dx(${expression})`;
      }

      setDisplay(result);
      setExpression(result);
      speak(`La derivada es ${result.replace('*', ' por ').replace('/', ' entre ')}`);
    } catch (error) {
      setDisplay('Error');
      speak('Error al calcular derivada');
    }
  };

  // Calcular integral
  const calculateIntegral = () => {
    if (!expression || expression === '0') {
      speak('No hay expresión para integrar');
      return;
    }

    try {
      // Simulación básica de integrales comunes
      let result = '';
      const expr = expression;

      if (expr === 'x') {
        result = 'x²/2 + C';
      } else if (expr.includes('x**2') || expr.includes('x²')) {
        result = 'x³/3 + C';
      } else if (expr.match(/x\*\*(\d+)/)) {
        const n = parseInt(expr.match(/x\*\*(\d+)/)[1]);
        result = `x**${n+1}/${n+1} + C`;
      } else if (expr.includes('sin(x)')) {
        result = '-cos(x) + C';
      } else if (expr.includes('cos(x)')) {
        result = 'sin(x) + C';
      } else if (expr.match(/(\d+)\*x/)) {
        const a = expr.match(/(\d+)\*x/)[1];
        result = `${a}x²/2 + C`;
      } else if (!expr.includes('x')) {
        result = `${expr}x + C`;
      } else {
        result = `∫(${expr})dx`;
      }

      setDisplay(result);
      setExpression(result);
      speak(`La integral es ${result}`);
    } catch (error) {
      setDisplay('Error');
      speak('Error al calcular integral');
    }
  };

  // Funciones científicas
  const scientificButtons = [
    { label: 'sin', action: () => insert('sin('), ariaLabel: 'seno' },
    { label: 'cos', action: () => insert('cos('), ariaLabel: 'coseno' },
    { label: 'tan', action: () => insert('tan('), ariaLabel: 'tangente' },
    { label: '√', action: () => insert('√('), ariaLabel: 'raíz cuadrada' },
    { label: 'x²', action: () => insert('**2'), ariaLabel: 'al cuadrado' },
    { label: 'xʸ', action: () => insert('**'), ariaLabel: 'elevado a' },
    { label: 'π', action: () => insert('π'), ariaLabel: 'pi' },
    { label: 'log', action: () => insert('log('), ariaLabel: 'logaritmo' },
    { label: 'x', action: () => insert('x'), ariaLabel: 'variable x' },
    { label: 'ln', action: () => insert('ln('), ariaLabel: 'logaritmo natural' },
    { label: 'd/dx', action: calculateDerivative, ariaLabel: 'calcular derivada', color: 'bg-purple-600 hover:bg-purple-500' },
    { label: '∫dx', action: calculateIntegral, ariaLabel: 'calcular integral', color: 'bg-purple-600 hover:bg-purple-500' }
  ];

  // Teclado principal
  const mainButtons = [
    [
      { label: 'C', action: clear, color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'limpiar' },
      { label: '(', action: () => insert('('), color: 'bg-teal-500 hover:bg-teal-400', ariaLabel: 'abrir paréntesis' },
      { label: ')', action: () => insert(')'), color: 'bg-teal-500 hover:bg-teal-400', ariaLabel: 'cerrar paréntesis' },
      { label: '÷', action: () => insert('÷'), color: 'bg-teal-500 hover:bg-teal-400', ariaLabel: 'dividir' }
    ],
    [
      { label: '7', action: () => insert('7'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'siete' },
      { label: '8', action: () => insert('8'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'ocho' },
      { label: '9', action: () => insert('9'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'nueve' },
      { label: '×', action: () => insert('×'), color: 'bg-teal-500 hover:bg-teal-400', ariaLabel: 'multiplicar' }
    ],
    [
      { label: '4', action: () => insert('4'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'cuatro' },
      { label: '5', action: () => insert('5'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'cinco' },
      { label: '6', action: () => insert('6'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'seis' },
      { label: '-', action: () => insert('-'), color: 'bg-teal-500 hover:bg-teal-400', ariaLabel: 'menos' }
    ],
    [
      { label: '1', action: () => insert('1'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'uno' },
      { label: '2', action: () => insert('2'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'dos' },
      { label: '3', action: () => insert('3'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'tres' },
      { label: '+', action: () => insert('+'), color: 'bg-teal-500 hover:bg-teal-400', ariaLabel: 'más' }
    ],
    [
      { label: '0', action: () => insert('0'), color: 'bg-slate-700 hover:bg-slate-600 col-span-2', ariaLabel: 'cero' },
      { label: '.', action: () => insert('.'), color: 'bg-slate-700 hover:bg-slate-600', ariaLabel: 'punto' },
      { label: '=', action: calculate, color: 'bg-teal-500 hover:bg-teal-400', ariaLabel: 'igual' }
    ]
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors focus:ring-4 focus:ring-teal-500 rounded-lg px-3 py-2"
              onClick={() => window.location.href = '/'}
              onFocus={() => speak('Botón volver')}
              aria-label="Volver"
              tabIndex={0}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Volver</span>
            </button>
            <div className="flex items-center gap-3">
              <Eye className="w-6 h-6 text-teal-400" />
              <h1 className="text-2xl font-bold">Calculadora Científica</h1>
            </div>
          </div>
          <button
            onClick={() => {
              setVoiceEnabled(!voiceEnabled);
              speak(voiceEnabled ? 'Voz desactivada' : 'Voz activada');
            }}
            onFocus={() => speak(voiceEnabled ? 'Botón desactivar voz' : 'Botón activar voz')}
            className="p-3 rounded-full bg-teal-500 hover:bg-teal-400 transition-colors focus:ring-4 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-800"
            aria-label={voiceEnabled ? 'Desactivar voz' : 'Activar voz'}
            tabIndex={0}
          >
            {voiceEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calculadora */}
          <div className="lg:col-span-2">
            {/* Display */}
            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
              <div 
                className="bg-slate-700 rounded-xl p-6 text-right"
                role="region"
                aria-label="Pantalla de la calculadora"
                aria-live="polite"
              >
                <div className="text-5xl font-bold text-white break-all min-h-[60px] flex items-center justify-end">
                  {display}
                </div>
              </div>
            </div>

            {/* Funciones Científicas */}
            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 mb-6">
              <h2 className="text-xl font-bold mb-4">Funciones Científicas</h2>
              <div className="grid grid-cols-4 gap-3">
                {scientificButtons.map((btn, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      btn.action();
                    }}
                    onFocus={() => handleButtonFocus(btn.label, btn.ariaLabel)}
                    className={`${btn.color || 'bg-slate-700 hover:bg-slate-600'} text-white font-semibold py-4 px-6 rounded-xl text-lg transition-all focus:ring-4 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-800`}
                    aria-label={btn.ariaLabel}
                    tabIndex={0}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Teclado Principal */}
            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
              <div className="grid gap-3">
                {mainButtons.map((row, rowIdx) => (
                  <div key={rowIdx} className="grid grid-cols-4 gap-3">
                    {row.map((btn, btnIdx) => (
                      <button
                        key={btnIdx}
                        onClick={() => {
                          btn.action();
                        }}
                        onFocus={() => handleButtonFocus(btn.label, btn.ariaLabel)}
                        className={`${btn.color} text-white font-bold py-5 px-6 rounded-xl text-xl transition-all focus:ring-4 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-800 ${btn.label === '0' ? 'col-span-2' : ''}`}
                        aria-label={btn.ariaLabel}
                        tabIndex={0}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Historial */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 sticky top-6">
              <h2 className="text-xl font-bold mb-4">Historial</h2>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {history.length === 0 ? (
                  <p className="text-slate-400 text-center py-8">Sin historial</p>
                ) : (
                  history.map((entry, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDisplay(entry.result);
                        setExpression(entry.result);
                        speak(`Cargado: ${entry.result}`);
                      }}
                      onFocus={() => speak(`Historial: ${entry.expr} igual a ${entry.result}`)}
                      className="w-full bg-slate-700 hover:bg-slate-600 p-4 rounded-xl text-left transition-colors focus:ring-4 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                      aria-label={`Resultado anterior: ${entry.expr} igual a ${entry.result}`}
                      tabIndex={0}
                    >
                      <div className="text-sm text-slate-400 mb-1">{entry.expr}</div>
                      <div className="text-lg font-semibold text-white">= {entry.result}</div>
                    </button>
                  ))
                )}
              </div>
              {history.length > 0 && (
                <button
                  onClick={() => {
                    setHistory([]);
                    speak('Historial limpiado');
                  }}
                  onFocus={() => speak('Botón limpiar historial')}
                  className="w-full mt-4 bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl transition-colors focus:ring-4 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                  aria-label="Limpiar historial"
                  tabIndex={0}
                >
                  Limpiar Historial
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Info de atajos */}
      <div className="fixed bottom-6 left-6 bg-slate-800 border border-slate-700 rounded-xl p-4 max-w-xs">
        <h3 className="font-bold mb-2 text-teal-400">⌨️ Atajos de teclado</h3>
        <ul className="text-sm text-slate-300 space-y-1">
          <li>• <strong>Tab:</strong> Navegar botones</li>
          <li>• <strong>Enter/=:</strong> Calcular</li>
          <li>• <strong>Esc:</strong> Limpiar</li>
          <li>• <strong>Backspace:</strong> Borrar</li>
          <li>• <strong>0-9, +, -, *, /:</strong> Entrada directa</li>
        </ul>
      </div>
    </div>
  );
};

export default Calculator;