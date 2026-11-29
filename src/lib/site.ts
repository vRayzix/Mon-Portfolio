export const site = {
  name: 'Lucas Carriat',
  role: 'Étudiant en réseaux et télécoms',
  headline: 'Portfolio',
  description:
    'Portfolio de Lucas Carriat, étudiant en réseaux et télécommunications, parcours cybersécurité : homelab Debian supervisé et relié à un SIEM, déploiements Linux, réseaux Cisco.',
  locale: 'fr_FR',
  email: 'lucalexandrecrr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lucas-c-961610396/',
  github: 'https://github.com/vRayzix',
  beatstars: 'https://www.beatstars.com/stahnageprod',
  location: 'Mulhouse, France',
  cv: 'cv.pdf',
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function href(path = ''): string {
  return `${base}/${path.replace(/^\//, '')}`;
}

export function isCurrent(current: string, path: string): boolean {
  const target = href(path);
  return path === '' ? current === target : current.startsWith(target);
}
