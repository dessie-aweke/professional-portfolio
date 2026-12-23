export interface Experience {
  id: number;
  company: string;
  position: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: "Kacha Digital Financial Service S.C.",
    position: "QA & Process Engineer",
    period: "August 2026 – Present",
    location: "Addis Ababa, Ethiopia",
    responsibilities: [
      "Perform functional, regression, integration and end-to-end testing of financial technology applications.",
      "Test loan management workflows across administrative portals and customer-facing applications.",
      "Perform API testing using Postman and validate API requests and responses.",
      "Validate application data and business rules through database testing.",
      "Report, track and verify defects using GIRA.",
    ],
    technologies: [
      "Postman",
      "Playwright",
      "Pytest",
      "Apache JMeter",
      "SQL",
      "GIRA",
    ],
  },
  {
    id: 2,
    company: "eTech S.C.",
    position: "Junior QA Engineer",
    period: "December 2025 – August 2026",
    location: "Addis Ababa, Ethiopia",
    responsibilities: [
      "Performed functional, regression, integration, smoke and sanity testing of an enterprise ERP application.",
      "Tested business workflows across different ERP modules.",
      "Identified, documented and retested software defects.",
      "Collaborated with developers and team members during Agile/Scrum activities.",
    ],
    technologies: [
      "Manual Testing",
      "Tuleap",
      "Functional Testing",
      "Regression Testing",
      "Agile/Scrum",
    ],
  },
];