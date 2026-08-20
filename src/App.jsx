import Hero from "./components/Hero"
import Navbar from "./components/Navbar"

function App() {
  return (
    <main className="bg-zinc-50 dark:bg-zinc-950 min-h-screen transition-colors duration-300">
      <Hero />
      <Navbar />
    </main>
  )
}

export default App