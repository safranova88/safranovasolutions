import { Course } from '../types';

export const courses: Course[] = [
  // MEP - Mechanical
  {
    id: 'mep-mech-hvac',
    slug: 'hvac-design-engineering',
    title: 'HVAC Design & Engineering',
    category: 'mep',
    categoryLabel: 'MEP Courses',
    subCategory: 'mechanical',
    subCategoryLabel: 'Mechanical',
    shortDescription: 'Master heating, ventilation, air conditioning design, psychrometric calculations, duct sizing, and chiller plant layouts.',
    fullDescription: 'Comprehensive training program on HVAC engineering covering heat load calculations using HAP, psychrometric chart analysis, duct routing, pipe sizing, chiller plant manager design, and VRF/VRV system integration according to ASHRAE and ISHRAE standards.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDILxeI-jKvhQBQ_2WKM5kf7KrhwT-4q_cD4LYHZ8-MYOCdkwSUiZ6NHTzzI26-0q9yeLuojEUFrsl3bUC15f_osj1lQRpJYuxksXIku3h1E9AkoAftansRt88074h1tc7ozcO5WONJ9SnNTVVQqkAeuJCi8bVpbmdGDyq_Z_sAbiN1KR7JDNULxXmn7NWYQ_4V0q1-2xba8ckjz9UfTuaTK1fxLuLLSQEqo8kuvIn-D4rY7nyF84jZ7A',
    duration: '3 Months (Full-Time / Part-Time)',
    mode: 'Classroom & Live Project Sessions',
    eligibility: 'B.E / B.Tech / Diploma in Mechanical Engineering',
    softwareUsed: ['Autodesk Revit MEP', 'Carrier HAP', 'AutoCAD MEP', 'McQuay DuctSize'],
    learningOutcomes: [
      'Perform detailed cooling and heating load calculations using Carrier HAP',
      'Design air distribution systems, duct sizing, and diffuser selections',
      'Create 3D BIM models of HVAC systems in Revit MEP with clash detection',
      'Design hydronic piping, chilled water systems, and primary/secondary pumping',
      'Produce production-level shop drawings and equipment schedules'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Fundamentals of Thermodynamics & Psychrometry',
        topics: ['Thermodynamic laws and air properties', 'Psychrometric chart analysis and processes', 'Indoor air quality (IAQ) and ASHRAE 62.1 standards']
      },
      {
        moduleTitle: 'Module 2: Cooling & Heating Load Estimation',
        topics: ['Building envelope survey and heat transfer coefficients (U-values)', 'Solar heat gain, internal loads, and occupancy calculations', 'Hands-on calculation with Carrier HAP (Hourly Analysis Program)']
      },
      {
        moduleTitle: 'Module 3: Air Distribution & Duct System Design',
        topics: ['Equal friction and static regain duct sizing methods', 'Diffuser and grille selection with noise criteria (NC)', 'Fire dampers, sound attenuators, and VAV box layouts']
      },
      {
        moduleTitle: 'Module 4: Chilled Water & VRF Systems',
        topics: ['Air-cooled vs Water-cooled chillers', 'Cooling towers and condenser water piping', 'VRF/VRV multi-split selection and piping design']
      },
      {
        moduleTitle: 'Module 5: Revit MEP HVAC Modeling & Live Project',
        topics: ['LOD 350 HVAC duct and pipe modeling', 'Clash detection with Navisworks', 'Shop drawing production, BOQ generation, and drafting']
      }
    ],
    featured: true
  },
  {
    id: 'mep-mech-fire',
    slug: 'fire-fighting-systems-design',
    title: 'Fire Fighting & Protection Systems Design',
    category: 'mep',
    categoryLabel: 'MEP Courses',
    subCategory: 'mechanical',
    subCategoryLabel: 'Mechanical',
    shortDescription: 'Industrial fire protection design including sprinkler hydraulics, standpipe risers, gas suppression, and NFPA standards.',
    fullDescription: 'Comprehensive training in active and passive fire protection systems conforming to NFPA 13, 14, 20 and National Building Code (NBC) guidelines. Covers hydraulic calculations, fire pump room schematics, wet/dry riser design, and clean agent gas suppression.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmqQXROrpdflpPwbI3Spu78MxZ4M4Z7eZLqMasisBd1ru6lV_hl_8I0f66zHC-e_JAH35D8AJ3vI37ftAfdfYW76ga_B7vyzyYKwJ46VFjAwd5MflA0hjCwpC2tDo193JS9daexsJ0WSne4gel9uhxlw4qo4n43-nHd9USN9UaFA-HBiSDnZgH3NLZE4SIEneCu6zsVMHrTWFom3cxjSAjhWbCDHGm_pknUxL50QJEMfkUZqJHTa_afw',
    duration: '2.5 Months',
    mode: 'Classroom & Practical Drafting Studio',
    eligibility: 'B.E / B.Tech / Diploma in Mechanical or Civil',
    softwareUsed: ['Elite FIRE', 'Revit MEP', 'AutoCAD', 'Pipe Flow Expert'],
    learningOutcomes: [
      'Design automatic sprinkler systems according to hazard classifications (NFPA 13)',
      'Calculate water storage and fire pump sizing (NFPA 20)',
      'Design standpipe, hose reel, and external fire hydrant networks',
      'Implement clean agent gas suppression systems (FM-200 / Novec 1230)',
      'Generate coordinated fire protection drawings in 2D and BIM Revit'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Fire Science & Codes (NFPA / NBC)',
        topics: ['Classes of fire and hazard categorization', 'Building fire safety regulations and egress analysis', 'NFPA 13, 14, 20 code requirements']
      },
      {
        moduleTitle: 'Module 2: Sprinkler System Design & Hydraulics',
        topics: ['Sprinkler head types, temperature ratings, and coverage areas', 'Hydraulic calculation methods (Density/Area method)', 'Pipe schedule vs hydraulic calculation using Elite FIRE']
      },
      {
        moduleTitle: 'Module 3: Fire Pump Station & Storage Tanks',
        topics: ['Dedicated fire water tank sizing', 'Main electric, diesel backup, and jockey pump sizing', 'Pump room piping, headers, valves, and flow meters']
      },
      {
        moduleTitle: 'Module 4: Special Hazard Suppression & BIM Integration',
        topics: ['FM200 and Novec clean agent calculations', 'Kitchen hood fire suppression systems', 'Revit MEP fire fighting modeling and shop drawings']
      }
    ],
    featured: true
  },

  // MEP - Electrical
  {
    id: 'mep-elec-lv',
    slug: 'low-voltage-electrical-design',
    title: 'Low Voltage (LV) Electrical Design',
    category: 'mep',
    categoryLabel: 'MEP Courses',
    subCategory: 'electrical',
    subCategoryLabel: 'Electrical',
    shortDescription: 'Power distribution, transformer sizing, DG sets, cable sizing, voltage drop, and switchgear protection design.',
    fullDescription: 'Complete corporate curriculum on Low Voltage electrical infrastructure design. Master building power requirements, transformer and diesel generator sizing, short circuit calculations, cable tray routing, busducts, and lighting design using Dialux.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-w9hCVxYzUInnDT6GIEzkmzaE3hmU9kc1-d3vpKgaLjFaUCxljzr2f_m2ugW9lCDcApoHOI60oWj5oUxK8R3pzCUY6-h_Hs7gY9uy30hEliyBRHl9wKHngDsQaL1m3jchBH-7eGSIYMbGHdqTqijed0vcw5xu01Wb24HO7oFqlcs6Flr9zuMYquibshQBt-DE-dOIejAPnKhabOgUiqPh3vglsIoweUdTfcihztbxoJGlZtFxv3z7tw',
    duration: '3 Months',
    mode: 'Hybrid (Classroom + Workstation Modeling)',
    eligibility: 'B.E / B.Tech / Diploma in Electrical / EEE',
    softwareUsed: ['DIALux evo', 'ETAP', 'Revit MEP', 'AutoCAD Electrical'],
    learningOutcomes: [
      'Design interior and exterior lighting systems complying with lux levels in DIALux',
      'Calculate connected, diversified, and maximum demand electrical loads',
      'Size transformers, backup DG generators, and UPS systems',
      'Perform cable sizing, breaker selection, and short circuit analysis in ETAP',
      'Draft Single Line Diagrams (SLD) and distribution board schedules'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Electrical Fundamentals & Lighting Design',
        topics: ['Illumination standards, lux requirements, and lumens method', 'DIALux evo 3D lighting design and calculation report generation', 'Emergency lighting, escape route planning, and fixture selection']
      },
      {
        moduleTitle: 'Module 2: Power Distribution & Equipment Sizing',
        topics: ['Small power socket layouts and circuiting', 'Transformer sizing, impedance, and fault current calculations', 'Diesel Generator (DG) synchronization and UPS battery bank calculations']
      },
      {
        moduleTitle: 'Module 3: Cable Sizing & Protection Coordination',
        topics: ['Current carrying capacity, derating factors, and voltage drop limits', 'Short circuit current withstand calculation', 'Circuit breaker coordination (MCB, MCCB, ACB) and Single Line Diagrams (SLD)']
      },
      {
        moduleTitle: 'Module 4: Earthing, Lightning Protection & Revit BIM',
        topics: ['Chemical vs plate earthing calculations (IS 3043 / IEEE 80)', 'Lightning protection risk assessment according to IEC 62305', 'Revit Electrical conduit, cable tray, and panel board modeling']
      }
    ],
    featured: true
  },
  {
    id: 'mep-elec-elv',
    slug: 'extra-low-voltage-elv-systems',
    title: 'Extra Low Voltage (ELV) Systems Design',
    category: 'mep',
    categoryLabel: 'MEP Courses',
    subCategory: 'electrical',
    subCategoryLabel: 'Electrical',
    shortDescription: 'Smart building systems including Fire Alarm, CCTV, Access Control, Structured Cabling, PA, and BMS.',
    fullDescription: 'Comprehensive training on modern Building Management Systems (BMS) and ELV infrastructure. Learn addressable fire detection, IP video surveillance, biometric access control, passive optical networks, public address systems, and building automation protocols.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyPFkyhBX7xU3iKYmOHHeiqx7N8h052Zpiozd6p9_mUm9T7bKYkQwV8GRwmpMXVGdEu6ySLGNbRaSmeblnQ6jnm6zdtO7qgyptflGclPn4s7Ted8kOemEuoB2Zn8JkXorYcdc73512H_1ZToPuXfREuQoizuZvdky7AHxf212raN8VrqvW1IIK1o6Vd-kDOHlqB7NTifwRLp6e5U2UU_uX4MsKdth6WUUz_gUcX0z6lkNCLH_qtoRYwg',
    duration: '2.5 Months',
    mode: 'Interactive Lab & BIM Studio',
    eligibility: 'B.E / B.Tech / Diploma in EEE / ECE / Instrumentation',
    softwareUsed: ['AutoCAD', 'Revit MEP', 'BMS Simulator', 'CCTV Field of View Calculator'],
    learningOutcomes: [
      'Design NFPA 72 compliant addressable Fire Alarm and Detection Systems (FADS)',
      'Plan IP-based CCTV surveillance with lens calculation, bandwidth, and storage',
      'Design Access Control Systems (ACS), turnstiles, and intrusion alarm systems',
      'Implement Structured Cabling Systems (SCS) with fiber optic backbone',
      'Understand Building Management System (BMS) points schedule and DDC architecture'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Addressable Fire Detection & Voice Evacuation',
        topics: ['Optical smoke, thermal, and multi-sensor detector layouts', 'Control panel looping, sounder beacons, and manual call points', 'Interface with HVAC dampers, elevators, and access doors']
      },
      {
        moduleTitle: 'Module 2: IP Surveillance & Access Control',
        topics: ['Focal length, angle of view, and resolution calculation', 'NVR/Storage capacity calculations and network bandwidth requirements', 'Card readers, biometric scanners, electromagnetic locks, and controllers']
      },
      {
        moduleTitle: 'Module 3: Structured Cabling & Telecommunications',
        topics: ['TIA/EIA 568 standards for commercial buildings', 'Horizontal cabling (Cat6/Cat6A) and vertical fiber riser design', 'Server room layout, rack elevation, and patch panel connectivity']
      },
      {
        moduleTitle: 'Module 4: Building Management Systems (BMS)',
        topics: ['DDC controller input/output (AI, AO, DI, DO) schedule', 'BACnet and Modbus communication protocols', 'HVAC, lighting, and power monitoring automation graphics']
      }
    ],
    featured: false
  },

  // MEP - Plumbing
  {
    id: 'mep-plumb-water',
    slug: 'water-supply-engineering',
    title: 'Water Supply Engineering & Design',
    category: 'mep',
    categoryLabel: 'MEP Courses',
    subCategory: 'plumbing',
    subCategoryLabel: 'Plumbing',
    shortDescription: 'Potable water demand estimation, booster pump systems, gravity tanks, hot water recirculation, and pipe sizing.',
    fullDescription: 'Specialized plumbing engineering course focused on domestic, flushing, and industrial water distribution. Master Hunter curve fixture unit calculations, static head computations, hydro-pneumatic booster pumping stations, and solar hot water heating systems.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7Q0ch3IS4Qnbo_N0fYVAAaOCVyTIhL-X5EgCVMrNnQI1QdrVc2aTHaTkWZ--5KszASKyY-gbwPBCc7OBNOnzykv8Chcc-BSMVFgCd9c9BEo-LnG3ZZxvasy-fQLPXAGOz1Ur96ZXxry2dx5CGilyAtVOI814F3ed5hsDhFl134mCk6vGFBCRRE1j-FG0yAGPOiNgObo2zvnYtTpypYKqxyitgj89X7tlgH2IjN4OC-EGtuXE28QZ37g',
    duration: '2 Months',
    mode: 'Classroom & Digital Drafting Studio',
    eligibility: 'B.E / B.Tech / Diploma in Civil or Mechanical',
    softwareUsed: ['Revit MEP', 'AutoCAD Plumbing', 'WaterCAD', 'Pipe Flow Expert'],
    learningOutcomes: [
      'Calculate domestic and commercial water storage capacity (UG tank & OH tank)',
      'Determine Water Supply Fixture Units (WSFU) according to IPC and UPC codes',
      'Design hydro-pneumatic booster pump systems with head loss calculations',
      'Design centralized hot water generation and balanced return recirculation loops',
      'Produce comprehensive water supply schematics and isometric riser diagrams'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Water Demand & Storage Sizing',
        topics: ['Per capita consumption criteria across residential and commercial buildings', 'Raw water, treated domestic water, and flushing tank volume sizing', 'Rainwater harvesting collection, filtration, and recharge pits']
      },
      {
        moduleTitle: 'Module 2: Hydraulic Sizing & Fixture Units',
        topics: ['Water Supply Fixture Unit (WSFU) values and probabilistic demand', 'Friction head loss calculation using Hazen-Williams formula', 'Pipe material selection: CPVC, PPR, Copper, and PEX piping']
      },
      {
        moduleTitle: 'Module 3: Pumping Systems & Pressure Management',
        topics: ['Direct gravity feed vs Hydro-pneumatic pumping system (VFD)', 'Pressure reducing valve (PRV) zoning in high-rise towers', 'Expansion tanks and water hammer arrestors']
      },
      {
        moduleTitle: 'Module 4: Hot Water Systems & Revit BIM Modeling',
        topics: ['Solar hot water collector sizing and heat pump integration', 'Recirculation balancing valves and return pump sizing', '3D Revit MEP water distribution modeling and spool drawings']
      }
    ],
    featured: false
  },
  {
    id: 'mep-plumb-drainage',
    slug: 'drainage-sewerage-engineering',
    title: 'Drainage & Sewerage Engineering',
    category: 'mep',
    categoryLabel: 'MEP Courses',
    subCategory: 'plumbing',
    subCategoryLabel: 'Plumbing',
    shortDescription: 'Soil, waste, vent piping, storm water management, sewer invert levels, grease interceptors, and STP layout.',
    fullDescription: 'In-depth engineering curriculum on gravity sanitary drainage, venting systems, storm water management, and wastewater treatment integration. Learn two-pipe vs single-stack systems, trap seal protection, sump pit pumps, and civil sewer tie-in details.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1lvBe5CIoWLy-HvBnZdlgXF8HFK7iMevRAsz-4BBdIL7RCM9ujdsJQP_awm3jpAmNf9gSsJE4k4d_pfh3y6oZCg8nmbGKcMcJEgbJTNNIBaHZqoJ60fd0cT5PnT7sxyWMmdupfE8tAhGInG5AJ2LgoikUnxJjSb_E4u7Ktd0X4i1werZF_Vz-1v-9ATQmha68YimrMOn_Oe-luXJl3_LWy4zoRD3kMJl7GnUS6-W-NQYHzi64gpjQCg',
    duration: '2 Months',
    mode: 'Classroom & Technical Studio',
    eligibility: 'B.E / B.Tech / Diploma in Civil or Mechanical',
    softwareUsed: ['AutoCAD', 'Revit MEP', 'SewerCAD', 'StormCAD'],
    learningOutcomes: [
      'Size soil, waste, and vent pipes using Drainage Fixture Unit (DFU) tables',
      'Design gravity sanitary networks with proper self-cleansing slope gradients',
      'Design storm water run-off systems using the Rational Method',
      'Size basement sewage ejectors and storm water sump pump stations',
      'Coordinate plumbing penetrations with structural and architectural drawings'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Sanitary Drainage Systems & Codes',
        topics: ['Single stack, modified stack, and two-pipe drainage philosophies', 'Drainage Fixture Units (DFU) allocation according to IPC/UPC', 'Trap design, water seal depth, and siphonage prevention']
      },
      {
        moduleTitle: 'Module 2: Venting System Design',
        topics: ['Individual vents, common vents, wet vents, and circuit vents', 'Air admittance valves (AAV) and roof stack terminations', 'Sizing vent pipes based on fixture units and developed length']
      },
      {
        moduleTitle: 'Module 3: Storm Water & Sub-Soil Drainage',
        topics: ['Rainfall intensity determination and Rational Method calculation', 'Roof scuppers, rain water leaders, and gutters sizing', 'Basement subsoil drainage, perforated pipes, and sump pits']
      },
      {
        moduleTitle: 'Module 4: Sewage Treatment (STP) & Coordination',
        topics: ['Grease traps, oil interceptors, and neutralizer basins', 'Sewage Treatment Plant (STP) primary/secondary layout requirements', '3D clash-free plumbing routing in Revit MEP']
      }
    ],
    featured: false
  },

  // IT COURSES
  {
    id: 'it-web-dev',
    slug: 'web-development',
    title: 'Full-Stack Web Development',
    category: 'it',
    categoryLabel: 'IT Courses',
    shortDescription: 'Modern frontend and backend development with React, TypeScript, Node.js, Next.js, and cloud deployments.',
    fullDescription: 'Comprehensive full-stack engineering boot camp. Learn modern responsive frontend architectures, state management, REST & GraphQL API creation, relational and NoSQL databases, authentication, CI/CD deployment pipelines, and enterprise software best practices.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtREQbn94OG9JuGgM1vkskIh4tjb736z3CBOK3Vt4A85RaOJtt6IG0YC3x7L6iwfrW2bn-tOtxRFV7otf9h2yB7pOsaQ1fK4gJKdskkJht6OEbqGPVBEmAFhRvKmqAgdCI3wVLfYyarre7qn1oKLV-NKcRnOS55oudEK1OPijzjyawqWdfbGKl-yo4LowMfruWY6r64mZZs1HLYSwew_6eHqls6KLbIOqHzLYBybVHj8BUMRV3tKCQPQ',
    duration: '4 Months (Intensive)',
    mode: 'Practical Hands-on Coding Studio & Remote Mentorship',
    eligibility: 'B.E / B.Tech / B.Sc / BCA / MCA or aspiring software engineers',
    softwareUsed: ['React', 'TypeScript', 'Node.js', 'Next.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    learningOutcomes: [
      'Build reactive, high-performance web applications using React and TypeScript',
      'Design clean RESTful and GraphQL APIs with Node.js and Express',
      'Manage relational databases with PostgreSQL and Prisma ORM',
      'Implement secure JWT authentication and role-based access control',
      'Deploy production apps using Docker containers on cloud platforms'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Modern Frontend Core (HTML5, Modern CSS & TypeScript)',
        topics: ['Semantic markup, CSS Grid & Flexbox, Tailwind CSS design systems', 'Modern ESNext JavaScript, asynchronous programming, and Promises', 'TypeScript fundamentals: types, interfaces, generics, and strict configurations']
      },
      {
        moduleTitle: 'Module 2: Advanced React & State Management',
        topics: ['React component lifecycles, custom hooks, and virtual DOM', 'Global state management with Zustand and Context API', 'Client-side routing, form handling, and error boundaries']
      },
      {
        moduleTitle: 'Module 3: Backend Architecture with Node.js & Databases',
        topics: ['Building scalable REST APIs with Express and TypeScript', 'PostgreSQL schema modeling, relations, indexing, and Prisma ORM', 'Session management, JWT authentication, and security headers']
      },
      {
        moduleTitle: 'Module 4: Next.js & Full-Stack Production Deployment',
        topics: ['Server-Side Rendering (SSR) and Static Site Generation (SSG)', 'API routes, middleware, and caching strategies', 'Dockerization, GitHub Actions CI/CD, and cloud hosting']
      }
    ],
    featured: true
  },
  {
    id: 'it-mobile-dev',
    slug: 'mobile-app-development',
    title: 'Cross-Platform Mobile App Development',
    category: 'it',
    categoryLabel: 'IT Courses',
    shortDescription: 'Build high-performance native iOS and Android mobile apps using React Native, Flutter, and Firebase.',
    fullDescription: 'Practical application engineering program focused on cross-platform mobile development. Build slick user interfaces, integrate native device hardware (camera, GPS, biometrics), handle offline caching, push notifications, and publish to App Store and Google Play.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2uvROGSK9mgVpWkcdxDss_iTHvcacVzewP_vByr1RscrzFRoHqH9sBkxLFj7NkBpgxhpYRBWwRC04AHd7mZMcFKz8G1n6ikyj9A_xCH0oCmQsT8c2qf1vDZMwTIEWap-jbQv3peGK8LY-gYmHwji_qar8Un8g0mvtJyDmUI_lN0UBXF13YGID01eXhTYHXtDBfuac9pvI3hDGOX1VWa02F3vjCJa3_BH2ykz_qQ3yaZEZCrGUj6LqMQ',
    duration: '3.5 Months',
    mode: 'Workstation Coding Labs & Real-World Projects',
    eligibility: 'Knowledge of basic programming (JavaScript or Dart)',
    softwareUsed: ['React Native', 'Flutter', 'Xcode', 'Android Studio', 'Firebase'],
    learningOutcomes: [
      'Develop production iOS and Android apps from a single codebase',
      'Implement native device APIs: Geolocation, Camera, Biometrics, and Push Notifications',
      'Architect robust offline-first synchronization with SQLite and WatermelonDB',
      'Connect secure cloud backends via Firebase and REST APIs',
      'Prepare production builds and submit to Google Play Store and Apple App Store'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Mobile UI & Cross-Platform Fundamentals',
        topics: ['Cross-platform mobile architecture vs native execution', 'Flexbox layout engine, responsive mobile screens, and design tokens', 'Component libraries and native navigation stacks']
      },
      {
        moduleTitle: 'Module 2: State Management & Device Features',
        topics: ['Global state, persistent offline storage, and caching', 'Integrating GPS geolocation, maps, and camera hardware', 'Push notifications using Firebase Cloud Messaging (FCM)']
      },
      {
        moduleTitle: 'Module 3: Native Modules & API Integration',
        topics: ['Connecting with external RESTful and WebSocket backends', 'OAuth social logins, biometrics, and secure token keychains', 'Writing custom native bridge modules for iOS and Android']
      },
      {
        moduleTitle: 'Module 4: Testing, Performance & App Store Publishing',
        topics: ['Profiling memory, FPS optimization, and bundle size reduction', 'Automated testing and mock API suites', 'Certificates, provisioning profiles, and App Store submission']
      }
    ],
    featured: false
  },

  // PRODUCT-BASED COURSES
  {
    id: 'prod-solidworks',
    slug: 'solidworks-design-engineering',
    title: 'SOLIDWORKS Design & Engineering',
    category: 'product-based',
    categoryLabel: 'Product-Based Courses',
    shortDescription: 'Industrial product design, advanced parametric 3D modeling, sheet metal, weldments, and GD&T drafting.',
    fullDescription: 'Comprehensive industrial CAD curriculum using Dassault Systèmes SOLIDWORKS. Master parametric part modeling, complex surface design, large mechanical assembly management, sheet metal fabrication design, mold design, and production drawing generation with GD&T.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtDP73Yrrx7tLaQuv-eItsnfU8OZ0aKkY-Oizlka6RHm0kQ6YhXW2k6uEAv18ezaR68iPaZb0EoWKS6ZFxluWO0IO3Al2tcghUJt7-XpGW4QcJh8f8CT7DI4lZCHZDAYZRGK7FZApVD20Ow186l6PfYJOFVa5hDnqKRaH9MHCUGUnc9Z9AAmHqJg55ZeRCOnFTxqiVPGYc4nYZXWyzCH7ylFBfb6kDATjIQ8iY_90MeycZJt2nYa3m8g',
    duration: '2.5 Months',
    mode: 'Practical CAD Studio & Simulation Lab',
    eligibility: 'B.E / B.Tech / Diploma in Mechanical, Automobile, or Production',
    softwareUsed: ['SOLIDWORKS Professional', 'SOLIDWORKS Simulation', 'AutoCAD Mech'],
    learningOutcomes: [
      'Create complex parametric 3D parts and robust mechanical assemblies',
      'Design sheet metal enclosures with bend tables and flat patterns for CNC laser cutting',
      'Construct structural weldment frames and generate automated cut lists',
      'Apply Geometric Dimensioning and Tolerancing (GD&T) to fabrication drawings',
      'Conduct basic motion analysis and interference checking on multi-body systems'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Parametric Sketching & Feature Modeling',
        topics: ['Fully defined sketch constraints and geometric relations', 'Boss/base, cut, sweep, loft, and variable radius fillets', 'Multi-body parts and configuration management']
      },
      {
        moduleTitle: 'Module 2: Complex Assemblies & Mechanism Design',
        topics: ['Standard, advanced, and mechanical mates (gear, cam, slot)', 'Top-down vs bottom-up assembly workflows', 'Interference detection, collision checks, and exploded views']
      },
      {
        moduleTitle: 'Module 3: Sheet Metal, Weldments & Surfacing',
        topics: ['Sheet metal flanges, hem, jog, and K-factor bend allowances', 'Structural member weldments, gussets, end caps, and cut lists', 'Curvature continuous surface modeling and knit solid conversions']
      },
      {
        moduleTitle: 'Module 4: Production Drawings & GD&T Standards',
        topics: ['Orthographic projections, auxiliary, detail, and section views', 'Geometric Dimensioning and Tolerancing (GD&T) symbols and datums', 'BOM generation, ballooning, and export to CNC formats']
      }
    ],
    featured: true
  },
  {
    id: 'prod-fea',
    slug: 'engineering-analysis-fea',
    title: 'Engineering Analysis (FEA / ANSYS)',
    category: 'product-based',
    categoryLabel: 'Product-Based Courses',
    shortDescription: 'Finite Element Analysis covering structural statics, modal dynamics, thermal dissipation, and fatigue analysis.',
    fullDescription: 'Advanced computational analysis program for mechanical and structural engineers. Learn meshing techniques, boundary condition assignments, linear static stress analysis, non-linear plasticity, thermal distribution, and vibrational modal analysis using ANSYS Mechanical.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKY-3jrOnTd3kOXQMVkqjemJQ2GeiKEuVJhdPTMNH5mcEkBZMqbIK_qSXyvQbHfL93zztkOlklVM16GrPuhEmVd8bNwGgibrfXFc22qeBXj2jSUtRdWy8_oPnbZUrI_9ole_qP-E-kV5m3cjOo78t3oCIAY7WVZhfmsgjswrI64hD5QtHjz2pL7M0hmfpyt6IjDAHF7FtxJ9YC4ySDU96LLU8wwuzPs8PLOEdtbGbUdA1uef9llE5Reg',
    duration: '3 Months',
    mode: 'Engineering Simulation Workstation Lab',
    eligibility: 'B.E / B.Tech / M.E in Mechanical, Aerospace, or Civil',
    softwareUsed: ['ANSYS Mechanical', 'ANSYS Workbench', 'HyperMesh', 'SOLIDWORKS Simulation'],
    learningOutcomes: [
      'Understand continuum mechanics and FEA mathematical formulations',
      'Generate high-quality structured and unstructured computational meshes',
      'Perform linear static stress and deformation analysis on structural components',
      'Execute steady-state and transient thermal heat transfer simulations',
      'Analyze natural frequencies and harmonic vibrations through modal analysis'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Finite Element Method Fundamentals',
        topics: ['Stiffness matrix formulation, shape functions, and element types (1D, 2D, 3D)', 'Pre-processing, solution phase, and post-processing steps', 'Verification vs validation principles in engineering simulation']
      },
      {
        moduleTitle: 'Module 2: Advanced Meshing & Quality Metrics',
        topics: ['Tetrahedral vs Hexahedral meshing strategies', 'Mesh convergence studies and element quality checks (aspect ratio, skewness)', 'Boundary layer mesh refinement and contact sizing']
      },
      {
        moduleTitle: 'Module 3: Structural & Modal Analysis',
        topics: ['Assigning realistic constraints, hydrostatic loads, and moment couples', 'Von Mises stress, maximum shear stress, and factor of safety evaluation', 'Free and forced vibration analysis with damping']
      },
      {
        moduleTitle: 'Module 4: Thermal & Fatigue Simulation',
        topics: ['Conduction, convection, and radiation thermal boundary conditions', 'Thermal-structural coupled field analysis', 'S-N curve fatigue life prediction and damage estimation']
      }
    ],
    featured: false
  },
  {
    id: 'prod-cfd',
    slug: 'computational-fluid-dynamics-cfd',
    title: 'Computational Fluid Dynamics (CFD)',
    category: 'product-based',
    categoryLabel: 'Product-Based Courses',
    shortDescription: 'Incompressible and compressible aerodynamics, turbulence modeling, multiphase flows, and HVAC air diffusion.',
    fullDescription: 'Professional computational fluid mechanics training using ANSYS Fluent. Master Navier-Stokes equations, geometry cleanup with SpaceClaim, polyhedral meshing, boundary layer inflation layers, turbulence modeling (k-epsilon, k-omega SST), and heat transfer simulation.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYyhwpvFGL_Jgl7l4RC3o8Kd7VS7eaFfnLDkw3cntcb6c2u-6leDaMeAnxWtUrVVzSv87KxjNsTggq0utaFcCBgwMrmxVCPKRct5rKnrsFu9pGaBptAYxLqdJyHn6z1Z2UX11fK5jLRCzUzF82dcfSQtVnOO0SbPGeIyVeSe4QzrkUQTVSYkpT93LkCpMW3DzE5OxaosnIyamYtZ5JkFYnTmXX13JTDqZuFzg92xdD6tImRRGithtWIg',
    duration: '3 Months',
    mode: 'High-Performance Computing Simulation Lab',
    eligibility: 'B.E / B.Tech / M.Tech in Mechanical, Chemical, or Aerospace',
    softwareUsed: ['ANSYS Fluent', 'ANSYS SpaceClaim', 'CFD-Post', 'OpenFOAM'],
    learningOutcomes: [
      'Prepare fluid domain geometries and extract fluid volumes using SpaceClaim',
      'Create high-resolution inflation layers to capture boundary layer velocity gradients',
      'Select appropriate turbulence models for internal pipe flows and external aerodynamics',
      'Simulate conjugate heat transfer (CHT) in electronics cooling and HVAC spaces',
      'Extract stream lines, pressure contours, velocity vectors, and drag/lift coefficients'
    ],
    syllabus: [
      {
        moduleTitle: 'Module 1: Fluid Mechanics & Governing Equations',
        topics: ['Continuity, momentum, and energy Navier-Stokes equations', 'Incompressible vs compressible regimes and Reynolds number', 'Discretization schemes and finite volume method (FVM)']
      },
      {
        moduleTitle: 'Module 2: Fluid Domain Preparation & Boundary Layer Meshing',
        topics: ['Fluid volume extraction and defeaturing in SpaceClaim', 'Y-plus (y+) calculations and near-wall prism inflation layers', 'Poly-hexcore and polyhedral mesh generation']
      },
      {
        moduleTitle: 'Module 3: Turbulence Modeling & Boundary Conditions',
        topics: ['RANS turbulence models: k-ε, k-ω SST, and Realizable k-ε', 'Velocity inlets, pressure outlets, symmetry planes, and no-slip walls', 'Convergence monitoring: residuals, mass conservation, and surface monitors']
      },
      {
        moduleTitle: 'Module 4: HVAC Air Diffusion & Thermal Applications',
        topics: ['Indoor airflow simulation and temperature distribution in large spaces', 'Age of air and thermal comfort (PMV / PPD) evaluations', 'Post-processing: isometric cuts, streamlines, and animation rendering']
      }
    ],
    featured: true
  }
];
