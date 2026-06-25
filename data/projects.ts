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
    slug: "hseq-platform",
    title: "HSEQ Platform",
    category: "Plataforma Web",
    description:
      "Sitio de estudio web profesional con animaciones, contenido dinámico y un diseño orientado a vender servicios digitales.",
    longDescription:
      "Axis Web Studio es mi sitio de agencia personal, enfocado en presentar servicios de desarrollo web, automatización y diseño de productos digitales con una identidad visual fuerte.",
    siteUrl: "https://tusitio.com",
    githubUrl: "https://github.com/",
    images: [
      "/projects/emuready/hseq-platform-1.jpeg",
      "/projects/axis/axis-2.png",
      "/projects/axis/axis-3.png",
      "/projects/axis/axis-4.png",
    ],
    stacks: [
      {
        title: "Frontend",
        items: ["Next.js", "TypeScript", "shadcn/ui", "Tailwind CSS"],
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
    slug: "blip",
    title: "Blip",
    category: "Aplicación móvil",
    description:
      "Aplicación para conectar personas que necesitan estacionamiento con quienes tienen espacio disponible.",
    longDescription:
      "Aplicación para conectar personas que necesitan estacionamiento con quienes tienen espacio disponible. Permite reservar estacionamientos en Lima de forma rápida y fácil. Creada con Angular y Ionic.",
    siteUrl: "#",
    githubUrl: "https://github.com/",
    images: [
      "/projects/blip/blip-1.jpeg",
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
  {
    slug: "coderlyst",
    title: "Coderlyst",
    category: "Aplicación móvil",
    description:
      "Sistema web para gestión de clientes, productos, facturas y despachos con panel administrativo. lorem ipsum lorem ipsm",
    longDescription:
      "Aplicación full stack orientada a la gestión comercial, con módulos administrativos, control de entidades principales y generación de información para operaciones internas.",
    siteUrl: "#",
    githubUrl: "https://github.com/",
    images: [
      "/projects/coderlyst/coderlyst-1.jpeg",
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
  {
    slug: "gaming-up",
    title: "Gaming Up",
    category: "Aplicación móvil",
    description:
      "Desarrollé una tabla dinámica para mostrar estadísticas en tiempo real de los jugadores en un torneo de gaming",
    longDescription:
      "Aplicación full stack orientada a la gestión comercial, con módulos administrativos, control de entidades principales y generación de información para operaciones internas.",
    siteUrl: "#",
    githubUrl: "https://github.com/",
    images: [
      "/projects/gaming-up/gaming-up-1.jpeg",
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
