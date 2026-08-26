import { motion } from 'framer-motion';
// Cambiamos Linkedin por UserCircle
import { Mail, UserCircle, Code, MessageSquare, Heart } from 'lucide-react';
import { translations } from '../translations';

const Contact = ({ language }) => {
    const t = translations[language].contact;

    return (
        <section id="contacto" className="pt-20 pb-10 px-8 md:px-24 flex flex-col items-center text-center">
            
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 transition-colors duration-300">
                    {t.title}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-10 leading-relaxed transition-colors duration-300">
                    {t.description}
                </p>

                {/* Botón Principal de Correo */}
                <motion.a 
                    href="mailto:riveraarmandoj9@gmail.com"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-3 bg-teal-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20"
                >
                    <Mail size={22} />
                    {t.emailButton}
                </motion.a>
            </motion.div>

            {/* Redes Sociales */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap justify-center gap-6 mb-20"
            >
                <a 
                    href="https://www.linkedin.com/in/josriveraj" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                    {/* Usamos UserCircle en lugar de Linkedin */}
                    <UserCircle size={24} />
                    <span className="font-medium">LinkedIn</span>
                </a>
                
                <a 
                    href="https://github.com/josrivera1209" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                    <Code size={24} />
                    <span className="font-medium">GitHub</span>
                </a>

                <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors cursor-pointer" title="Usuario de Discord">
                    <MessageSquare size={24} />
                    <span className="font-medium">josrivera_</span>
                </div>
            </motion.div>

            {/* Footer / Pie de página */}
            <div className="w-full pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500 dark:text-zinc-500 transition-colors duration-300">
                <p>© {new Date().getFullYear()} José Armando Rivera Jaimes.</p>
                <p className="flex items-center gap-1">
                    {t.madeWith} <Heart size={14} className="text-teal-600" /> en React & Tailwind
                </p>
            </div>
        </section>
    );
};

export default Contact;