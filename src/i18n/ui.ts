export const languages = { en: 'English', fr: 'Français' } as const;
export type Lang = keyof typeof languages;
export const langCodes = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'en';

export function isLang(value: string | undefined): value is Lang {
  return !!value && (langCodes as string[]).includes(value);
}

/** "/es/projects/x/" -> "es" (falls back to the default language) */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

/** Content entry id "en/shadertoy" -> { lang: "en", slug: "shadertoy" } */
export function splitId(id: string) {
  const [lang, ...rest] = id.split('/');
  return { lang, slug: rest.join('/') };
}

const en = {
  'site.description': 'Portfolio of Your Name',
  'nav.home': 'Home',
  'nav.projects': 'Projects',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.toggle': 'Toggle sidebar',
  'theme.system': 'Theme: system',
  'theme.light': 'Theme: light',
  'theme.dark': 'Theme: dark',
  'hero.title': "Hi, I'm Your Name.",
  'hero.text': 'I design and build fast, accessible websites and tools.',
  'btn.projects': 'View projects',
  'btn.contact': 'Contact',
  'btn.live': 'Live site',
  'btn.source': 'Source',
  'btn.cv': 'Download CV',
  'projects.title': 'Projects',
  'projects.description': 'Selected projects and case studies.',
  'projects.back': '← All projects',
  'projects.featured': 'Featured projects',
  'projects.empty': 'No projects in this language yet.',
  'about.title': 'About me',
  'about.intro':
    "Write two or three personal sentences here: who you are, what you enjoy building, and what you're looking for.",
  'about.skills': 'Skills',
  'about.experience': 'Experience',
  'skills.frontend': 'Frontend',
  'skills.backend': 'Backend',
  'skills.tools': 'Tools',
  'about.job1': 'Role, Company',
  'about.job2': 'Role, Company',
  'about.edu': 'Degree, University',
  'contact.title': 'Contact',
  'contact.text': 'The best way to reach me is by email.',
} as const;

export type UiKey = keyof typeof en;

const fr: Record<UiKey, string> = {
  'site.description': 'Portafolio de Tu Nombre',
  'nav.home': 'Inicio',
  'nav.projects': 'Proyectos',
  'nav.about': 'Sobre mí',
  'nav.contact': 'Contacto',
  'nav.toggle': 'Mostrar u ocultar la barra lateral',
  'theme.system': 'Tema: sistema',
  'theme.light': 'Tema: claro',
  'theme.dark': 'Tema: oscuro',
  'hero.title': 'Hola, soy Tu Nombre.',
  'hero.text': 'Diseño y construyo sitios web y herramientas rápidos y accesibles.',
  'btn.projects': 'Ver proyectos',
  'btn.contact': 'Contacto',
  'btn.live': 'Sitio web',
  'btn.source': 'Código',
  'btn.cv': 'Descargar CV',
  'projects.title': 'Proyectos',
  'projects.description': 'Proyectos seleccionados y casos de estudio.',
  'projects.back': '← Todos los proyectos',
  'projects.featured': 'Proyectos destacados',
  'projects.empty': 'Todavía no hay proyectos en este idioma.',
  'about.title': 'Sobre mí',
  'about.intro':
    'Escribe aquí dos o tres frases personales: quién eres, qué te gusta construir y qué buscas.',
  'about.skills': 'Habilidades',
  'about.experience': 'Experiencia',
  'skills.frontend': 'Frontend',
  'skills.backend': 'Backend',
  'skills.tools': 'Herramientas',
  'about.job1': 'Puesto, Empresa',
  'about.job2': 'Puesto, Empresa',
  'about.edu': 'Titulación, Universidad',
  'contact.title': 'Contacto',
  'contact.text': 'La mejor forma de contactarme es por correo electrónico.',
};

export const ui: Record<Lang, Record<UiKey, string>> = { en, fr };

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}
