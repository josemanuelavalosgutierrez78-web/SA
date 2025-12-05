import { useState } from 'react';
import { Calculator, Volume2, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import { speak } from '@/lib/speech';

interface EquationProps {
  onBack: () => void;
}

const Equation = ({ onBack }: EquationProps) => {
  const [latex, setLatex] = useState('');
  const [verbalDescription, setVerbalDescription] = useState('');
  const [derivative, setDerivative] = useState('');

  const latexToVerbal = (input: string): string => {
    let result = input;
    
    // Basic LaTeX to verbal transformations
    const replacements: [RegExp, string][] = [
      [/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 dividido entre $2'],
      [/\\sqrt\{([^}]+)\}/g, 'raíz cuadrada de $1'],
      [/\\sqrt\[(\d+)\]\{([^}]+)\}/g, 'raíz $1 de $2'],
      [/\^2/g, ' al cuadrado'],
      [/\^3/g, ' al cubo'],
      [/\^(\d+)/g, ' elevado a la $1'],
      [/\^\{([^}]+)\}/g, ' elevado a $1'],
      [/\\pi/g, 'pi'],
      [/\\infty/g, 'infinito'],
      [/\\sum/g, 'sumatoria de'],
      [/\\int/g, 'integral de'],
      [/\\lim/g, 'límite de'],
      [/\\sin/g, 'seno de'],
      [/\\cos/g, 'coseno de'],
      [/\\tan/g, 'tangente de'],
      [/\\log/g, 'logaritmo de'],
      [/\\ln/g, 'logaritmo natural de'],
      [/\*/g, ' por '],
      [/\+/g, ' más '],
      [/-/g, ' menos '],
      [/=/g, ' igual a '],
      [/x/gi, 'equis'],
      [/y/gi, 'ye'],
      [/z/gi, 'zeta'],
    ];

    replacements.forEach(([pattern, replacement]) => {
      result = result.replace(pattern, replacement);
    });

    // Clean up extra spaces
    result = result.replace(/\s+/g, ' ').trim();
    
    return result || 'Ingrese una ecuación para obtener la descripción verbal';
  };

  const simulateDerivative = (input: string): string => {
    // Simple derivative simulation
    if (input.includes('x^2') || input.includes('x²')) {
      return '2x (derivada de x al cuadrado es 2 equis)';
    }
    if (input.includes('x^3') || input.includes('x³')) {
      return '3x² (derivada de x al cubo es 3 equis al cuadrado)';
    }
    if (input.includes('\\sin')) {
      return 'cos(x) (derivada del seno es el coseno)';
    }
    if (input.includes('\\cos')) {
      return '-sin(x) (derivada del coseno es menos seno)';
    }
    if (input.match(/x\^(\d+)/)) {
      const match = input.match(/x\^(\d+)/);
      if (match) {
        const n = parseInt(match[1]);
        return `${n}x^${n-1} (derivada de equis a la ${n} es ${n} equis a la ${n-1})`;
      }
    }
    return 'Ingrese una expresión con x para calcular su derivada';
  };

  const handleConvert = () => {
    const verbal = latexToVerbal(latex);
    setVerbalDescription(verbal);
    speak(`Descripción verbal: ${verbal}`);
  };

  const handleDerivative = () => {
    const deriv = simulateDerivative(latex);
    setDerivative(deriv);
    speak(`Derivada: ${deriv}`);
  };

  const handleReadDescription = () => {
    if (verbalDescription) {
      speak(verbalDescription);
    }
  };

  const examples = [
    { latex: 'x^2 + 3x - 5', label: 'Ecuación cuadrática' },
    { latex: '\\frac{a}{b}', label: 'Fracción' },
    { latex: '\\sqrt{x}', label: 'Raíz cuadrada' },
    { latex: '\\sin(x) + \\cos(x)', label: 'Funciones trigonométricas' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header title="Editor de Ecuaciones LaTeX" onBack={onBack} />
      
      <main className="max-w-4xl mx-auto p-6 space-y-6" role="main">
        <section className="module-card" aria-labelledby="input-section">
          <h2 id="input-section" className="text-xl font-bold text-foreground mb-4">
            Ingresar Ecuación LaTeX
          </h2>
          
          <div className="space-y-4">
            <label htmlFor="latex-input" className="block text-foreground font-medium">
              Escriba su ecuación en formato LaTeX:
            </label>
            <textarea
              id="latex-input"
              value={latex}
              onChange={(e) => setLatex(e.target.value)}
              className="w-full h-32 bg-secondary text-foreground border-2 border-border rounded-lg p-4 text-lg focus:border-primary transition-colors"
              placeholder="Ejemplo: x^2 + 3x - 5"
              aria-describedby="latex-help"
            />
            <p id="latex-help" className="text-muted-foreground">
              Use notación LaTeX: ^2 para exponentes, \frac{'{a}'}{'{b}'} para fracciones, \sqrt{'{x}'} para raíces
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleConvert}
                className="accessible-btn bg-primary text-primary-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
                aria-label="Convertir ecuación a descripción verbal"
              >
                <Calculator className="w-5 h-5" aria-hidden="true" />
                Convertir a verbal
              </button>
              <button
                onClick={handleDerivative}
                className="accessible-btn bg-accent text-accent-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
                aria-label="Calcular derivada de la ecuación"
              >
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                Calcular derivada
              </button>
            </div>
          </div>
        </section>

        <section className="module-card" aria-labelledby="examples-section">
          <h2 id="examples-section" className="text-xl font-bold text-foreground mb-4">
            Ejemplos Rápidos
          </h2>
          <div className="flex flex-wrap gap-3">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => {
                  setLatex(example.latex);
                  speak(`Ejemplo cargado: ${example.label}`);
                }}
                className="accessible-btn bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-base pulse-on-focus"
                aria-label={`Cargar ejemplo: ${example.label}`}
              >
                {example.label}
              </button>
            ))}
          </div>
        </section>

        {verbalDescription && (
          <section className="module-card" aria-labelledby="verbal-section">
            <h2 id="verbal-section" className="text-xl font-bold text-foreground mb-4">
              Descripción Verbal
            </h2>
            <div
              className="bg-secondary p-4 rounded-lg mb-4"
              role="region"
              aria-live="polite"
              tabIndex={0}
            >
              <p className="text-foreground text-lg">{verbalDescription}</p>
            </div>
            <button
              onClick={handleReadDescription}
              className="accessible-btn bg-primary text-primary-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
              aria-label="Leer descripción verbal en voz alta"
            >
              <Volume2 className="w-5 h-5" aria-hidden="true" />
              Leer descripción
            </button>
          </section>
        )}

        {derivative && (
          <section className="module-card" aria-labelledby="derivative-section">
            <h2 id="derivative-section" className="text-xl font-bold text-foreground mb-4">
              Derivada
            </h2>
            <div
              className="bg-secondary p-4 rounded-lg"
              role="region"
              aria-live="polite"
              tabIndex={0}
            >
              <p className="text-foreground text-lg">{derivative}</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Equation;
