import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface SyllabusItem {
  module: string;
  title: string;
  category: string;
  icon: string;
  details?: string;
}

export const HVAC_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Introduction to MEP Engineering',
    category: 'Foundations',
    icon: 'engineering',
  },
  {
    module: '02',
    title: 'Engineering Drawing Interpretation',
    category: 'Blueprints',
    icon: 'architecture',
  },
  {
    module: '03',
    title: 'AutoCAD Fundamentals for HVAC Drafting',
    category: 'CAD Drafting',
    icon: 'draw',
  },
  {
    module: '04',
    title: 'HVAC Systems and Refrigeration Fundamentals',
    category: 'Thermodynamics',
    icon: 'ac_unit',
  },
  {
    module: '05',
    title: 'Heating and Cooling Load for design engineer',
    category: 'Thermal Analysis',
    icon: 'thermostat',
  },
  {
    module: '06',
    title: 'Airflow and Ventilation Requirements',
    category: 'Indoor Air Quality',
    icon: 'air',
  },
  {
    module: '07',
    title: 'Duct Sizing and Ductwork Layouts',
    category: 'Duct Design',
    icon: 'view_in_ar',
  },
  {
    module: '08',
    title: 'Supply, Return, and Exhaust Air Systems',
    category: 'Air Distribution',
    icon: 'swap_horiz',
  },
  {
    module: '09',
    title: 'Air Handling Units (AHU) and HVAC Equipment',
    category: 'Equipment Selection',
    icon: 'precision_manufacturing',
  },
  {
    module: '10',
    title: 'Dampers, Diffusers, Grilles, and VAV Boxes',
    category: 'Air Terminals',
    icon: 'tune',
  },
  {
    module: '11',
    title: 'Chilled Water and Refrigerant Piping',
    category: 'Hydronics & Piping',
    icon: 'water_drop',
  },
  {
    module: '12',
    title: 'HVAC Plant Room Layouts',
    category: 'Plant Room',
    icon: 'apartment',
  },
  {
    module: '13',
    title: 'Revit MEP Fundamentals',
    category: 'BIM Software',
    icon: 'devices',
  },
  {
    module: '14',
    title: '3D HVAC Modeling and System Routing',
    category: '3D Modeling',
    icon: '3d_rotation',
  },
  {
    module: '15',
    title: 'BIM Coordination and Clash Detection',
    category: 'Coordination',
    icon: 'rule',
  },
  {
    module: '16',
    title: 'HVAC Shop Drawings and As-Built Documentation',
    category: 'Documentation',
    icon: 'description',
  },
  {
    module: '17',
    title: 'Bill of Quantities (BOQ) and Material Estimation',
    category: 'Estimation',
    icon: 'calculate',
  },
  {
    module: '18',
    title: 'Practical HVAC Design Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const FIRE_FIGHTING_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Introduction to Fire Protection Engineering',
    category: 'Foundations',
    icon: 'local_fire_department',
  },
  {
    module: '02',
    title: 'Fire Safety Principles and Building Codes',
    category: 'Codes & Safety',
    icon: 'policy',
  },
  {
    module: '03',
    title: 'Fire Fighting Symbols and Engineering Drawings',
    category: 'Blueprints',
    icon: 'architecture',
  },
  {
    module: '04',
    title: 'AutoCAD for Fire Fighting Drafting',
    category: 'CAD Drafting',
    icon: 'draw',
  },
  {
    module: '05',
    title: 'Fire Hazard Classification Fundamentals',
    category: 'Hazard Analysis',
    icon: 'warning',
  },
  {
    module: '06',
    title: 'Fire Sprinkler System Layouts',
    category: 'Sprinkler Systems',
    icon: 'water_drop',
  },
  {
    module: '07',
    title: 'Wet-Pipe and Dry-Pipe Systems',
    category: 'Sprinkler Systems',
    icon: 'plumbing',
  },
  {
    module: '08',
    title: 'Sprinkler Head Placement and Coverage',
    category: 'Sprinkler Systems',
    icon: 'shower',
  },
  {
    module: '09',
    title: 'Fire Hydrant and Hose Cabinet Layouts',
    category: 'Hydrant Networks',
    icon: 'emergency',
  },
  {
    module: '10',
    title: 'Fire Pump Room Layouts',
    category: 'Pump Room',
    icon: 'precision_manufacturing',
  },
  {
    module: '11',
    title: 'Fire Water Storage Tank Connections',
    category: 'Water Storage',
    icon: 'water_damage',
  },
  {
    module: '12',
    title: 'Fire Fighting Piping and Equipment',
    category: 'Piping & Equipment',
    icon: 'construction',
  },
  {
    module: '13',
    title: 'Revit MEP Fire Protection Modeling',
    category: 'BIM Software',
    icon: 'devices',
  },
  {
    module: '14',
    title: 'BIM Coordination and Clash Detection',
    category: 'Coordination',
    icon: 'rule',
  },
  {
    module: '15',
    title: 'Fire Fighting Shop Drawings',
    category: 'Documentation',
    icon: 'description',
  },
  {
    module: '16',
    title: 'Material Take-Off and BOQ',
    category: 'Estimation',
    icon: 'calculate',
  },
  {
    module: '17',
    title: 'Practical Fire Fighting Design Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const LV_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Electrical Engineering Fundamentals',
    category: 'Foundations',
    icon: 'electric_bolt',
  },
  {
    module: '02',
    title: 'Single-Phase and Three-Phase Power',
    category: 'Power Systems',
    icon: 'bolt',
  },
  {
    module: '03',
    title: 'Electrical Symbols and Legends',
    category: 'Schematics',
    icon: 'architecture',
  },
  {
    module: '04',
    title: 'Single-Line Diagrams (SLD)',
    category: 'Schematics',
    icon: 'schema',
  },
  {
    module: '05',
    title: 'Electrical Codes and Safety Standards',
    category: 'Codes & Safety',
    icon: 'policy',
  },
  {
    module: '06',
    title: 'Lighting Layout with Fixtures and Switches',
    category: 'Lighting Design',
    icon: 'lightbulb',
  },
  {
    module: '07',
    title: 'Small Power and Receptacle Layouts',
    category: 'Power Layouts',
    icon: 'power',
  },
  {
    module: '08',
    title: 'Electrical Circuit Distribution',
    category: 'Circuiting',
    icon: 'alt_route',
  },
  {
    module: '09',
    title: 'Distribution Board (DB) Layouts',
    category: 'Distribution',
    icon: 'grid_view',
  },
  {
    module: '10',
    title: 'Panel Board Schedules',
    category: 'Distribution',
    icon: 'table_chart',
  },
  {
    module: '11',
    title: 'Cable Tray , Conduit Layouts and Electrical Containment',
    category: 'Containment',
    icon: 'view_in_ar',
  },
  {
    module: '12',
    title: 'Revit MEP Electrical Modeling',
    category: 'BIM Software',
    icon: 'devices',
  },
  {
    module: '13',
    title: 'Electrical Circuiting and Panel Connections',
    category: 'Circuiting',
    icon: 'cable',
  },
  {
    module: '14',
    title: 'Electrical BIM Coordination',
    category: 'Coordination',
    icon: 'rule',
  },
  {
    module: '15',
    title: 'Electrical Shop Drawings and BOQ',
    category: 'Documentation',
    icon: 'description',
  },
  {
    module: '16',
    title: 'Practical Electrical Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const ELV_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Introduction to ELV Systems',
    category: 'Foundations',
    icon: 'settings_input_component',
  },
  {
    module: '02',
    title: 'ELV Symbols and Technical Drawings',
    category: 'Schematics',
    icon: 'architecture',
  },
  {
    module: '03',
    title: 'Telephone and Data Network Layouts',
    category: 'Data Networks',
    icon: 'lan',
  },
  {
    module: '04',
    title: 'CCTV Camera Layouts',
    category: 'Surveillance',
    icon: 'videocam',
  },
  {
    module: '05',
    title: 'Access Control Systems',
    category: 'Security Systems',
    icon: 'badge',
  },
  {
    module: '06',
    title: 'Fire Alarm System Layouts',
    category: 'Life Safety',
    icon: 'notifications_active',
  },
  {
    module: '07',
    title: 'Public Address and Voice Alarm Systems',
    category: 'Acoustics & PA',
    icon: 'volume_up',
  },
  {
    module: '08',
    title: 'ELV Cable Tray and Conduit Routing',
    category: 'Containment',
    icon: 'view_in_ar',
  },
  {
    module: '09',
    title: 'Revit MEP ELV Modeling Concepts',
    category: 'BIM Software',
    icon: 'devices',
  },
  {
    module: '10',
    title: 'LV and ELV Coordination',
    category: 'Coordination',
    icon: 'rule',
  },
  {
    module: '11',
    title: 'ELV Shop Drawings',
    category: 'Documentation',
    icon: 'description',
  },
  {
    module: '12',
    title: 'Equipment Schedules and Material Estimation',
    category: 'Estimation',
    icon: 'calculate',
  },
  {
    module: '13',
    title: 'Practical ELV Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const PLUMBING_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Introduction to Plumbing Engineering',
    category: 'Foundations',
    icon: 'plumbing',
  },
  {
    module: '02',
    title: 'Plumbing Symbols and Engineering Drawings',
    category: 'Schematics',
    icon: 'architecture',
  },
  {
    module: '03',
    title: 'Plumbing Codes and Standards',
    category: 'Codes & Safety',
    icon: 'policy',
  },
  {
    module: '04',
    title: 'Water Supply System Fundamentals',
    category: 'Water Supply',
    icon: 'water_drop',
  },
  {
    module: '05',
    title: 'Water Distribution Pipe Sizing Layouts',
    category: 'Pipe Sizing',
    icon: 'alt_route',
  },
  {
    module: '06',
    title: 'Valves, Water Meters, and Backflow Prevention',
    category: 'Valves & Controls',
    icon: 'tune',
  },
  {
    module: '07',
    title: 'Overhead and Underground Water Tanks',
    category: 'Water Storage',
    icon: 'water_damage',
  },
  {
    module: '08',
    title: 'Domestic Water Transfer Pumps',
    category: 'Pumps & Pressure',
    icon: 'precision_manufacturing',
  },
  {
    module: '09',
    title: 'Hydro-Pneumatic Booster Systems',
    category: 'Pumps & Pressure',
    icon: 'speed',
  },
  {
    module: '10',
    title: 'Revit MEP Plumbing Modeling',
    category: 'BIM Software',
    icon: 'devices',
  },
  {
    module: '11',
    title: 'BIM Coordination and Clash Detection',
    category: 'Coordination',
    icon: 'rule',
  },
  {
    module: '12',
    title: 'Plumbing Shop Drawings and Riser Diagrams',
    category: 'Documentation',
    icon: 'description',
  },
  {
    module: '13',
    title: 'Material Estimation and BOQ',
    category: 'Estimation',
    icon: 'calculate',
  },
  {
    module: '14',
    title: 'Practical Plumbing Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const DRAINAGE_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Introduction to Drainage Engineering',
    category: 'Foundations',
    icon: 'plumbing',
  },
  {
    module: '02',
    title: 'Drainage Symbols and Technical Drawings',
    category: 'Schematics',
    icon: 'architecture',
  },
  {
    module: '03',
    title: 'Soil and Waste Water Systems',
    category: 'Waste Systems',
    icon: 'delete_outline',
  },
  {
    module: '04',
    title: 'Drainage Pipe Routing',
    category: 'Pipe Routing',
    icon: 'alt_route',
  },
  {
    module: '05',
    title: 'Drainage Slope Calculations',
    category: 'Hydraulics',
    icon: 'trending_down',
  },
  {
    module: '06',
    title: 'Soil and Waste Pipe Stacks',
    category: 'Riser Stacks',
    icon: 'view_column',
  },
  {
    module: '07',
    title: 'Floor Drains and Cleanouts',
    category: 'Fixtures & Cleanouts',
    icon: 'filter_alt',
  },
  {
    module: '08',
    title: 'Traps and Interceptors',
    category: 'Traps & Interceptors',
    icon: 'tune',
  },
  {
    module: '09',
    title: 'Vent Pipe Layouts',
    category: 'Vent Systems',
    icon: 'air',
  },
  {
    module: '10',
    title: 'Rainwater and Stormwater Drainage',
    category: 'Stormwater',
    icon: 'cloud',
  },
  {
    module: '11',
    title: 'Rainwater Harvesting Systems',
    category: 'Sustainability',
    icon: 'water_drop',
  },
  {
    module: '12',
    title: 'Manholes and Inspection Chambers',
    category: 'External Works',
    icon: 'grid_view',
  },
  {
    module: '13',
    title: 'Septic Tanks and External Drainage',
    category: 'External Works',
    icon: 'inventory_2',
  },
  {
    module: '14',
    title: 'Revit MEP Drainage Modeling',
    category: 'BIM Software',
    icon: 'devices',
  },
  {
    module: '15',
    title: 'Sloping Pipe Routing and Fittings',
    category: '3D Modeling',
    icon: '3d_rotation',
  },
  {
    module: '16',
    title: 'Drainage BIM Coordination',
    category: 'Coordination',
    icon: 'rule',
  },
  {
    module: '17',
    title: 'Drainage Shop Drawings and Invert Levels',
    category: 'Documentation',
    icon: 'description',
  },
  {
    module: '18',
    title: 'Material Estimation and BOQ',
    category: 'Estimation',
    icon: 'calculate',
  },
  {
    module: '19',
    title: 'Practical Drainage Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const SOLIDWORKS_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Introduction to SOLIDWORKS',
    category: 'Foundations',
    icon: 'token',
  },
  {
    module: '02',
    title: 'User Interface and Design Environment',
    category: 'Environment',
    icon: 'desktop_windows',
  },
  {
    module: '03',
    title: 'Sketching Tools and Constraints',
    category: '2D Sketching',
    icon: 'edit',
  },
  {
    module: '04',
    title: 'Geometric Relations and Dimensions',
    category: '2D Sketching',
    icon: 'straighten',
  },
  {
    module: '05',
    title: '2D Sketch Creation',
    category: '2D Sketching',
    icon: 'draw',
  },
  {
    module: '06',
    title: 'Extrude and Revolve Features',
    category: '3D Features',
    icon: 'view_in_ar',
  },
  {
    module: '07',
    title: 'Sweeps and Lofts',
    category: '3D Features',
    icon: 'shape_line',
  },
  {
    module: '08',
    title: 'Fillets, Chamfers, and Pattern Features',
    category: 'Part Detailing',
    icon: 'grid_view',
  },
  {
    module: '09',
    title: 'Parametric Part Modeling',
    category: 'Part Modeling',
    icon: 'layers',
  },
  {
    module: '10',
    title: 'Mechanical Component Design',
    category: 'Component Design',
    icon: 'settings',
  },
  {
    module: '11',
    title: 'Assembly Modeling',
    category: 'Assembly Design',
    icon: 'handyman',
  },
  {
    module: '12',
    title: 'Mates and Assembly Constraints',
    category: 'Assembly Design',
    icon: 'link',
  },
  {
    module: '13',
    title: 'Interference Detection',
    category: 'Validation',
    icon: 'rule',
  },
  {
    module: '14',
    title: '2D Engineering Drawing Creation',
    category: 'Drafting',
    icon: 'architecture',
  },
  {
    module: '15',
    title: 'Section, Detail, and Auxiliary Views',
    category: 'Drafting Views',
    icon: 'photo_camera_back',
  },
  {
    module: '16',
    title: 'Dimensioning and Annotation',
    category: 'Annotations',
    icon: 'description',
  },
  {
    module: '17',
    title: 'Design Modifications and Model Validation',
    category: 'Validation',
    icon: 'fact_check',
  },
  {
    module: '18',
    title: 'Practical Mechanical Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const WEB_DEV_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'HTML5 Fundamentals',
    category: 'Foundations',
    icon: 'html',
  },
  {
    module: '02',
    title: 'CSS3 and Website Styling',
    category: 'Styling & CSS',
    icon: 'css',
  },
  {
    module: '03',
    title: 'Responsive Web Design',
    category: 'Responsive Design',
    icon: 'devices',
  },
  {
    module: '04',
    title: 'JavaScript Fundamentals',
    category: 'JavaScript',
    icon: 'javascript',
  },
  {
    module: '05',
    title: 'DOM Manipulation and Events',
    category: 'JavaScript',
    icon: 'touch_app',
  },
  {
    module: '06',
    title: 'React.js Fundamentals',
    category: 'Frontend Framework',
    icon: 'code_blocks',
  },
  {
    module: '07',
    title: 'Components, Props, and State',
    category: 'Frontend Framework',
    icon: 'layers',
  },
  {
    module: '08',
    title: 'API Integration',
    category: 'Frontend & APIs',
    icon: 'api',
  },
  {
    module: '09',
    title: 'Backend Development Fundamentals',
    category: 'Backend Development',
    icon: 'terminal',
  },
  {
    module: '10',
    title: 'Node.js and Express.js',
    category: 'Backend Development',
    icon: 'dns',
  },
  {
    module: '11',
    title: 'Database Fundamentals',
    category: 'Databases',
    icon: 'database',
  },
  {
    module: '12',
    title: 'Authentication and Form Validation',
    category: 'Security & Auth',
    icon: 'verified_user',
  },
  {
    module: '13',
    title: 'Website Testing and Debugging',
    category: 'Testing & QA',
    icon: 'bug_report',
  },
  {
    module: '14',
    title: 'Domain and Hosting Fundamentals',
    category: 'DevOps & Hosting',
    icon: 'cloud',
  },
  {
    module: '15',
    title: 'Website Deployment',
    category: 'DevOps & Hosting',
    icon: 'rocket_launch',
  },
  {
    module: '16',
    title: 'Practical Website Development Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export const MOBILE_DEV_SYLLABUS: SyllabusItem[] = [
  {
    module: '01',
    title: 'Dart Programming Fundamentals',
    category: 'Dart Language',
    icon: 'terminal',
  },
  {
    module: '02',
    title: 'Object-Oriented Programming Fundamentals',
    category: 'Dart Language',
    icon: 'data_object',
  },
  {
    module: '03',
    title: 'Flutter SDK and Development Environment',
    category: 'Environment',
    icon: 'install_desktop',
  },
  {
    module: '04',
    title: 'Flutter Widgets and UI Components',
    category: 'UI Components',
    icon: 'widgets',
  },
  {
    module: '05',
    title: 'Rows, Columns, Containers, and Layouts',
    category: 'UI Layouts',
    icon: 'view_quilt',
  },
  {
    module: '06',
    title: 'Forms and User Input',
    category: 'Forms & Inputs',
    icon: 'input',
  },
  {
    module: '07',
    title: 'Navigation Between Screens',
    category: 'Navigation',
    icon: 'alt_route',
  },
  {
    module: '08',
    title: 'State Management Fundamentals',
    category: 'State Management',
    icon: 'sync',
  },
  {
    module: '09',
    title: 'REST API Integration',
    category: 'Network & APIs',
    icon: 'api',
  },
  {
    module: '10',
    title: 'Firebase Integration',
    category: 'Backend & Cloud',
    icon: 'cloud_sync',
  },
  {
    module: '11',
    title: 'Authentication and User Management',
    category: 'Security & Auth',
    icon: 'verified_user',
  },
  {
    module: '12',
    title: 'Database and Cloud Data Storage',
    category: 'Databases',
    icon: 'database',
  },
  {
    module: '13',
    title: 'Application Testing and Debugging',
    category: 'Testing & QA',
    icon: 'bug_report',
  },
  {
    module: '14',
    title: 'Android Application Build and Release',
    category: 'Build & Release',
    icon: 'android',
  },
  {
    module: '15',
    title: 'Practical Mobile App Development Project',
    category: 'Capstone Project',
    icon: 'verified',
  },
];

