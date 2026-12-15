export type About = {
  author: {
    fullName: string;
    group: string;
    specialty: string;
    university: string;
    city: string;
    year: number;
  };
  project: {
    name: string;
    description: string;
    course: string;
    stack: string[];
    externalApis: string[];
    repository: string;
    version: string;
    commit: string;
  };
};
