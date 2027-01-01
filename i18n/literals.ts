import { hasLocale } from "next-intl";
import { routing, type AppLocale } from "./routing";

export type { AppLocale } from "./routing";

export const literals = {
  es: {
    seo: {
      title: "Albert Castiñeira | Software Engineer · Pagos",
      siteName: "Portfolio de Albert Castiñeira",
      role: "Software Engineer",
      expertise: ["Pagos", "Modernización de aplicaciones", "React", "TypeScript", "Java", "IA aplicada al desarrollo de software"],
      openGraphLocale: "es_ES",
      imageAlt: "Vista previa del portfolio de Albert Castiñeira",
      previewLabel: "Portfolio profesional",
      previewTitle: "Pagos y modernización de aplicaciones",
    },
    header: {
      brand: "ALBERT_DEV",
      aboutMe: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    languageSwitcher: {
      ariaLabel: "Cambiar idioma",
    },
    hero: {
      title: "Albert Castiñeira",
      positioning: "Software Engineer · Pagos y modernización de aplicaciones",
      description:
        "Desarrollo aplicaciones web con React, TypeScript y Java. He trabajado en el frontend de transferencias bancarias internacionales y en la migración de una interfaz de facturación electrónica.",
      seoDescription:
        "Software Engineer en Barcelona. Trabajo en pagos y modernización con React, TypeScript y Java, y uso IA a diario en mi trabajo en Sopra Steria.",
      experience: {
        since: "Trabajando en el sector desde 2021",
        year: "+1 año trabajando en el sector",
        years: "+{years} años trabajando en el sector",
      },
      imageAlt: "Foto de perfil de Albert Castiñeira",
      experienceButton: "Ver experiencia",
      contactButton: "Contactar",
      contactSubject: "Contacto desde el portfolio",
      socialNewTab: "Se abre en una pestaña nueva",
      contactEmail: "albertcastiaran@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/albert-casti%C3%B1eira-aranda/",
      githubUrl: "https://github.com/albertcastineira",
      decoTopRight: ["PORTFOLIO VERSION 1.0", "CURRENT STATUS: DEPLOYED"],
    },
    aboutMeSection: {
      sectionLabel: "SECCION 01",
      title: "SOBRE_MI",
      description:
        "Soy desarrollador Full Stack con una base sólida en frontend y backend, enfocado en crear productos web escalables, claros y mantenibles. Me interesan el diseño de interfaces, el rendimiento en producción y las arquitecturas que permiten evolucionar sin perder calidad técnica. Aplico la IA a diario y exploro nuevas formas de mejorar mi flujo de desarrollo.",
      blocks: [
        {
          id: "skills",
          title: "SKILLS",
          items: [
            "Código limpio",
            "Desarrollo UI",
            "APIs REST",
            "Testing",
            "IA aplicada al desarrollo",
            "AI harness",
            "Mejora continua",
            "Rendimiento",
            "Responsive Design",
            "Metodologías ágiles",
            "Resolución de problemas",
            "Pensamiento crítico",
          ],
        },
        {
          id: "languages",
          title: "LENGUAJES_DE_PROGRAMACION",
          items: [
            "JavaScript",
            "TypeScript",
            "Ruby",
            "SQL",
            "HTML",
            "CSS",
            "Python",
            "Java",
          ],
        },
        {
          id: "frameworks",
          title: "FRAMEWORKS",
          items: [
            "React",
            "Next.js",
            "Ruby on Rails",
            "Tailwind CSS",
            "Material UI",
            "Bootstrap",
            "Vite",
            "ShadCN",
            "Spring Boot",
          ],
        },
        {
          id: "tools",
          title: "HERRAMIENTAS_&_IDE",
          items: [
            "VS Code",
            "GitHub Copilot",
            "Claude",
            "Codex",
            "Git",
            "GitHub",
            "Postman",
            "Figma",
            "Jira",
            "Rally",
            "Confluence",
            "Slack",
            "Microsoft Teams",
          ],
        },
      ],
    },
    experience: {
      sectionLabel: "SECCION 02",
      title: "EXPERIENCIA_LABORAL",
      currentJobLabel: "TRABAJO_ACTUAL",
      details: {
        open: "Ver detalles",
        close: "Cerrar",
        content: "Detalles del puesto",
        context: "Contexto del proyecto",
        contributions: "Mi aportación",
        technologies: "Tecnologías",
      },
      jobs: [
        {
          period: "Mayo 2024 - Actualidad",
          role: "Desarrollador de Software",
          company: "SopraSteria",
          description:
            "Desarrollo de una aplicación desde cero para transferencias bancarias internacionales, construida sobre tecnologías modernas y adaptada a requisitos específicos del cliente. Integración con un sistema bancario basado en APIs existentes, gestionando la comunicación y consumo de servicios financieros desde el frontend. Participación clave en el desarrollo y mantenimiento del core bancario del frontend, implementando la lógica crítica de pagos y transferencias, garantizando robustez, coherencia funcional y fiabilidad en operaciones de alta criticidad. Adopción temprana de la inteligencia artificial (IA), que aplico a diario para mejorar mi flujo de desarrollo.",
          details: {
            context:
              "El proyecto consistía en crear desde cero una aplicación web para iniciar transferencias bancarias internacionales. El sistema bancario ya ofrecía los servicios de la operación. Mi aportación se centró en construir la interfaz que los conecta con un proceso en el que los datos y la documentación pueden variar según el tipo de transferencia.",
            contributions: [
              "Implementé un recorrido guiado para dar de alta una transferencia. La interfaz distribuye la información que se solicita entre varios pasos para que el usuario sepa qué debe aportar en cada etapa.",
              "Integré las APIs bancarias existentes en el frontend para que la interfaz pudiera usar los servicios que intervienen durante el alta de una transferencia.",
              "Trabajé en la validación de cuentas para transferencias internacionales. Las comprobaciones de los datos bancarios formaban parte del recorrido de alta.",
              "Contribuí a adaptar la documentación del flujo al tipo de operación. La información que se muestra puede cambiar en función de la transferencia que se está preparando.",
              "También desarrollé y mantuve aplicaciones bancarias de página única con React. Escribí pruebas unitarias y de integración para comprobar tanto comportamientos individuales como el funcionamiento conjunto de distintas partes.",
              "Los cambios se validaban mediante pruebas y pipelines de integración continua (CI). Una vez superadas las comprobaciones, se desplegaban primero en entornos de preproducción y, posteriormente, en producción.",
              "Fui pionero en incorporar la IA a mi trabajo de desarrollo en Sopra Steria. Hoy la uso a diario y sigo explorando nuevas formas de aplicarla para mejorar cómo trabajo.",
            ],
            technologies: [
              "React",
              "APIs bancarias",
              "Jest",
              "React Testing Library",
            ],
          },
        },
        {
          period: "Enero 2023 - Marzo 2023",
          role: "Desarrollador de Software",
          company: "b2brouter",
          description:
            "Desarrollo de backend y frontend para una plataforma de gestión de facturación electrónica, cumpliendo con estándares de certificación y normativas regulatorias aplicables. Participación en el diseño e implementación de funcionalidades para la generación, validación y gestión de facturas electrónicas en entornos empresariales. Responsabilidad en la migración completa de la interfaz de usuario desde un frontend legacy hacia una nueva arquitectura, mejorando la mantenibilidad del sistema y la experiencia de usuario.",
          details: {
            context:
              "La plataforma permitía a las empresas generar, validar y gestionar facturas electrónicas y debía cumplir requisitos de certificación. Mi trabajo abarcó la renovación de la interfaz desde la que se realizan estas tareas y el desarrollo de funcionalidades de facturación tanto en el frontend como en el backend.",
            contributions: [
              "Participé en el diseño y el desarrollo de funcionalidades para generar, validar y gestionar facturas. Esto me permitió trabajar en distintas etapas del proceso, desde la creación de la factura hasta su gestión en la plataforma.",
              "Trabajé en la migración de la interfaz existente. El objetivo era trasladar la operativa de facturación a una arquitectura de frontend más fácil de mantener y evolucionar.",
              "Implementé funcionalidades de certificados digitales para las facturas. El trabajo incluía escribir pruebas para comprobar el comportamiento de esas funcionalidades.",
              "También hice pruebas y validaciones de facturas en el backend. Esta parte complementaba el trabajo visible en la interfaz con comprobaciones sobre los datos que procesaba la plataforma.",
            ],
            technologies: ["Ruby on Rails", "Tailwind CSS", "PostgreSQL"],
          },
        },
        {
          period: "Mayo 2021 - Diciembre 2022",
          role: "Desarrollador de Software",
          company: "Databot Technologies",
          description:
            "Desarrollo de landings personalizadas adaptadas a diferentes tipos de clientes y sectores, garantizando una experiencia de usuario alineada con las necesidades específicas de cada negocio. Participación en el desarrollo y mantenimiento del producto core de la empresa, una aplicación orientada a la gestión, indexación y organización de ficheros en entornos empresariales, optimizando el acceso a la información y mejorando los flujos de trabajo internos.",
          details: {
            context:
              "Combiné el desarrollo de un producto de gestión documental para empresas con proyectos web a medida. En el producto principal, el objetivo era organizar ficheros y facilitar su consulta. En los proyectos a medida, el punto de partida eran las necesidades de cada cliente.",
            contributions: [
              "Participé en el desarrollo y el mantenimiento de la aplicación de gestión documental. Trabajé en un producto que reunía la organización de ficheros, su indexación y la consulta de la información.",
              "Configuré un motor de búsqueda para facilitar que el contenido indexado se pudiera localizar y consultar desde la aplicación.",
              "Desarrollé plataformas de gestión a medida para distintos clientes. Las funcionalidades se adaptaban a lo que cada cliente necesitaba organizar y consultar.",
              "Implementé páginas de aterrizaje para clientes internacionales. Traducía los diseños de cada proyecto en páginas web funcionales, con una presentación ajustada a las necesidades de cada cliente.",
              "El proceso de entrega incluía pruebas y pipelines de integración continua (CI) para validar los cambios. Los despliegues se realizaban primero en entornos de preproducción y, posteriormente, en producción.",
            ],
            technologies: [
              "Ruby on Rails",
              "React",
              "JavaScript",
              "Bootstrap",
              "Tailwind CSS",
              "MySQL",
              "Apache Solr",
            ],
          },
        },
      ],
    },
    projects: {
      sectionLabel: "SECCION 03",
      title: "PROYECTOS",
      structuredDataTitle: "Proyectos de Albert Castiñeira",
      description:
        "Una selección de productos y experimentos que he diseñado y desarrollado, desde aplicaciones completas hasta pruebas enfocadas en tecnología, UX y rendimiento.",
      featuredLabel: "PROYECTO_DESTACADO",
      liveLabel: "VER_PROYECTO",
      sourceLabel: "VER_CODIGO",
      workInProgressLabel: "WORK_IN_PROGRESS",
      comingSoonTitle: "Próximamente",
      comingSoonDescription: "Nuevo proyecto en desarrollo.",
      items: [
        {
          title: "AI-CORE",
          description:
            "Con AI-CORE puedo reutilizar mis agentes y flujos de trabajo en distintos proyectos y asistentes de IA. Incluye por defecto agentes y skills que ayudan a la IA a dar resultados más completos y precisos. En una revisión de código, por ejemplo, aplican primero las reglas del repositorio y añaden comprobaciones que esas reglas no cubren.",
          technologies: [
            "Python",
            "Markdown",
            "PowerShell",
            "AI",
            "AI HARNESS",
            "CODEX",
            "CLAUDE",
            "COPILOT",
          ],
          liveUrl: "https://ai-core-project.github.io/AI-CORE/",
          githubUrl: "https://github.com/AI-CORE-PROJECT/AI-CORE",
        },
        {
          title: "AI-CORE for VS Code",
          description:
            "Centraliza tus chats de Codex, Claude Code y GitHub Copilot CLI en un solo panel de VS Code. Elige el modelo, retoma conversaciones o continúa la tarea con otro proveedor a partir de un resumen del chat. Escribe / para acceder a los agentes y skills de AI-CORE.",
          technologies: ["JavaScript", "VS Code API", "Node.js"],
          githubUrl: "https://github.com/AI-CORE-PROJECT/ai-core-vscode",
        },
        {
          title: "Albert Casti Portfolio",
          description:
            "Este portfolio personal ha sido diseñado y programado por mí desde 0, definiendo arquitectura, UI, experiencia responsive y sistema de internacionalización completo.",
          technologies: ["Next.js", "TypeScript", "TailwindCSS", "Figma"],
          githubUrl:
            "https://github.com/albertcastineira/albert-casti-portfolio",
        },
        {
          title: "BrowserHub",
          description:
            "Una versión moderna y más estable de BrowserHub. Permite crear, editar y eliminar categorías y sitios desde un panel, además de incluir una amplia personalización visual.",
          technologies: ["ReactJS", "MaterialUI", "Figma"],
          liveUrl: "https://browserhub.vercel.app/",
        },
        {
          title: "ANT Storage",
          description:
            "Aplicación de gestión de inventario para almacenes, enfocada en accesibilidad y velocidad. Fue desarrollada en 4 semanas por un equipo de 3 personas, cubriendo frontend y backend.",
          technologies: [
            "Java",
            "SpringBoot",
            "ReactJS",
            "TailwindCSS",
            "Figma",
            "MySQL",
          ],
          githubUrl: "https://github.com/ANT-Storage/react-ant-storage/",
        },
        {
          title: "Vue Reading List",
          description:
            "Un proyecto pequeño para aprender las bases de Vue y el uso de local storage. Es una lista de lectura responsive con filtros de búsqueda.",
          technologies: ["VueJs", "TailwindCSS"],
          liveUrl: "https://vue-reading-list.vercel.app/",
        },
        {
          title: "BrowserHub Beta",
          description:
            "Una primera versión centrada en resolver el problema de acumular demasiados marcadores en el navegador y perder tiempo buscándolos.",
          technologies: ["ReactJS", "TailwindCSS", "Figma"],
          liveUrl: "https://albertcastineira.github.io/react-browserhub/",
        },
        {
          title: "Lunaris Live Demo",
          description:
            "Demo en vivo del proyecto Lunaris, enfocada en una experiencia moderna, visual y fluida en navegación y presentación.",
          technologies: ["ReactJS", "TailwindCSS", "Figma"],
          liveUrl: "https://lunaris-live-demo.vercel.app/",
        },
      ],
    },
    footer: {
      copyright: "© {year} Albert Castiñeira. All rights reserved",
      linkedinUrl: "https://www.linkedin.com/in/albert-casti%C3%B1eira-aranda/",
      githubUrl: "https://github.com/albertcastineira",
      linkedinAriaLabel: "LinkedIn",
      githubAriaLabel: "GitHub",
    },
    notFound: {
      code: "ERROR 404",
      title: "Esta página no existe",
      description:
        "Puede que la URL esté mal escrita o que el contenido se haya movido. Puedes volver al inicio para seguir navegando por el portfolio.",
      goHome: "Ir al inicio",
      reportBrokenLink: "Reportar enlace roto",
      reportSubject: "Aviso de enlace roto",
    },
  },
  en: {
    seo: {
      title: "Albert Castiñeira | Software Engineer · Payments",
      siteName: "Albert Castiñeira’s Portfolio",
      role: "Software Engineer",
      expertise: ["Payments", "Application modernization", "React", "TypeScript", "Java", "AI-assisted software development"],
      openGraphLocale: "en_US",
      imageAlt: "Albert Castiñeira’s portfolio preview",
      previewLabel: "Professional portfolio",
      previewTitle: "Payments and application modernization",
    },
    header: {
      brand: "ALBERT_DEV",
      aboutMe: "About me",
      experience: "Experience",
      projects: "Projects",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    languageSwitcher: {
      ariaLabel: "Change language",
    },
    hero: {
      title: "Albert Castiñeira",
      positioning: "Software Engineer · Payments and application modernization",
      description:
        "I build web applications with React, TypeScript, and Java. I've worked on the frontend for international bank transfers and helped migrate an e-invoicing interface.",
      seoDescription:
        "Barcelona-based software engineer focused on payments and application modernization with React, TypeScript, and Java. I use AI daily at Sopra Steria.",
      experience: {
        since: "Working in the industry since 2021",
        year: "1+ year in the industry",
        years: "{years}+ years in the industry",
      },
      imageAlt: "Profile photo of Albert Castiñeira",
      experienceButton: "View experience",
      contactButton: "Contact me",
      contactSubject: "Portfolio contact",
      socialNewTab: "Opens in a new tab",
      contactEmail: "albertcastiaran@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/albert-casti%C3%B1eira-aranda/",
      githubUrl: "https://github.com/albertcastineira",
      decoTopRight: ["PORTFOLIO VERSION 1.0", "CURRENT STATUS: DEPLOYED"],
    },
    aboutMeSection: {
      sectionLabel: "SECTION 01",
      title: "ABOUT_ME",
      description:
        "I am a Full Stack developer with a solid frontend and backend background, focused on building scalable, clean and maintainable web products. I am especially interested in crafting polished interfaces, real production performance and architectures that allow fast iteration without losing technical quality. I use AI daily and keep looking for ways to improve my development workflow.",
      blocks: [
        {
          id: "skills",
          title: "SKILLS",
          items: [
            "Clean Code",
            "UI Development",
            "REST APIs",
            "Testing",
            "AI-assisted development",
            "AI harness",
            "Continuous improvement",
            "Performance",
            "Responsive Design",
            "Agile Methodologies",
            "Problem Solving",
            "Critical Thinking",
          ],
        },
        {
          id: "languages",
          title: "PROGRAMMING_LANGUAGES",
          items: [
            "JavaScript",
            "TypeScript",
            "Ruby",
            "SQL",
            "HTML",
            "CSS",
            "Python",
            "Java",
          ],
        },
        {
          id: "frameworks",
          title: "FRAMEWORKS",
          items: [
            "React",
            "Next.js",
            "Ruby on Rails",
            "Tailwind CSS",
            "Material UI",
            "Bootstrap",
            "Vite",
            "ShadCN",
            "Spring Boot",
          ],
        },
        {
          id: "tools",
          title: "TOOLS_&_IDE",
          items: [
            "VS Code",
            "GitHub Copilot",
            "Claude",
            "Codex",
            "Git",
            "GitHub",
            "Postman",
            "Figma",
            "Jira",
            "Rally",
            "Confluence",
            "Slack",
            "Microsoft Teams",
          ],
        },
      ],
    },
    experience: {
      sectionLabel: "SECTION 02",
      title: "WORKING_EXPERIENCE",
      currentJobLabel: "CURRENT_JOB",
      details: {
        open: "View details",
        close: "Close",
        content: "Job details",
        context: "Project context",
        contributions: "My contributions",
        technologies: "Technologies",
      },
      jobs: [
        {
          period: "May 2024 - Present",
          role: "Software Developer",
          company: "SopraSteria",
          description:
            "Development of an application from scratch for international bank transfers, built on modern technologies and tailored to specific client requirements. Integration with an existing API-based banking system, managing communication and consumption of financial services from the frontend. Key participation in the development and maintenance of the banking frontend core, implementing critical payment and transfer logic, ensuring robustness, functional consistency and reliability in high-criticality operations. I adopted artificial intelligence (AI) early and use it daily to improve my development workflow.",
          details: {
            context:
              "The project involved building a web application from scratch for initiating international bank transfers. The banking services were already in place. My work focused on building the interface that connects those services to a process where the information and documentation can vary by transfer type.",
            contributions: [
              "I built a guided flow for setting up transfers. The interface asks for information in stages so users can see what they need to provide at each step.",
              "I integrated the existing banking APIs into the frontend so the interface could use the services involved in setting up a transfer.",
              "I worked on international bank account validation. Checking the account details was part of setting up the transfer.",
              "I helped adapt the documentation to the transaction type. The information shown during setup can change depending on the transfer the user is preparing.",
              "I also built and maintained single-page banking applications with React. I wrote unit and integration tests to check individual behavior and how different parts worked together.",
              "Changes went through testing and continuous integration (CI) pipelines. Once the checks passed, they were deployed to pre-production environments before being released to production.",
              "I was an early adopter of AI in my software development work at Sopra Steria. I use it daily and keep exploring new ways to apply it and improve how I work.",
            ],
            technologies: [
              "React",
              "Banking APIs",
              "Jest",
              "React Testing Library",
            ],
          },
        },
        {
          period: "January 2023 - March 2023",
          role: "Software Developer",
          company: "b2brouter",
          description:
            "Backend and frontend development for an electronic invoicing management platform, complying with certification standards and applicable regulatory requirements. Participation in the design and implementation of features for the generation, validation and management of electronic invoices in enterprise environments. Responsible for the full migration of the user interface from a legacy frontend to a new architecture, improving system maintainability and user experience.",
          details: {
            context:
              "The platform let businesses generate, validate, and manage electronic invoices while meeting certification requirements. I worked on modernizing the interface people used for those tasks and building invoicing features across the frontend and backend.",
            contributions: [
              "I helped design and build features for generating, validating, and managing invoices. That gave me experience with several stages of the invoicing process, from creation through to management in the platform.",
              "I worked on migrating the existing interface. The aim was to move the invoicing workflows to a frontend architecture that would be easier to maintain and extend.",
              "I implemented digital certificate features for invoices. That work included writing tests to check how those features behaved.",
              "I also tested and validated invoices on the backend. This complemented the interface work by checking the invoice data the platform processed.",
            ],
            technologies: ["Ruby on Rails", "Tailwind CSS", "PostgreSQL"],
          },
        },
        {
          period: "May 2021 - December 2022",
          role: "Software Developer",
          company: "Databot Technologies",
          description:
            "Development of custom landing pages tailored to different client types and sectors, ensuring a user experience aligned with each business's specific needs. Participation in the development and maintenance of the company's core product, an application focused on file management, indexing and organization in enterprise environments, optimizing information access and improving internal workflows.",
          details: {
            context:
              "I worked on both a document management product for businesses and custom web projects. The core product helped teams organize and find files. The custom projects started with the needs of each client.",
            contributions: [
              "I helped develop and maintain the document management application. I worked on a product that brought file organization, indexing, and access together.",
              "I configured a search engine to help users find and access indexed content through the application.",
              "I built custom management platforms for different clients. Their features were shaped by the information each client needed to organize and access.",
              "I built landing pages for international clients. I turned project designs into working web pages, adapting the presentation to each client's needs.",
              "The delivery process used tests and continuous integration (CI) pipelines to validate changes. Deployments went to pre-production environments first, then to production.",
            ],
            technologies: [
              "Ruby on Rails",
              "React",
              "JavaScript",
              "Bootstrap",
              "Tailwind CSS",
              "MySQL",
              "Apache Solr",
            ],
          },
        },
      ],
    },
    projects: {
      sectionLabel: "SECTION 03",
      title: "PROJECTS",
      structuredDataTitle: "Albert Castiñeira’s Projects",
      description:
        "A selection of products and experiments I have designed and built, from complete applications to smaller explorations focused on technology, UX and performance.",
      featuredLabel: "FEATURED_PROJECT",
      liveLabel: "VIEW_PROJECT",
      sourceLabel: "VIEW_SOURCE",
      workInProgressLabel: "WORK_IN_PROGRESS",
      comingSoonTitle: "Coming Soon",
      comingSoonDescription: "New project in development.",
      items: [
        {
          title: "AI-CORE",
          description:
            "I built AI-CORE to reuse my agents and workflows across projects and AI assistants. Its built-in agents and skills help AI assistants deliver more thorough and accurate results. During a code review, for example, they apply the repository’s rules first, then run additional checks to cover any gaps.",
          technologies: [
            "Python",
            "Markdown",
            "PowerShell",
            "AI",
            "AI HARNESS",
            "CODEX",
            "CLAUDE",
            "COPILOT",
          ],
          liveUrl: "https://ai-core-project.github.io/AI-CORE/",
          githubUrl: "https://github.com/AI-CORE-PROJECT/AI-CORE",
        },
        {
          title: "AI-CORE for VS Code",
          description:
            "Manage your Codex, Claude Code and GitHub Copilot CLI chats in one VS Code panel. Choose a model, resume a conversation or use a chat summary to continue the task with another provider. Type / to access AI-CORE agents and skills.",
          technologies: ["JavaScript", "VS Code API", "Node.js"],
          githubUrl: "https://github.com/AI-CORE-PROJECT/ai-core-vscode",
        },
        {
          title: "Albert Casti Portfolio",
          description:
            "This personal portfolio was designed and developed by me from scratch, defining architecture, UI, responsive experience and a complete internationalization system.",
          technologies: ["Next.js", "TypeScript", "TailwindCSS", "Figma"],
          githubUrl:
            "https://github.com/albertcastineira/albert-casti-portfolio",
        },
        {
          title: "BrowserHub",
          description:
            "A new modern and more stable version of BrowserHub. It lets you create, edit and remove categories and websites from the panel, while also including broad theme customization.",
          technologies: ["ReactJS", "MaterialUI", "Figma"],
          liveUrl: "https://browserhub.vercel.app/",
        },
        {
          title: "ANT Storage",
          description:
            "An inventory management application designed for warehouses in any business, with a focus on accessibility and speed. It was developed in 4 weeks by a 3-member group, covering both frontend and backend.",
          technologies: [
            "Java",
            "SpringBoot",
            "ReactJS",
            "TailwindCSS",
            "Figma",
            "MySQL",
          ],
          githubUrl: "https://github.com/ANT-Storage/react-ant-storage/",
        },
        {
          title: "Vue Reading List",
          description:
            "A small project to learn the basics of Vue and the use of local storage. It is a responsive reading list with search filters.",
          technologies: ["VueJs", "TailwindCSS"],
          liveUrl: "https://vue-reading-list.vercel.app/",
        },
        {
          title: "BrowserHub Beta",
          description:
            "An early version focused on solving the problem of having too many browser bookmarks and wasting time searching through them.",
          technologies: ["ReactJS", "TailwindCSS", "Figma"],
          liveUrl: "https://albertcastineira.github.io/react-browserhub/",
        },
        {
          title: "Lunaris Live Demo",
          description:
            "Live demo of the Lunaris project, focused on a modern visual experience and smooth navigation and presentation.",
          technologies: ["ReactJS", "TailwindCSS", "Figma"],
          liveUrl: "https://lunaris-live-demo.vercel.app/",
        },
      ],
    },
    footer: {
      copyright: "© {year} Albert Castiñeira. All rights reserved",
      linkedinUrl: "https://www.linkedin.com/in/albert-casti%C3%B1eira-aranda/",
      githubUrl: "https://github.com/albertcastineira",
      linkedinAriaLabel: "LinkedIn",
      githubAriaLabel: "GitHub",
    },
    notFound: {
      code: "ERROR 404",
      title: "This page does not exist",
      description:
        "The URL may be misspelled or the content may have moved. You can return to the homepage and continue browsing the portfolio.",
      goHome: "Go home",
      reportBrokenLink: "Report broken link",
      reportSubject: "Broken link report",
    },
  },
  ca: {
    seo: {
      title: "Albert Castiñeira | Enginyer de programari · Pagaments",
      siteName: "Portafolis d’Albert Castiñeira",
      role: "Enginyer de Software",
      expertise: [
        "Pagaments",
        "Modernització d’aplicacions",
        "React",
        "TypeScript",
        "Java",
        "IA aplicada al desenvolupament de programari",
      ],
      openGraphLocale: "ca_ES",
      imageAlt: "Vista prèvia del portafolis d’Albert Castiñeira",
      previewLabel: "Portafolis professional",
      previewTitle: "Pagaments i modernització d’aplicacions",
    },
    header: {
      brand: "ALBERT_DEV",
      aboutMe: "Sobre mi",
      experience: "Experiència",
      projects: "Projectes",
      openMenu: "Obre el menú",
      closeMenu: "Tanca el menú",
    },
    languageSwitcher: {
      ariaLabel: "Canvia d’idioma",
    },
    hero: {
      title: "Albert Castiñeira",
      positioning:
        "Enginyer de Software · Pagaments i modernització d’aplicacions",
      description:
        "Desenvolupo aplicacions web amb React, TypeScript i Java. He treballat en la interfície web per fer transferències bancàries internacionals i en la migració d’una interfície de facturació electrònica.",
      seoDescription:
        "Enginyer de programari a Barcelona. Treballo en pagaments i modernització amb React, TypeScript i Java, i faig servir la IA cada dia a Sopra Steria.",
      experience: {
        since: "Treballant al sector des del 2021",
        year: "+1 any treballant al sector",
        years: "+{years} anys treballant al sector",
      },
      imageAlt: "Retrat d’Albert Castiñeira",
      experienceButton: "Veure l’experiència",
      contactButton: "Contacta",
      contactSubject: "Contacte des del portafolis",
      socialNewTab: "S’obre en una pestanya nova",
      contactEmail: "albertcastiaran@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/albert-casti%C3%B1eira-aranda/",
      githubUrl: "https://github.com/albertcastineira",
      decoTopRight: ["PORTAFOLIS · VERSIÓ 1.0", "ESTAT: PUBLICAT"],
    },
    aboutMeSection: {
      sectionLabel: "SECCIÓ 01",
      title: "SOBRE_MI",
      description:
        "Soc desenvolupador full stack i tinc experiència tant en frontend com en backend. M’agrada crear productes web fàcils de mantenir i preparats per créixer. Dono importància al disseny de les interfícies, al rendiment en producció i a les arquitectures que permeten introduir canvis amb agilitat i mantenir la qualitat tècnica. Faig servir la IA cada dia i exploro noves maneres de millorar el meu procés de desenvolupament.",
      blocks: [
        {
          id: "skills",
          title: "HABILITATS",
          items: [
            "Codi net",
            "Desenvolupament d’interfícies",
            "API REST",
            "Proves de programari",
            "IA aplicada al desenvolupament",
            "AI harness",
            "Millora contínua",
            "Rendiment",
            "Disseny web responsiu",
            "Metodologies àgils",
            "Resolució de problemes",
            "Pensament crític",
          ],
        },
        {
          id: "languages",
          title: "LLENGUATGES DE PROGRAMACIÓ",
          items: [
            "JavaScript",
            "TypeScript",
            "Ruby",
            "SQL",
            "HTML",
            "CSS",
            "Python",
            "Java",
          ],
        },
        {
          id: "frameworks",
          title: "BIBLIOTEQUES I MARCS DE TREBALL",
          items: [
            "React",
            "Next.js",
            "Ruby on Rails",
            "Tailwind CSS",
            "Material UI",
            "Bootstrap",
            "Vite",
            "ShadCN",
            "Spring Boot",
          ],
        },
        {
          id: "tools",
          title: "EINES I IDE",
          items: [
            "VS Code",
            "GitHub Copilot",
            "Claude",
            "Codex",
            "Git",
            "GitHub",
            "Postman",
            "Figma",
            "Jira",
            "Rally",
            "Confluence",
            "Slack",
            "Microsoft Teams",
          ],
        },
      ],
    },
    experience: {
      sectionLabel: "SECCIÓ 02",
      title: "EXPERIÈNCIA_LABORAL",
      currentJobLabel: "FEINA ACTUAL",
      details: {
        open: "Veure els detalls",
        close: "Tanca",
        content: "Detalls del lloc de treball",
        context: "Context del projecte",
        contributions: "La meva aportació",
        technologies: "Tecnologies",
      },
      jobs: [
        {
          period: "Des del maig del 2024",
          role: "Desenvolupador de programari",
          company: "SopraSteria",
          description:
            "Vaig contribuir a crear des de zero una aplicació de transferències bancàries internacionals adaptada als requisits del client. Vaig integrar la interfície amb les API del sistema bancari per accedir als serveis financers. També vaig treballar en el desenvolupament i el manteniment del frontend bancari, on vaig implementar part de la lògica de pagaments i transferències. Vaig incorporar aviat la intel·ligència artificial (IA) a la meva feina i la faig servir cada dia per millorar el procés de desenvolupament.",
          details: {
            context:
              "El projecte consistia a crear des de zero una aplicació web per iniciar transferències bancàries internacionals. El sistema bancari ja disposava dels serveis necessaris. Em vaig centrar a crear la interfície que connecta aquests serveis amb un procés en què les dades i la documentació poden variar segons el tipus de transferència.",
            contributions: [
              "Vaig implementar un procés guiat per iniciar una transferència. La interfície demana la informació per etapes perquè l’usuari sàpiga què ha d’aportar en cada pas.",
              "Vaig integrar les API bancàries existents al frontend perquè la interfície pogués fer servir els serveis que intervenen en el procés.",
              "Vaig treballar en la validació de comptes per a transferències internacionals. La comprovació de les dades bancàries formava part del procés d’alta.",
              "Vaig contribuir a adaptar la documentació al tipus d’operació. La informació que es mostra pot canviar segons la transferència que està preparant l’usuari.",
              "També vaig desenvolupar i mantenir aplicacions bancàries d’una sola pàgina amb React. Vaig escriure proves unitàries i d’integració per comprovar tant comportaments individuals com el funcionament conjunt de diferents parts.",
              "Els canvis es validaven amb proves i pipelines d’integració contínua (CI). Un cop superades les comprovacions, es desplegaven primer en entorns de preproducció i, després, en producció.",
              "Vaig ser pioner en la incorporació de la IA a la meva feina diària de desenvolupament a Sopra Steria. Continuo explorant noves maneres d’aplicar-la per millorar com treballo.",
            ],
            technologies: [
              "React",
              "API bancàries",
              "Jest",
              "React Testing Library",
            ],
          },
        },
        {
          period: "Gener – març del 2023",
          role: "Desenvolupador de programari",
          company: "b2brouter",
          description:
            "Vaig treballar tant en el frontend com en el backend d’una plataforma de facturació electrònica que havia de complir la normativa i els requisits de certificació. Vaig participar en el disseny i la implementació de funcions per generar, validar i gestionar factures. També vaig treballar en la migració de la interfície a una nova arquitectura per facilitar-ne el manteniment i millorar l’experiència d’usuari.",
          details: {
            context:
              "La plataforma permetia a les empreses generar, validar i gestionar factures electròniques i havia de complir requisits de certificació. Vaig treballar tant en la renovació de la interfície des d’on es fan aquestes tasques com en el desenvolupament de funcions de facturació al frontend i al backend.",
            contributions: [
              "Vaig participar en el disseny i el desenvolupament de funcions per generar, validar i gestionar factures. Això em va permetre treballar en diferents etapes del procés, des de la creació de la factura fins a la seva gestió a la plataforma.",
              "Vaig treballar en la migració de la interfície existent. L’objectiu era traslladar els processos de facturació a una arquitectura de frontend més fàcil de mantenir i ampliar.",
              "Vaig implementar funcions relacionades amb els certificats digitals de les factures i vaig escriure proves per comprovar com funcionaven.",
              "També vaig fer proves i validacions de factures al backend. Aquesta feina complementava la de la interfície amb comprovacions de les dades que processava la plataforma.",
            ],
            technologies: ["Ruby on Rails", "Tailwind CSS", "PostgreSQL"],
          },
        },
        {
          period: "Maig del 2021 – desembre del 2022",
          role: "Desenvolupador de programari",
          company: "Databot Technologies",
          description:
            "Vaig crear pàgines d’aterratge a mida per a clients de diversos sectors. També vaig contribuir a desenvolupar i mantenir el producte principal de l’empresa, una aplicació que facilita la gestió, la indexació i la consulta de fitxers.",
          details: {
            context:
              "Vaig combinar el desenvolupament d’un producte de gestió documental per a empreses amb projectes web a mida. El producte principal servia per organitzar fitxers i facilitar-ne la consulta. Els projectes a mida partien de les necessitats de cada client.",
            contributions: [
              "Vaig participar en el desenvolupament i el manteniment de l’aplicació de gestió documental. El producte reunia l’organització de fitxers, la indexació i la consulta de la informació.",
              "Vaig configurar un motor de cerca perquè es pogués trobar i consultar el contingut indexat des de l’aplicació.",
              "Vaig desenvolupar plataformes de gestió a mida per a diferents clients. Les funcions s’adaptaven a la informació que cada client necessitava organitzar i consultar.",
              "Vaig implementar pàgines d’aterratge per a clients internacionals. Vaig convertir els dissenys de cada projecte en pàgines web funcionals i en vaig adaptar la presentació a les necessitats de cada client.",
              "El procés de lliurament incloïa proves i pipelines d’integració contínua (CI) per validar els canvis. Els desplegaments es feien primer en entorns de preproducció i, després, en producció.",
            ],
            technologies: [
              "Ruby on Rails",
              "React",
              "JavaScript",
              "Bootstrap",
              "Tailwind CSS",
              "MySQL",
              "Apache Solr",
            ],
          },
        },
      ],
    },
    projects: {
      sectionLabel: "SECCIÓ 03",
      title: "PROJECTES",
      structuredDataTitle: "Projectes d’Albert Castiñeira",
      description:
        "Una selecció de projectes que he dissenyat i desenvolupat. Hi trobaràs aplicacions completes i experiments amb tecnologies, interfícies i rendiment web.",
      featuredLabel: "PROJECTE DESTACAT",
      liveLabel: "VEURE EL PROJECTE",
      sourceLabel: "VEURE EL CODI",
      workInProgressLabel: "EN DESENVOLUPAMENT",
      comingSoonTitle: "Pròximament",
      comingSoonDescription: "Estic desenvolupant un projecte nou.",
      items: [
        {
          title: "AI-CORE",
          description:
            "Amb AI-CORE puc reutilitzar els meus agents i fluxos de treball en diferents projectes i assistents d’IA. Inclou per defecte agents i skills que ajuden la IA a oferir resultats més complets i precisos. En una revisió de codi, per exemple, apliquen primer les regles del repositori i afegeixen comprovacions que aquestes regles no cobreixen.",
          technologies: [
            "Python",
            "Markdown",
            "PowerShell",
            "AI",
            "AI HARNESS",
            "CODEX",
            "CLAUDE",
            "COPILOT",
          ],
          liveUrl: "https://ai-core-project.github.io/AI-CORE/",
          githubUrl: "https://github.com/AI-CORE-PROJECT/AI-CORE",
        },
        {
          title: "AI-CORE for VS Code",
          description:
            "Centralitza els teus xats de Codex, Claude Code i GitHub Copilot CLI en un sol panell de VS Code. Tria el model, reprèn converses o continua la tasca amb un altre proveïdor a partir d’un resum del xat. Escriu / per accedir als agents i les skills d’AI-CORE.",
          technologies: ["JavaScript", "VS Code API", "Node.js"],
          githubUrl: "https://github.com/AI-CORE-PROJECT/ai-core-vscode",
        },
        {
          title: "Albert Casti Portfolio",
          description:
            "He dissenyat i programat aquest portafolis personal des de zero. M’he encarregat de l’arquitectura, de la interfície, del disseny web responsiu i del sistema que permet oferir el web en diversos idiomes.",
          technologies: ["Next.js", "TypeScript", "TailwindCSS", "Figma"],
          githubUrl:
            "https://github.com/albertcastineira/albert-casti-portfolio",
        },
        {
          title: "BrowserHub",
          description:
            "Una versió més moderna i estable de BrowserHub. Des d’un tauler pots afegir, editar i eliminar categories i llocs web, i personalitzar l’aspecte de l’aplicació.",
          technologies: ["ReactJS", "MaterialUI", "Figma"],
          liveUrl: "https://browserhub.vercel.app/",
        },
        {
          title: "ANT Storage",
          description:
            "Aplicació per gestionar l’inventari de magatzems, pensada perquè sigui accessible i ràpida. Un equip de tres persones va desenvolupar el frontend i el backend en quatre setmanes.",
          technologies: [
            "Java",
            "SpringBoot",
            "ReactJS",
            "TailwindCSS",
            "Figma",
            "MySQL",
          ],
          githubUrl: "https://github.com/ANT-Storage/react-ant-storage/",
        },
        {
          title: "Vue Reading List",
          description:
            "Una llista de lectura amb filtres de cerca que s’adapta a diferents pantalles. La vaig fer per aprendre els fonaments de Vue i com desar dades localment al navegador.",
          technologies: ["VueJs", "TailwindCSS"],
          liveUrl: "https://vue-reading-list.vercel.app/",
        },
        {
          title: "BrowserHub Beta",
          description:
            "Primera versió de BrowserHub, pensada per ordenar els marcadors del navegador i trobar-los més de pressa.",
          technologies: ["ReactJS", "TailwindCSS", "Figma"],
          liveUrl: "https://albertcastineira.github.io/react-browserhub/",
        },
        {
          title: "Lunaris Live Demo",
          description:
            "Demostració del projecte Lunaris, amb una interfície visual i una navegació fluida.",
          technologies: ["ReactJS", "TailwindCSS", "Figma"],
          liveUrl: "https://lunaris-live-demo.vercel.app/",
        },
      ],
    },
    footer: {
      copyright: "© {year} Albert Castiñeira. Tots els drets reservats.",
      linkedinUrl: "https://www.linkedin.com/in/albert-casti%C3%B1eira-aranda/",
      githubUrl: "https://github.com/albertcastineira",
      linkedinAriaLabel: "LinkedIn",
      githubAriaLabel: "GitHub",
    },
    notFound: {
      code: "ERROR 404",
      title: "Aquesta pàgina no existeix",
      description:
        "És possible que l’adreça sigui incorrecta o que la pàgina s’hagi mogut. Pots tornar a l’inici per continuar navegant.",
      goHome: "Torna a l’inici",
      reportBrokenLink: "Avisa’m si l’enllaç no funciona",
      reportSubject: "Hi ha un enllaç que no funciona",
    },
  },
} as const satisfies Record<AppLocale, object>;

const aboutBlocksReference = literals.en.aboutMeSection.blocks;
const projectsReference = literals.en.projects.items;

for (const locale of Object.keys(literals) as AppLocale[]) {
  const blocks = literals[locale].aboutMeSection.blocks;

  if (blocks.length !== aboutBlocksReference.length) {
    throw new Error(`Invalid aboutMeSection block count for locale: ${locale}`);
  }

  blocks.forEach((block, index) => {
    const referenceBlock = aboutBlocksReference[index];

    if (block.items.length !== referenceBlock.items.length) {
      throw new Error(
        `Invalid aboutMeSection item count for locale ${locale} in block ${block.title}`,
      );
    }
  });
}

for (const locale of Object.keys(literals) as AppLocale[]) {
  const projects = literals[locale].projects.items;

  if (projects.length !== projectsReference.length) {
    throw new Error(`Invalid projects item count for locale: ${locale}`);
  }

  projects.forEach((project, index) => {
    const referenceProject = projectsReference[index];

    if (project.technologies.length !== referenceProject.technologies.length) {
      throw new Error(
        `Invalid projects technology count for locale ${locale} in project ${project.title}`,
      );
    }
  });
}

export function isAppLocale(value: string): value is AppLocale {
  return hasLocale(routing.locales, value);
}

export type HeaderLiterals = (typeof literals)[AppLocale]["header"];
export type LanguageSwitcherLiterals =
  (typeof literals)[AppLocale]["languageSwitcher"];
export type HeroLiterals = (typeof literals)[AppLocale]["hero"];
export type AboutMeLiterals = (typeof literals)[AppLocale]["aboutMeSection"];
export type ExperienceLiterals = (typeof literals)[AppLocale]["experience"];
export type ProjectsLiterals = (typeof literals)[AppLocale]["projects"];
export type FooterLiterals = (typeof literals)[AppLocale]["footer"];
