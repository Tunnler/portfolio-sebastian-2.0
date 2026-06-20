export type Project = {
    slug: string
    title: string
    category: string
    description: string
    longDescription: string
    siteUrl?: string
    githubUrl?: string
    images: string[]
    stacks: {
      title: string
      items: string[]
    }[]
    sections: {
      title: string
      content: string
    }[]
  }
  
  export const projects: Project[] = [
    {
      slug: "axis-web-studio",
      title: "Axis Web Studio",
      category: "Estudio web propio",
      description:
        "Sitio de estudio web profesional con animaciones, contenido dinámico y un diseño orientado a vender servicios digitales.",
      longDescription:
        "Axis Web Studio es mi sitio de agencia personal, enfocado en presentar servicios de desarrollo web, automatización y diseño de productos digitales con una identidad visual fuerte.",
      siteUrl: "https://tusitio.com",
      githubUrl: "https://github.com/",
      images: [
        "/projects/emuready/emuready-1.png",
        "/projects/axis/axis-2.png",
        "/projects/axis/axis-3.png",
        "/projects/axis/axis-4.png",
      ],
      stacks: [
        {
          title: "Frontend",
          items: ["Next.js", "TypeScript", "GSAP", "Tailwind CSS"],
        },
        {
          title: "Backend / Infra",
          items: ["Node.js", "MySQL", "API REST"],
        },
      ],
      sections: [
        {
          title: "Identidad y presentación",
          content:
            "Diseño de una landing moderna para mostrar servicios, proyectos reales y una propuesta visual clara para captar clientes.",
        },
        {
          title: "Animaciones e interacción",
          content:
            "Implementación de animaciones de entrada, efectos en scroll y transiciones suaves para mejorar la experiencia visual.",
        },
      ],
    },
    {
      slug: "commercial-system",
      title: "Commercial System",
      category: "Sistema comercial",
      description:
        "Sistema web para gestión de clientes, productos, facturas y despachos con panel administrativo.",
      longDescription:
        "Aplicación full stack orientada a la gestión comercial, con módulos administrativos, control de entidades principales y generación de información para operaciones internas.",
      siteUrl: "#",
      githubUrl: "https://github.com/",
      images: [
        "/projects/commercial/commercial-1.png",
        "/projects/commercial/commercial-2.png",
        "/projects/commercial/commercial-3.png",
      ],
      stacks: [
        {
          title: "Frontend",
          items: ["Next.js", "TypeScript", "shadcn/ui", "Tailwind CSS"],
        },
        {
          title: "Backend / DB",
          items: ["Prisma", "PostgreSQL", "Next API Routes"],
        },
      ],
      sections: [
        {
          title: "Gestión comercial",
          content:
            "Desarrollo de módulos para administrar productos, clientes, facturas y despachos desde una interfaz clara y moderna.",
        },
        {
          title: "Panel administrativo",
          content:
            "Construcción de dashboards, tablas, formularios y flujos internos para mejorar la gestión del negocio.",
        },
      ],
    },
  ]