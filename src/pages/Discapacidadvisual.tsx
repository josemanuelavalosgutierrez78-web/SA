import { useState, useEffect } from 'react';
import { 
  Eye, 
  ScanText, 
  Calculator, 
  Play, 
  Table2, 
  Languages,
  FunctionSquare,
  Volume2,
  BookOpen
} from 'lucide-react';
import { speak } from '@/lib/speech';
import OCR from '@/modules/OCR';
import Equation from '@/modules/Equation';
import CalculatorModule from '@/modules/Calculator';
import Media from '@/modules/Media';
import TableModule from '@/modules/Table';
import Braille from '@/modules/Braille';
import Classes from '@/modules/Classes';
import Chatbot from '@/components/Chatbot';

type Module = 'menu' | 'ocr' | 'equation' | 'calculator' | 'media' | 'table' | 'braille' | 'classes';

const Index = () => {
  const [activeModule, setActiveModule] = useState<Module>('menu');

  useEffect(() => {
    if (activeModule === 'menu') {
      speak('Bienvenido a la plataforma accesible. Seleccione un módulo usando TAB y Enter.');
    }
  }, [activeModule]);

  const modules = [
    {
      id: 'ocr' as Module,
      icon: ScanText,
      title: 'Lector OCR',
      description: 'Extrae y lee texto de imágenes',
      color: 'from-cyan-500 to-teal-500',
    },
    {
      id: 'equation' as Module,
      icon: FunctionSquare,
      title: 'Editor de Ecuaciones',
      description: 'Convierte LaTeX a descripción verbal',
      color: 'from-violet-500 to-purple-500',
    },
    {
      id: 'calculator' as Module,
      icon: Calculator,
      title: 'Calculadora Científica',
      description: 'Cálculos con lectura de resultados',
      color: 'from-orange-500 to-amber-500',
    },
    {
      id: 'media' as Module,
      icon: Play,
      title: 'Reproductor Multimedia',
      description: 'Control de audio accesible',
      color: 'from-rose-500 to-pink-500',
    },
    {
      id: 'table' as Module,
      icon: Table2,
      title: 'Explorador de Tablas',
      description: 'Navega tablas con voz',
      color: 'from-emerald-500 to-green-500',
    },
    {
      id: 'braille' as Module,
      icon: Languages,
      title: 'Conversor a Braille',
      description: 'Transforma texto a Braille Unicode',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      id: 'classes' as Module,
      icon: BookOpen,
      title: 'Clases',
      description: 'Estadística, Lógica y Macroeconomía',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  const handleModuleSelect = (moduleId: Module) => {
    const module = modules.find(m => m.id === moduleId);
    if (module) {
      speak(`Abriendo ${module.title}`);
    }
    setActiveModule(moduleId);
  };

  const handleBackToMenu = () => {
    speak('Volviendo al menú principal');
    setActiveModule('menu');
  };

  // Render active module
  if (activeModule === 'ocr') return <OCR onBack={handleBackToMenu} />;
  if (activeModule === 'equation') return <Equation onBack={handleBackToMenu} />;
  if (activeModule === 'calculator') return <CalculatorModule onBack={handleBackToMenu} />;
  if (activeModule === 'media') return <Media onBack={handleBackToMenu} />;
  if (activeModule === 'table') return <TableModule onBack={handleBackToMenu} />;
  if (activeModule === 'braille') return <Braille onBack={handleBackToMenu} />;
  if (activeModule === 'classes') return <Classes onBack={handleBackToMenu} />;

  // Main menu
  return (
    <div className="min-h-screen bg-background">
      {/* Skip link */}
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      {/* Header */}
      <header className="bg-card border-b-2 border-border p-6" role="banner">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-primary p-3 rounded-xl">
              <Eye className="w-10 h-10 text-primary-foreground" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Plataforma Accesible
              </h1>
              <p className="text-muted-foreground">
                Herramientas para personas con discapacidad visual
              </p>
            </div>
          </div>
          <button
            onClick={() => speak('Bienvenido a la plataforma accesible. Use TAB para navegar entre los módulos y Enter para seleccionar.')}
            className="accessible-btn bg-primary text-primary-foreground p-4 rounded-full pulse-on-focus"
            aria-label="Instrucciones de uso en voz alta"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Main content */}
      <main id="main-content" className="max-w-6xl mx-auto p-6" role="main">
        <section aria-labelledby="modules-heading">
          <h2 id="modules-heading" className="text-2xl font-bold text-foreground mb-6">
            Seleccione un Módulo
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <button
                  key={module.id}
                  onClick={() => handleModuleSelect(module.id)}
                  onFocus={() => speak(module.title)}
                  className="group module-card text-left transition-all duration-300 hover:scale-[1.02] focus-visible:scale-[1.02] pulse-on-focus"
                  aria-label={`${module.title}. ${module.description}`}
                >
                  <div className={`bg-gradient-to-br ${module.color} p-4 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {module.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {module.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Instructions */}
        <section className="mt-12 module-card" aria-labelledby="instructions-heading">
          <h2 id="instructions-heading" className="text-xl font-bold text-foreground mb-4">
            Cómo Usar Esta Plataforma
          </h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-sm font-bold">TAB</span>
              <span>Navegue entre los elementos interactivos</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-sm font-bold">ENTER</span>
              <span>Active el elemento seleccionado</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-sm font-bold">ESC</span>
              <span>Vuelva al menú anterior</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm">
                <Volume2 className="w-4 h-4 inline" />
              </span>
              <span>Todos los elementos se leen en voz alta automáticamente</span>
            </li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t-2 border-border p-6 mt-12" role="contentinfo">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>Plataforma diseñada con accesibilidad como prioridad</p>
          <p className="mt-2">Compatible con NVDA, JAWS y VoiceOver</p>
        </div>
      </footer>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default Index;
