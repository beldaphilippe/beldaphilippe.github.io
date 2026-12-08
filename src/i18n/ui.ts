export const languages = { en: 'English', fr: 'Français' } as const;
export type Lang = keyof typeof languages;
export const langCodes = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'en';

export function isLang(value: string | undefined): value is Lang {
  return !!value && (langCodes as string[]).includes(value);
}

/** "/fr/projects/x/" -> "fr" (falls back to the default language) */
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
  'site.description': 'Portfolio of Philippe Belda, future computer graphics engineer',
  'nav.home': 'Home',
  'nav.projects': 'Projects',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.toggle': 'Toggle sidebar',
  'theme.system': 'Theme: system',
  'theme.light': 'Theme: light',
  'theme.dark': 'Theme: dark',
  'hero.title': "Hi, I'm Philippe Belda.",
  'hero.text':
    'Future computer graphics engineer, passionate about real-time rendering and image processing.',
  'btn.projects': 'View projects',
  'btn.contact': 'Contact',
  'btn.live': 'Live site',
  'btn.source': 'Source',
  'btn.cv': 'Download CV',
  'projects.title': 'Projects',
  'projects.description': 'Selected projects in graphics, image processing and software development.',
  'projects.back': '← All projects',
  'projects.featured': 'Featured projects',
  'projects.empty': 'No projects in this language yet.',
  'about.title': 'About me',
  'about.intro':
    "I'm an engineering student in mathematical modelling and computer graphics at ENSIMAG, with initial experience in R&D and applied software development. I love real-time rendering and image processing, and I'm looking for a 5 to 6 month end-of-studies internship starting January 18, 2027.",
  'about.skills': 'Skills',
  'about.experience': 'Experience',
  'skills.frontend': 'Programming languages',
  'skills.backend': 'Mathematics',
  'skills.tools': 'Software and research',
  'about.job1': 'Engineering Assistant Intern, Blue Ortho',
  'about.job2': 'Research Introduction Intern, INRIA',
  'about.edu': 'Engineering Degree, ENSIMAG (Grenoble INP)',
  'contact.title': 'Contact',
  'contact.text': 'The best way to reach me is by email.',
} as const;

export type UiKey = keyof typeof en;

const fr: Record<UiKey, string> = {
  'site.description': 'Portfolio de Philippe Belda, futur ingénieur en informatique graphique',
  'nav.home': 'Accueil',
  'nav.projects': 'Projets',
  'nav.about': 'À propos',
  'nav.contact': 'Contact',
  'nav.toggle': 'Afficher ou masquer la barre latérale',
  'theme.system': 'Thème : système',
  'theme.light': 'Thème : clair',
  'theme.dark': 'Thème : sombre',
  'hero.title': 'Bonjour, je suis Philippe Belda.',
  'hero.text':
    'Futur ingénieur en informatique graphique, passionné de rendu temps réel et de traitement d’image.',
  'btn.projects': 'Voir les projets',
  'btn.contact': 'Contact',
  'btn.live': 'Voir le site',
  'btn.source': 'Code source',
  'btn.cv': 'Télécharger le CV',
  'projects.title': 'Projets',
  'projects.description':
    'Une sélection de projets en informatique graphique, traitement d’image et développement logiciel.',
  'projects.back': '← Tous les projets',
  'projects.featured': 'Projets à la une',
  'projects.empty': 'Aucun projet dans cette langue pour le moment.',
  'about.title': 'À propos de moi',
  'about.intro':
    'Je suis étudiant ingénieur en modélisation mathématique et informatique graphique à l’ENSIMAG, avec une première expérience en R&D et en développement logiciel appliqué. Passionné de rendu temps réel et de traitement d’image, je recherche un stage de fin d’études de 5 à 6 mois à partir du 18 janvier 2027.',
  'about.skills': 'Compétences',
  'about.experience': 'Expérience',
  'skills.frontend': 'Langages de programmation',
  'skills.backend': 'Mathématiques',
  'skills.tools': 'Logiciel et recherche',
  'about.job1': 'Stagiaire assistant ingénieur, Blue Ortho',
  'about.job2': 'Stagiaire en introduction à la recherche, INRIA',
  'about.edu': 'Diplôme d’ingénieur, ENSIMAG (Grenoble INP)',
  'contact.title': 'Contact',
  'contact.text': 'Le meilleur moyen de me joindre est par e-mail.',
};

export const ui: Record<Lang, Record<UiKey, string>> = { en, fr };

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}
