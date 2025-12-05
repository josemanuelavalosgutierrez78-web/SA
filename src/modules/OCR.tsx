import { useState, useRef } from 'react';
import { Upload, Volume2, FileText, Trash2 } from 'lucide-react';
import Header from '@/components/Header';
import { speak } from '@/lib/speech';

interface OCRProps {
  onBack: () => void;
}

const OCR = ({ onBack }: OCRProps) => {
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const liveRegionRef = useRef<HTMLDivElement>(null);

  const mockOCRTexts = [
    'Este es un documento de ejemplo. Contiene información importante sobre accesibilidad web y mejores prácticas para desarrollar aplicaciones inclusivas.',
    'La accesibilidad digital es fundamental para garantizar que todas las personas puedan acceder a la información y servicios en línea sin barreras.',
    'Capítulo 1: Introducción a la programación accesible. En este capítulo aprenderemos los fundamentos de crear interfaces que todos puedan usar.',
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setIsProcessing(true);
      speak('Procesando imagen, por favor espere');

      // Simulate OCR processing
      setTimeout(() => {
        const randomText = mockOCRTexts[Math.floor(Math.random() * mockOCRTexts.length)];
        setExtractedText(randomText);
        setIsProcessing(false);
        speak('Texto extraído exitosamente. Presione el botón Leer texto para escucharlo.');
      }, 2000);
    }
  };

  const handleReadText = () => {
    if (extractedText) {
      speak(extractedText, 0.9);
    }
  };

  const handleClear = () => {
    setExtractedText('');
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    speak('Contenido limpiado');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header title="Lector OCR Accesible" onBack={onBack} />
      
      <main className="max-w-4xl mx-auto p-6 space-y-6" role="main">
        <section className="module-card" aria-labelledby="upload-section">
          <h2 id="upload-section" className="text-xl font-bold text-foreground mb-4">
            Subir Imagen
          </h2>
          
          <div className="space-y-4">
            <label
              htmlFor="file-upload"
              className="accessible-btn bg-primary text-primary-foreground px-8 py-4 rounded-lg cursor-pointer inline-flex items-center gap-3 pulse-on-focus"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
            >
              <Upload className="w-6 h-6" aria-hidden="true" />
              Seleccionar imagen
            </label>
            <input
              ref={fileInputRef}
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="sr-only"
              aria-describedby="file-help"
            />
            <p id="file-help" className="text-muted-foreground">
              Formatos aceptados: JPG, PNG, GIF, BMP
            </p>
            
            {fileName && (
              <p className="text-foreground" aria-live="polite">
                <FileText className="w-5 h-5 inline mr-2" aria-hidden="true" />
                Archivo seleccionado: {fileName}
              </p>
            )}
          </div>
        </section>

        {isProcessing && (
          <div 
            className="module-card text-center"
            role="status"
            aria-live="polite"
          >
            <div className="animate-pulse">
              <p className="text-xl text-primary">Procesando imagen...</p>
              <p className="text-muted-foreground mt-2">Extrayendo texto con OCR</p>
            </div>
          </div>
        )}

        {extractedText && !isProcessing && (
          <section className="module-card" aria-labelledby="result-section">
            <h2 id="result-section" className="text-xl font-bold text-foreground mb-4">
              Texto Extraído
            </h2>
            
            <div
              ref={liveRegionRef}
              className="bg-secondary p-4 rounded-lg mb-4 min-h-[150px]"
              role="region"
              aria-live="polite"
              aria-label="Resultado del OCR"
              tabIndex={0}
            >
              <p className="text-foreground text-lg leading-relaxed">{extractedText}</p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleReadText}
                className="accessible-btn bg-primary text-primary-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
                aria-label="Leer texto extraído en voz alta"
              >
                <Volume2 className="w-5 h-5" aria-hidden="true" />
                Leer texto
              </button>
              <button
                onClick={handleClear}
                className="accessible-btn bg-destructive text-destructive-foreground px-6 py-3 rounded-lg inline-flex items-center gap-2 pulse-on-focus"
                aria-label="Limpiar contenido"
              >
                <Trash2 className="w-5 h-5" aria-hidden="true" />
                Limpiar
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default OCR;
