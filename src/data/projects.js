export const projects = [
  {
    slug: 'weather-dashboard',
    title: 'Weather Dashboard',
    summary: 'A responsive dashboard that visualises forecasts for saved cities.',
    tags: ['TypeScript', 'React', 'API'],
    year: 2026,
    role: 'Solo developer',
    links: { live: '#', repo: '#' },
    body: [
      'Problem: existing weather apps were cluttered and slow to compare locations.',
      'Approach: a card-based layout, cached API responses and keyboard navigation.',
      'Result: sub-second loads and a clean, accessible interface.',
    ],
  },
  {
    slug: 'task-tracker',
    title: 'Task Tracker',
    summary: 'A lightweight kanban board with drag and drop and local persistence.',
    tags: ['JavaScript', 'CSS', 'UX'],
    year: 2025,
    role: 'Design and development',
    links: { live: '#', repo: '#' },
    body: [
      'Problem: team tools were too heavy for personal projects.',
      'Approach: vanilla JS, localStorage, and an offline-first design.',
      'Result: used daily by a small group of friends and colleagues.',
    ],
  },
  {
    slug: 'design-system',
    title: 'Design System',
    summary: 'A themeable component library built on Base16 palettes.',
    tags: ['CSS', 'Design', 'Accessibility'],
    year: 2025,
    role: 'Lead',
    links: { live: '#', repo: '#' },
    body: [
      'Problem: inconsistent styling across several internal sites.',
      'Approach: semantic CSS variables mapped from Base16 slots.',
      'Result: one theme file now restyles every site.',
    ],
  },
];
