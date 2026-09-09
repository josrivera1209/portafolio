export const translations = {
  ES: {
    nav: {
      about: "Acerca de mí",
      projects: "Proyectos",
      experience: "Experiencia",
      education: "Educación",
      contact: "Contacto"
    },
    hero: {
      greeting: "Hola, mi nombre es",
      role: "Ingeniero en Desarrollo de Software.",
      description: "Soy desarrollador de software especializado en desarrollo front-end y UI/UX, y me apasiona crear aplicaciones web y móviles modernas, adaptativas y fáciles de usar. Me gusta convertir ideas en soluciones digitales funcionales, al tiempo que aprendo continuamente, mejoro mis habilidades y exploro nuevas tecnologías. Siempre estoy interesado en colaborar en proyectos interesantes y en contribuir al código abierto.",
      cvButton: "Descargar CV",
      cvFile: "/CV_2026.pdf",
      profileImage: "/perfil.jpg",
      skillsTitle: "Habilidades Técnicas",
      techSkills: [
        { category: "Lenguajes", items: "HTML5, CSS3, JavaScript, TypeScript, Java, Python, Dart" },
        { category: "Frameworks & Librerías", items: "Angular, Tailwind CSS, Bootstrap, Laravel, Flutter, Ionic" },
        { category: "Databases & Backend", items: "MySQL, MongoDB, Supabase, NoSQL" },
        { category: "Herramientas", items: "Android Studio, Visual Studio, Postman, Thunder Client, Git, XAMPP" },
        { category: "Diseño UI/UX", items: "Figma, Adobe XD" },
        { category: "Metodologías", items: "API REST, Diseño centrado en el usuario, Wireframing, Usabilidad, Diseño Responsive, Metodologías Ágiles" }
      ],
      softSkillsTitle: "Habilidades Blandas",
      softSkills: ["Resolución de problemas", "Comunicación", "Atención al detalle", "Aprendizaje continuo", "Pensamiento centrado en el usuario", "Organización", "Adaptabilidad", "Responsabilidad", "Pensamiento analítico"],
      languagesTitle: "Idiomas",
      languages: ["Español (Nativo)", "Inglés (B1 Intermedio Conversacional)"],
      dropdownTitle: "Certificaciones y Aprendizaje",
      certsTitle: "Certificaciones Destacadas",
      learningTitle: "Actualmente Aprendiendo",
      certifications: [
        { name: "Iniciación al desarrollo con IA (BIG school)", date: "Marzo 2026" },
        { name: "Google AI Essentials (Google)", date: "Junio 2025" },
        { name: "Descubriendo el Emprendimiento (Cisco)", date: "Febrero 2025" },
        { name: "Introducción a la Ciberseguridad (Cisco)", date: "Diciembre 2024" },
        { name: "Partner: PCAP - Programming Essentials in Python (Cisco)", date: "Marzo 2024" },
        { name: "Introduction to IoT (Cisco)", date: "Noviembre 2023" },
        { name: "IoT Fundamentals: Big Data & Analytics (Cisco)", date: "Abril 2023" },
        { name: "IT Essentials: PC Hardware & Software (Cisco)", date: "Diciembre 2022" },
        { name: "Get Connected (Cisco)", date: "Octubre 2022" }
      ],
      learning: "Vite, React, Claude Code, Antigravity, Inteligencia Artificial, Agentes de IA, y tomando cursos constantemente."
    },
    projects: {
      title: "Mis Proyectos",
      privateRepo: "Repositorio Privado",
      viewCode: "Ver en GitHub",
      items: [
        {
          title: "HARSI Restaurante — App Móvil",
          date: "Enero 2026 – Abril 2026",
          description: "Desarrollé el Front-End móvil para agilizar el registro y gestión de pedidos. Implementé más de 21 pantallas responsivas enfocadas en UX/UI, rendimiento y navegación intuitiva. Participé en la documentación técnica y manuales de usuario para la entrega final.",
          tech: ["Flutter", "Dart", "Material Design", "UX/UI", "Responsive Design"],
          github: null,
          isPrivate: true,
          image: "/harsi.jpg"
        },
        {
          title: "Gugar — Logística y Rutas (Proyecto colaborativo)",
          date: "Septiembre 2025 – Diciembre 2025",
          description: "Desarrollé una interfaz web responsiva para la gestión y visualización de rutas de reparto, permitiendo al personal operativo consultar recorridos y optimizar la toma de decisiones. Proyecto centrado en claridad visual y accesibilidad.",
          tech: ["Flutter", "Dart", "Material Design", "UX/UI", "Responsive Design"],
          github: "https://github.com/NoemiArango/GugarFront",
          isPrivate: false,
          image: "/gugar.jpg"
        },
        {
          title: "Sistema de Notificaciones SMS — CFE",
          date: "Mayo 2024 – Agosto 2024",
          description: "Diseñé y desarrollé un módulo Front-End responsivo para un sistema corporativo de envío de notificaciones. La interfaz facilitó la gestión de mensajes internos, priorizando la usabilidad y cumpliendo estrictos estándares de seguridad institucionales.",
          tech: ["Laravel", "JavaScript", "Bootstrap", "HTML5", "CSS3"],
          github: null,
          isPrivate: true,
          image: "/cfe.jpg"
        }
      ]
    },
    experience: {
      title: "Experiencia Laboral",
      items: [
        {
          company: "EXPERTO CONSULTORÍA EMPRESARIAL",
          role: "Desarrollador Front-End Móvil (Practicante)",
          date: "Enero 2026 – Abril 2026",
          description: "Desarrollo de la aplicación móvil HARSI Restaurante. Encargado de la creación de interfaces de usuario responsivas y de la integración de la experiencia de usuario (UX/UI) utilizando tecnologías móviles multiplataforma.",
          tech: ["Flutter", "Dart", "Figma", "UI/UX"]
        },
        {
          company: "Comisión Federal de Electricidad (CFE)",
          role: "Desarrollador Front-End Web (Practicante)",
          date: "Mayo 2024 – Agosto 2024",
          description: "Diseño y desarrollo del módulo Front-End para un sistema corporativo de envío de notificaciones y mensajería SMS. Aseguramiento de accesibilidad, diseño responsivo y cumplimiento de estándares de seguridad institucionales.",
          tech: ["Laravel", "JavaScript", "Bootstrap", "HTML5/CSS3"]
        }
      ]
    },
    education: {
      title: "Educación",
      items: [
        {
          institution: "Universidad Tecnológica de los Valles Centrales de Oaxaca (UTVCO)",
          degree: "Ingeniería en Desarrollo y Gestión de Software",
          date: "Septiembre 2024 – Abril 2026"
        },
        {
          institution: "Universidad Tecnológica de los Valles Centrales de Oaxaca (UTVCO)",
          degree: "TSU en Tecnologías de la Información (Área Desarrollo de Software Multiplataforma)",
          date: "Septiembre 2022 – Agosto 2024"
        }
      ]
    },
    contact: {
      title: "Hablemos",
      description: "¿Tienes un proyecto, una vacante o una propuesta de colaboración? Estoy disponible para conectar y hablar sobre cómo puedo aportar valor a tu equipo.",
      emailButton: "Enviar correo",
      madeWith: "Diseñado y desarrollado con"
    }
  },
  EN: {
    nav: {
      about: "About me",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      contact: "Contact"
    },
    hero: {
      greeting: "Hello, my name is",
      role: "Software Development Engineer.",
      description: "I am a software developer specializing in front-end and UI/UX development, passionate about creating modern, responsive, and user-friendly web and mobile applications. I enjoy turning ideas into functional digital solutions while continuously learning, improving my skills, and exploring new technologies. I am always interested in collaborating on exciting projects and contributing to open source.",
      cvButton: "Download CV",
      cvFile: "/CV_2026_EN.pdf",
      profileImage: "/perfil.jpg",
      skillsTitle: "Technical Skills",
      techSkills: [
        { category: "Languages", items: "HTML5, CSS3, JavaScript, TypeScript, Java, Python, Dart" },
        { category: "Frameworks & Libraries", items: "Angular, Tailwind CSS, Bootstrap, Laravel, Flutter, Ionic" },
        { category: "Databases & Backend", items: "MySQL, MongoDB, Supabase, NoSQL" },
        { category: "Tools", items: "Android Studio, Visual Studio, Postman, Thunder Client, Git, XAMPP" },
        { category: "UI/UX Design", items: "Figma, Adobe XD" },
        { category: "Methodologies", items: "REST APIs, User-Centered Design, Wireframing, Usability, Responsive Design, Agile" }
      ],
      softSkillsTitle: "Soft Skills",
      softSkills: ["Problem-solving", "Communication", "Attention to detail", "Continuous learning", "User-centric thinking", "Organization", "Adaptability", "Responsibility", "Analytical thinking"],
      languagesTitle: "Languages",
      languages: ["Spanish (Native)", "English (B1 Intermediate)"],
      dropdownTitle: "Certifications & Learning",
      certsTitle: "Highlighted Certifications",
      learningTitle: "Currently Learning",
      certifications: [
        { name: "Introduction to AI Development (BIG school)", date: "March 2026" },
        { name: "Google AI Essentials (Google)", date: "June 2025" },
        { name: "Discovering Entrepreneurship (Cisco)", date: "February 2025" },
        { name: "Introduction to Cybersecurity (Cisco)", date: "December 2024" },
        { name: "Partner: PCAP - Programming Essentials in Python (Cisco)", date: "March 2024" },
        { name: "Introduction to IoT (Cisco)", date: "November 2023" },
        { name: "IoT Fundamentals: Big Data & Analytics (Cisco)", date: "April 2023" },
        { name: "IT Essentials: PC Hardware & Software (Cisco)", date: "December 2022" },
        { name: "Get Connected (Cisco)", date: "October 2022" }
      ],
      learning: "Vite, React, Claude Code, Antigravity, Artificial Intelligence, AI Agents, and constantly taking courses."
    },
    projects: {
      title: "My Projects",
      privateRepo: "Private Repository",
      viewCode: "View on GitHub",
      items: [
        {
          title: "HARSI Restaurant — Mobile App",
          date: "January 2026 – April 2026",
          description: "Developed the mobile Front-End to streamline order registration and management. Implemented over 21 responsive screens focused on UX/UI, performance, and intuitive navigation. Contributed to technical documentation and user manuals.",
          tech: ["Flutter", "Dart", "Material Design", "UX/UI", "Responsive Design"],
          github: null,
          isPrivate: true,
          image: "/harsi.jpg"
        },
        {
          title: "Gugar — Logistics & Routing (Collaborative Project)",
          date: "September 2025 – December 2025",
          description: "Developed a responsive web interface for managing and visualizing delivery routes, enabling operational staff to review paths and optimize decision-making. Focused on visual clarity and accessibility.",
          tech: ["Flutter", "Dart", "Material Design", "UX/UI", "Responsive Design"],
          github: "https://github.com/NoemiArango/GugarFront",
          isPrivate: false,
          image: "/gugar.jpg"
        },
        {
          title: "SMS Notification System — CFE",
          date: "May 2024 – August 2024",
          description: "Designed and developed a responsive Front-End module for a corporate SMS notification system. The interface streamlined internal message management, prioritizing usability and strict institutional security standards.",
          tech: ["Laravel", "JavaScript", "Bootstrap", "HTML5", "CSS3"],
          github: null,
          isPrivate: true,
          image: "/cfe.jpg"
        }
      ]
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "EXPERTO CONSULTORÍA EMPRESARIAL",
          role: "Mobile Front-End Developer (Intern)",
          date: "January 2026 – April 2026",
          description: "Developed the HARSI Restaurant mobile application. Responsible for creating responsive user interfaces and integrating UX/UI principles using cross-platform mobile technologies.",
          tech: ["Flutter", "Dart", "Figma", "UI/UX"]
        },
        {
          company: "Comisión Federal de Electricidad (CFE)",
          role: "Web Front-End Developer (Intern)",
          date: "May 2024 – August 2024",
          description: "Designed and developed the Front-End module for a corporate SMS notification system. Ensured accessibility, responsive design, and strict compliance with institutional security standards.",
          tech: ["Laravel", "JavaScript", "Bootstrap", "HTML5/CSS3"]
        }
      ]
    },
    education: {
      title: "Education",
      items: [
        {
          institution: "Universidad Tecnológica de los Valles Centrales de Oaxaca (UTVCO)",
          degree: "B.S. in Software Development and Management Engineering",
          date: "September 2024 – April 2026"
        },
        {
          institution: "Universidad Tecnológica de los Valles Centrales de Oaxaca (UTVCO)",
          degree: "Associate Degree in IT (Cross-Platform Software Development)",
          date: "September 2022 – August 2024"
        }
      ]
    },
    contact: {
      title: "Let's Talk",
      description: "Have a project, a job opportunity, or a collaboration in mind? I'm always open to connecting and discussing how I can contribute to your team.",
      emailButton: "Send email",
      madeWith: "Designed & built with"
    }
  }
};