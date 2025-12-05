import { Eye, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { speak, stopSpeaking } from '@/lib/speech';

interface HeaderProps {
  title: string;
  onBack?: () => void;
}

const Header = ({ title, onBack }: HeaderProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      speak(title);
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 2000);
    }
  };

  return (
    <header className="bg-card border-b-2 border-border p-4" role="banner">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="accessible-btn bg-secondary text-secondary-foreground px-6 py-3 rounded-lg pulse-on-focus"
              aria-label="Volver al menú principal"
            >
              ← Volver
            </button>
          )}
          <div className="flex items-center gap-3">
            <Eye className="w-8 h-8 text-primary" aria-hidden="true" />
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{title}</h1>
          </div>
        </div>
        <button
          onClick={handleSpeak}
          className="accessible-btn bg-primary text-primary-foreground p-4 rounded-full pulse-on-focus"
          aria-label={isSpeaking ? 'Detener narración' : 'Leer título en voz alta'}
        >
          {isSpeaking ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
