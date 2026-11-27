import { FAQItem } from '../types';

export const faqs: FAQItem[] = [
  // MEP Courses
  {
    id: 'faq-mep-1',
    category: 'mep-courses',
    question: 'What engineering disciplines are covered in the MEP certification programs?',
    answer: 'Our MEP curriculum offers dedicated tracks across Mechanical (HVAC Design, Psychrometrics, Chilled Water Systems, Fire Fighting Hydraulics), Electrical (Low Voltage Power Distribution, Substation Sizing, DIALux Lighting, Extra Low Voltage ELV Systems, Fire Alarm, BMS), and Plumbing (Potable Water Supply, Hydro-pneumatic Pumping, Gravity Drainage, Rainwater Harvesting, and Sewage Treatment).'
  },
  {
    id: 'faq-mep-2',
    category: 'mep-courses',
    question: 'Do students work on real-world building blueprints and live projects during training?',
    answer: 'Yes. All our training modules are project-based. Students do not just learn theoretical concepts; they are assigned actual architectural blueprints of hospitals, high-rise residential towers, and corporate office complexes to perform heat load calculations in Carrier HAP, electrical sizing, and complete LOD 350 BIM modeling in Revit MEP.'
  },
  {
    id: 'faq-mep-3',
    category: 'mep-courses',
    question: 'Which software suites are taught in the MEP and BIM programs?',
    answer: 'Depending on the specialization selected, trainees gain hands-on proficiency in Autodesk Revit MEP, AutoCAD MEP, Navisworks Manage, Carrier HAP (Hourly Analysis Program), DIALux evo for photometric lighting, Elite FIRE for sprinkler hydraulics, and ETAP for electrical short circuit and protection coordination.'
  },

  // IT Courses
  {
    id: 'faq-it-1',
    category: 'it-courses',
    question: 'What is the focus of the Full-Stack Web Development course?',
    answer: 'The Full-Stack Web Development program teaches modern enterprise application architecture using React.js, TypeScript, Next.js, Node.js, Express, PostgreSQL with Prisma ORM, Tailwind CSS, Docker containerization, and REST/GraphQL APIs. You build fully responsive, database-driven applications ready for production cloud deployment.'
  },
  {
    id: 'faq-it-2',
    category: 'it-courses',
    question: 'Can non-computer science graduates enroll in the IT courses?',
    answer: 'Yes! Mechanical, Civil, and Electrical engineering graduates with an interest in software development, computational tools, or 3D web graphics (Three.js/BIM tech) are welcomed. The curriculum starts with core programming logic, data structures, and modern TypeScript before transitioning into full-stack and mobile app frameworks.'
  },

  // Product-Based Courses
  {
    id: 'faq-prod-1',
    category: 'product-courses',
    question: 'What is covered in the SOLIDWORKS course?',
    answer: 'The SOLIDWORKS curriculum covers 3D parametric feature-based modeling, advanced surfacing, complex assembly design with motion mates, sheet metal design with CNC bend allowances, structural steel weldments with cut lists, mold design, and production 2D drafting adhering to ASME Y14.5 Geometric Dimensioning and Tolerancing (GD&T).'
  },
  {
    id: 'faq-prod-2',
    category: 'product-courses',
    question: 'What is the prerequisite for enrolling in the FEA and CFD courses?',
    answer: 'A foundational background in mechanics of materials, fluid mechanics, or thermodynamics (typically covered in B.E/B.Tech/Diploma in Mechanical, Civil, or Aerospace Engineering) is recommended. The course teaches mesh generation, boundary condition setup, solver configuration, and post-processing in ANSYS Mechanical and ANSYS Fluent.'
  },

  // Engineering Services
  {
    id: 'faq-serv-1',
    category: 'engineering-services',
    question: 'What is the typical turnaround time for a BIM coordination project?',
    answer: 'Turnaround schedules depend on the project gross floor area (GFA) and requested Level of Development (LOD). A typical 200,000 sq ft commercial or healthcare facility coordination cycle takes approximately 3 to 6 weeks for multi-trade LOD 350 modeling, weekly clash resolution workshops, and signed-off fabrication shop drawings.'
  },
  {
    id: 'faq-serv-2',
    category: 'engineering-services',
    question: 'Does Safranova Solutions handle authority approval drawings?',
    answer: 'Yes. Our engineering drawings and documentation strictly comply with regional and international codes, including NBC (National Building Code), ASHRAE, NFPA, IEC, and local municipal bylaws, formatted specifically for statutory authority clearances.'
  },

  // Admissions
  {
    id: 'faq-adm-1',
    category: 'admissions',
    question: 'What are the batch timings and attendance modes available?',
    answer: 'We offer both full-time weekday intensive batches and flexible weekend batches for working professionals. Training is conducted in our state-of-the-art technical studios in Tirunelveli with dedicated workstations, as well as live instructor-led interactive hybrid sessions.'
  },
  {
    id: 'faq-adm-2',
    category: 'admissions',
    question: 'Are installment options available for course fee payments?',
    answer: 'Yes, we provide flexible installment payment plans to support students. Our admissions counselors can walk you through the payment schedules upon submitting a course enquiry.'
  },

  // Career
  {
    id: 'faq-car-1',
    category: 'career',
    question: 'Does Safranova Solutions offer placement assistance after course completion?',
    answer: 'Yes! Our dedicated Career Placement Cell assists students with professional portfolio development, technical resume optimization, mock technical interviews, and direct interviews with our network of engineering consultancies, MEP contractors, and BIM service providers across India and the GCC.'
  },
  {
    id: 'faq-car-2',
    category: 'career',
    question: 'Can I apply for current job openings at Safranova Solutions directly?',
    answer: 'Absolutely. You can review our open positions in the Career section, review detailed job descriptions and requirements, and submit your resume, portfolio link, and cover letter directly through our online Job Application Form.'
  }
];
