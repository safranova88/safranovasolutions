import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'proj-1',
    slug: 'healthcare-facility-mep-bim',
    title: 'Healthcare Facility MEP BIM',
    category: 'Healthcare',
    client: 'Apex Health Systems',
    location: 'Chennai, India',
    disciplines: ['BIM Coordination', 'HVAC', 'Electrical', 'Plumbing', 'Fire Fighting'],
    shortDescription: 'Complete LOD 400 BIM coordination and MEP shop drawings for a 300-bed multi-specialty hospital.',
    fullDescription: 'Comprehensive LOD 400 federated BIM coordination for a premier 300-bed multi-specialty hospital. The scope included complex clean-room air filtration (HEPA) for 8 modular operation theaters, medical gas pipeline systems (MGPS), emergency critical power redundancy, and sanitary drainage with zero ceiling clashes.',
    scopeOfWork: [
      'Multi-trade LOD 400 Revit MEP modeling across 6 floors',
      'Clash detection between medical gas risers, HVAC ducting, and structural shear walls',
      'Extraction of 450+ coordinated fabrication and installation sheets',
      'Clean room positive pressure HVAC zoning design and simulation'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqo-u3CA_sQLk7aGV9omVXF5p_aIhWz8XznOV9dCWHLpKGNEIDiM5xnKd47hiegxAzEH6-0vLjzH2N4eLJb5wANFC9QhRSecyiStAucBkt13VH3iUXtd8mNIBBFIOC0eox6dhm3m64qGNeUtGgKriakp8feeuLgVcUNzK1fkJ-X_3nBadr-7A7Cy0ZQSxRxipZ2R7IzCLHt_OWwdiKhNEg5sGT_kEa5jCh-j7f_KBEirhm8M7BT3R_tg',
    deliverables: [
      'Navisworks Clash Resolution Matrix',
      'LOD 400 Spool Drawings for Prefabricated MEP Modules',
      'Medical Gas Piping Isometrics',
      'Emergency Power Distribution Single Line Diagrams'
    ]
  },
  {
    id: 'proj-2',
    slug: 'metro-tunnel-infrastructure',
    title: 'Tunnel Infrastructure & Ventilation',
    category: 'Infrastructure',
    client: 'Metro Rail Corporation',
    location: 'Bangalore, India',
    disciplines: ['Infrastructure', 'HVAC', 'BIM Coordination', 'Electrical'],
    shortDescription: 'Geotechnical modeling and tunnel ventilation system integration for an underground transit tunnel.',
    fullDescription: 'Advanced infrastructure engineering and 3D modeling for an underground rapid transit tunnel network. Delivered tunnel ventilation system (TVS) aerodynamic duct routing, jet fan positioning, emergency smoke extraction simulations, and trackside traction power cable containment.',
    scopeOfWork: [
      'Tunnel ventilation system (TVS) 3D coordination and jet fan placement',
      'Emergency smoke purge duct routing through cross-passages',
      'Trackside medium voltage (33kV) cable routing and fire-rated containment',
      'Scan-to-BIM verification against constructed tunnel boring machine (TBM) rings'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpiygsjfRxnDI3EeshFDWOVMoWsy042ZalRVG2B52XrGvMIhSrEdT-mD0_AXvJk1Qoripjor1mBh_TSdrJtd6MFBEA-6cVfELBVoa_fcK_YF2cLt-ENQetXsc7XriJ9d0U4tAqG79lxkIPjpyFXZbSNARBX4twlNTlvu13cgSzCt_oGGw7lkwo6S8l24GhdZ5dae1RSAs2AKBJcNsH16eMfVvN8h4fQK4ZUlQ42ofUDdJsS2dxIoZ1Dw',
    deliverables: [
      'Underground Station & Tunnel 3D Federated Model',
      'Emergency Smoke Ventilation Aerodynamic Reports',
      'Traction Power Cable Schedule & Spacing Drawings'
    ]
  },
  {
    id: 'proj-3',
    slug: 'hospital-mep-coordination',
    title: 'Hospital MEP Coordination & Clash Resolution',
    category: 'Commercial',
    client: 'Global Health City',
    location: 'Hyderabad, India',
    disciplines: ['BIM Coordination', 'HVAC', 'Plumbing'],
    shortDescription: 'Multi-service clash detection and spatial coordination for critical care surgical suites.',
    fullDescription: 'High-density spatial coordination for intensive care units (ICU) and surgical suites where ceiling voids were extremely constrained. Successfully eliminated over 1,200 soft and hard clashes between pneumatic tubes, laminar airflow hoods, and high-voltage feeder cables.',
    scopeOfWork: [
      'High-density corridor ceiling void spatial coordination',
      'Laminar flow diffuser integration with overhead surgical pendants',
      'Pneumatic tube delivery system routing',
      'Weekly clash audit workshops with trade subcontractors'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnq3ed875Ot2TTzHLhehY5ldgQhA5liS_SeAPf2lXkbZDfUXzhwgHMPiRB3mGsW24Tc9Ks6DH4RGKKpSPHiqyLCs664Gn2ynEUZMIT5S0A9uyr9IjOQsU7cZ5Blu0u-FcAWmez-3ciRrMTmUjSH0Z5jdPELvsgeAI0dK855hswkdtHiMg9hwPKheLnFQ-tLqA7IW40BmkF8RGj0F7legnhlZ3GZUVuSy0BtCo0uCTKgdJLBJFVFlv0Fg',
    deliverables: [
      'Consolidated Services Composite Drawings (CSD)',
      'Structural Penetration Builder Works Drawings',
      'Weekly Clash Resolution Audit Logs'
    ]
  },
  {
    id: 'proj-4',
    slug: 'corporate-tower-hvac-electrical',
    title: 'Corporate Tower HVAC & Electrical Design',
    category: 'Commercial',
    client: 'Horizon Real Estate Holdings',
    location: 'Mumbai, India',
    disciplines: ['Commercial', 'HVAC', 'Electrical'],
    shortDescription: 'Energy-optimized HVAC design and power distribution planning for a 20-story corporate tower.',
    fullDescription: 'Full detailed engineering for an IGBC Platinum certified 20-story corporate office tower. Designed central water-cooled variable speed chillers, thermal energy storage (TES), low-temperature variable air volume (VAV) distribution, and roof-mounted solar photovoltaic integration.',
    scopeOfWork: [
      'Carrier HAP 8,760-hour annual energy and heat load simulation',
      'Variable Speed Chilled water primary-secondary-tertiary pumping',
      'Substation layout with 2x 2,500 kVA dry type transformers and busducts',
      'Intelligent DALI lighting control system with daylight harvesting'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_2BMcGvEF76nhuhkFg7jupprLCzp3ejvAdL5wIM2WW-PFGLaLVe3_VJwLREUxBW2Vl3tyqp3VL2WxNvB6ZcBEfgrFPdBaoV8dCQRWUE0Oe0YWXM2nz9vA-mQalHxdaRhl0gxgG8nwYa1IdB_qeWLNDfzKjhycE_mOHE6U4Mf7U1k9B0PMGfV4WYlM6-S2Yr7dmOl_H6W1mGpqYgSEa3O7Rt4tf_Iazh27EqCYE19SGYpL6i-6eTgr2w',
    deliverables: [
      'Energy Modeling & LEED Compliance Documentation',
      'Plant Room 3D Layouts and Section Details',
      'Electrical Single Line Diagrams & Breaker Coordination'
    ]
  },
  {
    id: 'proj-5',
    slug: 'convention-center-bim-models',
    title: 'Convention Center BIM Coordination Models',
    category: 'BIM Coordination',
    client: 'State Urban Development Authority',
    location: 'Kochi, India',
    disciplines: ['BIM Coordination', 'Infrastructure', 'Fire Fighting'],
    shortDescription: 'Federated model management and spatial conflict resolution for a major convention center.',
    fullDescription: 'Master BIM coordination for a 10,000-seat grand international convention center and exhibition pavilion. Modeled complex long-span steel trusses, high-volume displacement ventilation nozzles, stage rigging systems, and automated deluge fire suppression systems.',
    scopeOfWork: [
      'Long-span steel structure and MEP service integration',
      'Deluge water curtain system for main auditorium stage',
      'Displacement air distribution modeling through auditorium tiered seating',
      'Virtual walkthrough animations for stakeholder design review'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzou0pZAk_7lTykKj-iof5w7C0L2GIBgS0ON-3kBRBajPgIUhM1pZOmuhb9OKyfR97YsNl92xWjXecmLZDx7h5Wc-zTkFjAW70i4-xVS2h8VyKrFvcmCr2W8x0rsHZ0yZnagiEemzcFXGevkyhGz4l63DVjJG791BKV_2DZNTe-ss2kO0GBQmKxyZh5Qb1DYhu6Su_5DS7LU00HN1iLA61ks-Ri3b6bnzKWzNTglMmoEQFfD6zyQyeiw',
    deliverables: [
      'Navisworks 4D Construction Simulation',
      'Displacement Ventilation CFD Validation Report',
      'As-Built Asset Model with COBie Parameters'
    ]
  },
  {
    id: 'proj-6',
    slug: 'industrial-piping-cad-drawings',
    title: 'Industrial Piping CAD & Fabrication Shop Drawings',
    category: 'CAD Drafting',
    client: 'PetroChem Industrial Group',
    location: 'Coimbatore, India',
    disciplines: ['CAD Drafting', 'Plumbing', 'HVAC'],
    shortDescription: 'Fabrication-ready shop drawings and isometric spool generation for industrial piping plants.',
    fullDescription: 'Production CAD drafting for process chemical cooling and steam utility piping. Prepared fabrication spool drawings with weld symbols, bill of materials, pipe cut lengths, flange rating tables, and stress analysis anchor support details.',
    scopeOfWork: [
      '3D Piping to 2D isometric spool drawing extraction',
      'Weld mapping, schedule numbers, and hydrostatic test pressure tags',
      'Bill of Materials with valve schedules and fitting lists',
      'Structural pipe rack support detail drafting'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0gtKlE_dQgUdGeQkPSuWSViFmE_9kO86drwMXjdF52ZrZ6KSCVjG_lWTGbuQp8md9q0nKPuHaxff2XaWDsf-ZPJErls9-Fcsc-KRIQvTxmQ6YuoU68ZJuGnjMQ83coq0mu-CefWnnLJRk0sxYBbY2jg9FyUlWpZV7wPT1rVE0XuW-n9EIrzIDoEHYaLobKo6OZpyAshLLqqEZwk4m7k8iRyzqaNK8rHk_z-OEqkED4glIbaVlJjAkSA',
    deliverables: [
      '180+ Piping Spool Isometric Sheets',
      'Structural Pipe Rack General Arrangement Drawings',
      'Hydro-test Circuit Boundary Packages'
    ]
  },
  {
    id: 'proj-7',
    slug: 'luxury-residential-plumbing-mep',
    title: 'Luxury High-Rise Residential Plumbing & Drainage',
    category: 'Residential',
    client: 'Skyline Waterfront Developers',
    location: 'Tirunelveli, India',
    disciplines: ['Residential', 'Plumbing', 'Fire Fighting'],
    shortDescription: 'Gravity drainage, hydro-pneumatic water pumping, and solar water heating for twin 28-story residential towers.',
    fullDescription: 'Complete plumbing and fire protection engineering for twin luxury 28-story waterfront residential towers. Implemented pressure-zoned hydro-pneumatic boosting, dual-pipe flushing water recycling from STP, and central acoustic-insulated soil drainage stacks.',
    scopeOfWork: [
      'Hydraulic sizing for multi-zone pressure reducing stations',
      'Dual water supply distribution (Potable + Treated Flushing)',
      'Acoustic cast-iron soil/waste stack design with secondary anti-siphon venting',
      'Dedicated residential fire sprinkler and dry riser risers'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtAeE4v_c1JRPnEOyu6ECUOAWM9gjNLvCxARzrKkJG8CvPsVZZIsd_BJ31zKOogOp42_tI4Ls9sK9F9OhxkZAHIwmoylWPDchqteSwaGBLXwlwjF1JCwporxUPoEDNPMyec9KGCYyrdIN7rr0U8X2jFHxvOCxeoRk66xGThMiFohWUP_DsBTxtgnhth3n1QGmf7dJE4p0Id-fdQwXIZ8KCin-1HhBJIo76j2Fncu4HGXzd30MFGNRd-Q',
    deliverables: [
      'Plumbing Schematic Risers & Booster Pump Schedules',
      'Wet Area Detailed Core Layouts',
      'STP & Rainwater Harvesting Civil Integration Layouts'
    ]
  },
  {
    id: 'proj-8',
    slug: 'commercial-logistics-fire-protection',
    title: 'Mega Logistics Center Fire Fighting & Hydrant System',
    category: 'Fire Fighting',
    client: 'TransGlobal Logistics Park',
    location: 'Chennai, India',
    disciplines: ['Fire Fighting', 'Commercial', 'CAD Drafting'],
    shortDescription: 'ESFR sprinkler network and high-capacity fire pump station design for a 500,000 sq ft logistics facility.',
    fullDescription: 'Turnkey fire protection engineering conforming to NFPA 13 and NBC standards for a 500,000 sq ft high-bay warehouse. Implemented Early Suppression Fast Response (ESFR) ceiling sprinklers, in-rack sprinklers, external ring hydrant mains, and diesel fire pump stations.',
    scopeOfWork: [
      'ESFR ceiling sprinkler hydraulic calculations using Elite FIRE',
      'Multi-tier in-rack sprinkler layout with deluge zone control',
      'Ring hydrant water main with dual 2,500 GPM UL/FM fire pumps',
      'Authority fire department clearance documentation'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwW5Px4oeUzbbzKsfljGnxvjgUJlWTmOWRoBSXhO_c_t8AWmXnYWDQ90CO4xLNnqsgcqjM6-eO12p8Mf1UOU1n-VaxrWT3UktwwWIMFsBkhYhftDdKwAqHFFnshxuAoW5ituGgYiopY-dmHMMdOAhbfD7_HgtwrlkJdPTN3jZSJDJh89gWS8OEOfmAGyjf43uaY_C9JspeCLIsLb27DLSD6HvpVEYSlME9YLRByGexjKvTC0Y0lI6kTA',
    deliverables: [
      'Hydraulic Calculation Submittal Package',
      'Pump Room Piping & Instrumentation Diagrams (P&ID)',
      'Site Hydrant Ring Layout & Fire Tender Access Plan'
    ]
  }
];
