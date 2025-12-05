import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from 'react';
import { Eye, Ear, MessageSquare, BookOpen, Volume2, Play, Users, ArrowRight, CheckCircle, Menu, X, ZoomIn, ZoomOut, Contrast, Star, Award, Shield } from 'lucide-react';

export default function PlataformaAccesibleLanding() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const [activeUsers, setActiveUsers] = useState(8247);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 5));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bgClass = highContrast ? 'bg-black' : 'bg-gray-900';
  const cardBgClass = highContrast ? 'bg-gray-950' : 'bg-gray-800';
  const textClass = highContrast ? 'text-white' : 'text-gray-100';
  const mutedTextClass = highContrast ? 'text-gray-100' : 'text-gray-300';
  const contrastBtnClass = highContrast ? 'bg-teal-400 text-gray-900' : 'bg-gray-700 text-white';
  const accessMenuBtnClass = showAccessibilityMenu ? 'bg-teal-500' : 'bg-teal-400';

  return (
    <div className={`${bgClass} min-h-screen ${textClass} transition-colors duration-300`} style={{ fontSize: `${fontSize}%` }}>
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-teal-400 text-gray-900 px-6 py-3 rounded-lg font-bold z-50 focus:outline-none focus:ring-4 focus:ring-teal-400"
      >
        Saltar al contenido principal
      </a>

      {showAccessibilityMenu && (
        <div className="fixed top-20 right-4 z-50">
          <div className={`${cardBgClass} border-2 border-teal-400 rounded-2xl p-4 shadow-2xl w-64`}>
            <h3 className="text-lg font-bold mb-4 text-white">Opciones de Accesibilidad</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold mb-2 block text-white">Tamaño de texto</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setFontSize(Math.max(80, fontSize - 10))}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 p-2 rounded-lg focus:ring-2 focus:ring-teal-400"
                    aria-label="Reducir tamaño de texto"
                  >
                    <ZoomOut className="w-5 h-5 mx-auto" />
                  </button>
                  <button 
                    onClick={() => setFontSize(100)}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 p-2 rounded-lg text-xs focus:ring-2 focus:ring-teal-400"
                  >
                    100%
                  </button>
                  <button 
                    onClick={() => setFontSize(Math.min(150, fontSize + 10))}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 p-2 rounded-lg focus:ring-2 focus:ring-teal-400"
                    aria-label="Aumentar tamaño de texto"
                  >
                    <ZoomIn className="w-5 h-5 mx-auto" />
                  </button>
                </div>
              </div>
              <div>
                <button
                  onClick={() => setHighContrast(!highContrast)}
                  className={`${contrastBtnClass} w-full flex items-center gap-3 p-3 rounded-lg font-semibold focus:ring-2 focus:ring-teal-400`}
                  aria-pressed={highContrast}
                >
                  <Contrast className="w-5 h-5" />
                  Alto contraste
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <header 
        className={`${cardBgClass} border-b-2 border-teal-400 sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'shadow-2xl' : ''}`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-teal-400 rounded-xl flex items-center justify-center flex-shrink-0" aria-hidden="true">
                <Eye className="w-8 h-8 text-gray-900" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">Plataforma Accesible</h1>
                <p className="text-xs sm:text-sm text-gray-400 hidden sm:block">Herramientas para todos</p>
              </div>
            </div>
            
            <nav className="flex items-center gap-2 sm:gap-4" aria-label="Navegación principal">
              <div className="hidden md:flex gap-2">
                <a href="#inicio" className={`${mutedTextClass} hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400 px-4 py-2 rounded-lg transition-colors`}>
                  Inicio
                </a>
                <a href="#modulos" className={`${mutedTextClass} hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400 px-4 py-2 rounded-lg transition-colors`}>
                  Módulos
                </a>
                <a href="#como-usar" className={`${mutedTextClass} hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400 px-4 py-2 rounded-lg transition-colors`}>
                  Cómo usar
                </a>
              </div>
              <button 
                onClick={() => setShowAccessibilityMenu(!showAccessibilityMenu)}
                className={`${accessMenuBtnClass} w-10 h-10 sm:w-12 sm:h-12 hover:bg-teal-500 rounded-xl flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400`}
                aria-label={showAccessibilityMenu ? "Cerrar menú de accesibilidad" : "Abrir menú de accesibilidad"}
                aria-expanded={showAccessibilityMenu}
              >
                <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
              </button>
              <button 
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden w-10 h-10 sm:w-12 sm:h-12 bg-gray-700 hover:bg-gray-600 rounded-xl flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
                aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-white" />}
              </button>
            </nav>
          </div>
          
          {menuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-700 pt-4" aria-label="Menú móvil">
              <div className="flex flex-col gap-2">
                <a href="#inicio" className={`${mutedTextClass} hover:text-teal-400 px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400`}>Inicio</a>
                <a href="#modulos" className={`${mutedTextClass} hover:text-teal-400 px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400`}>Módulos</a>
                <a href="#como-usar" className={`${mutedTextClass} hover:text-teal-400 px-4 py-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400`}>Cómo usar</a>
              </div>
            </nav>
          )}
        </div>
      </header>

      <main id="main-content">
        <section 
          id="inicio"
          className={`${highContrast ? 'bg-black' : 'bg-gradient-to-b from-gray-800 to-gray-900'} py-12 sm:py-16 lg:py-24 px-4 sm:px-6`}
          aria-labelledby="hero-heading"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className={`${cardBgClass} border-2 border-teal-400/50 rounded-full px-6 py-3 inline-flex items-center gap-3`}>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className={`${mutedTextClass} font-semibold`}>
                  <span className="text-teal-400 font-bold">{activeUsers.toLocaleString()}</span> usuarios activos ahora
                </span>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h2 id="hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                  Una Plataforma Inclusiva para Todos
                </h2>
                <p className={`text-xl sm:text-2xl ${mutedTextClass} leading-relaxed`}>
                  Herramientas unificadas para aprendizaje, accesibilidad y autonomía. Únete a miles de usuarios que ya confían en nosotros.
                </p>
                
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-teal-400" />
                    <span className={`text-sm ${mutedTextClass}`}>WCAG 2.1 AAA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-teal-400" />
                    <span className={`text-sm ${mutedTextClass}`}>Datos protegidos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                    <span className={`text-sm ${mutedTextClass}`}>4.9/5</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    className="bg-teal-400 hover:bg-teal-500 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-400 flex items-center justify-center gap-2"
                    aria-label="Comenzar prueba gratuita de 7 días"
                  >
                    Prueba 7 días gratis
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button 
                    className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-400 flex items-center justify-center gap-2 border-2 border-gray-600"
                    aria-label="Ver demostración en video"
                  >
                    Ver demo
                    <Play className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <p className={`text-sm ${mutedTextClass}`}>
                  ✓ Sin tarjeta de crédito • ✓ Cancelación en cualquier momento
                </p>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-md" aria-hidden="true">
                  <div className="absolute inset-0 bg-teal-400/20 rounded-3xl blur-3xl animate-pulse"></div>
                  <div className={`${cardBgClass} relative border-2 border-teal-400/50 rounded-3xl p-8 shadow-2xl`}>
                    <div className="flex items-center justify-center mb-6">
                      <div className="w-32 h-32 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center">
                        <Users className="w-16 h-16 text-gray-900" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" />
                        <p className="text-gray-200 text-lg">Accesibilidad universal</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" />
                        <p className="text-gray-200 text-lg">Herramientas adaptativas</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0" />
                        <p className="text-gray-200 text-lg">Aprendizaje personalizado</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${cardBgClass} py-12 border-y-2 border-teal-400/30`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-teal-400 mb-2">10,000+</div>
                <div className={mutedTextClass}>Usuarios activos</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-teal-400 mb-2">98%</div>
                <div className={mutedTextClass}>Satisfacción</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-teal-400 mb-2">4.9/5</div>
                <div className={mutedTextClass}>Calificación</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-teal-400 mb-2">24/7</div>
                <div className={mutedTextClass}>Soporte</div>
              </div>
            </div>
          </div>
        </section>

        <section 
          id="modulos"
          className={`${bgClass} py-16 sm:py-20 px-4 sm:px-6`}
          aria-labelledby="featured-module"
        >
          <div className="max-w-7xl mx-auto">
            <div className={`${cardBgClass} border-2 border-teal-400/50 rounded-3xl p-8 sm:p-12 shadow-2xl hover:border-teal-400 transition-all duration-300`}>
              <div className="grid lg:grid-cols-2 gap-10 items-center">
                <div>
                  <div className="inline-flex items-center gap-3 bg-teal-400/20 px-5 py-3 rounded-full mb-6">
                    <Eye className="w-6 h-6 text-teal-400" aria-hidden="true" />
                    <span className="text-teal-400 font-bold text-lg">Módulo destacado</span>
                  </div>
                  <h3 id="featured-module" className="text-3xl sm:text-4xl font-bold mb-4 text-white">
                    Módulo de Discapacidad Visual
                  </h3>
                  <p className={`text-lg sm:text-xl ${mutedTextClass} mb-8 leading-relaxed`}>
                    Herramientas especializadas para personas con discapacidad visual, incluyendo lector de pantalla, 
                    asistente de navegación y contenido adaptado en audio.
                  </p>
                  <ul className="space-y-4 mb-8" aria-label="Características del módulo">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" aria-hidden="true"></div>
                      <p className="text-gray-200 text-lg">Lector de pantalla integrado con voces naturales</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" aria-hidden="true"></div>
                      <p className="text-gray-200 text-lg">Navegación por voz con comandos personalizables</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-teal-400 rounded-full mt-2 flex-shrink-0" aria-hidden="true"></div>
                      <p className="text-gray-200 text-lg">Contenido educativo en formato audio</p>
                    </li>
                  </ul>
                  <button
                    onClick={() => navigate("/discapacidad-visual")}
                    className="bg-teal-400 hover:bg-teal-500 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-400 flex items-center gap-2"
                  >
                    Probar ahora gratis
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center justify-center" aria-hidden="true">
                  <div className="w-64 h-64 bg-gradient-to-br from-teal-400 to-teal-600 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform">
                    <Eye className="w-32 h-32 text-gray-900" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section 
          className={`${cardBgClass} py-16 sm:py-20 px-4 sm:px-6`}
          aria-labelledby="other-modules"
        >
          <div className="max-w-7xl mx-auto">
            <h3 id="other-modules" className="text-3xl sm:text-4xl font-bold mb-12 text-white text-center">
              Otros Módulos Disponibles
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <article className={`${highContrast ? 'bg-black' : 'bg-gray-900'} border-2 border-gray-700 rounded-2xl p-8 hover:border-teal-400 transition-all hover:scale-105`}>
                <div className="w-20 h-20 bg-teal-400/20 rounded-2xl flex items-center justify-center mb-6" aria-hidden="true">
                  <Ear className="w-10 h-10 text-teal-400" />
                </div>
                <h4 className="text-2xl font-bold mb-3 text-white">Discapacidad Auditiva</h4>
                <p className={`${mutedTextClass} leading-relaxed mb-6 text-lg`}>
                  Subtítulos en tiempo real, transcripciones automáticas y lenguaje de señas.
                </p>
                <button 
                  className="text-teal-400 hover:text-teal-300 font-bold flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-400 rounded px-2 py-1"
                  aria-label="Explorar módulo de discapacidad auditiva"
                >
                  Explorar
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>

              <article className={`${highContrast ? 'bg-black' : 'bg-gray-900'} border-2 border-gray-700 rounded-2xl p-8 hover:border-teal-400 transition-all hover:scale-105`}>
                <div className="w-20 h-20 bg-teal-400/20 rounded-2xl flex items-center justify-center mb-6" aria-hidden="true">
                  <MessageSquare className="w-10 h-10 text-teal-400" />
                </div>
                <h4 className="text-2xl font-bold mb-3 text-white">Comunicación Alternativa</h4>
                <p className={`${mutedTextClass} leading-relaxed mb-6 text-lg`}>
                  Tableros de comunicación y sistema de pictogramas adaptativos.
                </p>
                <button 
                  className="text-teal-400 hover:text-teal-300 font-bold flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-400 rounded px-2 py-1"
                  aria-label="Explorar módulo de comunicación alternativa"
                >
                  Explorar
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>

              <article className={`${highContrast ? 'bg-black' : 'bg-gray-900'} border-2 border-gray-700 rounded-2xl p-8 hover:border-teal-400 transition-all hover:scale-105 sm:col-span-2 lg:col-span-1`}>
                <div className="w-20 h-20 bg-teal-400/20 rounded-2xl flex items-center justify-center mb-6" aria-hidden="true">
                  <BookOpen className="w-10 h-10 text-teal-400" />
                </div>
                <h4 className="text-2xl font-bold mb-3 text-white">Apoyo Cognitivo</h4>
                <p className={`${mutedTextClass} leading-relaxed mb-6 text-lg`}>
                  Contenido simplificado y organizadores visuales interactivos.
                </p>
                <button 
                  className="text-teal-400 hover:text-teal-300 font-bold flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-teal-400 rounded px-2 py-1"
                  aria-label="Explorar módulo de apoyo cognitivo"
                >
                  Explorar
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            </div>
          </div>
        </section>

        <section 
          id="como-usar"
          className={`${bgClass} py-16 sm:py-24 px-4 sm:px-6`}
          aria-labelledby="how-to-use"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h3 id="how-to-use" className="text-3xl sm:text-4xl font-bold mb-4 text-white">
                Cómo usar esta plataforma
              </h3>
              <p className={`text-xl sm:text-2xl ${mutedTextClass} max-w-3xl mx-auto`}>
                Cuatro pasos simples para comenzar tu experiencia de aprendizaje inclusivo
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
              {[
                { num: 1, title: "Elige tu módulo", desc: "Selecciona el módulo que mejor se adapte a tus necesidades específicas. Cada módulo está diseñado con herramientas especializadas." },
                { num: 2, title: "Configura tu experiencia", desc: "Personaliza la interfaz según tus preferencias: tamaño de texto, contraste, velocidad de lectura y más opciones de accesibilidad." },
                { num: 3, title: "Explora contenidos", desc: "Accede a lecciones, ejercicios y recursos adaptados. Todo el contenido está optimizado para tu método de aprendizaje." },
                { num: 4, title: "Aprende a tu ritmo", desc: "Avanza según tu propio progreso. La plataforma se adapta continuamente para ofrecerte la mejor experiencia educativa." }
              ].map((step) => (
                <article key={step.num} className={`${cardBgClass} border-2 border-gray-700 rounded-2xl p-8 sm:p-10 hover:border-teal-400 transition-all`}>
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-teal-400/20 rounded-2xl flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <span className="text-3xl font-bold text-teal-400">{step.num}</span>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold mb-3 text-white">{step.title}</h4>
                      <p className={`${mutedTextClass} leading-relaxed text-lg`}>{step.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${cardBgClass} py-20 px-4 sm:px-6 border-y-2 border-teal-400/30`}>
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl sm:text-5xl font-bold mb-6 text-white">
              Comienza tu prueba gratuita hoy
            </h3>
            <p className={`text-xl sm:text-2xl ${mutedTextClass} mb-8`}>
              Únete a miles de usuarios que ya están aprendiendo de forma inclusiva
            </p>
            <button 
              className="bg-teal-400 hover:bg-teal-500 text-gray-900 px-10 py-5 rounded-xl font-bold text-xl transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-400 flex items-center justify-center gap-3 mx-auto"
            >
              Comenzar ahora
              <ArrowRight className="w-6 h-6" />
            </button>
            <p className={`text-sm ${mutedTextClass} mt-6`}>
              No se requiere tarjeta de crédito • Cancela cuando quieras
            </p>
          </div>
        </section>
      </main>

      <footer 
        className={`${cardBgClass} border-t-2 border-teal-400 py-12 px-4 sm:px-6`}
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-teal-400 rounded-xl flex items-center justify-center" aria-hidden="true">
                <Eye className="w-6 h-6 text-gray-900" />
              </div>
              <p className="text-gray-300 text-lg">© 2024 Plataforma Accesible</p>
            </div>
            <nav className="flex flex-wrap justify-center gap-6" aria-label="Enlaces del pie de página">
              <a href="#" className="text-gray-300 hover:text-teal-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 rounded px-2 py-1">
                Privacidad
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 rounded px-2 py-1">
                Términos
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 rounded px-2 py-1">
                Soporte
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400 rounded px-2 py-1">
                Contacto
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}