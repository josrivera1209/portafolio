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
      button: "Ver mis proyectos"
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
          tech: ["Flutter", "Dart", "Material Design", "UX/UI"],
          github: null, // null indica que es privado
          isPrivate: true,
          image: "/harsi.jpg" // Ruta de la imagen del proyecto
        },
        {
          title: "Gugar — Logística y Rutas (Proyecto colaborativo)",
          date: "Septiembre 2025 – Diciembre 2025",
          description: "Desarrollé una interfaz web responsiva para la gestión y visualización de rutas de reparto, permitiendo al personal operativo consultar recorridos y optimizar la toma de decisiones. Proyecto centrado en claridad visual y accesibilidad.",
          tech: ["Flutter", "Dart", "Material Design", "Responsive Design"],
          github: "https://github.com/NoemiArango/GugarFront",
          isPrivate: false,
          image: "/gugar.jpg" // Ruta de la imagen del proyecto
        },
        {
          title: "Sistema de Notificaciones SMS — CFE",
          date: "Mayo 2024 – Agosto 2024",
          description: "Diseñé y desarrollé un módulo Front-End responsivo para un sistema corporativo de envío de notificaciones. La interfaz facilitó la gestión de mensajes internos, priorizando la usabilidad y cumpliendo estrictos estándares de seguridad institucionales.",
          tech: ["Angular", "TypeScript", "Bootstrap", "HTML5"],
          github: null,
          isPrivate: true,
          image: "/cfe.jpg" // Ruta de la imagen del proyecto
        }
      ]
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
      button: "View my projects"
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
          tech: ["Flutter", "Dart", "Material Design", "UX/UI"],
          github: null,
          isPrivate: true,
          image: "/harsi.jpg" // Ruta de la imagen del proyecto
        },
        {
          title: "Gugar — Logistics & Routing (Collaborative Project)",
          date: "September 2025 – December 2025",
          description: "Developed a responsive web interface for managing and visualizing delivery routes, enabling operational staff to review paths and optimize decision-making. Focused on visual clarity and accessibility.",
          tech: ["Flutter", "Dart", "Material Design", "Responsive Design"],
          github: "https://github.com/NoemiArango/GugarFront",
          isPrivate: false,
          image: "/gugar.jpg" // Ruta de la imagen del proyecto
        },
        {
          title: "SMS Notification System — CFE",
          date: "May 2024 – August 2024",
          description: "Designed and developed a responsive Front-End module for a corporate SMS notification system. The interface streamlined internal message management, prioritizing usability and strict institutional security standards.",
          tech: ["Angular", "TypeScript", "Bootstrap", "HTML5"],
          github: null,
          isPrivate: true,
          image: "/cfe.jpg" // Ruta de la imagen del proyecto
        }
      ]
    }
  }
};