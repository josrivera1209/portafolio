import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { translations } from '../translations';

const Experience = ({ language }) => {
    const t = translations[language].experience;

    return (
        <section id="experiencia" className="pt-10 pb-20 px-8 md:px-24">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-12 transition-colors duration-300"
            >
                {t.title}
            </motion.h2>

            <div className="relative border-l border-zinc-200 dark:border-zinc-800 ml-3 md:ml-6 transition-colors duration-300">
                {t.items.map((job, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="mb-10 ml-8 md:ml-12 relative"
                    >
                        {/* Punto de la línea de tiempo */}
                        <div className="absolute -left-[41px] md:-left-[57px] top-1 h-10 w-10 rounded-full bg-zinc-50 dark:bg-zinc-950 border-2 border-teal-600 dark:border-teal-500 flex items-center justify-center transition-colors duration-300">
                            <Briefcase size={16} className="text-teal-600 dark:text-teal-400" />
                        </div>

                        {/* Contenido de la experiencia */}
                        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
                                    {job.role}
                                </h3>
                                <span className="text-sm font-mono text-teal-600 dark:text-teal-400 mt-1 md:mt-0 transition-colors duration-300">
                                    {job.date}
                                </span>
                            </div>
                            
                            <h4 className="text-md font-semibold text-zinc-700 dark:text-zinc-300 mb-4 transition-colors duration-300">
                                {job.company}
                            </h4>
                            
                            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 transition-colors duration-300">
                                {job.description}
                            </p>

                            {/* Etiquetas de tecnologías usadas */}
                            <div className="flex flex-wrap gap-2">
                                {job.tech.map((tech, i) => (
                                    <span 
                                        key={i} 
                                        className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-xs font-medium rounded-full transition-colors duration-300"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;