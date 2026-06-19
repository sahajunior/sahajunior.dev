export type ArchiveProject = {
  date: string
  title: string
  company: string | null
  tech: readonly string[]
  github: string | null
  external: string | null
  ios: string | null
  android: string | null
}

export const archiveProjects: readonly ArchiveProject[] = [
  {
    date: '2022-10-08',
    title: 'MegaShop',
    company: 'Self',
    tech: ['React', 'TypeScript'],
    github: null,
    external: null,
    ios: null,
    android: null,
  },
  {
    date: '2022-09-08',
    title: 'ThreadsForBooks',
    company: 'Self',
    tech: ['React Native', 'Ruby on Rails', 'Firebase'],
    github: null,
    external: '',
    ios: '',
    android: null,
  },
  {
    date: '2022-08-08',
    title: 'Rafaelo',
    company: 'Self',
    tech: ['WordPress', 'Timber', 'WordPress Multisite', 'Gutenberg', 'JS'],
    github: null,
    external: '',
    ios: null,
    android: null,
  },
]
