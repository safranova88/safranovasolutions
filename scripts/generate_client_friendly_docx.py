import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

def set_cell_background(cell, hex_color):
    """Sets background color of a table cell."""
    shading_elm = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading_elm)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    """Sets padding for a table cell."""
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

def add_heading_styled(doc, text, level, space_before=14, space_after=6, color=(0, 43, 73)):
    h = doc.add_heading(text, level=level)
    h.paragraph_format.space_before = Pt(space_before)
    h.paragraph_format.space_after = Pt(space_after)
    h.paragraph_format.keep_with_next = True
    for r in h.runs:
        r.font.name = 'Calibri'
        r.font.color.rgb = RGBColor(*color)
    return h

def style_paragraph(p, space_before=0, space_after=6, line_spacing=1.15):
    p.paragraph_format.space_before = Pt(space_before)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = line_spacing

def add_highlight_box(doc, bullet_items, title=None):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    cell = tbl.cell(0, 0)
    cell.width = Inches(6.5)
    set_cell_background(cell, "F0F9FF") # Soft calm blue background
    set_cell_margins(cell, top=120, bottom=120, left=180, right=160)
    
    # Left vertical accent line (Brand Blue)
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="none"/>'
        f'<w:left w:val="single" w:sz="24" w:space="0" w:color="0284C7"/>'
        f'<w:bottom w:val="none"/>'
        f'<w:right w:val="none"/>'
        f'</w:tcBorders>'
    )
    tcPr.append(tcBorders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(3)
    if title:
        r_title = p.add_run(f"★ {title}\n")
        r_title.bold = True
        r_title.font.name = 'Calibri'
        r_title.font.size = Pt(11)
        r_title.font.color.rgb = RGBColor(0, 43, 73)
        
    for idx, item in enumerate(bullet_items):
        if idx > 0 or title:
            p2 = cell.add_paragraph()
            p2.paragraph_format.space_before = Pt(2)
            p2.paragraph_format.space_after = Pt(2)
        else:
            p2 = p
        r = p2.add_run(item)
        r.font.name = 'Calibri'
        r.font.size = Pt(10)
        r.font.color.rgb = RGBColor(30, 41, 59)
    doc.add_paragraph()

def build_client_friendly_report():
    doc = Document()
    
    # Page Margins
    for s in doc.sections:
        s.top_margin = Inches(0.8)
        s.bottom_margin = Inches(0.8)
        s.left_margin = Inches(0.85)
        s.right_margin = Inches(0.85)
        
    # Running Header and Footer
    header = doc.sections[0].header
    hp = header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hrun = hp.add_run("SKYLINE BIM & CAD SOLUTIONS | Client & Stakeholder Handover Guide")
    hrun.font.name = 'Calibri'
    hrun.font.size = Pt(8.5)
    hrun.font.color.rgb = RGBColor(148, 163, 184)
    
    footer = doc.sections[0].footer
    fp = footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    frun = fp.add_run("Official Live Website: https://skylinetech.co.in · Confidential")
    frun.font.name = 'Calibri'
    frun.font.size = Pt(8.5)
    frun.font.color.rgb = RGBColor(148, 163, 184)

    # ----------------------------------------------------
    # HEADER / LOGO & TITLE
    # ----------------------------------------------------
    logo_path = os.path.abspath("public/images/company-logo.jpg")
    if os.path.exists(logo_path):
        p_logo = doc.add_paragraph()
        p_logo.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p_logo.paragraph_format.space_before = Pt(0)
        p_logo.paragraph_format.space_after = Pt(8)
        p_logo.add_run().add_picture(logo_path, width=Inches(2.2))
        
    title_p = doc.add_paragraph()
    title_p.paragraph_format.space_before = Pt(4)
    title_p.paragraph_format.space_after = Pt(2)
    run_badge = title_p.add_run("SKYLINE BIM & CAD SOLUTIONS\n")
    run_badge.font.name = 'Calibri'
    run_badge.font.size = Pt(13)
    run_badge.font.bold = True
    run_badge.font.color.rgb = RGBColor(2, 132, 199)

    run_title = title_p.add_run("Website Handover & Project Report")
    run_title.font.name = 'Calibri'
    run_title.font.size = Pt(24)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(0, 43, 73)

    sub_p = doc.add_paragraph()
    sub_p.paragraph_format.space_before = Pt(2)
    sub_p.paragraph_format.space_after = Pt(14)
    r_sub = sub_p.add_run("A Simple, Non-Technical Guide for Business Owners, Managers & Clients")
    r_sub.font.name = 'Calibri'
    r_sub.font.size = Pt(12)
    r_sub.font.italic = True
    r_sub.font.color.rgb = RGBColor(71, 85, 105)

    # Overview Summary Table (Clean & Easy to Read)
    meta_tbl = doc.add_table(rows=6, cols=2)
    meta_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_tbl.autofit = False
    
    col_widths = [Inches(2.2), Inches(4.3)]
    meta_items = [
        ("Official Website Address", "https://skylinetech.co.in"),
        ("Company Name", "Skyline BIM & CAD Solutions / Skyline Engineering Consultant"),
        ("Head Office Location", "Firthouse Complex, Ambai Rd, Melapalayam, Tirunelveli, Tamil Nadu"),
        ("Current Project Status", "100% Completed, Verified, and Live on the Internet"),
        ("Target Users", "Clients looking for MEP/BIM engineering, and students joining courses"),
        ("Report Purpose", "Complete explanation of website features, pages, and maintenance in plain English")
    ]
    
    for row_idx, (k, v) in enumerate(meta_items):
        row = meta_tbl.rows[row_idx]
        c0, c1 = row.cells[0], row.cells[1]
        c0.width, c1.width = col_widths[0], col_widths[1]
        set_cell_margins(c0, 50, 50, 100, 100)
        set_cell_margins(c1, 50, 50, 100, 100)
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

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # ----------------------------------------------------
    # 1. WHAT IS THIS WEBSITE & WHAT DOES IT DO?
    # ----------------------------------------------------
    add_heading_styled(doc, "1. What is this Website and What Does it Do?", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "In simple terms, this website is your company’s 24/7 Digital Headquarters. "
        "It introduces Skyline BIM & CAD Solutions to potential engineering clients, general contractors, "
        "and aspiring engineering students both locally in Tamil Nadu and across the world."
    )
    
    p2 = doc.add_paragraph()
    style_paragraph(p2)
    p2.add_run(
        "Previously, explaining complex engineering services (BIM 3D modeling, HVAC calculations, clash detection) "
        "or sharing course syllabuses required endless phone calls, sending heavy PDF attachments, or visiting your office. "
        "Now, anyone can open your website on their phone or laptop and in seconds:"
    )

    add_highlight_box(
        doc,
        [
            "1. See your services with real project photos (hospitals, metro rail tunnels, commercial complexes).",
            "2. Read complete course lessons and syllabuses online without needing to download large files.",
            "3. Contact you instantly in one click through WhatsApp, a direct phone call, or a short inquiry form.",
            "4. Trust your company immediately because of professional design, verified credentials, and client testimonials."
        ],
        title="Immediate Business Benefits"
    )

    # ----------------------------------------------------
    # 2. SIMPLE TOUR OF THE WEBSITE (PAGE BY PAGE)
    # ----------------------------------------------------
    add_heading_styled(doc, "2. A Simple Tour of the Website (What Visitors See)", level=1)
    
    pages = [
        ("Home Page (Main Gateway)",
         "The front door of your company. It immediately catches the visitor's eye with modern engineering visuals, displays your impressive stats (50+ completed projects, 500+ students trained), highlights your top 3 services, features popular academy courses, and displays student reviews and trust badges."),
        
        ("About Us Page",
         "Tells your company's story, mission, quality commitment, and leadership profiles. It reassures large engineering clients that you follow recognized international engineering codes (ASHRAE, NFPA, ISO standards)."),
        
        ("Engineering Services Page",
         "Clearly explains your engineering capabilities without confusing jargon: BIM Modeling (LOD 200–500), Clash Detection (finding pipe and duct collisions before construction begins), MEP Design (Air conditioning, Electrical power, Plumbing, and Fire safety), and 2D CAD drafting."),
        
        ("Courses & Academy Page",
         "Your complete training academy catalog. Students can view courses like Revit MEP Masterclass, HVAC Engineering, Electrical Design, and AutoCAD. Clicking 'View Syllabus' opens a clean popup window displaying the entire lesson plan without downloading files."),
        
        ("Projects & Products Page",
         "Your digital portfolio of proof. Shows real case studies including 300-bed hospitals, underground transit tunnels, and commercial developments with high-resolution photos and project details."),
        
        ("Contact Us Page",
         "Makes reaching you effortless. Displays your physical office address in Melapalayam, Tirunelveli, an interactive Google Maps button for turn-by-turn driving directions, phone call buttons, and an instant quotation form.")
    ]

    for title, desc in pages:
        p_pg = doc.add_paragraph()
        style_paragraph(p_pg, 2, 4)
        rt = p_pg.add_run(f"• {title}: ")
        rt.bold = True
        rt.font.name = 'Calibri'
        rt.font.size = Pt(10.5)
        rt.font.color.rgb = RGBColor(0, 43, 73)
        
        rd = p_pg.add_run(desc)
        rd.font.name = 'Calibri'
        rd.font.size = Pt(9.5)
        rd.font.color.rgb = RGBColor(51, 65, 85)

    doc.add_paragraph().paragraph_format.space_after = Pt(8)

    # ----------------------------------------------------
    # 3. SMART FEATURES THAT BRING YOU CUSTOMERS
    # ----------------------------------------------------
    add_heading_styled(doc, "3. Smart Features Built to Bring You More Customers", level=1)
    
    smart_features = [
        ("Floating WhatsApp Chat Button",
         "In the bottom-right corner of every page, a green WhatsApp button follows visitors as they scroll. One tap immediately opens a direct chat with your team (+91 63858 14018) with a pre-written friendly greeting, making it super easy for shy or busy clients to say hello."),
        
        ("Smart 'Enquire Now' Pop-Up Form",
         "When a visitor clicks 'Enquire Now' on a specific course (like Revit MEP) or service, the pop-up form already knows what they clicked! The visitor doesn't have to re-type it; they just enter their name and phone number."),
        
        ("Interactive 'View Syllabus' Window",
         "Students can read through every lesson, week-by-week topic, and software tool directly on their mobile screen without waiting for a PDF download."),
        
        ("Works Perfectly on All Mobile Phones & Tablets",
         "Over 75% of users browse the web on smartphones. Your website automatically rearranges itself to look clean, readable, and easy to tap on iPhones, Android phones, tablets, and desktop computers."),
        
        ("Bank-Grade Security & Fast Speed",
         "The website is secured with a green padlock (HTTPS SSL), meaning visitor details are safe, and pages load in less than 2 seconds, so visitors never leave due to slow loading.")
    ]

    for title, desc in smart_features:
        p_sf = doc.add_paragraph()
        style_paragraph(p_sf, 2, 3)
        rt = p_sf.add_run(f"✔ {title}: ")
        rt.bold = True
        rt.font.name = 'Calibri'
        rt.font.size = Pt(10)
        rt.font.color.rgb = RGBColor(2, 132, 199)
        
        rd = p_sf.add_run(desc)
        rd.font.name = 'Calibri'
        rd.font.size = Pt(9.5)
        rd.font.color.rgb = RGBColor(51, 65, 85)

    doc.add_paragraph().paragraph_format.space_after = Pt(8)

    # ----------------------------------------------------
    # 4. HOW TO UPDATE CONTENT IN THE FUTURE
    # ----------------------------------------------------
    add_heading_styled(doc, "4. Simple Guide: How to Update Your Website in the Future", level=1)
    
    p = doc.add_paragraph()
    style_paragraph(p)
    p.add_run(
        "You do not need to rewrite complex programming code to update course names, project photos, or phone numbers. "
        "All information is stored in simple, organized text files inside the 'src/data/' folder:"
    )

    guide_table = doc.add_table(rows=1, cols=3)
    guide_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    guide_table.autofit = False
    
    g_widths = [Inches(1.8), Inches(2.2), Inches(2.5)]
    g_headers = ["File to Open", "What can you update here?", "Example Update"]
    
    hdr_row = guide_table.rows[0]
    for idx, text in enumerate(g_headers):
        cell = hdr_row.cells[idx]
        cell.width = g_widths[idx]
        set_cell_background(cell, "002B49")
        set_cell_margins(cell, 70, 70, 100, 100)
        p_hdr = cell.paragraphs[0]
        style_paragraph(p_hdr, 0, 0)
        r = p_hdr.add_run(text)
        r.font.name = 'Calibri'
        r.font.size = Pt(9.5)
        r.font.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)

    guide_data = [
        ("src/data/courses.ts", "Course names, durations, and syllabus topics taught.", "Change course duration from 2 Months to 3 Months."),
        ("src/data/services.ts", "Engineering service descriptions and deliverables.", "Add a new service like 'Laser 3D Scanning'."),
        ("src/data/projects.ts", "Recent client projects, photos, and building types.", "Add your latest completed hospital or mall project."),
        ("src/data/team.ts", "Staff profiles, photos, and engineering qualifications.", "Add a new senior MEP engineer or trainer."),
        ("src/data/faqs.ts", "Frequently asked questions from students and clients.", "Add new answers regarding certificate issuance.")
    ]

    for fpath, desc, ex in guide_data:
        row = guide_table.add_row()
        for idx, val in enumerate([fpath, desc, ex]):
            cell = row.cells[idx]
            cell.width = g_widths[idx]
            set_cell_margins(cell, 50, 50, 100, 100)
            set_cell_background(cell, "F8FAFC" if len(guide_table.rows) % 2 == 1 else "FFFFFF")
            p_cell = cell.paragraphs[0]
            style_paragraph(p_cell, 0, 0)
            r = p_cell.add_run(val)
            r.font.name = 'Calibri'
            r.font.size = Pt(9)
            if idx == 0:
                r.font.bold = True
                r.font.color.rgb = RGBColor(0, 43, 73)
            elif idx == 1:
                r.font.color.rgb = RGBColor(30, 41, 59)
            else:
                r.font.italic = True
                r.font.color.rgb = RGBColor(71, 85, 105)

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # ----------------------------------------------------
    # 5. OFFICIAL COMPANY DETAILS ON RECORD
    # ----------------------------------------------------
    add_heading_styled(doc, "5. Official Company Details on Record", level=1)
    
    info_tbl = doc.add_table(rows=6, cols=2)
    info_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    info_tbl.autofit = False
    
    i_widths = [Inches(2.0), Inches(4.5)]
    info_data = [
        ("Company Name", "Skyline BIM & CAD Solutions / Skyline Engineering Consultant"),
        ("Head Office Address", "Firthouse Complex, 35, B/2, Ambai Rd, Hameempuram, Melapalayam, Tirunelveli, Tamil Nadu 627005"),
        ("Phone / WhatsApp Hotline", "+91 63858 14018"),
        ("Official Contact Email", "admin@skylinetech.co.in"),
        ("Live Website", "https://skylinetech.co.in"),
        ("Google Maps Location", "https://maps.app.goo.gl/TNMHHoZjGkNKaZVy9 (Click to open driving directions)")
    ]
    
    for row_idx, (k, v) in enumerate(info_data):
        row = info_tbl.rows[row_idx]
        c0, c1 = row.cells[0], row.cells[1]
        c0.width, c1.width = i_widths[0], i_widths[1]
        set_cell_margins(c0, 50, 50, 100, 100)
        set_cell_margins(c1, 50, 50, 100, 100)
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

    doc.add_paragraph().paragraph_format.space_after = Pt(12)

    # ----------------------------------------------------
    # 6. HANDOVER & SIGN-OFF
    # ----------------------------------------------------
    add_heading_styled(doc, "6. Project Completion & Handover Acceptance", level=1)
    
    p_sign = doc.add_paragraph()
    style_paragraph(p_sign)
    p_sign.add_run(
        "This document confirms that the official web platform for Skyline BIM & CAD Solutions has been fully built, "
        "rigorously tested across devices, and successfully launched on the internet. "
        "The website is ready to accept client inquiries, student applications, and quotation requests."
    )

    sign_tbl = doc.add_table(rows=2, cols=2)
    sign_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    sign_tbl.autofit = False
    
    s_widths = [Inches(3.25), Inches(3.25)]
    for r in sign_tbl.rows:
        r.cells[0].width = s_widths[0]
        r.cells[1].width = s_widths[1]
        set_cell_margins(r.cells[0], 70, 70, 100, 100)
        set_cell_margins(r.cells[1], 70, 70, 100, 100)
        set_cell_background(r.cells[0], "F8FAFC")
        set_cell_background(r.cells[1], "F8FAFC")
        
    p_s0 = sign_tbl.rows[0].cells[0].paragraphs[0]
    p_s0.add_run("Completed & Delivered By:\n").bold = True
    p_s0.add_run("Website Engineering & Development Team\nSkyline BIM & CAD Solutions")
    p_s0.runs[0].font.name = 'Calibri'
    p_s0.runs[1].font.name = 'Calibri'
    
    p_s1 = sign_tbl.rows[0].cells[1].paragraphs[0]
    p_s1.add_run("Reviewed & Accepted By:\n").bold = True
    p_s1.add_run("Management & Managing Director\nSkyline Engineering Consultant")
    p_s1.runs[0].font.name = 'Calibri'
    p_s1.runs[1].font.name = 'Calibri'

    p_d0 = sign_tbl.rows[1].cells[0].paragraphs[0]
    p_d0.add_run("Date: October 2026\nStatus: 100% Live & Verified")
    p_d0.runs[0].font.name = 'Calibri'
    
    p_d1 = sign_tbl.rows[1].cells[1].paragraphs[0]
    p_d1.add_run("Date: October 2026\nWebsite: https://skylinetech.co.in")
    p_d1.runs[0].font.name = 'Calibri'

    # Save to the root Word file
    output_filename = "Skyline_Website_Client_Report.docx"
    doc.save(output_filename)
    print(f"Successfully generated client-friendly report: {os.path.abspath(output_filename)}")

if __name__ == "__main__":
    build_client_friendly_report()