export type SyllabusType = 'hvac' | 'fire-fighting' | 'lv' | 'elv' | 'plumbing' | 'drainage' | 'solidworks' | 'web-dev' | 'mobile-dev';

interface SecureSyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseType?: SyllabusType;
  onOpenEnquiry?: (subject?: string) => void;
}

export const SecureSyllabusModal: React.FC<SecureSyllabusModalProps> = ({
  isOpen,
  onClose,
  courseType = 'hvac',
  onOpenEnquiry,
}) => {
  const [isBlankWhite, setIsBlankWhite] = useState(false);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  // Direct DOM references for instantaneous, zero-latency synchronous blanking
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const blankWhiteOverlayRef = useRef<HTMLDivElement>(null);
  const contentInnerRef = useRef<HTMLDivElement>(null);

  const isFireFighting = courseType === 'fire-fighting';
  const isLv = courseType === 'lv';
  const isElv = courseType === 'elv';
  const isPlumbing = courseType === 'plumbing';
  const isDrainage = courseType === 'drainage';
  const isSolidworks = courseType === 'solidworks';
  const isWebDev = courseType === 'web-dev';
  const isMobileDev = courseType === 'mobile-dev';

  const currentSyllabus = isMobileDev
    ? MOBILE_DEV_SYLLABUS
    : isWebDev
      ? WEB_DEV_SYLLABUS
      : isSolidworks
        ? SOLIDWORKS_SYLLABUS
        : isDrainage
          ? DRAINAGE_SYLLABUS
          : isPlumbing
            ? PLUMBING_SYLLABUS
            : isElv
              ? ELV_SYLLABUS
              : isLv
                ? LV_SYLLABUS
                : isFireFighting
                  ? FIRE_FIGHTING_SYLLABUS
                  : HVAC_SYLLABUS;

  const courseTitle = isMobileDev
    ? 'Mobile App Development Course Syllabus'
    : isWebDev
      ? 'Website Development Course Syllabus'
      : isSolidworks
        ? 'SOLIDWORKS 3D Mechanical Design Syllabus'
        : isDrainage
          ? 'Drainage & Sanitary Systems Design Syllabus'
          : isPlumbing
            ? 'Plumbing Design & Water Supply Systems Syllabus'
            : isElv
              ? 'ELV Systems Course Syllabus'
              : isLv
                ? 'LV Electrical Systems Course Syllabus'
                : isFireFighting
                  ? 'Fire Fighting Course Syllabus'
                  : 'HVAC Course Syllabus';



  const courseDescription = isMobileDev
    ? '15 practical, industry-standard modules covering Dart, Flutter UI, state management, REST APIs, Firebase & Android production release.'
    : isWebDev
      ? '16 practical, industry-standard modules covering modern HTML5, CSS3, JavaScript, React.js, Node.js backend, databases, and deployment.'
      : isSolidworks
        ? '18 comprehensive, practical modules covering 2D sketching, parametric part modeling, assembly mates, interference detection & production drawings.'
        : isDrainage
          ? '19 practical, industry-standard modules covering sanitary drainage, soil & waste stacks, vent piping, rainwater harvesting & Revit MEP sloping pipe modeling.'
          : isPlumbing
            ? '14 practical, industry-standard modules covering water distribution sizing, booster pumps, storage tanks & Revit MEP plumbing modeling.'
            : isElv
              ? '13 practical, industry-standard modules covering CCTV, access control, fire alarm networks, data layouts & Revit MEP ELV modeling.'
              : isLv
                ? '16 practical, industry-standard modules covering single-line diagrams, distribution boards, lighting layouts, cable trays & Revit MEP electrical modeling.'
                : isFireFighting
                  ? '18 practical, industry-standard modules covering fire defense codes, sprinkler networks, hydrant circuits & 3D BIM modeling.'
                  : '18 comprehensive, job-ready modules covering thermal load calculations, duct design, plant layouts & 3D BIM modeling.';

  const enquiryCourseTitle = isMobileDev
    ? 'IT Course - Mobile App Development'
    : isWebDev
      ? 'IT Course - Website Development'
      : isSolidworks
        ? 'Course - SOLIDWORKS 3D Design'
        : isDrainage
          ? 'MEP Course - Drainage Systems'
          : isPlumbing
            ? 'MEP Course - Water Supply Systems'
            : isElv
              ? 'MEP Course - ELV Systems'
              : isLv
                ? 'MEP Course - LV Systems'
                : isFireFighting
                  ? 'MEP Course - Fire Fighting Systems'
                  : 'MEP Course - HVAC Design & Engineering';

  const enquiryButtonLabel = isMobileDev
    ? 'Enquire for Mobile App Course'
    : isWebDev
      ? 'Enquire for Website Development Course'
      : isSolidworks
        ? 'Enquire for SOLIDWORKS Course'
        : isDrainage
          ? 'Enquire for Drainage Systems Course'
          : isPlumbing
            ? 'Enquire for Plumbing & Water Supply Course'
            : isElv
              ? 'Enquire for ELV Systems Course'
              : isLv
                ? 'Enquire for LV Systems Course'
                : isFireFighting
                  ? 'Enquire for Fire Fighting Course'
                  : 'Enquire for HVAC Course';

  const restoreTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Instant synchronous DOM blanking (turns into pure blank white box before screenshot grabs frame)
  const turnBlankWhiteImmediate = useCallback(() => {
    if (restoreTimerRef.current) {
      clearTimeout(restoreTimerRef.current);
      restoreTimerRef.current = null;
    }
    if (blankWhiteOverlayRef.current) {
      blankWhiteOverlayRef.current.style.display = 'block';
      blankWhiteOverlayRef.current.style.opacity = '1';
      blankWhiteOverlayRef.current.style.visibility = 'visible';
      blankWhiteOverlayRef.current.style.backgroundColor = '#ffffff';
    }
    if (contentInnerRef.current) {
      contentInnerRef.current.style.opacity = '0';
      contentInnerRef.current.style.visibility = 'hidden';
    }
    if (modalBoxRef.current) {
      modalBoxRef.current.style.backgroundColor = '#ffffff';
    }

    // Clear system clipboard if user pressed PrintScreen
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('');
      }
    } catch {
      // ignore
    }

    setIsBlankWhite(true);
  }, []);

  // Restore content once window is safely refocused and capture tool closed
  const restoreContentImmediate = useCallback(() => {
    if (restoreTimerRef.current) {
      clearTimeout(restoreTimerRef.current);
    }
    restoreTimerRef.current = setTimeout(() => {
      if (blankWhiteOverlayRef.current) {
        blankWhiteOverlayRef.current.style.display = 'none';
        blankWhiteOverlayRef.current.style.opacity = '0';
        blankWhiteOverlayRef.current.style.visibility = 'hidden';
      }
      if (contentInnerRef.current) {
        contentInnerRef.current.style.opacity = '1';
        contentInnerRef.current.style.visibility = 'visible';
      }
      setIsBlankWhite(false);
    }, 250);
  }, []);

  const handleClose = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation();
        e.preventDefault();
      }
      if (restoreTimerRef.current) {
        clearTimeout(restoreTimerRef.current);
        restoreTimerRef.current = null;
      }
      if (blankWhiteOverlayRef.current) {
        blankWhiteOverlayRef.current.style.display = 'none';
        blankWhiteOverlayRef.current.style.opacity = '0';
        blankWhiteOverlayRef.current.style.visibility = 'hidden';
      }
      if (contentInnerRef.current) {
        contentInnerRef.current.style.opacity = '1';
        contentInnerRef.current.style.visibility = 'visible';
      }
      setIsBlankWhite(false);
      setWarningMessage(null);
      onClose();
    },
    [onClose]
  );

  const triggerWarning = useCallback((msg: string) => {
    setWarningMessage(msg);
    setTimeout(() => {
      setWarningMessage(null);
    }, 2600);
  }, []);

  // Prevent background website body scrolling while the syllabus modal is open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isOpen]);

  // Capture Window Blur & Visibility (Triggers synchronously whenever Snipping Tool or screenshot starts)
  useEffect(() => {
    if (!isOpen) {
      if (restoreTimerRef.current) {
        clearTimeout(restoreTimerRef.current);
        restoreTimerRef.current = null;
      }
      if (blankWhiteOverlayRef.current) {
        blankWhiteOverlayRef.current.style.display = 'none';
        blankWhiteOverlayRef.current.style.opacity = '0';
        blankWhiteOverlayRef.current.style.visibility = 'hidden';
      }
      if (contentInnerRef.current) {
        contentInnerRef.current.style.opacity = '1';
        contentInnerRef.current.style.visibility = 'visible';
      }
      setIsBlankWhite(false);
      setWarningMessage(null);
      return;
    }

    const handleWindowBlur = (e: FocusEvent) => {
      // ONLY trigger if the browser window/tab itself lost focus (e.g. Snipping tool, Win+Shift+S, Alt+Tab)
      // Never trigger when an element inside the webpage blurs or receives click focus!
      if (e.target && e.target !== window && e.target !== document) {
        return;
      }
      turnBlankWhiteImmediate();
    };

    const handleWindowFocus = (e: FocusEvent) => {
      if (e.target && e.target !== window && e.target !== document) {
        return;
      }
      restoreContentImmediate();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        turnBlankWhiteImmediate();
      } else {
        restoreContentImmediate();
      }
    };

    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isOpen, turnBlankWhiteImmediate, restoreContentImmediate]);

  // Intercept keyboard shortcuts (PrintScreen, Win+Shift+S, Ctrl+P, Ctrl+C, etc.)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
        return;
      }

      // PrintScreen key
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.keyCode === 44) {
        e.preventDefault();
        turnBlankWhiteImmediate();
        triggerWarning('⚠️ Screenshot prohibited. Showing blank box.');
        return;
      }

      // Windows key or Meta key (e.g. Win + Shift + S snippet tool)
      if (e.key === 'Meta' || e.code === 'MetaLeft' || e.code === 'MetaRight') {
        turnBlankWhiteImmediate();
        return;
      }

      // Win+Shift+S combination detection
      if (e.shiftKey && (e.key === 's' || e.key === 'S')) {
        turnBlankWhiteImmediate();
        return;
      }

      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const cmdKey = isMac ? e.metaKey : e.ctrlKey;

      // Copy / Cut / Print / Save / Source
      if (cmdKey && ['c', 'x', 'p', 's', 'u'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        turnBlankWhiteImmediate();
        triggerWarning('🔒 Content copying and printing are strictly restricted.');
        setTimeout(restoreContentImmediate, 1200);
        return;
      }

      // Dev tools
      if ((cmdKey && e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase())) || e.key === 'F12') {
        e.preventDefault();
        turnBlankWhiteImmediate();
        triggerWarning('🔒 Developer tools disabled in protected view.');
        return;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen' || e.keyCode === 44) {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText('');
          }
        } catch {
          // ignore
        }
        turnBlankWhiteImmediate();
        setTimeout(restoreContentImmediate, 1800);
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
    };
  }, [isOpen, onClose, turnBlankWhiteImmediate, restoreContentImmediate, triggerWarning]);

  // Context menu prevention
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerWarning('🔒 Right-click disabled for proprietary curriculum.');
  };

  // Copy / Cut / Drag prevention
  const handleCopy = (e: React.ClipboardEvent) => {
    e.preventDefault();
    triggerWarning('🔒 Content copying is disabled.');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 select-none overscroll-contain"
          onContextMenu={handleContextMenu}
          onCopy={handleCopy}
          onCut={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{
            userSelect: 'none',
            WebkitUserSelect: 'none',
          }}
        >
          {/* Print media query: displays 100% blank white page */}
          <style>{`
            @media print {
              html, body, #root, #secure-hvac-modal-box {
                background: #ffffff !important;
                background-color: #ffffff !important;
                color: #ffffff !important;
              }
              body * {
                visibility: hidden !important;
                opacity: 0 !important;
                display: none !important;
              }
              #blank-white-screenshot-box {
                display: block !important;
                visibility: visible !important;
                opacity: 1 !important;
                position: fixed !important;
                inset: 0 !important;
                background: #ffffff !important;
                background-color: #ffffff !important;
                z-index: 999999 !important;
              }
            }
          `}</style>

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalBoxRef}
            id="secure-hvac-modal-box"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col relative z-10 overflow-hidden overscroll-contain"
            onClick={(e) => {
              e.stopPropagation();
              if (isBlankWhite) {
                restoreContentImmediate();
              }
            }}
          >
            {/* PURE BLANK WHITE BOX OVERLAY (Captured during any screenshot/capture attempt) */}
            <div
              ref={blankWhiteOverlayRef}
              id="blank-white-screenshot-box"
              style={{
                display: isBlankWhite ? 'block' : 'none',
                backgroundColor: '#ffffff',
                pointerEvents: isBlankWhite ? 'auto' : 'none',
              }}
              className="absolute inset-0 z-50 bg-white cursor-pointer"
              title="Click to resume viewing"
              onClick={restoreContentImmediate}
            />

            {/* Security Warning Notification */}
            <AnimatePresence>
              {warningMessage && !isBlankWhite && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 bg-red-600 text-white text-xs font-semibold rounded-full shadow-lg flex items-center gap-2 pointer-events-none border border-red-400"
                >
                  <span className="material-symbols-outlined text-sm">security</span>
                  <span>{warningMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Inner Content Wrapper (Toggled to visibility: hidden immediately on screenshot trigger) */}
            <div
              ref={contentInnerRef}
              style={{
                visibility: isBlankWhite ? 'hidden' : 'visible',
                opacity: isBlankWhite ? 0 : 1,
              }}
              className="flex flex-col h-full w-full relative z-10 overflow-hidden transition-opacity duration-150"
            >
              {/* Watermark Pattern Layer */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.035] select-none z-0 overflow-hidden flex flex-wrap gap-12 p-8"
                aria-hidden="true"
              >
                {Array.from({ length: 48 }).map((_, i) => (
                  <span
                    key={i}
                    className="font-mono text-xs font-extrabold text-slate-900 -rotate-25 tracking-widest uppercase whitespace-nowrap"
                  >
                    {isMobileDev
                      ? 'SAFRANOVA IT ACADEMY • MOBILE APP SYLLABUS • CONFIDENTIAL'
                      : isWebDev
                        ? 'SAFRANOVA IT ACADEMY • WEB DEVELOPMENT SYLLABUS • CONFIDENTIAL'
                        : isSolidworks
                          ? 'SAFRANOVA ACADEMY • SOLIDWORKS MECHANICAL SYLLABUS • CONFIDENTIAL'
                          : isDrainage
                            ? 'SAFRANOVA MEP • DRAINAGE & SANITARY SYSTEMS SYLLABUS • CONFIDENTIAL'
                            : isPlumbing
                              ? 'SAFRANOVA MEP • PLUMBING & WATER SUPPLY SYLLABUS • CONFIDENTIAL'
                              : isElv
                                ? 'SAFRANOVA MEP • ELV SYSTEMS SYLLABUS • CONFIDENTIAL'
                                : isLv
                                  ? 'SAFRANOVA MEP • LV ELECTRICAL SYLLABUS • CONFIDENTIAL'
                                  : isFireFighting
                                    ? 'SAFRANOVA MEP • FIRE PROTECTION SYLLABUS • CONFIDENTIAL'
                                    : 'SAFRANOVA MEP • HVAC DESIGN SYLLABUS • CONFIDENTIAL'}
                  </span>
                ))}
              </div>

              {/* Header */}
              <div className="relative z-10 px-6 sm:px-8 pt-6 pb-4 border-b border-slate-100 bg-gradient-to-b from-slate-50/80 to-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                      {courseTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      {courseDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                    aria-label="Close modal"
                  >
                    <span className="material-symbols-outlined text-2xl">close</span>
                  </button>
                </div>
              </div>

              {/* Syllabus Content List */}
              <div className="relative z-10 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-3 bg-slate-50/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {currentSyllabus.map((item) => (
                    <div
                      key={item.module}
                      className={`group bg-white rounded-xl p-4 border border-slate-200/80 transition-all flex items-center gap-3.5 relative overflow-hidden ${isMobileDev
                        ? 'hover:border-emerald-400/50 hover:shadow-md'
                        : isWebDev
                          ? 'hover:border-indigo-400/50 hover:shadow-md'
                          : isSolidworks
                            ? 'hover:border-rose-400/50 hover:shadow-md'
                            : isDrainage
                              ? 'hover:border-teal-400/50 hover:shadow-md'
                              : isPlumbing
                                ? 'hover:border-cyan-400/50 hover:shadow-md'
                                : isElv
                                  ? 'hover:border-violet-400/50 hover:shadow-md'
                                  : isLv
                                    ? 'hover:border-amber-400/50 hover:shadow-md'
                                    : isFireFighting
                                      ? 'hover:border-red-400/50 hover:shadow-md'
                                      : 'hover:border-brand-blue/40 hover:shadow-md'
                        }`}
                    >
                      {/* Module Number badge */}
                      <div
                        className={`flex-shrink-0 w-11 h-11 rounded-xl bg-slate-100 text-brand-navy flex flex-col items-center justify-center font-mono font-bold transition-colors border border-slate-200/60 ${isMobileDev
                          ? 'group-hover:bg-emerald-50 group-hover:text-emerald-700'
                          : isWebDev
                            ? 'group-hover:bg-indigo-50 group-hover:text-indigo-700'
                            : isSolidworks
                              ? 'group-hover:bg-rose-50 group-hover:text-rose-700'
                              : isDrainage
                                ? 'group-hover:bg-teal-50 group-hover:text-teal-700'
                                : isPlumbing
                                  ? 'group-hover:bg-cyan-50 group-hover:text-cyan-700'
                                  : isElv
                                    ? 'group-hover:bg-violet-50 group-hover:text-violet-700'
                                    : isLv
                                      ? 'group-hover:bg-amber-50 group-hover:text-amber-700'
                                      : isFireFighting
                                        ? 'group-hover:bg-red-50 group-hover:text-red-600'
                                        : 'group-hover:bg-blue-50 group-hover:text-brand-blue'
                          }`}
                      >
                        <span
                          className={`text-[10px] uppercase text-slate-400 ${isMobileDev
                            ? 'group-hover:text-emerald-600/70'
                            : isWebDev
                              ? 'group-hover:text-indigo-600/70'
                              : isSolidworks
                                ? 'group-hover:text-rose-600/70'
                                : isDrainage
                                  ? 'group-hover:text-teal-600/70'
                                  : isPlumbing
                                    ? 'group-hover:text-cyan-600/70'
                                    : isElv
                                      ? 'group-hover:text-violet-600/70'
                                      : isLv
                                        ? 'group-hover:text-amber-600/70'
                                        : isFireFighting
                                          ? 'group-hover:text-red-500/70'
                                          : 'group-hover:text-brand-blue/70'
                            }`}
                        >
                          MOD
                        </span>
                        <span className="text-sm leading-none font-extrabold">{item.module}</span>
                      </div>

                      {/* Content without first line (category tag & icon removed) */}
                      <div className="flex-1 min-w-0">
                        <h4
                          className={`font-bold text-slate-900 text-sm transition-colors leading-snug ${isMobileDev
                            ? 'group-hover:text-emerald-800'
                            : isWebDev
                              ? 'group-hover:text-indigo-800'
                              : isSolidworks
                                ? 'group-hover:text-rose-800'
                                : isDrainage
                                  ? 'group-hover:text-teal-800'
                                  : isPlumbing
                                    ? 'group-hover:text-cyan-800'
                                    : isElv
                                      ? 'group-hover:text-violet-800'
                                      : isLv
                                        ? 'group-hover:text-amber-800'
                                        : isFireFighting
                                          ? 'group-hover:text-red-700'
                                          : 'group-hover:text-brand-blue'
                            }`}
                        >
                          {item.title}
                        </h4>

                        {item.details && (
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                            {item.details}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Security Protection Notice */}
                <div className="mt-6 p-3.5 rounded-xl bg-blue-50/60 border border-blue-100/80 flex items-start sm:items-center gap-3 text-xs text-slate-600">
                  <span className="material-symbols-outlined text-brand-blue text-lg shrink-0">
                    verified_user
                  </span>
                  <p className="leading-relaxed">
                    <strong className="text-slate-800">Protected Material:</strong> This curriculum is intellectual property of Safranova Solutions Academy. Copying, screenshotting, screen capture, and printing will result in a blank white box.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="relative z-10 px-6 sm:px-8 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="material-symbols-outlined text-emerald-600 text-sm">schedule</span>
                  <span>Fast-track &amp; Regular batches available</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      if (onOpenEnquiry) {
                        onOpenEnquiry(enquiryCourseTitle);
                      }
                    }}
                    className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-white text-xs font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer ${isMobileDev
                      ? 'bg-emerald-700 hover:bg-emerald-800'
                      : isWebDev
                        ? 'bg-indigo-700 hover:bg-indigo-800'
                        : isSolidworks
                          ? 'bg-rose-700 hover:bg-rose-800'
                          : isDrainage
                            ? 'bg-teal-700 hover:bg-teal-800'
                            : isPlumbing
                              ? 'bg-cyan-700 hover:bg-cyan-800'
                              : isElv
                                ? 'bg-violet-700 hover:bg-violet-800'
                                : isLv
                                  ? 'bg-amber-600 hover:bg-amber-700'
                                  : isFireFighting
                                    ? 'bg-red-700 hover:bg-red-800'
                                    : 'bg-brand-blue hover:bg-blue-700'
                      }`}
                  >
                    <span>{enquiryButtonLabel}</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
