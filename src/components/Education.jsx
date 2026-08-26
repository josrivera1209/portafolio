import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { translations } from '../translations';

const Education = ({ language }) => {
    const t = translations[language].education;

    return (
        <section id="educacion" className="pt-5 pb-10 px-8 md:px-24">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-12 transition-colors duration-300"
            >
                {t.title}
            </motion.h2>

            <div className="relative border-l border-slate-200 dark:border-slate-800 ml-3 md:ml-6 transition-colors duration-300">
                {t.items.map((edu, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="mb-10 ml-8 md:ml-12 relative"
                    >
                        {/* Punto de la línea de tiempo */}
                        <div className="absolute -left-[41px] md:-left-[57px] top-1 h-10 w-10 rounded-full bg-slate-50 dark:bg-slate-950 border-2 border-cyan-600 dark:border-cyan-500 flex items-center justify-center transition-colors duration-300">
                            <GraduationCap size={18} className="text-cyan-600 dark:text-cyan-400" />
                        </div>

                        {/* Contenido académico */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="flex flex-col md:flex-row md:items-start justify-between mb-2 gap-2">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-300 max-w-xl">
                                    {edu.degree}
                                </h3>
                                <span className="text-sm font-mono text-cyan-600 dark:text-cyan-400 mt-1 md:mt-0 whitespace-nowrap transition-colors duration-300">
                                    {edu.date}
                                </span>
                            </div>
                            
                            <h4 className="text-md font-medium text-slate-600 dark:text-slate-400 transition-colors duration-300">
                                {edu.institution}
                            </h4>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Education;