// Ported from the old site's experience / skills / appraisal sections.
import type { ImageMetadata } from 'astro';
import mediaaerea from '../assets/companies/mediaaerea.jpg';
import gila from '../assets/companies/gila-software.jpg';
import type { Lang } from '../i18n/ui';
type Text = Record<Lang, string>;

export const roles: { company: string; url: string; logo: ImageMetadata; title: Text; type: Text; dates: Text; from: string; to: string; location: Text }[] = [
  {
    company: 'MEDIAÉREA', url: 'https://www.linkedin.com/company/67125113/', logo: mediaaerea,
    title: { en: 'Full Stack & AI Developer ', es: 'Desarrollador Full Stack y de IA' },
    type: { en: 'Full-time', es: 'Tiempo completo' },
    dates: { en: 'Jul 2025 – Dec 2026', es: 'Jul 2025 – Dic 2026' }, from: '2025.07', to: '2026.12',
    location: { en: 'Ciudad Obregón, Sonora, Mexico · Hybrid', es: 'Ciudad Obregón, Sonora, México · Híbrido' },
  },
  {
    company: 'Gila Software', url: 'https://www.linkedin.com/company/33191171/', logo: gila,
    title: { en: 'AI Software Developer', es: 'Desarrollador de Software de IA' },
    type: { en: 'Internship', es: 'Prácticas profesionales' },
    dates: { en: 'Feb 2025 – May 2025', es: 'Feb 2025 – May 2025' }, from: '2025.02', to: '2025.05',
    location: { en: 'Remote', es: 'Remoto' },
  },
];

export const skills: { title: Text; tools: string }[] = [
  { title: { en: 'Backend', es: 'Backend' }, tools: 'Python · Go · TypeScript · Django · NestJS · Celery' },
  { title: { en: 'AI & ML', es: 'IA y ML' }, tools: 'LLMs · RAG · agents · LiteLLM · Ollama · Hugging Face · PyTorch' },
  { title: { en: 'Infrastructure', es: 'Infraestructura' }, tools: 'PostgreSQL · MongoDB · Redis · RabbitMQ · Docker · Git' },
  { title: { en: 'Languages', es: 'Idiomas' }, tools: 'Español (nativo) · English (fluent)' },
];

export const appraisal = {
  record: 'https://pars.cmmiinstitute.com/appraisals/83526',
  certificate: '/certificates/cmmi-participation.pdf',
};
