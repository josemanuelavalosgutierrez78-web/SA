import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Volume2 } from 'lucide-react';
import { speak } from '@/lib/speech';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

const predefinedResponses: Record<string, string> = {
  'hola': 'Hola, ¿en qué puedo ayudarte hoy?',
  'ayuda': 'Puedo ayudarte con: navegación por la plataforma, uso de módulos, atajos de teclado, y accesibilidad.',
  'modulos': 'Los módulos disponibles son: Lector OCR, Editor de Ecuaciones, Calculadora Científica, Reproductor Multimedia, Explorador de Tablas, Conversor a Braille y Clases.',
  'ocr': 'El módulo OCR te permite subir una imagen y extraer el texto. El texto se leerá en voz alta automáticamente.',
  'ecuaciones': 'El Editor de Ecuaciones convierte fórmulas LaTeX a descripciones verbales accesibles.',
  'calculadora': 'La Calculadora Científica tiene un teclado accesible y lee los resultados en voz alta.',
  'reproductor': 'El Reproductor Multimedia permite controlar audio con teclas y anuncia las acciones.',
  'tablas': 'El Explorador de Tablas te permite navegar celdas con las flechas del teclado.',
  'braille': 'El Conversor a Braille transforma texto normal a caracteres Braille Unicode.',
  'clases': 'El módulo Clases contiene lecciones de Estadística, Lógica y Macroeconomía. Cada materia tiene 4 lecciones que puedes leer en voz alta.',
  'estadistica': 'En Estadística encontrarás lecciones sobre medidas de tendencia central, dispersión y probabilidad básica.',
  'logica': 'En Lógica aprenderás sobre proposiciones, conectivos lógicos, tablas de verdad y silogismos.',
  'macroeconomia': 'En Macroeconomía verás temas como PIB, inflación, y políticas monetaria y fiscal.',
  'teclado': 'Usa TAB para navegar, ENTER para activar, y ESC para volver atrás.',
  'accesibilidad': 'Esta plataforma es compatible con NVDA, JAWS y VoiceOver. Todo se lee en voz alta.',
  'gracias': 'De nada. ¡Estoy aquí para ayudarte!',
  'adios': 'Hasta luego. ¡Que tengas un buen día!',
};

const suggestedQuestions = [
  'Ayuda',
  'Módulos',
  'Teclado',
  'Accesibilidad',
];

const findResponse = (input: string): string => {
  const normalized = input.toLowerCase().trim();
  
  for (const [key, response] of Object.entries(predefinedResponses)) {
    if (normalized.includes(key)) {
      return response;
    }
  }
  
  return 'No tengo una respuesta para eso. Prueba preguntando sobre: ayuda, módulos, teclado o accesibilidad.';
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: '¡Hola! Soy el asistente de la plataforma. ¿En qué puedo ayudarte?', isBot: true }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      speak('Chat abierto. Escribe tu pregunta o selecciona una sugerencia.');
    }
  }, [isOpen]);

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      isBot: false,
    };

    const botResponse = findResponse(messageText);
    const botMessage: Message = {
      id: Date.now() + 1,
      text: botResponse,
      isBot: true,
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
    setInput('');
    speak(botResponse);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
    if (e.key === 'Escape') {
      setIsOpen(false);
      speak('Chat cerrado');
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      {/* Chat Panel */}
      {isOpen && (
        <div
          className="mb-4 w-80 bg-card border-2 border-border rounded-xl shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Chat de asistencia"
        >
          {/* Header */}
          <div className="bg-primary p-4 flex items-center justify-between">
            <h2 className="text-primary-foreground font-bold">Asistente</h2>
            <button
              onClick={() => {
                setIsOpen(false);
                speak('Chat cerrado');
              }}
              className="text-primary-foreground hover:bg-primary-foreground/20 p-1 rounded"
              aria-label="Cerrar chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div 
            className="h-64 overflow-y-auto p-4 space-y-3"
            role="log"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    msg.isBot
                      ? 'bg-muted text-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  {msg.isBot && (
                    <button
                      onClick={() => speak(msg.text)}
                      className="mt-1 text-xs opacity-70 hover:opacity-100 flex items-center gap-1"
                      aria-label="Leer mensaje en voz alta"
                    >
                      <Volume2 className="w-3 h-3" />
                      Leer
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="text-xs bg-muted hover:bg-muted/80 text-foreground px-2 py-1 rounded-full transition-colors"
                aria-label={`Preguntar: ${q}`}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe tu pregunta..."
              className="flex-1 bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Escribe tu pregunta"
            />
            <button
              onClick={() => handleSend()}
              className="bg-primary text-primary-foreground p-2 rounded-lg hover:bg-primary/90 transition-colors"
              aria-label="Enviar mensaje"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) {
            speak('Abriendo chat de asistencia');
          }
        }}
        className="bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:bg-primary/90 transition-all hover:scale-110 focus:outline-none focus:ring-4 focus:ring-primary/50"
        aria-label={isOpen ? 'Cerrar chat' : 'Abrir chat de asistencia'}
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
};

export default Chatbot;
