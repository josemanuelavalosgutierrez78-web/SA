import { useState } from 'react';
import { Volume2, Copy, RotateCcw } from 'lucide-react';
import Header from '@/components/Header';
import { speak } from '@/lib/speech';

interface BrailleProps {
  onBack: () => void;
}

const Braille = ({ onBack }: BrailleProps) => {
  const [inputText, setInputText] = useState('');
  const [brailleOutput, setBrailleOutput] = useState('');

  // Complete Braille Unicode map (Grade 1)
  const brailleMap: Record<string, string> = {
    'a': '⠁', 'b': '⠃', 'c': '⠉', 'd': '⠙', 'e': '⠑',
    'f': '⠋', 'g': '⠛', 'h': '⠓', 'i': '⠊', 'j': '⠚',
    'k': '⠅', 'l': '⠇', 'm': '⠍', 'n': '⠝', 'o': '⠕',
    'p': '⠏', 'q': '⠟', 'r': '⠗', 's': '⠎', 't': '⠞',
    'u': '⠥', 'v': '⠧', 'w': '⠺', 'x': '⠭', 'y': '⠽',
    'z': '⠵',
    'á': '⠷', 'é': '⠮', 'í': '⠌', 'ó': '⠬', 'ú': '⠾',
    'ü': '⠳', 'ñ': '⠻',
    '1': '⠁', '2': '⠃', '3': '⠉', '4': '⠙', '5': '⠑',
    '6': '⠋', '7': '⠛', '8': '⠓', '9': '⠊', '0': '⠚',
    ' ': '⠀',
    '.': '⠲', ',': '⠂', ';': '⠆', ':': '⠒', '!': '⠖',
    '?': '⠦', "'": '⠄', '"': '⠐⠂', '-': '⠤', '/': '⠌',
    '(': '⠐⠣', ')': '⠐⠜', '[': '⠨⠣', ']': '⠨⠜',
    '+': '⠐⠖', '=': '⠐⠶', '*': '⠐⠔', '@': '⠈⠁',
    '#': '⠼', '$': '⠈⠎', '%': '⠨⠴', '&': '⠈⠯',
  };

  const convertToBraille = (text: string): string => {
    return text
      .toLowerCase()
      .split('')
      .map(char => brailleMap[char] || char)
      .join('');
  };

  const handleConvert = () => {
    const result = convertToBraille(inputText);
    setBrailleOutput(result);
    speak(`Texto convertido a Braille. ${inputText.length} caracteres procesados.`);
  };

  const handleReadBraille = () => {
    if (inputText) {
      speak(`El texto original dice: ${inputText}`);
    }
  };

  const handleCopy = async () => {
    if (brailleOutput) {
      try {
        await navigator.clipboard.writeText(brailleOutput);
        speak('Texto Braille copiado al portapapeles');
      } catch {
        speak('Error al copiar');
      }
    }
  };

  const handleClear = () => {
    setInputText('');
    setBrailleOutput('');
    speak('Contenido limpiado');
  };

  const sampleTexts = [
    { text: 'Hola mundo', label: 'Hola mundo' },
    { text: 'Accesibilidad', label: 'Accesibilidad' },
    { text: 'España 2024', label: 'España 2024' },
    { text: '¿Cómo estás?', label: 'Pregunta' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header title="Conversor a Braille" onBack={onBack} />
      
      <main className="max-w-4xl mx-auto p-6 space-y-6" role="main">
        {/* Input Section */}
        <section className="module-card" aria-labelledby="input-section">
          <h2 id="input-section" className="text-xl font-bold text-foreground mb-4">
            Texto Original
          </h2>
          
          <div className="space-y-4">
            <label htmlFor="text-input" className="block text-foreground font-medium">
              Escriba el texto que desea convertir a Braille:
            </label>
            <textarea
              id="text-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full h-32 bg-secondary text-foreground border-2 border-border rounded-lg p-4 text-lg focus:border-primary transition-colors"
              placeholder="Escriba aquí su texto..."
              aria-describedby="input-help"
            />
            <p id="input-help" className="text-muted-foreground">
              Soporta letras, números, signos de puntuación y caracteres especiales del español
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleConvert}
                className="accessible-btn bg-primary text-primary-foreground px-6 py-3 rounded-lg pulse-on-focus"
                aria-label="Convertir texto a Braille"
                disabled={!inputText}
              >
                Convertir a Braille
              </button>
              <button
                onClick={handleClear}
                className="accessible-btn bg-destructive text-destructive-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
                aria-label="Limpiar todo el contenido"
              >
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                Limpiar
              </button>
            </div>
          </div>
        </section>

        {/* Sample Texts */}
        <section className="module-card" aria-labelledby="samples-section">
          <h2 id="samples-section" className="text-lg font-bold text-foreground mb-4">
            Textos de Ejemplo
          </h2>
          <div className="flex flex-wrap gap-3">
            {sampleTexts.map((sample, index) => (
              <button
                key={index}
                onClick={() => {
                  setInputText(sample.text);
                  speak(`Cargado: ${sample.text}`);
                }}
                className="accessible-btn bg-secondary text-secondary-foreground px-4 py-2 rounded-lg pulse-on-focus"
                aria-label={`Cargar ejemplo: ${sample.label}`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </section>

        {/* Braille Output */}
        {brailleOutput && (
          <section className="module-card" aria-labelledby="output-section">
            <h2 id="output-section" className="text-xl font-bold text-foreground mb-4">
              Resultado en Braille
            </h2>
            
            <div
              className="bg-secondary p-6 rounded-lg mb-4 min-h-[100px]"
              role="region"
              aria-live="polite"
              aria-label="Texto en Braille"
              tabIndex={0}
            >
              <p className="text-4xl font-mono text-foreground tracking-wider leading-relaxed break-all">
                {brailleOutput}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleReadBraille}
                className="accessible-btn bg-primary text-primary-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
                aria-label="Leer texto original en voz alta"
              >
                <Volume2 className="w-5 h-5" aria-hidden="true" />
                Leer texto
              </button>
              <button
                onClick={handleCopy}
                className="accessible-btn bg-accent text-accent-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
                aria-label="Copiar Braille al portapapeles"
              >
                <Copy className="w-5 h-5" aria-hidden="true" />
                Copiar Braille
              </button>
            </div>
          </section>
        )}

        {/* Reference Table */}
        <section className="module-card" aria-labelledby="reference-section">
          <h2 id="reference-section" className="text-lg font-bold text-foreground mb-4">
            Referencia del Alfabeto Braille
          </h2>
          
          <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 gap-2">
            {Object.entries(brailleMap)
              .filter(([char]) => /[a-zñáéíóúü]/i.test(char))
              .map(([char, braille]) => (
                <button
                  key={char}
                  onClick={() => {
                    setInputText(prev => prev + char);
                    speak(char.toUpperCase());
                  }}
                  className="accessible-btn bg-secondary text-foreground p-3 rounded-lg text-center pulse-on-focus"
                  aria-label={`Agregar letra ${char.toUpperCase()}, Braille: ${braille}`}
                >
                  <span className="block text-2xl" aria-hidden="true">{braille}</span>
                  <span className="block text-sm mt-1 uppercase">{char}</span>
                </button>
              ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Braille;
