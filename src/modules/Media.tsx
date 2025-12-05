import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import Header from '@/components/Header';
import { speak } from '@/lib/speech';

interface MediaProps {
  onBack: () => void;
}

const Media = ({ onBack }: MediaProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const [audioName, setAudioName] = useState<string>("SoundHelix Song 1");            // <-- NUEVO
  const fileInputRef = useRef<HTMLInputElement>(null);                                 // <-- NUEVO

  const audioRef = useRef<HTMLAudioElement>(null);

  // Sample audio URL
  const audioSrc = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  // -------- ACCESIBILIDAD GLOBAL: Anuncia al cargar -------
  useEffect(() => {
    speak("Reproductor cargado. Presione tab para navegar.");
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      speak("Audio cargado, listo para reproducir");
    };
    const handleEnded = () => {
      setIsPlaying(false);
      speak('Reproducción finalizada');
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const formatTime = (time: number): string => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const formatTimeSpoken = (time: number): string => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes} minutos y ${seconds} segundos`;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      speak('Pausado');
    } else {
      audio.play();
      speak('Reproduciendo');
    }
    setIsPlaying(!isPlaying);
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = Math.max(0, Math.min(duration, audio.currentTime + seconds));
    const action = seconds > 0 ? 'Adelantando' : 'Retrocediendo';
    speak(`${action} ${Math.abs(seconds)} segundos`);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newVolume = parseFloat(e.target.value);
    audio.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio.volume = volume || 1;
      setIsMuted(false);
      speak('Sonido activado');
    } else {
      audio.volume = 0;
      setIsMuted(true);
      speak('Sonido silenciado');
    }
  };

  const announcePosition = () => {
    speak(`Posición actual: ${formatTimeSpoken(currentTime)} de ${formatTimeSpoken(duration)}`);
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  // -------------------------
  // NUEVO: CARGAR AUDIO
  // -------------------------
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !audioRef.current) return;

    const url = URL.createObjectURL(file);

    audioRef.current.src = url;
    audioRef.current.load();
    audioRef.current.play();

    setAudioName(file.name);
    setIsPlaying(true);

    speak(`Archivo cargado: ${file.name}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header title="Reproductor Multimedia" onBack={onBack} />

      <main className="max-w-3xl mx-auto p-6 space-y-6" role="main">

        <audio ref={audioRef} src={audioSrc} preload="metadata" />

        {/* Now Playing */}
        <section className="module-card text-center" aria-labelledby="now-playing">
          <h2 id="now-playing" className="text-xl font-bold text-foreground mb-2">
            Reproduciendo
          </h2>

          <p className="text-muted-foreground">{audioName}</p>
          <p className="text-sm text-muted-foreground">Música de demostración</p>
        </section>

        {/* Upload Audio */}
        <section className="module-card" aria-labelledby="upload-audio-section">
          <h2 id="upload-audio-section" className="text-lg font-bold text-foreground mb-4">
            Abrir archivo de audio
          </h2>

          {/* input oculto */}
          <input
            type="file"
            accept="audio/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileUpload}
          />

          <button
            onClick={() => {
              fileInputRef.current?.click();
              speak("Seleccionar archivo de audio");
            }}
            onFocus={() => speak("Botón abrir audio")}
            className="accessible-btn bg-primary text-primary-foreground px-4 py-2 rounded-lg w-full pulse-on-focus"
            aria-label="Abrir archivo de audio"
          >
            Abrir audio
          </button>

          <p className="mt-2 text-muted-foreground text-sm">
            Archivo actual: {audioName}
          </p>
        </section>

        {/* Progress Bar */}
        <section className="module-card" aria-labelledby="progress-section">
          <h2 id="progress-section" className="sr-only">Barra de progreso</h2>

          <div className="space-y-4">
            <div className="flex justify-between text-foreground font-mono">
              <span aria-hidden="true">{formatTime(currentTime)}</span>
              <span aria-hidden="true">{formatTime(duration)}</span>
            </div>

            <div className="relative">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleProgressChange}
                onFocus={() => speak("Barra de progreso. Use flechas para avanzar o retroceder.")}
                className="w-full h-4 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
                aria-label="Barra de progreso"
                aria-valuemin={0}
                aria-valuemax={duration}
                aria-valuenow={currentTime}
                aria-valuetext={`${formatTimeSpoken(currentTime)} de ${formatTimeSpoken(duration)}`}
              />

              <div
                className="absolute top-0 left-0 h-4 bg-primary rounded-full pointer-events-none"
                style={{ width: `${progressPercentage}%` }}
                aria-hidden="true"
              />
            </div>

            <button
              onClick={announcePosition}
              onFocus={() => speak("Botón para anunciar posición actual")}
              className="accessible-btn bg-secondary text-secondary-foreground px-4 py-2 rounded-lg w-full pulse-on-focus"
              aria-label="Anunciar posición actual"
            >
              <Volume2 className="w-5 h-5 inline mr-2" aria-hidden="true" />
              Anunciar posición
            </button>
          </div>
        </section>

        {/* Controls */}
        <section className="module-card" aria-labelledby="controls-section">
          <h2 id="controls-section" className="sr-only">Controles de reproducción</h2>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => skip(-10)}
              onFocus={() => speak("Retroceder 10 segundos")}
              className="accessible-btn bg-secondary text-secondary-foreground p-4 rounded-full pulse-on-focus"
              aria-label="Retroceder 10 segundos"
            >
              <SkipBack className="w-8 h-8" />
            </button>

            <button
              onClick={togglePlay}
              onFocus={() => speak(isPlaying ? "Botón pausar" : "Botón reproducir")}
              className="accessible-btn bg-primary text-primary-foreground p-6 rounded-full pulse-on-focus"
              aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
            >
              {isPlaying ? (
                <Pause className="w-10 h-10" />
              ) : (
                <Play className="w-10 h-10" />
              )}
            </button>

            <button
              onClick={() => skip(10)}
              onFocus={() => speak("Adelantar 10 segundos")}
              className="accessible-btn bg-secondary text-secondary-foreground p-4 rounded-full pulse-on-focus"
              aria-label="Adelantar 10 segundos"
            >
              <SkipForward className="w-8 h-8" />
            </button>
          </div>
        </section>

        {/* Volume */}
        <section className="module-card" aria-labelledby="volume-section">
          <h2 id="volume-section" className="text-lg font-bold text-foreground mb-4">
            Volumen
          </h2>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleMute}
              onFocus={() =>
                speak(isMuted ? "Activar sonido" : "Silenciar")
              }
              className="accessible-btn bg-secondary text-secondary-foreground p-3 rounded-lg pulse-on-focus"
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
            >
              {isMuted ? (
                <VolumeX className="w-6 h-6" />
              ) : (
                <Volume2 className="w-6 h-6" />
              )}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              onFocus={() =>
                speak(
                  `Control de volumen. Volumen actual ${Math.round(
                    (isMuted ? 0 : volume) * 100
                  )} por ciento`
                )
              }
              className="flex-1 h-3 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
              aria-label="Control de volumen"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round((isMuted ? 0 : volume) * 100)}
              aria-valuetext={`Volumen al ${Math.round((isMuted ? 0 : volume) * 100)} por ciento`}
            />

            <span className="text-foreground font-mono w-16 text-right">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </div>
        </section>

        {/* Keyboard shortcuts */}
        <section className="module-card" aria-labelledby="shortcuts-section">
          <h2 id="shortcuts-section" className="text-lg font-bold text-foreground mb-4">
            Atajos de Teclado
          </h2>

          <ul className="space-y-2 text-muted-foreground">
            <li><kbd className="bg-secondary px-2 py-1 rounded">Espacio</kbd> - Reproducir/Pausar</li>
            <li><kbd className="bg-secondary px-2 py-1 rounded">←</kbd> - Retroceder 10 segundos</li>
            <li><kbd className="bg-secondary px-2 py-1 rounded">→</kbd> - Adelantar 10 segundos</li>
            <li><kbd className="bg-secondary px-2 py-1 rounded">M</kbd> - Silenciar/Activar sonido</li>
          </ul>
        </section>

      </main>
    </div>
  );
};

export default Media;
