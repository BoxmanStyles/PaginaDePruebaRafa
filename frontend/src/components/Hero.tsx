import { useRef, useState } from 'react';

const VIDEO = '/media/hero-video.mp4';
const IMAGEN = '/media/hero-pausa.webp';
const AUDIO = '/media/fondo.mp3';

// Criterio 2: hero con video responsivo, controles de audio y microanimaciones
function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [pausado, setPausado] = useState<boolean>(false);
  const [silenciado, setSilenciado] = useState<boolean>(true);

  const alternarPausa = (): void => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (v === null) return;
    if (v.paused) {
      void v.play();
      if (a !== null && !a.muted) void a.play();
      setPausado(false);
    } else {
      v.pause();
      if (a !== null) a.pause();
      setPausado(true);
    }
  };

  const alternarSonido = (): void => {
    const a = audioRef.current;
    if (a === null) return;
    a.muted = !a.muted;
    setSilenciado(a.muted);
    if (!a.muted && a.paused) void a.play();
  };

  return (
    <header className="hero">
      <video
        ref={videoRef}
        className="hero-video"
        src={VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />
      <img
        className={pausado ? 'hero-imagen visible' : 'hero-imagen'}
        src={IMAGEN}
        alt="Cerezos en pausa"
      />
      <audio ref={audioRef} src={AUDIO} loop muted />

      <div className="hero-gradiente">
        <div className="hero-texto">
          <h1 className="hero-titulo">Vivero Los Cerezos</h1>
          <p className="hero-desc">
            Todo para sembrar y cuidar tus flores: semillas, bulbos, macetas,
            tierra y herramientas de jardineria.
          </p>
        </div>
      </div>

      <div className="hero-controles">
        <button type="button" onClick={alternarPausa}>
          {pausado ? 'Reanudar' : 'Pausa'}
        </button>
        <button type="button" onClick={alternarSonido}>
          {silenciado ? 'Activar sonido' : 'Silenciar'}
        </button>
      </div>
    </header>
  );
}

export default Hero;
