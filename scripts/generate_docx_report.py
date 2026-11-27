import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, hex_color):
    """Sets background color of a table cell."""
    shading_elm = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading_elm)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    """Sets padding/margins for a table cell."""
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(
        f'<w:tcMar {nsdecls("w")}>'
        f'<w:top w:w="{top}" w:type="dxa"/>'
        f'<w:bottom w:w="{bottom}" w:type="dxa"/>'
        f'<w:left w:w="{left}" w:type="dxa"/>'
        f'<w:right w:w="{right}" w:type="dxa"/>'
        f'</w:tcMar>'
    )
    tcPr.append(tcMar)

def add_heading_with_spacing(doc, text, level, space_before=14, space_after=6, color=(0, 43, 73)):
    heading = doc.add_heading(text, level=level)
    heading.paragraph_format.space_before = Pt(space_before)
    heading.paragraph_format.space_after = Pt(space_after)
    heading.paragraph_format.keep_with_next = True
    for run in heading.runs:
        run.font.name = 'Calibri'
        run.font.color.rgb = RGBColor(*color)
    return heading

def style_paragraph(p, space_before=0, space_after=6, line_spacing=1.15):
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = line_spacing

def add_callout(doc, text_list, title=None):
    """Creates a stylized callout box."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    cell = tbl.cell(0, 0)
    cell.width = Inches(6.5)
    set_cell_background(cell, "F0F9FF") # light blue/cyan tint
    set_cell_margins(cell, top=140, bottom=140, left=200, right=180)
    
    # Left border thick cyan/navy
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="none"/>'
        f'<w:left w:val="single" w:sz="28" w:space="0" w:color="0284C7"/>'
        f'<w:bottom w:val="none"/>'
        f'<w:right w:val="none"/>'
        f'</w:tcBorders>'
    )
    tcPr.append(tcBorders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(4)
    if title:
        run_t = p.add_run(f"★ {title}\n")
        run_t.bold = True
        run_t.font.name = 'Calibri'
        run_t.font.size = Pt(11)
        run_t.font.color.rgb = RGBColor(0, 43, 73)
        
    for idx, item in enumerate(text_list):
        if idx > 0 or title:
            p2 = cell.add_paragraph()
            p2.paragraph_format.space_before = Pt(2)
            p2.paragraph_format.space_after = Pt(2)
        else:
            p2 = p
        run = p2.add_run(item)
        run.font.name = 'Calibri'
        run.font.size = Pt(10)
        run.font.color.rgb = RGBColor(30, 41, 59)
    doc.add_paragraph() # spacing after table

def build_report():
    doc = Document()
    
    # Set page margins to standard 1 inch
    for s in doc.sections:
        s.top_margin = Inches(0.8)
        s.bottom_margin = Inches(0.8)
        s.left_margin = Inches(0.85)
        s.right_margin = Inches(0.85)
        
    # Header & Footer setup
    header = doc.sections[0].header
    hp = header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hrun = hp.add_run("SKYLINE BIM & CAD SOLUTIONS | Web Platform Handover Report")
    hrun.font.name = 'Calibri'
    hrun.font.size = Pt(8.5)
    hrun.font.color.rgb = RGBColor(148, 163, 184)
    
    footer = doc.sections[0].footer
    fp = footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    frun = fp.add_run("Official Web Project Report · Confidential · https://skylinetech.co.in")
    frun.font.name = 'Calibri'
    frun.font.size = Pt(8.5)
    frun.font.color.rgb = RGBColor(148, 163, 184)

    # ----------------------------------------------------
    # COVER / HEADER BLOCK
    # ----------------------------------------------------
    logo_path = os.path.abspath("public/images/company-logo.jpg")
    if os.path.exists(logo_path):
        p_logo = doc.add_paragraph()
        p_logo.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p_logo.paragraph_format.space_before = Pt(0)
        p_logo.paragraph_format.space_after = Pt(10)
        p_logo.add_run().add_picture(logo_path, width=Inches(2.4))
        
    title_p = doc.add_paragraph()
    title_p.paragraph_format.space_before = Pt(6)
    title_p.paragraph_format.space_after = Pt(2)
    run_sub = title_p.add_run("SKYLINE BIM & CAD SOLUTIONS\n")
    run_sub.font.name = 'Calibri'
    run_sub.font.size = Pt(13)
    run_sub.font.bold = True
    run_sub.font.color.rgb = RGBColor(2, 132, 199) # Brand Accent Cyan/Blue

    run_title = title_p.add_run("Complete Website Project & Technical Handover Report")
    run_title.font.name = 'Calibri'
    run_title.font.size = Pt(24)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(0, 43, 73) # Brand Navy

    subtitle_p = doc.add_paragraph()
    subtitle_p.paragraph_format.space_before = Pt(2)
    subtitle_p.paragraph_format.space_after = Pt(16)
    run_desc = subtitle_p.add_run("Comprehensive Technical Documentation covering System Architecture, Front-End Engineering, UI/UX Design System, Interactive Lead Engines, Production Deployment, and Operational Maintenance.")
    run_desc.font.name = 'Calibri'
    run_desc.font.size = Pt(11)
    run_desc.font.color.rgb = RGBColor(71, 85, 105)

    # Project Metadata Summary Table
    meta_tbl = doc.add_table(rows=6, cols=2)
    meta_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_tbl.autofit = False
    
    col_widths = [Inches(2.2), Inches(4.3)]
    meta_data = [
        ("Production Live Domain", "https://skylinetech.co.in"),
        ("Project Identifier", "Skyline BIM & CAD Solutions / Skyline Engineering Consultant"),
        ("Hosting & CDN Infrastructure", "Vercel Cloud Edge Network (Project: skyline-engineering-consultant)"),
        ("Framework & Language", "React 18.3 · TypeScript 5.7 · Vite 6.0 · Tailwind CSS 3.4"),
        ("Project Status", "Fully Developed, Tested, Built (Exit Code 0), and Deployed to Production"),
        ("Date of Publication", "October 2026")
    ]
    
    for row_idx, (k, v) in enumerate(meta_data):
        row = meta_tbl.rows[row_idx]
        c0, c1 = row.cells[0], row.cells[1]
        c0.width, c1.width = col_widths[0], col_widths[1]
        set_cell_margins(c0, 60, 60, 100, 100)
        set_cell_margins(c1, 60, 60, 100, 100)
        set_cell_background(c0, "F8FAFC")
        set_cell_background(c1, "FFFFFF" if row_idx % 2 == 0 else "F8FAFC")
        
        p0 = c0.paragraphs[0]
        style_paragraph(p0, 0, 0)
        r0 = p0.add_run(k)
        r0.font.name = 'Calibri'
        r0.font.size = Pt(9.5)
        r0.font.bold = True
        r0.font.color.rgb = RGBColor(0, 43, 73)
        
        p1 = c1.paragraphs[0]
        style_paragraph(p1, 0, 0)
        r1 = p1.add_run(v)
        r1.font.name = 'Calibri'
        r1.font.size = Pt(9.5)
        r1.font.color.rgb = RGBColor(30, 41, 59)
        if "https://" in v:
            r1.font.color.rgb = RGBColor(2, 132, 199)
            r1.font.bold = True

    doc.add_paragraph().paragraph_format.space_after = Pt(12)

    # ----------------------------------------------------
    # 1. EXECUTIVE SUMMARY
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "1. Executive Summary", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "The official web platform for Skyline BIM & CAD Solutions (Skyline Engineering Consultant) "
        "has been designed, engineered, and successfully deployed to production. Headquartered in Tirunelveli, Tamil Nadu, "
        "Skyline operates as a multi-disciplinary engineering consultancy, BIM coordination hub, and professional technical academy. "
        "The new digital platform acts as the core interface for domestic and international clients, engineering contractors, and aspiring engineering professionals."
    )
    
    p2 = doc.add_paragraph()
    style_paragraph(p2)
    p2.add_run(
        "The project objective was to transition from fragmented presentation to a cohesive, high-performance web application "
        "that reflects the precision and rigor of mechanical, electrical, and plumbing (MEP) engineering and Building Information Modeling (BIM). "
        "The resulting web application features interactive course syllabi viewers, dynamic consultation enquiry modals, "
        "real-world portfolio case studies, and instant WhatsApp communication channels."
    )

    add_callout(
        doc,
        [
            "• Digital Transformation: Consolidated engineering services, technical academy courses, and client portfolios into a unified responsive SPA.",
            "• Lead Conversion: Integrated context-aware modal workflows that pre-select services or courses, reducing friction for quotation requests.",
            "• Performance & Stability: Built with modern Vite bundling and deployed on Vercel with zero 404 routing errors on page refreshes."
        ],
        title="Key Delivery Milestones Achieved"
    )

    # ----------------------------------------------------
    # 2. TECHNICAL ARCHITECTURE & STACK
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "2. Technical Architecture & Technology Stack", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "The website is architected as a modern Single Page Application (SPA) leveraging React 18 and TypeScript. "
        "The codebase enforces strict type safety, modular component separation, and responsive design systems."
    )

    tech_table = doc.add_table(rows=1, cols=4)
    tech_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    tech_table.autofit = False
    
    widths = [Inches(1.5), Inches(1.2), Inches(1.1), Inches(2.7)]
    headers = ["Category", "Technology", "Version", "Role & Engineering Purpose"]
    
    hdr_row = tech_table.rows[0]
    for idx, text in enumerate(headers):
        cell = hdr_row.cells[idx]
        cell.width = widths[idx]
        set_cell_background(cell, "002B49")
        set_cell_margins(cell, 80, 80, 100, 100)
        p = cell.paragraphs[0]
        style_paragraph(p, 0, 0)
        r = p.add_run(text)
        r.font.name = 'Calibri'
        r.font.size = Pt(9.5)
        r.font.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)

    tech_data = [
        ("Frontend Library", "React", "^18.3.1", "Declarative, component-driven reactive user interface architecture."),
        ("Type System", "TypeScript", "^5.7.2", "Strict compile-time type validation across UI props and catalog data."),
        ("Build Tool", "Vite", "^6.0.1", "Rapid ES-module Hot Module Replacement (HMR) and optimized Rollup production bundling."),
        ("Styling System", "Tailwind CSS", "^3.4.16", "Utility-first design system customized with Skyline corporate colors and breakpoints."),
        ("CSS Post-Processor", "Autoprefixer", "^10.4.20", "Automated vendor prefix injection for maximum cross-browser fidelity."),
        ("Motion Engine", "Framer Motion", "^14.2.0", "Fluid page route cross-fades, scroll progress tracking, and staggered reveals."),
        ("Iconography", "Lucide React", "^1.16.0", "Crisp, scalable vector graphics for UI controls, navigation, and badges."),
        ("Icon Font", "Material Symbols", "Variable", "Google Material Symbols Outlined for architectural and technical motifs."),
        ("Client Routing", "React Router DOM", "^6.28.0", "Declarative routing engine with custom smooth hash-anchor coordinator."),
        ("Hosting & CDN", "Vercel Platform", "Global Edge", "Serverless global edge CDN deployment with automatic HTTPS and rewrite rules.")
    ]

    for cat, tech, ver, desc in tech_data:
        row = tech_table.add_row()
        for idx, val in enumerate([cat, tech, ver, desc]):
            cell = row.cells[idx]
            cell.width = widths[idx]
            set_cell_margins(cell, 60, 60, 100, 100)
            set_cell_background(cell, "F8FAFC" if len(tech_table.rows) % 2 == 1 else "FFFFFF")
            p = cell.paragraphs[0]
            style_paragraph(p, 0, 0)
            r = p.add_run(val)
            r.font.name = 'Calibri'
            r.font.size = Pt(9)
            if idx in (0, 1):
                r.font.bold = True
                r.font.color.rgb = RGBColor(0, 43, 73)
            else:
                r.font.color.rgb = RGBColor(51, 65, 85)

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # ----------------------------------------------------
    # 3. SITE STRUCTURE & ROUTE DIRECTORY
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "3. Information Architecture & Route Directory", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "The website is structured into dedicated landing, service, academy, portfolio, and contact experiences. "
        "In addition to standard page routing, deep anchor navigation is fully supported for granular access to specific disciplines."
    )

    route_table = doc.add_table(rows=1, cols=3)
    route_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    route_table.autofit = False
    
    r_widths = [Inches(1.8), Inches(1.8), Inches(2.9)]
    r_headers = ["URL Route", "Primary Component", "Functional Scope & Sections"]
    
    hdr_row = route_table.rows[0]
    for idx, text in enumerate(r_headers):
        cell = hdr_row.cells[idx]
        cell.width = r_widths[idx]
        set_cell_background(cell, "002B49")
        set_cell_margins(cell, 80, 80, 100, 100)
        p = cell.paragraphs[0]
        style_paragraph(p, 0, 0)
        r = p.add_run(text)
        r.font.name = 'Calibri'
        r.font.size = Pt(9.5)
        r.font.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)

    route_data = [
        ("/", "HomePage.tsx", "Corporate Hero, Engineering Metrics, Service Highlights, Featured Courses, Projects Portfolio, Why Choose Us, Testimonials, and Conversion CTA."),
        ("/about", "AboutPage.tsx", "Comprehensive firm history, leadership profiles, mission, vision, core values, ISO-aligned quality assurance, and engineering workflows."),
        ("/services", "ServicesPage.tsx", "In-depth breakdown of BIM (LOD 200–500), MEP Engineering (HVAC, Electrical, Plumbing, Fire), and IT Engineering consultation."),
        ("/courses", "CoursesPage.tsx", "Full academy catalog detailing Revit MEP, HVAC, Electrical Design, CAD Drafting, and Full-Stack IT courses with interactive syllabus modals."),
        ("/projects-products", "ProjectsProductsPage.tsx", "Categorized engineering portfolio covering Healthcare, Infrastructure, Commercial, and Industrial project case studies."),
        ("/contact", "ContactPage.tsx", "Direct consultation booking, interactive inquiry form, physical branch address, Google Maps routing, and corporate communication channels."),
        ("/contact-us", "ContactPage.tsx", "Alias route ensuring seamless resolution for alternative legacy search queries and bookmarks."),
        ("/* (Wildcard)", "HomePage.tsx", "Graceful fallback capturing unmatched URLs and redirecting visitors smoothly to the home portal.")
    ]

    for route, comp, desc in route_data:
        row = route_table.add_row()
        for idx, val in enumerate([route, comp, desc]):
            cell = row.cells[idx]
            cell.width = r_widths[idx]
            set_cell_margins(cell, 60, 60, 100, 100)
            set_cell_background(cell, "F8FAFC" if len(route_table.rows) % 2 == 1 else "FFFFFF")
            p = cell.paragraphs[0]
            style_paragraph(p, 0, 0)
            r = p.add_run(val)
            r.font.name = 'Calibri'
            r.font.size = Pt(9)
            if idx == 0:
                r.font.bold = True
                r.font.color.rgb = RGBColor(2, 132, 199)
            elif idx == 1:
                r.font.bold = True
                r.font.color.rgb = RGBColor(0, 43, 73)
            else:
                r.font.color.rgb = RGBColor(51, 65, 85)

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # ----------------------------------------------------
    # 4. KEY INTERACTIVE FEATURES & LEAD SYSTEM
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "4. Interactive Features & Conversion Systems", level=1)
    
    features = [
        ("Intelligent Hash-Scroll Coordinator (ScrollToLocation)",
         "src/App.tsx",
         "When navigating between routes with hash anchors (e.g. /#services, /#courses), standard React Single Page Apps often fail because target elements haven't mounted yet or page exit animations interfere. Skyline's custom ScrollToLocation component uses an active polling algorithm (every 40ms for up to 1400ms) with AnimatePresence compensation to smoothly and accurately scroll the user to their target element once mounted."),
        
        ("Universal Lead Generation Modal (EnquiryModal)",
         "src/components/EnquiryModal.tsx",
         "A unified, modal-based lead generation pipeline. When triggered from any course card, service block, or hero CTA, it automatically pre-populates the inquiry type and discipline name. It features form field validation, candidate telephone and email checks, client scope input, and responsive feedback."),
        
        ("Secure Syllabus Inspection Viewer (SecureSyllabusModal)",
         "src/components/SecureSyllabusModal.tsx",
         "Provides an in-depth breakdown of course syllabi directly within the page. Prospective students can inspect learning modules, software tools covered (AutoCAD, Revit, Navisworks, HAP, DIALux), project capstone requirements, and career roadmaps without needing to download external files."),
        
        ("Dynamic Project & Service Detail Overlays (DetailModal)",
         "src/components/DetailModal.tsx",
         "Enables visitors to inspect case study deliverables (LOD 400 models, clash matrices, single-line diagrams) and technical service workflows in high-definition without navigating away from the portfolio grid."),
        
        ("Real-Time WhatsApp Floating Engagement Widget (FloatingWhatsApp)",
         "src/components/FloatingWhatsApp.tsx",
         "A persistent, bottom-right floating widget featuring live status indicators, pulse animations, and pre-formatted WhatsApp chat payloads. Directs leads straight to Skyline's direct engineering hotline (+91 63858 14018).")
    ]

    for title, file_path, desc in features:
        add_heading_with_spacing(doc, f"• {title}", level=2, space_before=8, space_after=2, color=(2, 132, 199))
        p_sub = doc.add_paragraph()
        style_paragraph(p_sub, 0, 4)
        r_file = p_sub.add_run(f"Source: {file_path}\n")
        r_file.font.name = 'Consolas'
        r_file.font.size = Pt(8.5)
        r_file.font.color.rgb = RGBColor(100, 116, 139)
        
        r_desc = p_sub.add_run(desc)
        r_desc.font.name = 'Calibri'
        r_desc.font.size = Pt(9.5)
        r_desc.font.color.rgb = RGBColor(51, 65, 85)

    # ----------------------------------------------------
    # 5. BUSINESS DOMAINS & CORE CAPABILITIES
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "5. Core Business Disciplines Presented", level=1)
    
    pillars = [
        ("Building Information Modeling (BIM)", 
         "End-to-end multi-disciplinary BIM services adhering to LOD 200, 300, 350, 400, and 500 standards. Specialized in Revit MEP modeling, Navisworks automated clash detection, Solibri model auditing, 3D laser Scan-to-BIM conversion, fabrication spool sheets, and COBie facilities management integration."),
        
        ("Mechanical, Electrical & Plumbing (MEP) Engineering", 
         "Comprehensive building services engineering complying with international codes (ASHRAE, NFPA, IEC, IPC, NBC). Deliverables include HVAC heat load calculations (Carrier HAP), duct sizing, chilled water piping, power distribution SLDs, lighting design (DIALux), plumbing water supply & drainage, and fire hydrant/sprinkler systems."),
        
        ("CAD Drafting & Detail Engineering", 
         "High-precision 2D CAD shop drawings, fabrication plans, as-built documentation, builder's work penetration details, and coordinated services composite drawings (CSD) with verified elevation sections."),
        
        ("Skyline Technical Academy", 
         "Professional job-oriented training curricula with hands-on project exposure. Courses include Revit MEP Masterclass, HVAC Engineering & Design, Electrical Systems Design, BIM Coordination, AutoCAD Drafting, and Full-Stack IT Development."),
        
        ("IT & Software Consulting", 
         "Engineering software development, custom plugin automation for CAD/BIM tools, corporate web platforms, and digital transformation consulting for architectural and engineering firms.")
    ]

    for title, desc in pillars:
        p = doc.add_paragraph()
        style_paragraph(p, 2, 4)
        rt = p.add_run(f"✔ {title}: ")
        rt.bold = True
        rt.font.name = 'Calibri'
        rt.font.size = Pt(10)
        rt.font.color.rgb = RGBColor(0, 43, 73)
        
        rd = p.add_run(desc)
        rd.font.name = 'Calibri'
        rd.font.size = Pt(9.5)
        rd.font.color.rgb = RGBColor(51, 65, 85)

    # ----------------------------------------------------
    # 6. SEO, PERFORMANCE & SOCIAL GRAPH
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "6. SEO, Open Graph & Performance Engineering", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "Search engine optimization and social sharing mechanisms are natively embedded into the application index and metadata:"
    )

    seo_items = [
        ("Semantic HTML5 Architecture", "Structured semantic tags (<header>, <main>, <section>, <footer>, <nav>) with exactly one <h1> heading per route to maximize crawling hierarchy."),
        ("Open Graph & Social Cards", "Configured og:title, og:description, og:image, and og:url properties ensuring rich visual previews when sharing website links across WhatsApp, LinkedIn, Facebook, and Twitter."),
        ("Canonical Link Tag", "Explicitly configured to https://skylinetech.co.in/ to prevent duplicate content indexing penalties."),
        ("Asset Compression & Code Splitting", "Production assets are split into cacheable CSS/JS chunks and minified via Vite and PostCSS, reducing initial load latency."),
        ("Responsive Viewport & Touch Optimization", "Fully responsive across smartphone, tablet, laptop, and ultra-wide displays with touch-friendly tap targets and collapsible navigation menus.")
    ]

    for title, desc in seo_items:
        p = doc.add_paragraph()
        style_paragraph(p, 1, 3)
        rt = p.add_run(f"• {title}: ")
        rt.bold = True
        rt.font.name = 'Calibri'
        rt.font.size = Pt(9.5)
        rt.font.color.rgb = RGBColor(2, 132, 199)
        
        rd = p.add_run(desc)
        rd.font.name = 'Calibri'
        rd.font.size = Pt(9.5)
        rd.font.color.rgb = RGBColor(51, 65, 85)

    # ----------------------------------------------------
    # 7. DEPLOYMENT & HOSTING SPECIFICATIONS
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "7. Deployment & Infrastructure Specifications", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "The web application is deployed on the Vercel Global Edge Network, providing automated SSL certificate provisioning, "
        "sub-second global response times, and edge-level HTTP routing."
    )

    add_callout(
        doc,
        [
            "Vercel Project Identifier: prj_39fwyDjTaLefUQO0vqwGerc3CIAn",
            "Organization Identifier: team_iMJ0QV8qLyij5jeubhcxh2IE",
            "Production URL: https://skylinetech.co.in",
            "Universal URL Rewriting: Configured in vercel.json ({'source': '/(.*)', 'destination': '/index.html'}) to handle client-side routes smoothly on direct visits and refreshes."
        ],
        title="Production Deployment Infrastructure"
    )

    p_cmd = doc.add_paragraph()
    style_paragraph(p_cmd, 4, 4)
    p_cmd.add_run("Standard Operational CLI Commands:\n").bold = True
    p_cmd.runs[0].font.name = 'Calibri'
    p_cmd.runs[0].font.color.rgb = RGBColor(0, 43, 73)
    
    cmds = [
        ("npm run dev", "Starts local development server on http://localhost:5173 with instant Hot Module Replacement."),
        ("npm run build", "Executes TypeScript typecheck (tsc) followed by Vite production bundling into /dist."),
        ("npm run preview", "Serves the compiled production bundle locally to simulate deployment performance.")
    ]
    for cmd, purpose in cmds:
        p_c = doc.add_paragraph()
        style_paragraph(p_c, 1, 2)
        rc = p_c.add_run(f"  $ {cmd} : ")
        rc.font.name = 'Consolas'
        rc.font.size = Pt(9)
        rc.font.bold = True
        rc.font.color.rgb = RGBColor(2, 132, 199)
        
        rp = p_c.add_run(purpose)
        rp.font.name = 'Calibri'
        rp.font.size = Pt(9)
        rp.font.color.rgb = RGBColor(71, 85, 105)

    # ----------------------------------------------------
    # 8. OFFICIAL COMPANY CONTACT REGISTRY
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "8. Official Business & Contact Registry", level=1)
    
    contact_tbl = doc.add_table(rows=6, cols=2)
    contact_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    contact_tbl.autofit = False
    
    c_widths = [Inches(2.0), Inches(4.5)]
    contact_data = [
        ("Company Name", "Skyline BIM & CAD Solutions (Skyline Engineering Consultant)"),
        ("Head Office Address", "Firthouse Complex, 35, B/2, Ambai Rd, Hameempuram, Melapalayam, Tirunelveli, Tamil Nadu 627005, India"),
        ("Google Maps Location", "https://maps.app.goo.gl/TNMHHoZjGkNKaZVy9"),
        ("Telephone / Mobile", "+91 63858 14018"),
        ("Official Email", "admin@skylinetech.co.in"),
        ("Official Website", "https://skylinetech.co.in")
    ]
    
    for row_idx, (k, v) in enumerate(contact_data):
        row = contact_tbl.rows[row_idx]
        c0, c1 = row.cells[0], row.cells[1]
        c0.width, c1.width = c_widths[0], c_widths[1]
        set_cell_margins(c0, 60, 60, 100, 100)
        set_cell_margins(c1, 60, 60, 100, 100)
        set_cell_background(c0, "F8FAFC")
        set_cell_background(c1, "FFFFFF" if row_idx % 2 == 0 else "F8FAFC")
        
        p0 = c0.paragraphs[0]
        style_paragraph(p0, 0, 0)
        r0 = p0.add_run(k)
        r0.font.name = 'Calibri'
        r0.font.size = Pt(9.5)
        r0.font.bold = True
        r0.font.color.rgb = RGBColor(0, 43, 73)
        
        p1 = c1.paragraphs[0]
        style_paragraph(p1, 0, 0)
        r1 = p1.add_run(v)
        r1.font.name = 'Calibri'
        r1.font.size = Pt(9.5)
        r1.font.color.rgb = RGBColor(30, 41, 59)
        if "https://" in v or "admin@" in v:
            r1.font.color.rgb = RGBColor(2, 132, 199)
            r1.font.bold = True

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # ----------------------------------------------------
    # 9. CONTENT MANAGEMENT & MAINTENANCE GUIDE
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "9. Content Management & Ongoing Maintenance Guide", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "To allow non-technical administration and effortless updates, all website content has been cleanly separated from presentation code into structured, type-safe data files located in the src/data/ directory:"
    )

    data_files = [
        ("src/data/courses.ts", "Manage training courses, modules, durations, software tags, and syllabi."),
        ("src/data/services.ts", "Update engineering service offerings, capabilities lists, deliverables, and workflows."),
        ("src/data/projects.ts", "Add or edit portfolio case studies, client names, image URLs, and discipline categories."),
        ("src/data/team.ts", "Update executive leadership profiles, technical credentials, and consultant bios."),
        ("src/data/faqs.ts", "Maintain student and client frequently asked questions.")
    ]

    for file_path, desc in data_files:
        p_d = doc.add_paragraph()
        style_paragraph(p_d, 2, 2)
        rf = p_d.add_run(f"• {file_path}: ")
        rf.font.name = 'Consolas'
        rf.font.size = Pt(9)
        rf.font.bold = True
        rf.font.color.rgb = RGBColor(0, 43, 73)
        
        rd = p_d.add_run(desc)
        rd.font.name = 'Calibri'
        rd.font.size = Pt(9.5)
        rd.font.color.rgb = RGBColor(51, 65, 85)

    doc.add_paragraph().paragraph_format.space_after = Pt(12)

    # ----------------------------------------------------
    # 10. CONCLUSION & SIGN-OFF
    # ----------------------------------------------------
    add_heading_with_spacing(doc, "10. Project Conclusion & Formal Sign-Off", level=1)
    
    p_end = doc.add_paragraph()
    style_paragraph(p_end)
    p_end.add_run(
        "The Skyline BIM & CAD Solutions web platform represents an end-to-end engineered, high-performance web asset. "
        "All visual components, navigational transitions, lead capture modals, and production deployment scripts have been "
        "rigorously tested and certified ready for commercial operation."
    )

    sign_tbl = doc.add_table(rows=2, cols=2)
    sign_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    sign_tbl.autofit = False
    
    s_widths = [Inches(3.25), Inches(3.25)]
    for r in sign_tbl.rows:
        r.cells[0].width = s_widths[0]
        r.cells[1].width = s_widths[1]
        set_cell_margins(r.cells[0], 80, 80, 100, 100)
        set_cell_margins(r.cells[1], 80, 80, 100, 100)
        set_cell_background(r.cells[0], "F8FAFC")
        set_cell_background(r.cells[1], "F8FAFC")
        
    p_s0 = sign_tbl.rows[0].cells[0].paragraphs[0]
    p_s0.add_run("Delivered & Verified By:\n").bold = True
    p_s0.add_run("Engineering & Web Development Team\nSkyline BIM & CAD Solutions")
    p_s0.runs[0].font.name = 'Calibri'
    p_s0.runs[1].font.name = 'Calibri'
    
    p_s1 = sign_tbl.rows[0].cells[1].paragraphs[0]
    p_s1.add_run("Approved & Accepted By:\n").bold = True
    p_s1.add_run("Executive Management / Managing Director\nSkyline Engineering Consultant")
    p_s1.runs[0].font.name = 'Calibri'
    p_s1.runs[1].font.name = 'Calibri'

    p_d0 = sign_tbl.rows[1].cells[0].paragraphs[0]
    p_d0.add_run("Date: October 2026\nStatus: Verified in Production")
    p_d0.runs[0].font.name = 'Calibri'
    
    p_d1 = sign_tbl.rows[1].cells[1].paragraphs[0]
    p_d1.add_run("Date: October 2026\nLive URL: https://skylinetech.co.in")
    p_d1.runs[0].font.name = 'Calibri'

    output_filename = "Skyline_BIM_CAD_Solutions_Website_Report.docx"
    doc.save(output_filename)
    print(f"Document successfully saved as: {os.path.abspath(output_filename)}")

if __name__ == "__main__":
    build_report()
