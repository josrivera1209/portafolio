import { motion } from 'framer-motion';
// Cambiamos Github por Code para evitar el error de exportación
import { Code, Lock, Image as ImageIcon } from 'lucide-react';
import { translations } from '../translations';

const Projects = ({ language }) => {
    const t = translations[language].projects;

    return (
        <section id="proyectos" className="pt-10 pb-20 px-8 md:px-24">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-12 transition-colors duration-300"
            >
                {t.title}
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.items.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-lg dark:shadow-none transition-colors duration-300 flex flex-col"
                    >
                        {/* Contenedor de la imagen */}
                        <div className="h-48 w-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                            <img
                                src={project.image}
                                alt={`Vista previa del proyecto ${project.title}`}
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                            />
                        </div>

                        {/* Contenido de la tarjeta */}
                        <div className="p-6 flex flex-col grow">
                            <p className="text-xs font-mono text-teal-600 dark:text-teal-400 mb-2 transition-colors duration-300">
                                {project.date}
                            </p>
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-3 transition-colors duration-300">
                                {project.title}
                            </h3>
                            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 grow transition-colors duration-300">
                                {project.description}
                            </p>

                            {/* Etiquetas de tecnologías */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium rounded-full transition-colors duration-300"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Botones de enlace */}
                            <div className="mt-auto">
                                {project.isPrivate ? (
                                    <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-sm font-medium">
                                        <Lock size={18} />
                                        <span>{t.privateRepo}</span>
                                    </div>
                                ) : (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-zinc-900 dark:text-zinc-100 hover:text-teal-600 dark:hover:text-teal-400 transition-colors text-sm font-medium"
                                    >
                                        {/* Usamos el ícono Code en lugar de Github */}
                                        <Code size={18} />
                                        <span>{t.viewCode}</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;