import type { ImageMetadata } from 'astro';
import salesAgent from '../assets/projects/sales_agent.png';
import sully from '../assets/projects/sully.png';
import anam from '../assets/projects/ANAM.png';
import itzai from '../assets/projects/itzai.png';
import ecommerceAdmin from '../assets/projects/ecommerceAdmin.png';
import ecommerceStorefront from '../assets/projects/ecommerceStorefront.png';
import openGo from '../assets/projects/open-go-readme.png';
import facecat from '../assets/projects/facecat.png';
import podloom from '../assets/projects/podloom.jpg';
import engine3d from '../assets/projects/3D_Engine.gif';
import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;

export interface Project {
  slug: string;
  title: string;
  category: 'professional' | 'personal';
  image: ImageMetadata;
  /** Tall screenshots get cropped from the top instead of the centre. */
  portrait?: boolean;
  technologies: string[];
  description: Text;
  availability?: Text;
  /** Public source code, shown as a link on the card. */
  repo?: string;
  visible: boolean;
}

// Ported from the previous site (src/data/projects.ts + src/i18n/{en,es}.json).
export const projects: Project[] = [
  {
    slug: 'sales-agent-ai', title: 'Sales Agent AI', category: 'professional', image: salesAgent, portrait: true,
    technologies: ['Python', 'Ollama', 'LiteLLM', 'Pydantic', 'Typer'],
    description: {
      en: 'Private, pre-launch AI project: configuration, routing, streaming and bounded tool execution.',
      es: 'Proyecto privado de IA aún no lanzado: configuración, enrutamiento, streaming y ejecución acotada de herramientas.',
    },
    availability: { en: 'Private company project · not launched', es: 'Proyecto privado de la empresa · aún no lanzado' },
    visible: true,
  },
  {
    slug: 'ticket-receiver', title: 'Distributed Ticket Receiver', category: 'professional', image: sully,
    technologies: ['Django', 'JavaScript', 'PostgreSQL', 'Celery'],
    description: {
      en: 'Private ticketing SaaS: maintenance and a real-time dashboard, with reported workflow improvements.',
      es: 'SaaS privado de tickets: mantenimiento y un dashboard en tiempo real, con mejoras reportadas en el flujo de trabajo.',
    },
    availability: { en: 'Private SaaS · source is private', es: 'SaaS privado · código privado' },
    visible: true,
  },
  {
    slug: 'ticket-migration', title: 'Ticket Source Service Migration', category: 'professional', image: anam,
    technologies: ['NestJS', 'Angular', 'PostgreSQL', 'Docker'],
    description: {
      en: 'Legacy JavaScript-to-NestJS migration, data pipelines and reporting.',
      es: 'Migración de JavaScript legacy a NestJS, pipelines de datos y generación de reportes.',
    },
    availability: { en: 'Private SaaS · source is private', es: 'SaaS privado · código privado' },
    visible: true,
  },
  {
    slug: 'ai-assistant', title: 'AI by Gila', category: 'professional', image: itzai,
    technologies: ['Python', 'MongoDB', 'Hugging Face'],
    description: {
      en: 'Python orchestration for speech, retrieval and request routing in AI by Gila, Gila Software’s AI communication assistant.',
      es: 'Orquestación en Python de voz, recuperación de información y enrutamiento de solicitudes en AI by Gila, el asistente de comunicación con IA de Gila Software.',
    },
    availability: { en: 'Private company MVP · not launched', es: 'MVP privado · código privado' },
    visible: true,
  },
  {
    slug: 'ecommerce-admin', title: 'Ecommerce Admin Site', category: 'professional', image: ecommerceAdmin,
    technologies: ['NestJS', 'Angular', 'PostgreSQL', 'Redis', 'Docker'],
    description: {
      en: 'Backend services for reporting, authentication and customer-service chat.',
      es: 'Servicios backend para reportes, autenticación y chat de atención al cliente.',
    },
    availability: { en: 'Private company project · not launched', es: 'Proyecto privado de la empresa · aún no lanzado' },
    visible: true,
  },
  {
    slug: 'ecommerce-storefront', title: 'Ecommerce Storefront', category: 'professional', image: ecommerceStorefront,
    technologies: ['NestJS', 'Svelte', 'PostgreSQL', 'Redis', 'Docker'],
    description: {
      en: 'Chat services and consistent data flow across e-commerce services.',
      es: 'Servicios de chat y flujo de datos consistente entre servicios de comercio electrónico.',
    },
    availability: { en: 'Private company project · not launched', es: 'Proyecto privado de la empresa · aún no lanzado' },
    visible: true,
  },
  {
    slug: 'podloom', title: 'PodLoom', category: 'personal', image: podloom,
    repo: 'https://github.com/ErickLabrada/PodLoom',
    technologies: ['Go', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    description: {
      en: 'Open-source home for a dev team: Kanban boards, docs and code review in one place. Go API with JWT auth and role-based permissions, built test-first.',
      es: 'Espacio open source para equipos de desarrollo: tableros Kanban, documentación y code review en un solo lugar. API en Go con autenticación JWT y permisos por rol, hecha con TDD.',
    },
    availability: { en: 'Work in progress · auth, users and roles done; boards, docs and reviews next', es: 'En progreso · autenticación, usuarios y roles listos; siguen tableros, docs y reviews' },
    visible: true,
  },
  {
    slug: 'open-go-readme', title: 'Open Go Readme', category: 'personal', image: openGo,
    repo: 'https://github.com/ErickLabrada/open-go-readme',
    technologies: ['Go', 'OpenAI API'],
    description: {
      en: 'Go CLI combining AST-based repository summaries with LLM-assisted documentation.',
      es: 'CLI en Go que combina resúmenes de repositorios basados en AST con documentación asistida por LLM.',
    },
    visible: false, // hidden for now: revisit (tests, error handling, drop committed binary) before showing
  },
  {
    slug: 'facecat', title: 'FaceCat', category: 'personal', image: facecat,
    repo: 'https://github.com/rosavalenzuela23/social-media',
    technologies: ['Python', 'PyTorch', 'ResNet18', 'RabbitMQ', 'NestJS'],
    description: {
      en: 'Team social app for pet lovers. My part: the image-tagging service (a scratch CNN vs. a fine-tuned ResNet18) behind a RabbitMQ RPC worker that feeds post recommendations.',
      es: 'Red social en equipo para amantes de las mascotas. Mi parte: el servicio de etiquetado de imágenes (una CNN desde cero vs. un ResNet18 afinado) detrás de un worker RPC en RabbitMQ que alimenta las recomendaciones de publicaciones.',
    },
    availability: { en: 'Team project · I built the recommendations service', es: 'Proyecto en equipo · construí el servicio de recomendaciones' },
    visible: true,
  },
  {
    slug: '3d-engine', title: '3D Engine', category: 'personal', image: engine3d,
    technologies: ['Java'],
    description: { en: 'Custom software rendering engine.', es: 'Motor de renderizado de software personalizado.' },
    visible: false, // hidden on the old site too; it reappears as the desk-object widget
  },
];

export const byCategory = (category: Project['category']) =>
  projects.filter((p) => p.visible && p.category === category);
