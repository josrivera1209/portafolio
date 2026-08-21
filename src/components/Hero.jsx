import { motion } from 'framer-motion';
import { translations } from '../translations';

const Hero = ({ language }) => {
    const t = translations[language].hero; 

    return (
        <section id="acerca" className="min-h-screen flex flex-col justify-center items-start px-8 md:px-24">
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-teal-600 dark:text-zinc-400 font-mono mb-6 tracking-wide text-sm transition-colors duration-300"
            >
                {t.greeting}
            </motion.p>

            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mb-4 transition-colors duration-300"
            >
                José Armando Rivera Jaimes.
            </motion.h1>

            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-500 dark:text-zinc-500 mb-8 transition-colors duration-300"
            >
                {t.role}
            </motion.h2>

            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="max-w-2xl text-zinc-600 dark:text-zinc-400 text-lg mb-10 leading-relaxed font-light transition-colors duration-300"
            >
                {t.description}
            </motion.p>

        </section>
    );
};

export default Hero;