import { useState } from 'react';
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Education from "./components/Education"
import Contact from "./components/Contact"

function App() {
  // App.jsx ahora controla el idioma
  const [language, setLanguage] = useState('ES');

  return (
    <main className="bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* Pasamos el idioma y la función para cambiarlo al Navbar */}
      <Navbar language={language} setLanguage={setLanguage} />
      {/* Contenedor central para limitar el ancho y que se vea elegante en monitores grandes */}
      <div className="max-w-7xl mx-auto">
      {/* Pasamos el idioma al Hero para que sepa qué textos mostrar */}
      <Hero language={language} />
      <Projects language={language} />
      <Experience language={language} />
      <Education language={language} />
      <Contact language={language} />
      </div>
    </main>
  )
}

export default App;