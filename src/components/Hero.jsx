import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ChevronDown, Award, BookOpen, Terminal, Globe } from 'lucide-react';
import { translations } from '../translations';

const Hero = ({ language }) => {
    const t = translations[language].hero;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <section id="acerca" className="pt-32 pb-8 px-8 md:px-24 min-h-screen flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full">
                
                {/* COLUMNA IZQUIERDA (Ocupa 7 de 12 columnas en PC) */}
                <div className="lg:col-span-7 flex flex-col justify-center items-start">
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-cyan-600 dark:text-slate-400 font-mono mb-4 tracking-wide text-sm transition-colors duration-300"
                    >
                        {t.greeting}
                    </motion.p>

                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 mb-4 transition-colors duration-300"
                    >
                        José Armando Rivera Jaimes.
                    </motion.h1>

                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-3xl md:text-5xl font-bold tracking-tight text-slate-500 dark:text-slate-500 mb-6 transition-colors duration-300"
                    >
                        {t.role}
                    </motion.h2>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed font-light transition-colors duration-300"
                    >
                        {t.description}
                    </motion.p>

                    {/* Botón único de CV con animación */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex mb-12"
                    >
                        <motion.a 
                            href={t.cvFile} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 px-8 py-3 rounded-full font-medium hover:bg-slate-800 dark:hover:bg-white transition-colors shadow-lg shadow-slate-900/20 dark:shadow-slate-100/10"
                        >
                            <Download size={18} />
                            {t.cvButton}
                        </motion.a>
                    </motion.div>

                    {/* Menú Desplegable: Certificaciones y Aprendizaje */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="w-full border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition-colors duration-300"
                    >
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="w-full flex justify-between items-center p-5 bg-white dark:bg-slate-900 font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                        >
                            <span className="flex items-center gap-3">
                                <Award className="text-cyan-600 dark:text-cyan-400" size={20} />
                                {t.dropdownTitle}
                            </span>
                            <motion.div animate={{ rotate: isMenuOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                                <ChevronDown size={20} />
                            </motion.div>
                        </button>
                        
                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800"
                                >
                                    <div className="p-5 space-y-6">
                                        {/* Actualmente Aprendiendo */}
                                        <div>
                                            <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 uppercase tracking-wider">
                                                <BookOpen size={16} className="text-cyan-600 dark:text-cyan-400"/>
                                                {t.learningTitle}
                                            </h4>
                                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                                {t.learning}
                                            </p>
                                        </div>

                                        {/* Lista de Certificaciones */}
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3 uppercase tracking-wider">
                                                {t.certsTitle}
                                            </h4>
                                            <ul className="space-y-3">
                                                {t.certifications.map((cert, index) => (
                                                    <li key={index} className="flex justify-between items-start text-sm">
                                                        <span className="text-slate-700 dark:text-slate-300 font-medium pr-4">{cert.name}</span>
                                                        <span className="text-cyan-600 dark:text-cyan-400 font-mono text-xs whitespace-nowrap pt-0.5">{cert.date}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {/* COLUMNA DERECHA (Ocupa 5 de 12 columnas en PC) */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="lg:col-span-5 flex flex-col items-center lg:items-end mt-12 lg:mt-0"
                >
                    {/* Foto de perfil */}
                    <div className="relative mb-10 group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <img 
                            src={t.profileImage} 
                            alt="José Armando Rivera" 
                            className="relative w-56 h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-white dark:border-slate-900 shadow-xl"
                        />
                    </div>
                    
                    <div className="w-full max-w-md space-y-8 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
                        {/* Habilidades Técnicas Categorizadas */}
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
                                <Terminal size={18} className="text-cyan-600 dark:text-cyan-400"/>
                                {t.skillsTitle}
                            </h3>
                            <div className="space-y-3">
                                {t.techSkills.map((skill, index) => (
                                    <div key={index}>
                                        <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider block mb-1">
                                            {skill.category}
                                        </span>
                                        <span className="text-sm text-slate-600 dark:text-slate-400">
                                            {skill.items}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full h-px bg-slate-200 dark:bg-slate-800"></div>

                        {/* Habilidades Blandas */}
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">
                                {t.softSkillsTitle}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {t.softSkills.map((skill, index) => (
                                    <span key={index} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium rounded-full transition-colors duration-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="w-full h-px bg-slate-200 dark:bg-slate-800"></div>

                        {/* Idiomas */}
                        <div>
                            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">
                                <Globe size={18} className="text-cyan-600 dark:text-cyan-400"/>
                                {t.languagesTitle}
                            </h3>
                            <ul className="space-y-1">
                                {t.languages.map((lang, index) => (
                                    <li key={index} className="text-sm text-slate-600 dark:text-slate-400">
                                        • {lang}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;