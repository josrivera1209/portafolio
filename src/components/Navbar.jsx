import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Languages } from 'lucide-react';
import { translations } from '../translations'; 

const Navbar = ({ language, setLanguage }) => {
    const [isDarkMode, setIsDarkMode] = useState(true);
    const t = translations[language].nav; 

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const navLinks = [
        { name: t.about, href: '#acerca' },
        { name: t.projects, href: '#proyectos' },
        { name: t.experience, href: '#experiencia' },
        { name: t.education, href: '#educacion' },
        { name: t.contact, href: '#contacto' }
    ];

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
            <motion.nav 
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-center gap-6 px-6 py-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-800 shadow-2xl transition-colors duration-300"
            >
                <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} className="hover:text-slate-900 dark:hover:text-white transition-colors">
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="hidden md:block w-px h-5 bg-slate-300 dark:bg-slate-700 transition-colors duration-300"></div>

                <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
                    <button 
                        onClick={() => setLanguage(language === 'ES' ? 'EN' : 'ES')}
                        className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white transition-colors text-sm font-bold w-12"
                        title="Cambiar idioma"
                    >
                        <Languages size={18} />
                        {language}
                    </button>
                    
                    <button 
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className="hover:text-slate-900 dark:hover:text-white transition-colors"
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