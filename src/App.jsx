import { useState } from 'react';
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Projects from "./components/Projects"

function App() {
  // App.jsx ahora controla el idioma
  const [language, setLanguage] = useState('ES');

  return (
    <main className="bg-zinc-50 dark:bg-zinc-950 min-h-screen transition-colors duration-300">
      {/* Pasamos el idioma y la función para cambiarlo al Navbar */}
      <Navbar language={language} setLanguage={setLanguage} />
      {/* Contenedor central para limitar el ancho y que se vea elegante en monitores grandes */}
      <div className="max-w-7xl mx-auto">
      {/* Pasamos el idioma al Hero para que sepa qué textos mostrar */}
      <Hero language={language} />
      <Projects language={language} />
      </div>
    </main>
  )
}

export default App;