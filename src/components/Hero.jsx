const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-start px-8 md:px-24 bg-slate-900 text-white">
            <p className="text-teal-400 font-mono mb-4 tracking-wide">
                Hola, mi nombre es
            </p>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-100 mb-4">
                José Armando Rivera Jaimes.
            </h1>

            <h2 className="text-4xl md:text-6xl font-bold text-slate-400 mb-6">
                Ingeniero en Desarrollo de Software.
            </h2>

            <p className="max-w-2xl text-slate-400 text-lg mb-10 leading-relaxed">
                Soy desarrollador de software especializado en desarrollo front-end y UI/UX, 
                y me apasiona crear aplicaciones web y móviles modernas, adaptativas y fáciles de usar. 
                Me gusta convertir ideas en soluciones digitales funcionales, al tiempo que aprendo continuamente, mejoro mis habilidades y exploro nuevas tecnologías. 
                Siempre estoy interesado en colaborar en proyectos interesantes y en contribuir al código abierto.
            </p>

            <button className="border border-teal-400 text-teal-400 px-8 py-4 rounded hover:bg-teal-400/10 transition-colors duration-300 font-mono">
                Ver mis proyectos
            </button>
        </section>
    );
};

export default Hero;