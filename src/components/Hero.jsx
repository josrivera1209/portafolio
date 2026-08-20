import { motion } from 'framer-motion';

const Hero = () => {
    return (
        // Quitamos el bg-zinc-950 de aquí
        <section className="min-h-screen flex flex-col justify-center items-start px-8 md:px-24">
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-teal-600 dark:text-zinc-400 font-mono mb-6 tracking-wide text-sm transition-colors duration-300"
            >
                Hola, mi nombre es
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
                Ingeniero en Desarrollo de Software.
            </motion.h2>

            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="max-w-2xl text-zinc-600 dark:text-zinc-400 text-lg mb-10 leading-relaxed font-light transition-colors duration-300"
            >
                Soy desarrollador de software especializado en desarrollo front-end y UI/UX, 
                y me apasiona crear aplicaciones web y móviles modernas, adaptativas y fáciles de usar. 
                Me gusta convertir ideas en soluciones digitales funcionales, al tiempo que aprendo continuamente, mejoro mis habilidades y exploro nuevas tecnologías. 
                Siempre estoy interesado en colaborar en proyectos interesantes y en contribuir al código abierto.
            </motion.p>

        </section>
    );
};

export default Hero;