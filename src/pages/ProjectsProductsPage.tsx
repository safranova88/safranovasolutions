import React, { useState } from 'react';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { BackToTop } from '../components/BackToTop';
import { TopBar } from '../components/TopBar';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EnquiryModal } from '../components/EnquiryModal';
import { DetailModal } from '../components/DetailModal';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PageTransition,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  HoverCard,
  MotionSection,
} from '../components/motion/MotionWrapper';
import { ConnectedModulesSection } from '../components/ConnectedModulesSection';

// Project Sector Filter Types
type ProjectSectorFilter = 'All Projects' | 'Healthcare' | 'Infrastructure' | 'Healthcare & Commercial';

interface ProjectItem {
  id: string;
  name: string;
  sector: 'Healthcare' | 'Infrastructure' | 'Healthcare & Commercial';
  location: string;
  scope: string;
  description: string;
  deliverables: string[];
  image: string;
  badge: string;
}

interface DeliverableItem {
  id: string;
  title: string;
  formatBadge: string;
  icon: string;
  description: string;
  image: string;
  keyOutputs: string[];
}

interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  description: string;
  features: string[];
  image: string;
}

export const ProjectsProductsPage: React.FC = () => {
  // Modal states
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquirySubject, setEnquirySubject] = useState('Project & Product Inquiries');
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState<{
    title: string;
    category: string;
    description: string;
  } | null>(null);

  // Active project filter state
  const [activeSector, setActiveSector] = useState<ProjectSectorFilter>('All Projects');

  const handleOpenEnquiry = (subjectTitle?: string) => {
    if (subjectTitle) setEnquirySubject(subjectTitle);
    setEnquiryOpen(true);
  };

  const handleOpenProjectDetails = (project: ProjectItem) => {
    setSelectedDetail({
      title: project.name,
      category: `${project.sector} · ${project.location}`,
      description: `${project.description}\n\nTechnical Scope: ${project.scope}\n\nKey Deliverables:\n• ${project.deliverables.join('\n• ')}`,
    });
    setDetailModalOpen(true);
  };

  const handleOpenDeliverableDetails = (deliverable: DeliverableItem) => {
    setSelectedDetail({
      title: deliverable.title,
      category: `Engineering Deliverable · ${deliverable.formatBadge}`,
      description: `${deliverable.description}\n\nStandard Engineering Outputs:\n• ${deliverable.keyOutputs.join('\n• ')}`,
    });
    setDetailModalOpen(true);
  };

  const handleOpenProductDetails = (product: ProductItem) => {
    setSelectedDetail({
      title: product.name,
      category: `Engineering Analysis & Design · ${product.tag}`,
      description: `${product.description}\n\nKey Capabilities & Features:\n• ${product.features.join('\n• ')}`,
    });
    setDetailModalOpen(true);
  };

  // 1. Featured Engineering Projects from company portfolio
  const projects: ProjectItem[] = [
    {
      id: 'proj-guyana-hospital',
      name: 'Guyana Pediatric & Maternal Hospital',
      sector: 'Healthcare',
      location: 'Georgetown, Guyana',
      scope: 'Full MEP 3D modeling, medical gas layouts, clash resolution, and shop drawings.',
      description:
        'Comprehensive multidisciplinary MEP Building Information Modeling for a premier pediatric and maternal healthcare hospital. Coordinated critical clean-room environments, medical gas pipeline systems (MGPS), emergency power redundancies, and congested ceiling corridors with zero-clash tolerances.',
      deliverables: [
        'Full MEP 3D Revit Federated Model',
        'Medical Gas Pipeline Systems (MGPS) Layouts & Isometrics',
        'Multi-Trade Clash Resolution Matrix & Viewpoints',
        'Coordinated MEP Shop & Installation Drawings',
      ],
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAqo-u3CA_sQLk7aGV9omVXF5p_aIhWz8XznOV9dCWHLpKGNEIDiM5xnKd47hiegxAzEH6-0vLjzH2N4eLJb5wANFC9QhRSecyiStAucBkt13VH3iUXtd8mNIBBFIOC0eox6dhm3m64qGNeUtGgKriakp8feeuLgVcUNzK1fkJ-X_3nBadr-7A7Cy0ZQSxRxipZ2R7IzCLHt_OWwdiKhNEg5sGT_kEa5jCh-j7f_KBEirhm8M7BT3R_tg',
      badge: 'Healthcare Portfolio',
    },
    {
      id: 'proj-mid-island-tunnel',
      name: 'Mid Island Parkway – Phase 1B (Tunnel)',
      sector: 'Infrastructure',
      location: 'Mid Island Transit Corridor',
      scope: 'Plumbing, drainage, and emergency systems modeling.',
      description:
        'Specialized subterranean infrastructure engineering and 3D utility coordination for an underground transit tunnel. Delivered precision spatial routing for gravity and pumped drainage networks, trackside plumbing, emergency cross-passage drainage, and life-safety systems within tight geometric tunnel envelopes.',
      deliverables: [
        'Subterranean Tunnel Plumbing & Drainage 3D BIM Models',
        'Emergency Sump Pit & High-Capacity Pump Routing Sheets',
        'Navisworks Clearance Verification & Collision Check Matrix',
        'Civil-to-MEP Structural Sleeve & Penetration Drawings',
      ],
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCpiygsjfRxnDI3EeshFDWOVMoWsy042ZalRVG2B52XrGvMIhSrEdT-mD0_AXvJk1Qoripjor1mBh_TSdrJtd6MFBEA-6cVfELBVoa_fcK_YF2cLt-ENQetXsc7XriJ9d0U4tAqG79lxkIPjpyFXZbSNARBX4twlNTlvu13cgSzCt_oGGw7lkwo6S8l24GhdZ5dae1RSAs2AKBJcNsH16eMfVvN8h4fQK4ZUlQ42ofUDdJsS2dxIoZ1Dw',
      badge: 'Infrastructure Portfolio',
    },
    {
      id: 'proj-hwmo-hospital',
      name: 'Health & Wellness Medical Office (HWMO) Hospital',
      sector: 'Healthcare & Commercial',
      location: 'Medical Office Complex & Healthcare Pavilion',
      scope: 'Multidisciplinary BIM modeling and coordination, including LOD 400 modeling as documented in the company portfolio.',
      description:
        'Advanced multidisciplinary coordination and high-detail LOD 400 fabrication modeling for a major medical office building and outpatient hospital pavilion. Seamlessly harmonized high-capacity HVAC ductwork, clinical piping risers, electrical cable containment, and structural frames within heavily congested ceiling corridors.',
      deliverables: [
        'Multidisciplinary LOD 400 Fabrication BIM Models',
        'Navisworks Clash Audit Reports & Conflict Matrices',
        'Prefabricated MEP Spool Drawings & Builder’s Works Packages',
        'Consolidated Services Composite Drawings (CSD)',
      ],
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAnq3ed875Ot2TTzHLhehY5ldgQhA5liS_SeAPf2lXkbZDfUXzhwgHMPiRB3mGsW24Tc9Ks6DH4RGKKpSPHiqyLCs664Gn2ynEUZMIT5S0A9uyr9IjOQsU7cZ5Blu0u-FcAWmez-3ciRrMTmUjSH0Z5jdPELvsgeAI0dK855hswkdtHiMg9hwPKheLnFQ-tLqA7IW40BmkF8RGj0F7legnhlZ3GZUVuSy0BtCo0uCTKgdJLBJFVFlv0Fg',
      badge: 'LOD 400 Coordination',
    },
    {
      id: 'proj-mt-hagen-hospital',
      name: 'Mt Hagen General Hospital, Australia',
      sector: 'Healthcare',
      location: 'Mt Hagen, Australia',
      scope: 'MEP modeling, firefighting, electrical distribution, and as-built modeling.',
      description:
        'Comprehensive MEP and life-safety engineering modeling for hospital facilities expansion. Coordinated complete fire protection sprinkler networks, primary and secondary electrical distribution gear, clinical building services, and validated as-built documentation for operational handover.',
      deliverables: [
        'Coordinated Revit MEP Hospital Services Models',
        'Fire Fighting & Sprinkler Hydraulic Distribution Drawings',
        'Electrical Sub-station, Panels & Lighting Distribution Schematics',
        'As-Built Verified BIM Models & Asset Information Records',
      ],
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA_2BMcGvEF76nhuhkFg7jupprLCzp3ejvAdL5wIM2WW-PFGLaLVe3_VJwLREUxBW2Vl3tyqp3VL2WxNvB6ZcBEfgrFPdBaoV8dCQRWUE0Oe0YWXM2nz9vA-mQalHxdaRhl0gxgG8nwYa1IdB_qeWLNDfzKjhycE_mOHE6U4Mf7U1k9B0PMGfV4WYlM6-S2Yr7dmOl_H6W1mGpqYgSEa3O7Rt4tf_Iazh27EqCYE19SGYpL6i-6eTgr2w',
      badge: 'Hospital MEP & As-Built',
    },
  ];

  // 2. Engineering Deliverables Section
  const deliverables: DeliverableItem[] = [
    {
      id: 'deliv-revit-mep',
      title: 'Revit MEP Models',
      formatBadge: '.RVT · IFC · LOD 200–500',
      icon: 'domain',
      description:
        'Data-rich parametric 3D mechanical, electrical, and plumbing models enriched with engineering metadata, schedules, and precise spatial clearance boundaries.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuABgwnez22u-qPJpcYPSRks1kA9nYlm1g1IY8FnJqSI1hYp5VGMhSAmN8BAxiArsO9iucDdVCHYDfs3M1r4lyeSZPKYEIU86gWuRoespOLENqrYjc3YfS8jrsQjZ6V9ntDg13rE5Oq8I7SymTDnqQoYwie1N9-W5UHyUANTxUxVaf3BXeyjDZVgrrHYHuV1rKLKV-lJuKnejfEvLVdzBk_1soD9FVYE_Lmfctb-GIY03lx1xjH-MxbmAQ',
      keyOutputs: [
        'LOD 200 to LOD 500 parametric family geometry',
        'Equipment metadata schedules and electrical loads',
        'Multi-discipline federated master RVT models',
      ],
    },
    {
      id: 'deliv-bim-coordination',
      title: '3D BIM Coordination',
      formatBadge: 'Federated Models · BCF',
      icon: 'hub',
      description:
        'Multi-disciplinary spatial alignment merging architectural, structural, and MEP engineering trades to eliminate conflicts prior to construction mobilization.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAvOY9EwYbjsl7nFML95vPtFXhkaGTjLmXyjDWdy2ElU0GhQVH6MOP3IG1Zo36dL_uwisBfEgKC5D2MHApIOtRRQJx2UlFy8kbQYKkjUdn8m-Gq8S-HHKP6Fco3tsAMBbDV8gJAKQknFbrIskRgxh6GWqHM5VkL1sNY-KY2dxHO2bIBVmTf0QDMBM7irIXfHDlzAuhjGkQgIo5ijOhHjMGQyzi1jCWRdh_rw2Q2ruo_pz-NYJ2gLqFVyA',
      keyOutputs: [
        'Inter-trade service corridor routing optimization',
        'Ceiling void & riser shaft clearance studies',
        'Bi-weekly coordination audit workshops & minutes',
      ],
    },
    {
      id: 'deliv-clash-detection',
      title: 'Navisworks Clash Detection',
      formatBadge: '.NWD · .NWC · XML Reports',
      icon: 'rule',
      description:
        'Systematic hard, soft, and clearance clash detection matrices with prioritized severity grouping, viewpoint snapshots, and resolution tracking.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA1f6jFZ86kUx4chyHGrcpg4fdvmRh2ZSzvsqwPXoY-c5Iec4N1OdX-z7XT2BKj2u6TgL8gWNRj2HWz70iM-pxC7E_Gu1lGxja3C02PqyKGJKDP3ExDw2FkB0kCgbACqyG6MF8wL_3BnTV0hL6xLhYepSHHu2ZeSlH3hUFTarJ2O52k9JCKOdHPMp-G91rE-oqdkhrPnybc7pzi3mSaZsvlw16WCUtPP263YPNwr2syMoZyy35lGEqo2A',
      keyOutputs: [
        'Hard clash identification (Pipe vs. Beam, Duct vs. Column)',
        'Clearance envelope validation for maintenance access',
        'Comprehensive PDF/HTML audit logs with viewpoints',
      ],
    },
    {
      id: 'deliv-autocad-drawings',
      title: 'AutoCAD Engineering Drawings',
      formatBadge: '.DWG · .DXF · PDF Sets',
      icon: 'architecture',
      description:
        'Comprehensive 2D engineering drawings with standardized layer hierarchies, dimension conventions, section callouts, and permit-ready layouts.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBuWX9dvWmH8LHYKEQyLr2vpC9YVRp9xfdpxd1gK93HAYIK4KVmjoEAg6V4TOVl7WIlJs3BdcskH8cNYLLJjrW8yGl-7Ps3GCY84aDF0pBHXpnx_obgYXMs-Pouq2aec9_1IeauZfXmvonLZ8_hXq63_CCSQGkgAjej8pMYw_1xSkqq7-IIYUU4ccnVY39sSiEiE1lmbHVNMJqZGPUZUa8saMezrPFnMDy4UX0X4qBzIELv3zUF4kisfw',
      keyOutputs: [
        'General arrangement floor plans and elevations',
        'Single-line schematics for electrical and piping',
        'Strict conformance to AIA and ISO CAD standards',
      ],
    },
    {
      id: 'deliv-mep-shop-drawings',
      title: 'MEP Shop Drawings',
      formatBadge: 'Fabrication Sheets · Spools',
      icon: 'precision_manufacturing',
      description:
        'Field-ready installation sheets, duct and pipe spool layouts, elevation offsets, hanger locations, and coordinated builder’s works openings.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCYDKubOnJZ95SeW8EDEtntzbOyuodA6DdKDBvHk-BX3zoalsMHQ-O7d4Um0Nw6k3Uh1O2U87Ka0CI42m1A23re5RgrxHSPExbq_El8lBrcrXGcjkCJnjyphcNwS8MxIxongY4hFrb5cB1jmRSFw8_qUCuWdNwigo7IzFigcUaUnwLmQh9M9m2EgTeiINC185SNOfvLiVsvtYnTKgsBCvrx1-NF-QHSyLa9UgaBixDQ1qmWSCLLVh-KRg',
      keyOutputs: [
        'Detailed pipe cut-lengths and fitting schedules',
        'Sheet-metal ductwork fabrication cut sheets',
        'Sleeve, core-drilling, and penetration drawings',
      ],
    },
    {
      id: 'deliv-asbuilt-models',
      title: 'As-Built Drawings & BIM Models',
      formatBadge: 'As-Built RVT · DWG · COBie',
      icon: 'history_edu',
      description:
        'Laser scan-verified redline markups converted into definitive record models for facility operations, maintenance, and asset lifecycle management.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBV2ijnFlAB6qM00AGN9o_5fTCOP-JUiRKDr2EBo-DD3lYsNfO1BnDM9B5eM9jK6p8UAUASo1SeSCcRznb-hL6M6cYECbV-Fhtl6Ug40Y1nhABXbjaIwVXtxnrgylHCMf08-QCOZOXCqcbDWHIdUfFrl7EfSBM0SNboruIhaCETREcyaOFZyh2k-D21-8NOQysDGLYWJJB2lLNiplvUBYfGdXtgm0H2emfMr3X6MvNrRBaO0YejWBa7tQ',
      keyOutputs: [
        'Scan-to-BIM verified as-built dimensions',
        'Final redline conversion into permanent CAD/BIM archives',
        'Embedded COBie data parameters for facility management',
      ],
    },
    {
      id: 'deliv-boq-takeoffs',
      title: 'Bill of Quantities (BOQ) & Take-Offs',
      formatBadge: 'Excel · CSV · QTO Reports',
      icon: 'analytics',
      description:
        'Automated material quantification directly extracted from 3D BIM geometry for pipes, fittings, ducts, equipment, and cable containment.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCLLv_6nOXImYlLXhK0x69W8KDk_smaqCp4nhlfKJjI-4NeX5n_LhcON6_fzNJ8OmzV_tcRPJEeCJB7strVYSw7dpIrPxKaYt8_SiBpqrpa-9dMN7LiwMGHn9VAzxwsfrgqh7E2IImDGDgerWXSXxC28m4DMH39Dw75qsyPxjezMQmbj_Yu42p-jnUL47qXOmLYmZEemjjBNtqEGEvLCrgzq794klobWaVNGTMnpTL7Wa6Awa9zvGgImQ',
      keyOutputs: [
        'Line-item material schedules with exact linear footage',
        'Fitting counts, valve schedules, and duct sheet poundage',
        'Variance reduction between procurement and construction',
      ],
    },
    {
      id: 'deliv-engineering-schedules',
      title: 'Engineering Schedules & Documentation',
      formatBadge: 'DBR · Submittals · PDF',
      icon: 'table_chart',
      description:
        'Detailed mechanical equipment schedules, design basis reports (DBR), electrical panel schedules, valve lists, and compliance submittals.',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuD-bsUVB7-Az8W1DVlWjGjfjEzd3B75lx_MIbZPRyq3Ow4vKo_oTJStTsMrsYCqg_8x9g5HQoIp74oaP5FJfWCfBXwwP7kmi2d84bRnWJgpmDPQO0kn9yWVCnUetyEd7mKMWrN058_YL6H7fRJZXplJlyGmR8yVJ5yWyCwm6EV96ApCuuAprRYdRRrIyi74-RV5A3kLkgeYYpybLzcVJLtAqleDYp57aEZgjn9cH3m2PWt-Dlvvgk3T4Q',
      keyOutputs: [
        'Chiller, AHU, and pump technical data sheets',
        'Electrical switchgear, breaker, and panel schedules',
        'Design Basis Reports conforming to ASHRAE, NFPA, and NBC',
      ],
    },
  ];

  // 3. Products Section: Dedicated for Product-Based Engineering Design & Analysis
  const products: ProductItem[] = [
    {
      id: 'prod-solidworks',
      name: 'SolidWorks Design & Drafting',
      subtitle: 'Precision Mechanical 3D Modeling & Production Documentation',
      tag: 'Mechanical CAD Solutions',
      description:
        'Complete mechanical product design, complex 3D part modeling, multi-component assembly design, and ASME/ISO-compliant production drafting tailored for manufacturing and fabrication.',
      features: [
        '3D Part Modeling',
        'Assembly Modeling',
        '2D Engineering Drawings',
        'Mechanical Drafting',
        'Product Design Documentation',
      ],
      image: '/images/solidworks_showcase.jpg',
    },
    {
      id: 'prod-fea-analysis',
      name: 'Engineering Analysis',
      subtitle: 'Finite Element Analysis (FEA) & Structural Integrity Simulation',
      tag: 'Structural & Thermal Simulation',
      description:
        'Advanced numerical simulation evaluating mechanical strength, static stress, deformation behavior, fatigue limits, and structural compliance before tooling or manufacturing.',
      features: [
        'Stress and Deformation Analysis',
        'Structural Simulation',
        'Component Performance Evaluation',
        'Design Optimization Support',
        'Technical Analysis Reports',
      ],
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAKY-3jrOnTd3kOXQMVkqjemJQ2GeiKEuVJhdPTMNH5mcEkBZMqbIK_qSXyvQbHfL93zztkOlklVM16GrPuhEmVd8bNwGgibrfXFc22qeBXj2jSUtRdWy8_oPnbZUrI_9ole_qP-E-kV5m3cjOo78t3oCIAY7WVZhfmsgjswrI64hD5QtHjz2pL7M0hmfpyt6IjDAHF7FtxJ9YC4ySDU96LLU8wwuzPs8PLOEdtbGbUdA1uef9llE5Reg',
    },
    {
      id: 'prod-cfd-analysis',
      name: 'Computational Fluid Dynamics (CFD)',
      subtitle: 'Aerodynamic, Thermal & Fluid Flow Performance Studies',
      tag: 'Fluid Dynamics & Airflow Modeling',
      description:
        'High-fidelity CFD simulation resolving complex internal and external fluid flows, HVAC airflow distribution, conjugate heat transfer, and thermal management for industrial systems.',
      features: [
        'Fluid Flow Simulation',
        'Airflow Visualization',
        'Heat Transfer Analysis',
        'Thermal Performance Studies',
        'CFD Simulation Reports',
      ],
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB_OKTwOyKNmOy68pR7F9CXjHl7-09ROYhMyZ00zHqpuLWJ99b8OafYYIXUjsuybsvp3GxCBmncRGKMEnThN4oUyBgwTYrUFkyxgt6zpMkS3lUMseKXOeda-WV3OmIpWNnVypTN8jamYnqdZLlvWP3Y0mFM1nOm6FV1jkzT4HSP7VauFBPQ-IUr5MxeEHIWFJSxYMWAPdq-SP7ybTAcgdMlOmjG-6NcXhzT1BJZY6KcLOFrnPkynzBQ9w',
    },
  ];

  const sectorFilters: ProjectSectorFilter[] = [
    'All Projects',
    'Healthcare',
    'Infrastructure',
    'Healthcare & Commercial',
  ];

  const filteredProjects =
    activeSector === 'All Projects'
      ? projects
      : projects.filter((p) => p.sector === activeSector);

  return (
    <PageTransition className="bg-surface text-on-surface font-body-md antialiased selection:bg-secondary selection:text-white min-h-screen flex flex-col relative">
      {/* Scroll Reading Progress Bar */}
      <ScrollProgressBar />

      {/* Top Information Bar */}
      <TopBar />

      {/* Shared Header (Active state on Projects & Products) */}
      <Header
        activePage="projects-products"
        onOpenEnquiry={() => handleOpenEnquiry('Project & Product Inquiries')}
      />

      <main className="flex-grow">
        {/* =========================================================================
            SECTION 1: HERO SECTION
            Preserves navy-blue, white, and cyan engineering theme
            - Integrated Breadcrumbs
            - Two-Tone Headline
            - Smooth scrolling section navigation
            - Quick capabilities badges
            ========================================================================= */}
        <MotionSection
          direction="blur-in"
          className="relative projects-hero-bg text-on-primary-container pt-8 pb-16 sm:pt-12 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[560px] lg:min-h-[620px] flex items-center"
        >
          <div className="relative max-w-7xl mx-auto z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Breadcrumbs, Badge, Headline, Subtitle, CTA buttons, and Quick Tabs */}
              <div className="lg:col-span-12 xl:col-span-10 space-y-6">
                {/* Integrated Breadcrumb Navigation */}
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-medium">
                  <a href="/" className="hover:text-white transition-colors">
                    Home
                  </a>
                  <span className="material-symbols-outlined text-[14px] text-slate-500">
                    chevron_right
                  </span>
                  <span className="text-white font-semibold">Projects &amp; Products</span>
                </div>

                <SectionReveal direction="up" className="space-y-5">
                  {/* Category Pill Tag */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d2238]/80 text-[#38bdf8] border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
                    <span className="material-symbols-outlined text-sm text-[#38bdf8]">
                      deployed_code
                    </span>
                    <span>SAFRANOVA SOLUTIONS · BIM &amp; CAD SOLUTIONS</span>
                  </div>

                  {/* Two-Tone Headline */}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-headline-lg font-bold text-white tracking-tight leading-[1.15]">
                    Our Projects &amp; <br />
                    <span className="text-[#38bdf8]">Products</span>
                  </h1>

                  {/* Subtitle */}
                  <p className="text-sm sm:text-base md:text-lg text-slate-300 font-body-lg leading-relaxed max-w-2xl">
                    Explore our multidisciplinary engineering project portfolio, high-precision BIM/CAD deliverables, SolidWorks mechanical product design, and specialized engineering simulation services (FEA &amp; CFD).
                  </p>

                  {/* Smooth Scrolling Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="#projects-section"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-5 py-3 bg-white text-slate-900 font-label-lg rounded-xl hover:bg-slate-100 transition-all cursor-pointer font-bold shadow-lg hover:shadow-cyan-500/20 inline-flex items-center gap-2 group text-xs sm:text-sm"
                    >
                      <span>Explore Projects</span>
                      <span className="material-symbols-outlined text-base text-secondary group-hover:translate-x-0.5 transition-transform">
                        arrow_forward
                      </span>
                    </a>

                    <a
                      href="#deliverables-section"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('deliverables-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-5 py-3 border border-white/25 bg-[#0c1a2e]/80 hover:bg-[#12243d] text-white font-label-lg rounded-xl transition-all cursor-pointer font-semibold inline-flex items-center gap-2 backdrop-blur-sm shadow-md text-xs sm:text-sm"
                    >
                      <span className="material-symbols-outlined text-base text-cyan-400">
                        layers
                      </span>
                      <span>Engineering Deliverables</span>
                    </a>

                    <a
                      href="#products-section"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-5 py-3 border border-white/25 bg-[#0c1a2e]/80 hover:bg-[#12243d] text-white font-label-lg rounded-xl transition-all cursor-pointer font-semibold inline-flex items-center gap-2 backdrop-blur-sm shadow-md text-xs sm:text-sm"
                    >
                      <span className="material-symbols-outlined text-base text-slate-300">
                        precision_manufacturing
                      </span>
                      <span>Products &amp; Analysis</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleOpenEnquiry('Project & Product Inquiries')}
                      className="px-5 py-3 bg-brand-blue hover:bg-blue-700 text-white font-label-lg rounded-xl transition-all cursor-pointer font-semibold inline-flex items-center gap-2 shadow-md hover:shadow-lg text-xs sm:text-sm"
                    >
                      <span className="material-symbols-outlined text-base">
                        chat
                      </span>
                      <span>Enquire Now</span>
                    </button>
                  </div>
                </SectionReveal>

                {/* 4 Interactive Feature Highlight Pills */}
                <div className="pt-6 sm:pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#091526]/80 border border-white/10 backdrop-blur-md flex items-center gap-3">
                    <span className="material-symbols-outlined text-2xl text-cyan-400">
                      local_hospital
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">Healthcare BIM</div>
                      <div className="text-[11px] text-slate-300">LOD 400 &amp; MGPS</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#091526]/80 border border-white/10 backdrop-blur-md flex items-center gap-3">
                    <span className="material-symbols-outlined text-2xl text-cyan-400">
                      tunnel
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">Infrastructure</div>
                      <div className="text-[11px] text-slate-300">Tunnels &amp; Utilities</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#091526]/80 border border-white/10 backdrop-blur-md flex items-center gap-3">
                    <span className="material-symbols-outlined text-2xl text-cyan-400">
                      draw
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">SolidWorks CAD</div>
                      <div className="text-[11px] text-slate-300">Parts &amp; Assemblies</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#091526]/80 border border-white/10 backdrop-blur-md flex items-center gap-3">
                    <span className="material-symbols-outlined text-2xl text-cyan-400">
                      science
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">FEA &amp; CFD Analysis</div>
                      <div className="text-[11px] text-slate-300">Stress &amp; Airflow</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 1: PROJECTS SECTION
            Showcases Skyline Engineering Consultant's actual project experience:
            • Project 1: Guyana Pediatric & Maternal Hospital
            • Project 2: Mid Island Parkway – Phase 1B (Tunnel)
            • Project 3: Health & Wellness Medical Office (HWMO) Hospital
            • Project 4: Mt Hagen General Hospital, Australia
            ========================================================================= */}
        <MotionSection
          id="projects-section"
          direction="flip-up"
          className="py-20 bg-surface px-4 sm:px-6 lg:px-8 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-10 space-y-3">
              <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3.5 py-1 rounded-full inline-block border border-secondary/20">
                ENGINEERING PORTFOLIO
              </span>
              <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-on-surface tracking-tight">
                Featured Engineering Projects
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Demonstrated real-world project experience delivered by Safranova Solutions across healthcare, commercial, and infrastructure sectors.
              </p>
            </SectionReveal>

            {/* Sector Filter Tabs */}
            <SectionReveal direction="up" className="flex flex-wrap items-center justify-center gap-2 mb-12">
              {sectorFilters.map((sector) => (
                <button
                  key={sector}
                  onClick={() => setActiveSector(sector)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    activeSector === sector
                      ? 'bg-secondary text-white border-secondary shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/50 hover:bg-surface-container hover:text-on-surface'
                  }`}
                >
                  {sector}
                </button>
              ))}
            </SectionReveal>

            {/* Projects Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28 }}
                    className="h-full"
                  >
                    <HoverCard
                      yLift={-6}
                      className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/60 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group h-full"
                    >
                      <div>
                        {/* Project Visual */}
                        <div className="relative h-60 overflow-hidden bg-surface-container">
                          <img
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />

                          {/* Sector Badge */}
                          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                            <span className="bg-[#0b1b2d]/90 backdrop-blur-md text-cyan-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-cyan-500/30 flex items-center gap-1 shadow-sm">
                              <span className="material-symbols-outlined text-[13px]">
                                domain
                              </span>
                              <span>{project.sector}</span>
                            </span>
                            <span className="bg-slate-900/80 backdrop-blur-md text-slate-200 text-[11px] font-medium px-2.5 py-1 rounded-md border border-white/10 flex items-center gap-1">
                              <span className="material-symbols-outlined text-[13px]">
                                location_on
                              </span>
                              <span>{project.location}</span>
                            </span>
                          </div>

                          {/* Portfolio Label */}
                          <span className="absolute bottom-3 left-3.5 text-white font-medium text-xs drop-shadow flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-cyan-400" />
                            <span>{project.badge}</span>
                          </span>
                        </div>

                        {/* Project Content */}
                        <div className="p-6 sm:p-7 space-y-4">
                          <h3 className="font-bold text-xl text-on-surface leading-snug group-hover:text-secondary transition-colors">
                            {project.name}
                          </h3>

                          {/* Project Scope Highlight */}
                          <div className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/40 space-y-1">
                            <div className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                              Engineering Scope:
                            </div>
                            <p className="text-xs font-medium text-on-surface leading-relaxed">
                              {project.scope}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                            {project.description}
                          </p>

                          {/* Key Deliverables Checklist */}
                          <div className="space-y-2 pt-2 border-t border-outline-variant/40">
                            <div className="text-[11px] font-bold text-on-surface uppercase tracking-wider flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-sm text-secondary">
                                checklist
                              </span>
                              <span>Key Engineering Deliverables:</span>
                            </div>
                            <ul className="space-y-1.5 text-xs text-on-surface-variant">
                              {project.deliverables.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="material-symbols-outlined text-[14px] text-secondary mt-0.5 shrink-0">
                                    check_circle
                                  </span>
                                  <span className="leading-snug">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Card Action Button */}
                      <div className="p-6 sm:p-7 pt-0">
                        <button
                          type="button"
                          onClick={() => handleOpenEnquiry(`Project Enquiry: ${project.name}`)}
                          className="w-full py-2.5 px-4 rounded-xl bg-secondary hover:bg-secondary/90 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow"
                        >
                          <span>Enquire on Project</span>
                          <span className="material-symbols-outlined text-sm">send</span>
                        </button>
                      </div>
                    </HoverCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 2: ENGINEERING DELIVERABLES SECTION
            Showcases genuine engineering outputs produced by the company:
            1. Revit MEP Models
            2. 3D BIM Coordination
            3. Navisworks Clash Detection
            4. AutoCAD Engineering Drawings
            5. MEP Shop Drawings
            6. As-Built Drawings and BIM Models
            7. Bill of Quantities (BOQ) and Quantity Take-Offs
            8. Engineering Schedules and Technical Documentation
            ========================================================================= */}
        <MotionSection
          id="deliverables-section"
          direction="diagonal-left"
          className="py-20 bg-surface-container-low px-4 sm:px-6 lg:px-8 border-t border-outline-variant/60 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3.5 py-1 rounded-full inline-block border border-secondary/20">
                TECHNICAL CAPABILITIES &amp; OUTPUTS
              </span>
              <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-on-surface tracking-tight">
                Engineering Deliverables &amp; Output Types
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Standardized technical deliverables, digital assets, and production outputs generated across Safranova Solutions' BIM and CAD workflows.
              </p>
            </SectionReveal>

            {/* Deliverables Grid: 8 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {deliverables.map((item) => (
                <HoverCard
                  key={item.id}
                  yLift={-5}
                  className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/60 shadow-sm hover:shadow-md transition-all flex flex-col group"
                >
                  {/* Visual Preview */}
                  <div className="relative h-44 overflow-hidden bg-surface-container">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

                    {/* Format Badge */}
                    <span className="absolute top-2.5 left-2.5 bg-primary-container/90 backdrop-blur-sm text-brand-cyan text-[10px] font-semibold px-2 py-0.5 rounded border border-brand-cyan/20">
                      {item.formatBadge}
                    </span>

                    {/* Icon overlay */}
                    <div className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-lg bg-surface-container-lowest/90 backdrop-blur-sm flex items-center justify-center text-secondary shadow-sm">
                      <span className="material-symbols-outlined text-lg">
                        {item.icon}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3 className="font-bold text-base text-on-surface leading-snug group-hover:text-secondary transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-outline-variant/40 space-y-1 text-[11px] text-on-surface-variant">
                      {item.keyOutputs.slice(0, 2).map((output, oIdx) => (
                        <div key={oIdx} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                          <span className="truncate">{output}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </HoverCard>
              ))}
            </div>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 3: PRODUCTS SECTION
            Dedicated section for product-based engineering design and analysis:
            • Product 1: SolidWorks Design & Drafting
            • Product 2: Engineering Analysis
            • Product 3: Computational Fluid Dynamics (CFD)
            ========================================================================= */}
        <MotionSection
          id="products-section"
          direction="skew-up"
          className="py-20 bg-surface px-4 sm:px-6 lg:px-8 border-t border-outline-variant/60 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <SectionReveal direction="up" className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-secondary font-bold text-xs uppercase tracking-wider bg-secondary-container/40 text-on-secondary-container px-3.5 py-1 rounded-full inline-block border border-secondary/20">
                SOLIDWORKS DESIGN &amp; NUMERICAL SIMULATION
              </span>
              <h2 className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-on-surface tracking-tight">
                Product Engineering &amp; Analysis Solutions
              </h2>
              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Specialized mechanical 3D modeling, finite element analysis (FEA), and computational fluid dynamics (CFD) simulation services delivered by our engineering specialists.
              </p>
            </SectionReveal>

            {/* Products Grid: 3 Categories */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((product) => (
                <StaggerItem key={product.id} className="h-full">
                  <HoverCard
                    yLift={-6}
                    className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/60 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between h-full group"
                  >
                    <div>
                      {/* Product Visual */}
                      <div className="relative h-56 overflow-hidden bg-surface-container">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent" />

                        {/* Category Tag */}
                        <span className="absolute top-3 left-3 bg-[#0c1a2e]/90 backdrop-blur-md text-cyan-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-cyan-500/30">
                          {product.tag}
                        </span>

                        {/* Product Title Overlay */}
                        <div className="absolute bottom-3 left-3.5 right-3.5">
                          <h3 className="font-bold text-white text-lg leading-snug drop-shadow-sm">
                            {product.name}
                          </h3>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-4">
                        <div className="text-xs font-semibold text-secondary">
                          {product.subtitle}
                        </div>

                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                          {product.description}
                        </p>

                        {/* Key Features List */}
                        <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/40 space-y-2.5">
                          <div className="text-[11px] font-bold text-on-surface uppercase tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-sm text-secondary">
                              verified
                            </span>
                            <span>Key Capabilities &amp; Features:</span>
                          </div>
                          <ul className="space-y-1.5 text-xs text-on-surface-variant">
                            {product.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-2">
                                <span className="material-symbols-outlined text-[15px] text-secondary mt-0.5 shrink-0">
                                  check_circle
                                </span>
                                <span className="leading-snug font-medium text-on-surface">
                                  {feat}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="p-6 pt-0">
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenEnquiry(`Product / Analysis Enquiry: ${product.name}`)
                        }
                        className="w-full py-2.5 px-3 rounded-xl bg-brand-blue hover:bg-blue-700 text-white text-xs font-semibold transition-all text-center shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-1"
                      >
                        <span>Enquire Now</span>
                        <span className="material-symbols-outlined text-sm">chat</span>
                      </button>
                    </div>
                  </HoverCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </MotionSection>

        {/* =========================================================================
            SECTION 4: CALL TO ACTION SECTION
            Preserved layout and options:
            - Heading: Have a Project or Product Enquiry?
            - Buttons: Discuss a Project & Product Enquiry
            ========================================================================= */}
        <MotionSection
          direction="scale-up"
          className="bg-primary-container text-on-primary-container py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        >
          {/* Subtle geometric background overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(79, 195, 232, 0.4) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <SectionReveal
            direction="scale"
            className="max-w-4xl mx-auto text-center relative z-10 space-y-6"
          >
            <span className="text-brand-cyan font-bold text-xs uppercase tracking-wider bg-white/10 px-3.5 py-1.5 rounded-full inline-block border border-white/15">
              LET’S COLLABORATE
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline-lg font-bold text-white tracking-tight">
              Have a Project or Product Enquiry?
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-inverse-primary max-w-2xl mx-auto leading-relaxed">
              Contact our engineering team to discuss your project requirements, BIM deliverables, SolidWorks modeling, or finite element and CFD simulation services.
            </p>

            <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
              <button
                type="button"
                onClick={() => handleOpenEnquiry('Project Requirements Discussion')}
                className="px-7 py-3.5 bg-white text-primary font-label-lg rounded-xl hover:bg-surface-container transition-all cursor-pointer font-bold shadow-md hover:shadow-lg inline-flex items-center gap-2"
              >
                <span>Discuss a Project</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleOpenEnquiry('Product Inquiry & Technical Information')
                }
                className="px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all"
              >
                <span>Product Enquiry</span>
                <span className="material-symbols-outlined text-sm">mail</span>
              </button>
            </div>
          </SectionReveal>
        </MotionSection>

        {/* Connected Modules Gateway - connects all pages together seamlessly */}
        <ConnectedModulesSection currentModule="projects-products" />
      </main>

      {/* Shared Footer */}
      <Footer />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* Enquiry Modal with Working Form */}
      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultSubject={enquirySubject}
      />

      {/* Detail Modal */}
      {selectedDetail && (
        <DetailModal
          isOpen={detailModalOpen}
          onClose={() => {
            setDetailModalOpen(false);
            setSelectedDetail(null);
          }}
          title={selectedDetail.title}
          category={selectedDetail.category}
          description={selectedDetail.description}
          onOpenEnquiry={() => {
            setDetailModalOpen(false);
            handleOpenEnquiry(`Consultation: ${selectedDetail.title}`);
          }}
        />
      )}
    </PageTransition>
  );
};

export default ProjectsProductsPage;
