import { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'demystifying-bim-lod-levels',
    title: 'Demystifying BIM LOD: From Conceptual LOD 200 to Fabrication LOD 400',
    category: 'BIM Engineering',
    publishedDate: 'October 12, 2026',
    readTime: '6 min read',
    author: {
      name: 'Dr. Robert Vance',
      role: 'Principal BIM Strategist'
    },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAX4hFPKxo_3aYQS7bShH1wA2VNNKn-eo6Hzt3EDYFsrr3wikXDaMyuqLl8MxF8PZUpGYotQhxB5VvHwkr7vHGRtzK_5mLNVRiCqdCf6gIMOxNmnx1HUZXMxNgy7AsUuNjA6fm0NbklqlfdtqqXAcXdtF7j6rDDOFstuXv5m2s6Jbc2DXueH9ttzSUPHZ_iAO42NFxAlXPpy0GzN_theeOZyAUB8vMmqwSWk033gguKc4RwHhEMnraBNw',
    summary: 'A definitive guide to understanding the Level of Development (LOD) specification in Building Information Modeling, avoiding common contractual pitfalls in MEP coordination.',
    content: [
      'Level of Development (LOD) is the cornerstone framework of modern Building Information Modeling (BIM). While frequently confused with Level of Detail, LOD defines the degree to which a building component’s geometry and attached non-graphical information can be relied upon by the project team.',
      'At LOD 200, MEP equipment is represented as generic placeholders with approximate sizes and shapes. While suitable for early schematic spatial planning, executing construction or issuing fabrication drawings at LOD 200 introduces catastrophic site rework.',
      'As we advance to LOD 300 and LOD 350, components take on specific system classifications, accurate overall dimensions, connection points, and necessary installation clearances. LOD 350 specifically accounts for physical interfaces with surrounding building disciplines—such as pipe hangers, vibration isolators, and seismic braces.',
      'Finally, LOD 400 represents true fabrication readiness. Spool sheets, weld locations, bolt specifications, and sheet metal fabrication seams are modeled with complete manufacturing precision. Understanding this progression is essential for both engineering consultants and project contractors.'
    ],
    tags: ['BIM', 'Revit MEP', 'LOD Matrix', 'Clash Detection', 'ISO 19650']
  },
  {
    id: 'blog-2',
    slug: 'optimizing-chilled-water-systems-energy-efficiency',
    title: 'Optimizing Chilled Water Systems for Maximum Energy Efficiency in Tropical Climates',
    category: 'MEP Design',
    publishedDate: 'September 28, 2026',
    readTime: '8 min read',
    author: {
      name: 'Er. Suresh Krishnan',
      role: 'Head of MEP Engineering'
    },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCm0KGSGU6spTJJww-ExBG6q_afgNevVXzs34tr7VK1L21BXJaRx8P-otu9jJOEYcvv5el29Gk3mraQy3DFpDkFPBMESks-nCTiX_3qhGbD00sZ6IcxVX2S5evfBbNU29xAF-IvYVvokxv9oLPowntDzJBB1nTavw3eTjLIg52jFJQG71cD6-TlXCo2cqjFh_TV4-MXtjxxZdhYjtCnuJURvY6ubeJRgvAOWtJGRbTFLatiRL6o3gthCQ',
    summary: 'Key strategies for designing low-energy central chiller plants, evaluating variable primary flow vs primary-secondary pumping, and wet-bulb cooling tower approach.',
    content: [
      'In high-density commercial developments and industrial complexes, HVAC systems typically consume 40% to 60% of total electrical energy. In tropical and sub-tropical regions characterized by high ambient wet-bulb temperatures, optimizing chiller plant efficiency is critical for operational viability.',
      'The traditional primary-secondary pumping configuration, while reliable, incurs significant continuous parasitic pump energy. Modern design trends heavily favor Variable Primary Flow (VPF) systems equipped with high-turndown chillers and fast-reacting staging algorithms.',
      'Furthermore, designing for a wider chilled water temperature delta (e.g., 6°C supply and 14°C return, creating an 8°C delta T) drastically cuts required water flow rates, enabling significantly smaller pipe diameters, valves, and pumping horsepower without compromising cooling capacity.',
      'By integrating intelligent Chiller Plant Manager (CPM) automation that dynamically resets chilled water setpoints based on real-time outdoor enthalpy and indoor coil demand, energy savings of up to 25% can be reliably achieved.'
    ],
    tags: ['HVAC', 'Chilled Water', 'Energy Modeling', 'Carrier HAP', 'Sustainability']
  },
  {
    id: 'blog-3',
    slug: 'computational-fluid-dynamics-cleanroom-hvac',
    title: 'How CFD Simulations Prevent Contamination in Healthcare & Cleanroom Facilities',
    category: 'Product & CFD',
    publishedDate: 'September 15, 2026',
    readTime: '7 min read',
    author: {
      name: 'Divya Meenakshi',
      role: 'Lead Product Simulation Engineer'
    },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx34ae6r1h0ZYpTgX3qzN7Ht09hym1vGve5EAZWb9AcVsQzgGwzSaQhg6RTnHiZNnrP3iAKrwvAzLHU0HhMx2KP3Pl70dT1BXKMWUXj2aB8bzo-I9jsjFacZQn6s-4KJykMAGYHz00EHh1f5losfa9rWv805Rh6QF7m2TWmiBCJ7S00_1oDup9Yu98Rh8_AiPrQRP1zvrM1o7S3Zbrh9CQFzcxmRBDbil9rZ0gu-5DuITRMScbigl1lQ',
    summary: 'Using ANSYS Fluent to model laminar air flow patterns, predict particulate trajectories, and ensure ISO 14644 compliance in surgical operating theaters.',
    content: [
      'In operating theaters and pharmaceutical cleanrooms, ensuring sterile airflow is literally a matter of life and death. Traditional air changes per hour (ACH) rules of thumb fail to account for complex thermal plumes generated by surgical teams and high-intensity overhead lighting.',
      'Through Computational Fluid Dynamics (CFD) modeling with ANSYS Fluent, engineers can simulate exact velocity vectors, air age distribution, and particle concentration gradients inside the critical envelope.',
      'Our simulations demonstrate that improper low-level return grille placements or misaligned laminar air diffusers can create recirculating micro-vortices that entrain airborne contaminants directly back over the sterile surgical zone.',
      'By running conjugate heat transfer and particulate tracking simulations prior to physical construction, diffuser arrays and exhaust air path heights can be fine-tuned to guarantee absolute unidirectional laminar sweep.'
    ],
    tags: ['CFD', 'ANSYS Fluent', 'Cleanroom', 'Healthcare MEP', 'Fluid Dynamics']
  },
  {
    id: 'blog-4',
    slug: 'the-rise-of-smart-elv-infrastructure',
    title: 'The Rise of Smart ELV Infrastructure in Next-Generation Intelligent Buildings',
    category: 'Electrical & ELV',
    publishedDate: 'August 30, 2026',
    readTime: '5 min read',
    author: {
      name: 'Karthik Balasubramanian',
      role: 'Lead Electrical & ELV Engineer'
    },
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5ZyqJaWSvNuD4qRVa2xDMRdw4fAaKiG69H9WPkT_kZ3y3puGQ-JfsIb-asuXB7AHYh-PIB0tZyY86pQy9yju9ti7yA3K3E33SkJv766NmHOQRjCSdV5IwTdz7y34U_j59kT8GytCw5vdv6fGQ0iloxuy4GAXfpfH99LEFWQRLlnnm-v_rnKi_4kHh9C0bYmda3_PY0xEhVHqNxTjwmdUtNxTnGp4R8oRHL_8-qG830VlxU7sMU1R_1Q',
    summary: 'Exploring how converged IP networks, PoE lighting, and open BACnet/IP protocols are replacing siloed proprietary Extra Low Voltage systems.',
    content: [
      'Gone are the days when fire alarm systems, closed-circuit television (CCTV), access control, and building automation operated on isolated, proprietary physical cabling infrastructures.',
      'Modern intelligent facilities are standardizing on unified Ethernet/IP fiber backbones. High-power Power over Ethernet (PoE 802.3bt delivering up to 90W) now powers access controllers, PTZ surveillance cameras, and smart LED troffers directly over structured Cat6A cabling.',
      'This convergence allows real-time data exchange across formerly disparate disciplines. For instance, when a fire detector triggers, the Building Management System automatically unlocks magnetic egress doors, directs elevators to the ground floor, pressurizes stairwells, and shifts HVAC dampers into smoke exhaust mode.',
      'Understanding converged network topologies and protocol gateways (BACnet/IP, Modbus TCP, MQTT) is now an indispensable requirement for electrical design engineers.'
    ],
    tags: ['ELV Systems', 'BMS', 'Smart Buildings', 'Network Architecture', 'IoT']
  }
];
