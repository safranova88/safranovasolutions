import { Job } from '../types';

export const jobs: Job[] = [
  {
    id: 'job-1',
    slug: 'senior-bim-mep-coordinator',
    title: 'Senior BIM MEP Coordinator',
    department: 'BIM Services',
    location: 'Tirunelveli, Tamil Nadu (Hybrid)',
    employmentType: 'Full-Time',
    experienceLevel: '4–7 Years',
    shortDescription: 'Lead multi-disciplinary clash resolution and LOD 400 federated modeling for international healthcare and commercial projects.',
    description: 'We are seeking an experienced Senior BIM MEP Coordinator to take ownership of federated model coordination, clash management in Navisworks, and client design workshops for prestigious international construction projects.',
    responsibilities: [
      'Coordinate HVAC, Electrical, Plumbing, and Fire Protection models in Autodesk Revit',
      'Conduct automated clash detection tests in Navisworks and maintain clash audit trackers',
      'Lead weekly multi-trade BIM coordination meetings with general contractors and consultants',
      'Oversee the generation of LOD 400 fabrication shop drawings and penetrations',
      'Mentor and guide junior modelers on Revit modeling standards and family creation'
    ],
    requirements: [
      'Bachelor’s degree or Diploma in Mechanical or Electrical Engineering',
      'Minimum 4 years of proven hands-on experience in Revit MEP and Navisworks',
      'Strong understanding of MEP design fundamentals and spatial clearance requirements',
      'Experience working on international projects (Gulf / Singapore / US standards)',
      'Excellent verbal and written technical communication skills'
    ],
    skills: ['Autodesk Revit MEP', 'Navisworks Manage', 'Clash Detection', 'Shop Drawings', 'BIM 360 / ACC']
  },
  {
    id: 'job-2',
    slug: 'hvac-design-engineer',
    title: 'HVAC Design Engineer',
    department: 'MEP Engineering',
    location: 'Tirunelveli, Tamil Nadu',
    employmentType: 'Full-Time',
    experienceLevel: '2–5 Years',
    shortDescription: 'Perform cooling load estimation, duct sizing, hydronic chiller piping calculations, and equipment selection.',
    description: 'Join our core MEP design consultancy team. You will be responsible for preparing heat load calculations, designing air distribution systems, selecting chillers and AHUs, and drafting schematic layouts.',
    responsibilities: [
      'Perform detailed cooling and heating load calculations using Carrier HAP',
      'Design low-velocity and medium-velocity duct systems according to SMACNA/ASHRAE',
      'Size chilled water and condenser water piping networks with pump head loss calculations',
      'Prepare technical equipment schedules, BOQ, and tender specifications',
      'Coordinate with electrical and plumbing engineers for utility load interfaces'
    ],
    requirements: [
      'B.E / B.Tech in Mechanical Engineering',
      '2 to 5 years of consultancy or contracting design experience',
      'Proficiency in Carrier HAP, AutoCAD, and basic Revit MEP',
      'Working knowledge of ASHRAE 62.1, 90.1, and local building bylaws',
      'Strong problem-solving and analytical abilities'
    ],
    skills: ['Carrier HAP', 'Duct Sizing', 'Chilled Water Systems', 'AutoCAD', 'ASHRAE Standards']
  },
  {
    id: 'job-3',
    slug: 'senior-electrical-design-engineer',
    title: 'Senior Electrical Design Engineer',
    department: 'MEP Engineering',
    location: 'Tirunelveli, Tamil Nadu',
    employmentType: 'Full-Time',
    experienceLevel: '3–6 Years',
    shortDescription: 'Design power distribution, substations, transformer/DG sizing, cable schedules, and DIALux lighting layouts.',
    description: 'Looking for a talented Electrical Design Engineer to oversee low-voltage (LV) and extra-low-voltage (ELV) electrical design for industrial plants, hospitals, and high-rise commercial developments.',
    responsibilities: [
      'Calculate connected electrical load, maximum demand, and transformer/DG ratings',
      'Design Single Line Diagrams (SLD), main switchboards, and distribution boards',
      'Perform cable sizing, voltage drop, and short circuit analysis in ETAP',
      'Conduct interior and exterior lighting simulations using DIALux evo',
      'Design earthing networks (IS 3043) and lightning protection (IEC 62305)'
    ],
    requirements: [
      'B.E / B.Tech in Electrical and Electronics Engineering (EEE)',
      '3+ years of experience in electrical building services consulting',
      'Hands-on expertise with DIALux evo, AutoCAD Electrical, and ETAP',
      'In-depth knowledge of NBC and IEEE electrical wiring standards',
      'Ability to coordinate with client project management teams'
    ],
    skills: ['Single Line Diagrams (SLD)', 'DIALux evo', 'Cable Sizing', 'ETAP', 'Substation Design']
  },
  {
    id: 'job-4',
    slug: 'plumbing-fire-fighting-engineer',
    title: 'Plumbing & Fire Fighting Design Engineer',
    department: 'MEP Engineering',
    location: 'Tirunelveli, Tamil Nadu',
    employmentType: 'Full-Time',
    experienceLevel: '2–4 Years',
    shortDescription: 'Design water supply networks, booster pumping stations, drainage schematics, and NFPA fire sprinkler layouts.',
    description: 'We are hiring a dedicated Plumbing & Fire Fighting Engineer to design internal and external plumbing, storm water drainage, sewage treatment integration, and fire sprinkler systems for diverse real estate projects.',
    responsibilities: [
      'Size potable water, flushing water, and dedicated fire water storage tanks',
      'Calculate water supply fixture units (WSFU) and drainage fixture units (DFU)',
      'Design hydro-pneumatic booster pumping systems and pressure reducing stations',
      'Prepare hydraulic calculations for automatic fire sprinkler systems (NFPA 13)',
      'Produce plumbing isometric riser schematics and coordinated services drawings'
    ],
    requirements: [
      'B.E / B.Tech in Mechanical or Civil Engineering',
      '2 to 4 years of experience in public health engineering (PHE) and fire protection',
      'Proficiency in AutoCAD, Elite FIRE, and Revit MEP',
      'Familiarity with IPC, UPC, and NFPA standards',
      'Detail-oriented with strict adherence to engineering accuracy'
    ],
    skills: ['Water Supply Design', 'Gravity Drainage', 'NFPA 13 Sprinklers', 'AutoCAD PHE', 'Elite FIRE']
  },
  {
    id: 'job-5',
    slug: 'full-stack-web-developer',
    title: 'Full-Stack Web & 3D Visualization Developer',
    department: 'IT Services',
    location: 'Tirunelveli, Tamil Nadu (Remote / Hybrid)',
    employmentType: 'Full-Time',
    experienceLevel: '2–5 Years',
    shortDescription: 'Build high-performance web applications, 3D BIM model viewers, and cloud platforms using React, TypeScript, and Node.js.',
    description: 'Help develop modern digital tools and 3D web applications for the AEC industry. You will work on our client portals, interactive web-based 3D BIM model viewers, and internal engineering calculation platforms.',
    responsibilities: [
      'Build responsive, highly performant frontends in React, TypeScript, and Tailwind CSS',
      'Integrate 3D model visualization engines using Three.js / Autodesk Platform Services',
      'Develop scalable RESTful APIs with Node.js and PostgreSQL databases',
      'Implement clean state management, client-side caching, and responsive UI components',
      'Deploy applications via CI/CD pipelines on modern cloud infrastructure'
    ],
    requirements: [
      'B.Tech / B.E in Computer Science or equivalent practical experience',
      'Strong proficiency in TypeScript, React, Next.js, and modern CSS frameworks',
      'Experience or strong interest in Three.js, WebGL, or Canvas 3D rendering',
      'Familiarity with relational databases (PostgreSQL) and Prisma ORM',
      'Passionate about building intuitive and visually stunning user experiences'
    ],
    skills: ['React.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Three.js / WebGL', 'PostgreSQL']
  }
];
