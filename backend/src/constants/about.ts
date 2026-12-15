// Public information about the author and the project. Shown by GET /about.
export const ABOUT = {
  author: {
    fullName: 'Погребняк Андріан',
    group: 'КІСК-11',
    specialty: 'Комп’ютерна інженерія',
    university: 'Львівська політехніка',
    city: 'Львів',
    year: 2026,
  },
  project: {
    name: 'Series Tracker',
    description: 'Трекер серіалів: пошук у TVMaze, власний список, нотатки, теги та коментарі.',
    course: 'Курсова робота: власний API-сервіс на власному сервері',
    stack: ['Node.js', 'Express', 'TypeScript', 'SQLite', 'Next.js', 'MUI'],
    externalApis: ['TVMaze', 'OMDb'],
    repository: 'https://github.com/AndrianPohrebniak/MIT-kursova-work',
  },
} as const;
