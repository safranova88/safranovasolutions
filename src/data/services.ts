import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'service-bim',
    slug: 'bim',
    title: 'BIM Services',
    category: 'bim',
    categoryLabel: 'Building Information Modeling',
    shortDescription: 'High-precision LOD 200–500 BIM solutions, Revit MEP modeling, clash detection, and construction coordination.',
    fullDescription: 'Safranova Solutions delivers end-to-end Building Information Modeling (BIM) solutions for complex commercial, healthcare, and industrial projects worldwide. We transform conceptual schematics into intelligent, data-rich 3D federated models that eliminate interdisciplinary clashes prior to on-site construction.',
    iconName: 'apartment',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABgwnez22u-qPJpcYPSRks1kA9nYlm1g1IY8FnJqSI1hYp5VGMhSAmN8BAxiArsO9iucDdVCHYDfs3M1r4lyeSZPKYEIU86gWuRoespOLENqrYjc3YfS8jrsQjZ6V9ntDg13rE5Oq8I7SymTDnqQoYwie1N9-W5UHyUANTxUxVaf3BXeyjDZVgrrHYHuV1rKLKV-lJuKnejfEvLVdzBk_1soD9FVYE_Lmfctb-GIY03lx1xjH-MxbmAQ',
    capabilities: [
      'Revit MEP Modeling (LOD 200, 300, 350, 400, 500)',
      'Multi-Disciplinary BIM Coordination & Federated Model Management',
      'Automated Clash Detection & Resolution (Navisworks / Solibri)',
      'Fabrication & Shop Drawings Generation',
      'As-Built 3D Laser Scan-to-BIM Conversion',
      'Parametric Revit Family (BIM Content) Creation',
      'BIM Execution Plan (BEP) & Project Documentation'
    ],
    deliverables: [
      'Navisworks Clash Reports & Matrix',
      'LOD 400 Coordinated Spool & Installation Drawings',
      'Quantity Take-Off (QTO) & Bill of Materials (BOM)',
      'Federated IFC & RVT Master Models',
      'COBie & Facilities Management Asset Data'
    ],
    workflow: [
      {
        step: '01',
        title: 'Project Initiation & BEP Alignment',
        description: 'Review project specifications, establish level of development (LOD), grid coordinates, and clash tolerance thresholds.'
      },
      {
        step: '02',
        title: '3D Discipline Modeling',
        description: 'Develop detailed architectural, structural, and MEP Revit models using verified engineering equipment schedules.'
      },
      {
        step: '03',
        title: 'Clash Detection & Multi-Trade Coordination',
        description: 'Run clash tests between ductwork, piping, cable trays, and structural beams to resolve spatial conflicts virtually.'
      },
      {
        step: '04',
        title: 'Shop Drawings & Field Deliverables',
        description: 'Extract fabrication sheets, elevation sections, penetrations, and installation drawings with exact dimensions.'
      }
    ]
  },
  {
    id: 'service-mep',
    slug: 'mep',
    title: 'MEP Services',
    category: 'mep',
    categoryLabel: 'Mechanical, Electrical & Plumbing',
    shortDescription: 'Advanced MEP design covering HVAC, Fire Fighting, Electrical LV/ELV, Water Supply, and Drainage engineering.',
    fullDescription: 'Our MEP engineering consultancy delivers optimized, energy-efficient building systems that meet international safety codes (ASHRAE, NFPA, IEC, IPC). From high-rise residential towers to mission-critical data centers and hospitals, we ensure comfort, safety, and operational sustainability.',
    iconName: 'engineering',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWaSaE5BwGICsidMFEavMw-qXaWXDL_inzzlBHD0n39JrYWVkdpSSlxr5qG6ecSYa4E-v4u_68cd_pmMa1Iaa6c2MlUXrOx5dYsq1IZXNc8zTLXj17quGQTxyBBOd2Y8ABOmHHDKj-gTbzr3TlnIhCmvbP1a4L5_cITsYNiLDjUe2bEVDEl4v9nCHXQEmG4GqMBTYdlf0wxcSyT0tMpEcYwCjpe-N5sQ5c-SCbRPnZ5gakRzowH1Azkw',
    capabilities: [
      'HVAC Systems: Chilled Water, VRV/VRF, Smoke Evacuation, Clean Rooms',
      'Fire Fighting: Automatic Sprinklers, Wet/Dry Risers, Foam & Clean Agent Systems',
      'Electrical LV: Substation, Transformer, DG Sizing, Busduct & Power Panels',
      'Electrical ELV: Fire Alarm, IP CCTV, Access Control, PA & BMS Automation',
      'Plumbing: Hydro-pneumatic Booster Water Systems, Solar Heating & Rainwater',
      'Drainage & Sewerage: Gravity Sanitary, Sump Pits & Sewage Treatment Plants'
    ],
    deliverables: [
      'Design Basis Reports (DBR) & Load Calculations',
      'Equipment Schedules & Technical Data Sheets',
      'Single Line Diagrams (SLD) & Schematics',
      'Tender Drawings, Technical Specifications & BOQs',
      'Authority Approval & Code Compliance Documentation'
    ],
    workflow: [
      {
        step: '01',
        title: 'Requirement Analysis & Load Sizing',
        description: 'Calculate heating/cooling loads, electrical demand, water supply requirements, and fire hazard classifications.'
      },
      {
        step: '02',
        title: 'Schematic System Design',
        description: 'Formulate system architecture, plant room layouts, riser shafts, and primary distribution strategies.'
      },
      {
        step: '03',
        title: 'Detailed Engineering & Sizing',
        description: 'Perform hydraulic calculations, duct sizing, cable voltage drop checks, and acoustic/vibration mitigation.'
      },
      {
        step: '04',
        title: 'Detailed Production & BOQ',
        description: 'Finalize coordinated engineering layouts, single line diagrams, bill of quantities, and construction specs.'
      }
    ]
  },
  {
    id: 'service-solidworks',
    slug: 'solidworks',
    title: 'SOLIDWORKS Services',
    category: 'solidworks',
    categoryLabel: 'SOLIDWORKS & Mechanical Design',
    shortDescription: 'Precision 3D parametric product modeling, complex assemblies, sheet metal tooling, and FEA simulation.',
    fullDescription: 'Safranova Solutions provides world-class mechanical engineering and product design in SOLIDWORKS. We transform conceptual sketches and industrial designs into robust parametric 3D models, stress-validated dynamic assemblies, and ASME Y14.5 compliant production drawings for rapid manufacturing.',
    iconName: 'view_in_ar',
    image: '/images/solidworks_showcase.jpg',
    capabilities: [
      'Parametric 3D Part & Complex Assembly Modeling',
      'Precision Sheet Metal & Enclosure Design',
      'Structural Weldments & Frame Engineering',
      'Plastic Injection Mold & Tooling Design',
      'FEA Structural Stress, Thermal & Kinematic Motion Simulation',
      'ASME Y14.5 GD&T Manufacturing & Fabrication Drawings',
      'Design for Manufacturability & Assembly (DFM / DFA)'
    ],
    deliverables: [
      'Parametric SOLIDWORKS Part (.SLDPRT) & Assembly (.SLDASM) Files',
      'Production-Ready Manufacturing Drawings (.SLDDRW / DWG / PDF)',
      'STEP, IGES, Parasolid & STL 3D Files for CNC / 3D Printing',
      'FEA Stress Analysis & Factor of Safety Validation Reports',
      'Complete Bill of Materials (BOM) & Cut Lists'
    ],
    workflow: [
      {
        step: '01',
        title: 'Design Requirements & Concept Feasibility',
        description: 'Review product specifications, load criteria, material constraints, and manufacturing processes.'
      },
      {
        step: '02',
        title: 'Parametric 3D CAD Modeling & Assembly',
        description: 'Build fully parametric 3D parts, mate dynamic assemblies, and optimize geometry for manufacturing.'
      },
      {
        step: '03',
        title: 'FEA Simulation & Mechanical Validation',
        description: 'Simulate structural stresses, thermal performance, and dynamic motion to verify factor of safety.'
      },
      {
        step: '04',
        title: 'Manufacturing Drawings & Production Release',
        description: 'Generate fully annotated ASME Y14.5 drawings, fabrication cut sheets, and standard export formats.'
      }
    ]
  },
  {
    id: 'service-it',
    slug: 'it',
    title: 'IT Services',
    category: 'it',
    categoryLabel: 'Information Technology Solutions',
    shortDescription: 'Enterprise website development, cross-platform mobile apps, cloud architecture, and custom engineering software.',
    fullDescription: 'Beyond physical infrastructure, Safranova Solutions delivers modern digital solutions tailored for engineering, construction, and enterprise corporations. We build performant web platforms, interactive BIM model viewers, mobile job-site tracking apps, and cloud database integrations.',
    iconName: 'code',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-0bFEfCCR6cHDTxUPiZ1pUUk74VCh7o5TGPG43ZZZr_48y7dXMaxPpgX_HrKAxFeXUgfIMQ4NTJLxjYs7Uf4jNNDsirff-ZYzG2aLybL-wEoxZs8CKNjo6FPTKm8aMIWcXo1LMkKBSHS8YyG69MYamb0Dz-TOPeMyxJ_23wrnxOCWJGi5f4JlS62CbApx1XbdCOLXXqTXSfZE9BGXWhtdDKuF7uUcO8au1oh08XK4q6gAapa1DxifIw',
    capabilities: [
      'Enterprise Responsive Website & Web App Development',
      'Cross-Platform iOS & Android Mobile App Engineering',
      'Custom Engineering Software & Calculation Engines',
      'Web-Based BIM & 3D Model Visualization (Three.js / Autodesk Platform Services)',
      'Secure Cloud Architecture, AWS/GCP Deployment & DevOps',
      'Enterprise Database Architecture & Microservices'
    ],
    deliverables: [
      'Responsive, SEO-Optimized Web Applications',
      'Compiled Native iOS & Android Binaries',
      'Full Source Code Repository with CI/CD Automation',
      'Interactive 3D Web Visualization Tools',
      'System Architecture & API Documentation'
    ],
    workflow: [
      {
        step: '01',
        title: 'Discovery & UX Architecture',
        description: 'Map user journeys, system requirements, wireframes, and secure technical stack architecture.'
      },
      {
        step: '02',
        title: 'UI Design & Component System',
        description: 'Develop high-fidelity prototypes and design systems adhering to brand tokens and accessibility standards.'
      },
      {
        step: '03',
        title: 'Agile Full-Stack Engineering',
        description: 'Build modular frontends, robust API endpoints, secure authentication, and database schemas.'
      },
      {
        step: '04',
        title: 'QA, Security & Cloud Deployment',
        description: 'Automated testing, vulnerability scans, performance benchmarking, and production cloud release.'
      }
    ]
  }
];
