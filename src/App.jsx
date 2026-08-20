import { useState } from 'react';
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"

function App() {
  // App.jsx ahora controla el idioma
  const [language, setLanguage] = useState('ES');

  return (
    <main className="bg-zinc-50 dark:bg-zinc-950 min-h-screen transition-colors duration-300">
      {/* Pasamos el idioma y la función para cambiarlo al Navbar */}
      <Navbar language={language} setLanguage={setLanguage} />
      
      {/* Pasamos el idioma al Hero para que sepa qué textos mostrar */}
      <Hero language={language} />
    </main>
  )
}

export default App;