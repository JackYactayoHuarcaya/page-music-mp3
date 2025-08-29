import { useState, useEffect } from "react";
import { Github, Download, Play, Music, Volume2 } from "lucide-react";

import imgBaile from "./assets/Generated.png";
import imgMockup from "./assets/mp3.png";

const MP3PlayerLanding = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white overflow-hidden">
      {/* Sección Principal - Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Contenido Principal */}
            <div
              className={`transform transition-all duration-1000 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
            >
              <div className="mb-6 mt-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg">
                    <img src={"/logo.png"} alt="" />
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
                    Music-mp3
                  </span>
                </div>
              </div>

              <h1 className="text-6xl lg:text-8xl font-bold mb-8 leading-tight">
                Reproduce música
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  del futuro
                </span>
              </h1>

              <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl">
                Experimenta la próxima generación de reproductores de audio.
                Tecnología avanzada, diseño futurista y sonido cristalino en una
                sola aplicación.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 mb-16">
                <a
                  href="https://drive.google.com/file/d/1h3FuOmYKL_YrdQQFsZsVv_ao2Cf1HNpA/view?usp=sharing"
                  download
                >
                  <button className="group bg-gradient-to-r from-purple-600 to-cyan-500 px-10 py-5 rounded-2xl text-xl font-bold hover:from-purple-700 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-2xl border border-purple-400/20">
                    <Download className="w-6 h-6 mr-3 group-hover:animate-bounce" />
                    Descargar BeatSync
                  </button>
                </a>

                <a href="https://github.com/JackYactayoHuarcaya/music-electron">
                  <button className="group bg-gray-800/50 backdrop-blur-xl border-2 border-purple-400/30 px-10 py-5 rounded-2xl text-xl font-bold hover:border-cyan-400/50 hover:bg-gray-700/50 transition-all duration-300 flex items-center justify-center">
                    <Github className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
                    Ver Código
                  </button>
                </a>
              </div>

              {/* Características Rápidas */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: <Volume2 className="w-8 h-8" />, text: "Audio HD" },
                  {
                    icon: <Play className="w-8 h-8" />,
                    text: "Interfaz Fluida",
                  },
                  {
                    icon: <Music className="w-8 h-8" />,
                    text: "Todos los Formatos",
                  },
                ].map((item, index) => (
                  <div key={index} className="text-center group">
                    <div className="text-cyan-400 mb-3 flex justify-center group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <p className="text-sm text-gray-400 group-hover:text-white transition-colors">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Personaje y Mockup */}
            <div
              className={`relative transform transition-all duration-1000 delay-300 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-10 opacity-0"
              }`}
            >
              {/* Efectos de Fondo del Personaje */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl transform scale-150"></div>

              {/* Contenedor del Personaje */}
              <div className="relative z-10 flex flex-col items-center">
                {/* Personaje */}
                <div>
                  <img src={imgBaile} alt="" className=" drop-shadow-md" />
                </div>

                {/* Mockup del Reproductor */}
                <div>
                  <img
                    src={imgMockup}
                    alt=""
                    className="w-96 drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Efectos de Fondo */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </section>

      {/* Sección de Descarga */}
      <section className="py-32 px-6 bg-gradient-to-r from-purple-900/50 via-gray-900/50 to-cyan-900/50 backdrop-blur-xl border-t border-purple-400/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
            El futuro de la música está aquí
          </h2>
          <p className="text-xl text-gray-300 mb-16 leading-relaxed">
            Únete a la revolución musical. Descarga BeatSync y experimenta el
            audio como nunca antes.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <a
              href="https://drive.google.com/file/d/1h3FuOmYKL_YrdQQFsZsVv_ao2Cf1HNpA/view?usp=sharing"
              download
            >
              <button className="group bg-gradient-to-r from-purple-600 to-cyan-500 px-16 py-6 rounded-3xl text-xl font-bold hover:from-purple-700 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-2xl border border-purple-400/30">
                <Download className="w-7 h-7 mr-4 group-hover:animate-bounce" />
                Descargar Ahora
                <span className="ml-3 text-sm bg-white/20 px-3 py-1 rounded-full">
                  Gratis
                </span>
              </button>
            </a>

            <a href="https://github.com/JackYactayoHuarcaya/music-electron">
              <button className="group bg-gray-800/50 backdrop-blur-xl border-2 border-cyan-400/30 px-16 py-6 rounded-3xl text-xl font-bold hover:border-purple-400/50 hover:bg-gray-700/50 transition-all duration-300 flex items-center justify-center">
                <Github className="w-7 h-7 mr-4 group-hover:rotate-12 transition-transform" />
                Código Fuente
              </button>
            </a>
          </div>

          {/* Estadísticas */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { number: "50K+", label: "Descargas" },
              { number: "4.9★", label: "Calificación" },
              { number: "100%", label: "Open Source" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MP3PlayerLanding;
