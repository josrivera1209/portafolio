import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Languages } from 'lucide-react';

const Navbar = () => {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [language, setLanguage] = useState('ES');

    const navLinks = [
        { name: 'Acerca de mí', href: '#acerca' },
        { name: 'Proyectos', href: '#proyectos' },
        { name: 'Experiencia', href: '#experiencia' },
        { name: 'Educación', href: '#educacion' },
        { name: 'Contacto', href: '#contacto' }
    ];

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
            <motion.nav 
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-center gap-6 px-6 py-3 bg-zinc-900/70 backdrop-blur-md rounded-full border border-zinc-800 shadow-2xl"
            >
                {/* Enlaces principales */}
                <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-300">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a 
                                href={link.href} 
                                className="hover:text-white transition-colors"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Separador vertical */}
                <div className="hidden md:block w-px h-5 bg-zinc-700"></div>

                {/* Controles de Idioma y Tema */}
                <div className="flex items-center gap-4 text-zinc-400">
                    <button 
                        onClick={() => setLanguage(language === 'ES' ? 'EN' : 'ES')}
                        className="flex items-center gap-1 hover:text-white transition-colors text-sm font-bold"
                        title="Cambiar idioma"
                    >
                        <Languages size={18} />
                        {language}
                    </button>
                    
                    <button 
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className="hover:text-white transition-colors"
                        title="Cambiar tema"
                    >
                        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>
            </motion.nav>
        </div>
    );
};

export default Navbar;