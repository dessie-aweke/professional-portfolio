
export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Web-Based Class Scheduling System",
    description:
      "A university class scheduling application designed to organize academic timetables and reduce scheduling conflicts.",
    category: "Web Development",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
    ],
  },
  {
    id: 2,
    title: "Loan Management System QA",
    description:
      "Quality assurance activities covering loan workflows, Admin Portal configurations, customer Mini App, API validation and database testing.",
    category: "Quality Assurance",
    technologies: [
      "Postman",
      "Playwright",
      "Pytest",
      "Apache JMeter",
      "SQL",
    ],
  },
  {
    id: 3,
    title: "Personal Developer Portfolio",
    description:
      "A responsive developer portfolio built to demonstrate modern frontend development, reusable components and responsive design.",
    category: "Frontend Development",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
];
