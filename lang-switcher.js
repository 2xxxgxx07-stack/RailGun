/**
 * RailGun Portfolio — Global Language Switcher (TH / EN)
 * Injects a TH | EN toggle into the topbar (.header-right), persists selection
 * in localStorage ("railgun_lang"), and translates text nodes, rich HTML blocks,
 * placeholders, and modal data attributes across all portfolio pages.
 */
(function () {
  const STORAGE_KEY = 'railgun_lang';

  // Exact text-node pairs: [Thai, English]
  const PAIRS = [
    // Navigation & Topbar
    ['ข้ามไปยังเนื้อหา', 'Skip to content'],
    ['หน้าแรก', 'home'],
    ['โปรเจกต์', 'Project'],
    ['เกี่ยวกับฉัน', 'About Me'],
    ['ติดต่อ', 'contact'],
    ['เมนู', 'Menu'],
    ['ปิด', 'Close'],
    ['เวลาท้องถิ่น', 'Local time'],
    ['เริ่มต้นโปรเจกต์', 'Start a project'],
    ['ดูผลงานทั้งหมด', 'All Projects'],
    ['ติดต่อเรา', 'Contact'],
    ['กลับไปหน้าผลงาน', 'Back to projects'],
    ['ไปที่แบบฟอร์ม', 'Jump to form'],

    // Common CTAs, Footer & Modal
    ['มีโปรเจกต์ที่อยากพัฒนา', 'Have a project in'],
    ['ร่วมกันไหม?', 'mind together?'],
    ['เริ่มต้นพูดคุยงาน', 'Start a conversation'],
    ['บอกเล่าโปรเจกต์ที่คุณกำลังสร้าง', "Tell us what you're building."],
    ['ชื่อ', 'Name'],
    ['อีเมล', 'Email'],
    ['รายละเอียดโปรเจกต์', 'Project'],
    ['ส่งคำขอ', 'Send request'],
    ['เราตอบกลับภายใน 1 วันทำการ', 'We reply within one business day.'],
    ['ได้รับคำขอเรียบร้อยแล้ว', 'Request received'],
    ['ขอบคุณที่ติดต่อมา — เราจะติดต่อกลับภายใน 1 วันทำการ', "Thanks for reaching out — we'll get back to you within one business day."],
    ['ปรึกษาโปรเจกต์', 'Discuss a project'],
    ['ดูผลงานทั้งหมด (10 โปรเจกต์)', 'View all projects (10)'],
    ['ดูผลงานทั้งหมด (9 โปรเจกต์)', 'View all projects (9)'],
    ['ดูผลงานทั้งหมด (9)', 'View all (9)'],
    ['ดูผลงานทั้งหมด (10)', 'View all (10)'],
    ['Kantaphon Chapchainai — UX/UI Designer & Frontend Enthusiast ผู้เชี่ยวชาญด้านระบบโรงพยาบาล EMR และ Enterprise Digital Architecture', 'Kantaphon Chapchainai — UX/UI Designer & Frontend Enthusiast specializing in Hospital EMR and Enterprise Digital Architecture.'],
    ['นำทาง', 'Navigation'],
    ['หมวดหมู่', 'Sections'],
    ['ช่องทางเชื่อมต่อ', 'Connect'],
    ['ติดต่อโดยตรง', 'Direct'],
    ['ผลงานคัดสรร', 'Selected Works'],
    ['โซเชียลมีเดีย', 'Social'],

    // Home / Index Hero & Stats
    ['พร้อมรับโปรเจกต์ใหม่ • UX/UI Designer', 'Available for New Projects • UX/UI Designer'],
    ['ค้นพบประสบการณ์', 'Discover Digital'],
    ['ดิจิทัลที่สร้าง', 'Experiences and'],
    ['ผลลัพธ์จริง', 'Collect Impact'],
    ['เราเปลี่ยนความซับซ้อนให้กลายเป็นความเรียบง่าย ด้วยการออกแบบที่เน้นผู้ใช้งานเป็นศูนย์กลาง พร้อมความเข้าใจในฝั่ง Code เพื่อการทำงานร่วมกันที่ไร้รอยต่อ', 'We turn complexity into clarity through user-centered design and frontend code fluency for seamless collaboration.'],
    ['12+ โปรเจกต์โรงพยาบาลและองค์กร', '12+ Hospital & Enterprise Projects'],
    ['สำรวจผลงาน', 'Explore Works'],
    ['ระบบดีไซน์ Figma', 'Figma Systems'],
    ['คลัง UI และ Design Tokens ที่ขยายผลได้', 'Scalable UI Library & Tokens.'],
    ['เครื่องมือและทักษะหลัก', 'Core Stack & Craft'],
    ['ตัวเลขที่พิสูจน์ผลงาน', 'By the numbers'],
    ['พิสูจน์ด้วยผลงานจริง ไม่ใช่แค่คำพูด', 'Proof in the work, not the words.'],
    ['โปรเจกต์ที่ส่งมอบแล้ว (โรงพยาบาลและองค์กร)', 'Delivered Projects (Hospital & Enterprise)'],
    ['กรณีศึกษา UX และการวิจัยผู้ใช้', 'UX Case Studies & User Research'],
    ['ประสบการณ์ด้านการออกแบบ (ปี)', 'Years Design Experience'],
    ['มาตรฐานคุณภาพที่เน้นผู้ใช้เป็นศูนย์กลาง', 'User-Centric Quality Assured'],
    ['ผลงานยอดนิยม', 'Popular Projects'],
    ['โปรเจกต์เด่นประจำปี', 'Hot Trending On This Year'],
    ['พอร์ทัลสุขภาพระดับเขต — 2026', 'Regional Health Portal — 2026'],
    ['ระบบ EMR โรงพยาบาล — 2025', 'Healthcare EMR — 2025'],
    ['ระบบติดตามเหตุฉุกเฉิน — 2025', 'Emergency Monitoring — 2025'],
    ['ระบบคิวและนัดหมาย — 2025', 'Queue & Booking — 2025'],
    ['AI ทางการแพทย์ — 2026', 'AI Healthcare — 2026'],

    // Home Services
    ['ความเชี่ยวชาญและบริการ', 'Expertise & Services'],
    ['ด้านที่เชี่ยวชาญเป็นพิเศษ', 'Specialized Expertise'],
    ['ระบบ EMR และคลินิกทางการแพทย์', 'EMR & Medical Clinic Systems'],
    ['ออกแบบ UX ลดความผิดพลาดของข้อมูลทางการแพทย์ ถูกต้องตามมาตรฐานความปลอดภัย และใช้งานง่ายสำหรับบุคลากรด่านหน้า', 'Designing low-error clinical UX that meets safety standards and supports frontline medical staff.'],
    ['ผสานความเข้าใจด้าน Medical Workflow, Enterprise Architecture และ Frontend Code เพื่อสร้างระบบที่ลดภาระงานจริงและขยายผลได้ระยะยาว', 'Combining Medical Workflow, Enterprise Architecture, and Frontend Code to reduce real operational workload at scale.'],
    ['เวิร์กโฟลว์ CRM และศูนย์รวมการขาย', 'CRM Workflows & Sales Hub'],
    ['ระบบจัดการไปป์ไลน์ที่ครอบคลุม B2B ลดการทำงานซ้ำซ้อนด้วยระบบอัตโนมัติที่แม่นยำ', 'Comprehensive B2B pipeline management reducing repetitive work with precise automation.'],
    ['ระบบดีไซน์และสถาปัตยกรรมโค้ด', 'Design Systems & Code Architecture'],
    ['สร้างไลบรารี Figma ที่เชื่อมโยงกับโค้ด React และ Tailwind CSS เพื่อความสม่ำเสมอและส่งมอบงานพัฒนาได้อย่างรวดเร็ว', 'Building Figma libraries synced with React & Tailwind CSS for consistency and rapid delivery.'],
    ['การวิจัยผู้ใช้และทดสอบการใช้งาน', 'User Research & Usability Testing'],
    ['การสำรวจความต้องการของผู้ใช้จริง (Persona, Empathy Mapping, User Journey) เพื่อค้นหา Pain Point และแก้ปัญหาได้ตรงจุด', 'Conducting real user research (Persona, Empathy Mapping, User Journey) to pinpoint pain points and solve them effectively.'],

    // Portfolio Cards (Home & Projects)
    ['พอร์ทัลกลางระดับเขตสุขภาพที่ 9 เชื่อมโยงระบบคิว SLA และผล Lab ข้าม รพ. รัฐ 89 แห่งใน 4 จังหวัดตามมาตรฐาน PDPA', 'Regional Health Region 9 portal connecting queue/SLA and cross-hospital lab data across 89 public hospitals in 4 provinces under PDPA.'],
    ['พอร์ทัลกลางระดับเขตสุขภาพที่ 9 เชื่อมโยงข้อมูลสุขภาพ คิว/SLA และผล Lab ข้ามโรงพยาบาลรัฐ 89 แห่งใน 4 จังหวัด ตามมาตรฐาน PDPA และ HL7 FHIR / LOINC', 'Regional Health Region 9 portal connecting health data, queue/SLA, and cross-hospital lab results across 89 public hospitals in 4 provinces under PDPA & HL7 FHIR / LOINC.'],
    ['ระบบศูนย์กลางการดูแลผู้ป่วยในสำหรับแพทย์ พยาบาล และเภสัชกร ลดขั้นตอนเอกสารและเพิ่มความแม่นยำในการรักษา', 'Inpatient care hub for doctors, nurses, and pharmacists to reduce paperwork and improve clinical accuracy.'],
    ['ระบบบริหารจัดการหอผู้ป่วยใน เชื่อมต่อการทำงานของทีมแพทย์ พยาบาล และเภสัชกร รวมข้อมูลผู้ป่วย แผนการรักษา และคำสั่งแพทย์ไว้ในที่เดียว', 'Inpatient ward management system connecting doctors, nurses, and pharmacists with unified patient records, care plans, and orders.'],
    ['ระบบตรวจจับสัญญาณชีพฉุกเฉินและแจ้งเตือนวิกฤตแบบเรียลไทม์ พร้อมแดชบอร์ดติดตามสถานะผู้ป่วยอย่างใกล้ชิด', 'Real-time emergency vital-sign monitoring and critical alert system with live patient status dashboards.'],
    ['แพลตฟอร์มบริหารจัดการเหตุฉุกเฉินและอุบัติการณ์ด้วย AI ช่วยวิเคราะห์ระดับความรุนแรง จัดลำดับความสำคัญ และติดตามการสั่งการแบบเรียลไทม์', 'AI-powered emergency incident platform for severity triage, prioritization, and real-time command tracking.'],
    ['แพลตฟอร์มบริหารจัดการคิวและนัดหมายผู้ป่วยนอก ลดเวลารอคอยในโรงพยาบาลได้มากกว่า 45%', 'Outpatient queue and appointment management platform reducing hospital waiting times by over 45%.'],
    ['แพลตฟอร์มจัดการคิวและนัดหมายอัจฉริยะ เชื่อมต่อผู้ป่วย แพทย์ และเจ้าหน้าที่เพื่อลดระยะเวลาการรอคอยในโรงพยาบาล พร้อมแจ้งเตือนคิวแบบเรียลไทม์', 'Smart queue and scheduling platform connecting patients, doctors, and staff with real-time queue notifications.'],
    ['ผู้ช่วยสรุปประวัติและบันทึกการรักษาด้วย AI อัจฉริยะ ออกแบบ UI เพื่อความโปร่งใสและตรวจสอบข้อมูลได้ง่าย', 'Intelligent AI clinical assistant for summarizing histories and SOAP notes with transparent, verifiable UI.'],
    ['ผู้ช่วยอัจฉริยะสำหรับแพทย์ แปลงบทสนทนาระหว่างแพทย์กับผู้ป่วยเป็นข้อมูลทางคลินิกแบบเรียลไทม์ พร้อมสรุปบันทึกเวชระเบียน SOAP Notes อัตโนมัติ', 'Intelligent physician assistant transcribing doctor-patient conversations into real-time clinical data and automated SOAP notes.'],
    ['ระบบตรวจสอบและบริหารจัดการการเคลมสิทธิการรักษาพยาบาล ติดตามสถานะการเบิกจ่าย ตรวจสอบข้อผิดพลาดในเอกสาร และควบคุมรายรับของโรงพยาบาล', 'Healthcare claims and billing audit platform to track reimbursement, verify eligibility, and prevent documentation errors.'],
    ['แพลตฟอร์มบริหารจัดการคลินิกเฉพาะทาง (จักษุ ทันตกรรม ฯลฯ) จัดโครงสร้าง Flow การซักประวัติและเวชระเบียนให้ตรงกับความต้องการของแต่ละสาขาการแพทย์', 'Modular EHR for specialized clinics (ophthalmology, dentistry, etc.) tailored to each specialty’s charting workflow.'],
    ['แพลตฟอร์มบริหารจัดการคลินิกแพทย์แผนจีน รองรับการนัดหมาย บันทึกประวัติการฝังเข็ม การจ่ายยาสมุนไพร และติดตามอาการเฉพาะทาง', 'Traditional Chinese Medicine clinic platform supporting appointments, acupuncture charting, and herbal prescriptions.'],
    ['แพลตฟอร์มระดับองค์กรสำหรับบริหารจัดการโรงพยาบาลทั้งระบบ ครอบคลุม OPD, IPD, เภสัชกรรม, ห้องปฏิบัติการ (Lab), การเงิน และแดชบอร์ดผู้บริหาร', 'Enterprise hospital information system covering OPD, IPD, pharmacy, laboratory, billing, and executive dashboards.'],
    ['ระบบแจ้งเตือนภัยพิบัติและสถานการณ์ฉุกเฉินล่วงหน้าแบบเรียลไทม์ ประมวลผลข้อมูลหลายแหล่งด้วย AI พร้อมส่งการแจ้งเตือนตามพิกัดภูมิศาสตร์', 'Real-time disaster early-warning platform aggregating multi-source data with AI threat assessment and geo-targeted alerts.'],

    // Projects page
    ['หอแสดงผลงาน', 'Project Mirror Hall'],
    ['ผลงานที่คัดสรรทั้ง 9 โปรเจกต์ — ระบบโรงพยาบาล EMR, Clinical AI และ Enterprise Platforms', '9 Selected Case Studies — Hospital EMR, Clinical AI & Enterprise Platforms'],
    ['ผลงานที่คัดสรรทั้ง 10 โปรเจกต์ — ระบบโรงพยาบาล EMR, Clinical AI และ Enterprise Platforms', '10 Selected Case Studies — Hospital EMR, Clinical AI & Enterprise Platforms'],
    ['ดูรายละเอียด', 'View Details'],
    ['อ่าน Case Study ฉบับเต็ม', 'Read Full Case Study'],
    ['ลากซ้าย-ขวาเพื่อหมุนแกลเลอรี • คลิกการ์ดด้านหน้าเพื่อเปิดดูรายละเอียด', 'Drag left/right to rotate gallery • Click the front card to view details'],
    ['ทุกหมวดหมู่', 'All Categories'],
    ['ระบบโรงพยาบาล & EMR', 'Hospital & EMR Systems'],
    ['AI & จัดการเหตุฉุกเฉิน', 'AI & Emergency'],
    ['คลินิก & สิทธิการรักษา', 'Clinics & Claims'],
    ['ทั้งหมด', 'All'],
    ['ระบบในวอร์ด (IPD)', 'Inpatient Ward (IPD)'],
    ['ระบบแพทย์ & EMR', 'Clinical & EMR'],
    ['ระบบ AI ฉุกเฉิน', 'Emergency AI'],
    ['การจัดการคิว OPD', 'OPD Queue'],
    ['การเบิกจ่าย & เคลม', 'Billing & Claims'],
    ['เสร็จสิ้น', 'Completed'],
    ['กำลังพัฒนา', 'In Progress'],
    ['ต้นแบบระบบ', 'Blueprint'],
    ['89 รพ. เขตสุขภาพที่ 9', '89 Hospitals • Region 9'],
    ['ระบบ IPD หอผู้ป่วย', 'Inpatient Ward IPD'],
    ['AI ประเมินวิกฤต', 'AI Critical Triage'],
    ['ระบบคิว OPD', 'OPD Queue'],
    ['ตรวจสอบสิทธิ & เคลม', 'Claims & Audit'],
    ['คลินิกเฉพาะทาง', 'Specialized Clinic'],
    ['แพทย์แผนจีน', 'TCM Clinic'],
    ['ระบบโรงพยาบาลรวม HIS', 'Enterprise HIS'],
    ['เตือนภัยพิบัติ AI', 'AI Disaster Alert'],
    ['พอร์ทัลระดับเขต', 'Regional Portal'],
    ['89 โรงพยาบาล • PDPA', '89 Hospitals • PDPA'],
    ['บทบาท: UX/UI & System Spec', 'Role: UX/UI & System Spec'],
    ['บทบาท: Lead UX/UI Design', 'Role: Lead UX/UI Design'],
    ['บทบาท: Product Design & AI Flow', 'Role: Product Design & AI Flow'],
    ['บทบาท: UX/UI Design • Clinical AI', 'Role: UX/UI Design • Clinical AI'],
    ['บทบาท: UX Research & Mobile UI', 'Role: UX Research & Mobile UI'],
    ['บทบาท: System Flow & Dashboard UX', 'Role: System Flow & Dashboard UX'],
    ['บทบาท: UX/UI Design & System', 'Role: UX/UI Design & System'],
    ['บทบาท: UX/UI Design • Specialized Flow', 'Role: UX/UI Design • Specialized Flow'],
    ['บทบาท: Enterprise Architecture & UI', 'Role: Enterprise Architecture & UI'],
    ['บทบาท: Product Design & Geo-Mapping UI', 'Role: Product Design & Geo-Mapping UI'],
    ['ไม่พบโครงการที่ตรงกับเงื่อนไขการค้นหา', 'No projects match your search criteria'],
    ['ล้างตัวกรองทั้งหมด', 'Clear all filters'],
    ['แสดงโครงการที่คัดสรรครบทั้ง 9 โครงการ', 'Showing all 9 selected projects'],
    ['แสดงโครงการที่คัดสรรครบทั้ง 10 โครงการ', 'Showing all 10 selected projects'],
    ['ผลงานทั้งหมดสร้างขึ้นจากความต้องการจริง และส่งต่อการพัฒนาได้อย่างสมบูรณ์', 'All projects are built from real clinical needs and ready for engineering handoff.'],
    ['ความเชี่ยวชาญเฉพาะทาง', 'Specialized Capabilities'],
    ['ออกแบบระบบจัดการข้อมูลผู้ป่วยตามมาตรฐานสากล เพิ่มความถูกต้องแม่นยำ ปลอดภัยต่อข้อมูลสุขภาพ และลดภาระงานของบุคลากร', 'Designing international-standard patient data systems that improve accuracy, protect health privacy, and reduce staff workload.'],
    ['เวิร์กโฟลว์ในหอผู้ป่วย (IPD) และศูนย์กระจายคิว', 'Inpatient Ward (IPD) & Queue Dispatch Workflows'],
    ['วิเคราะห์ Workflow แพทย์ พยาบาล เภสัชกร เพื่อลดความซ้ำซ้อนของการบันทึกข้อมูล และเพิ่มประสิทธิภาพการรักษาผู้ป่วยได้ทันเวลา', 'Analyzing doctor, nurse, and pharmacist workflows to eliminate duplicate data entry and accelerate timely care.'],
    ['ระบบ AI ช่วยแพทย์และวิเคราะห์อุบัติการณ์', 'Clinical AI Assistant & Incident Triage'],
    ['การแปลงเสียงสนทนาเป็นบันทึก SOAP Notes อัตโนมัติ และการจัดลำดับความรุนแรงของวิกฤตฉุกเฉินแบบเรียลไทม์', 'Automated speech-to-SOAP notes transcription and real-time emergency severity prioritization.'],
    ['ระบบดีไซน์และสถาปัตยกรรมโทเค็น (Figma & Code)', 'Design Systems & Token Architecture (Figma & Code)'],
    ['สร้าง Design Tokens ใน Figma ที่เชื่อมต่อไปยัง React/Tailwind เพื่อความสม่ำเสมอและส่งต่องานการพัฒนาที่รวดเร็ว', 'Building Figma Design Tokens connected to React/Tailwind for consistency and fast development handoff.'],
    ['เกี่ยวกับโปรเจกต์', 'About the project'],
    ['รายละเอียดของโปรเจกต์', 'Project details'],
    ['บทบาทหน้าที่', 'Role'],
    ['ปีที่พัฒนา', 'Year'],

    // About Page
    ['พร้อมร่วมงาน', 'Open to Work'],
    ['กรุงเทพฯ, ประเทศไทย • UX/UI Designer & ผู้เชี่ยวชาญด้าน Design System', 'Bangkok, Thailand • UX/UI Designer & Design System Specialist'],
    ['UX/UI Designer • ระบบสาธารณสุขและองค์กรขนาดใหญ่', 'UX/UI Designer • Healthcare & Enterprise Systems'],
    ['ความเชี่ยวชาญหลัก', 'Focus'],
    ['ระบบโรงพยาบาลและ EMR', 'Healthcare & EMR'],
    ['การทำงานร่วมกัน', 'Collaboration'],
    ['ทีม BA / SA / Dev', 'BA / SA / Dev Team'],
    ['แนวคิดการทำงาน', 'Mindset'],
    ['ขับเคลื่อนด้วยข้อมูลและผู้ใช้', 'Data & User-Driven'],
    ['ทักษะความสามารถ', 'Skillsets'],
    ['ทักษะและความเชี่ยวชาญหลัก', 'Core Skills & Expertise'],
    ['Focus: ลดความสับสนและข้อผิดพลาดในการทำงาน', 'Focus: Reducing workflow confusion and clinical errors'],
    ['Focus: ความสวยงาม ทันสมัย และอ่านง่ายสบายตา', 'Focus: Modern aesthetics, clarity, and visual comfort'],
    ['Focus: ตอบโจทย์เป้าหมายธุรกิจและแก้ปัญหาผู้ใช้จริง', 'Focus: Aligning business goals with real user needs'],
    ['เครื่องมือและเทคโนโลยีที่เชี่ยวชาญ (13 Programs)', 'Tools & Technologies (13 Programs)'],
    ['ประสบการณ์การทำงาน', 'Work Experience'],
    ['ปัจจุบัน', 'Present'],
    ['ผู้ช่วยฝ่ายอำนวยการยุทธการ', 'Operations Staff Assistant'],
    ['การศึกษาและประกาศนียบัตร', 'Education & Certifications'],
    ['ออกแบบและพัฒนา UX/UI สำหรับผลิตภัณฑ์ด้านโรงพยาบาล โดยวิเคราะห์ Workflow และการทำงานจริงของบุคลากรแต่ละบทบาท ร่วมกับ TA, BA และ SA ในการระดมความคิด วิเคราะห์ Pain Point และออกแบบแนวทางแก้ไขที่ตอบโจทย์ผู้ใช้งาน เปลี่ยนความต้องการทางธุรกิจและกระบวนการทำงานที่ซับซ้อน ให้เป็น User Flow และ Interface ที่ใช้งานง่าย มีประสิทธิภาพ พร้อมทำงานร่วมกับทีม Developer อย่างใกล้ชิดเพื่อส่งมอบ Design ที่สอดคล้องกับระบบจริง', 'Designed and developed UX/UI for hospital products by analyzing real clinical workflows per role with TA, BA, and SA teams. Translated complex business requirements into intuitive user flows and interfaces while collaborating closely with developers.'],
    ['ออกแบบ UI ตาม Requirement และโจทย์ที่ได้รับมอบหมาย ให้สอดคล้องกับการใช้งานจริงภายในองค์กร ระดมความคิดและแลกเปลี่ยนแนวทางแก้ไขปัญหาร่วมกับทีมออกแบบและทีมพัฒนา เพื่อให้ได้ Solution ที่เหมาะสม จัดทำ Graphic Design และสื่อประกอบต่าง ๆ เพื่อสนับสนุนการสื่อสารและการทำงานภายในองค์กร', 'Designed enterprise UI aligned with requirements and real internal workflows, collaborated with design and engineering teams on solutions, and produced graphic assets to support internal communications.'],
    ['ปฏิบัติหน้าที่ด้าน Graphic Design และ Video Editing ตามที่ได้รับมอบหมาย เพื่อสนับสนุนภารกิจและการดำเนินงานของหน่วยงาน ออกแบบสื่อประชาสัมพันธ์ เอกสาร และภาพประกอบ รวมถึงตัดต่อวิดีโอสำหรับกิจกรรมและการฝึกอบรมต่าง ๆ ประสานงานและทำงานร่วมกับทีมเพื่อจัดทำสื่อและสนับสนุนภารกิจให้มีความถูกต้อง ชัดเจน', 'Handled graphic design and video editing for organizational missions, public relations materials, training videos, and cross-team media coordination.'],
    ['หลักสูตรเข้มข้นที่เน้นการปฏิบัติจริงด้าน UX/UI Design, User Research, Design Thinking, Prototyping และ Front-end Web Development ผ่านโปรเจกต์และการแก้ปัญหาตามโจทย์ทางธุรกิจจริง', 'Intensive hands-on program in UX/UI Design, User Research, Design Thinking, Prototyping, and Front-end Web Development through real business case projects.'],
    ['ศึกษาหลักการออกแบบประสบการณ์ผู้ใช้สำหรับสมาร์ตโฟนและแท็บเล็ต ครอบคลุม User-Centered Design, Wireframing, และหลักการ Usability & Accessibility บนอุปกรณ์เคลื่อนที่', 'Studied mobile and tablet UX principles covering User-Centered Design, Wireframing, and mobile Usability & Accessibility.'],
    ['ศึกษาพื้นฐานการออกแบบศิลปะประยุกต์ การสื่อสารด้วยภาพ (Visual Communication), Graphic Design, Composition, Typography และทักษะการแก้ปัญหาเชิงสร้างสรรค์', 'Studied applied arts fundamentals, visual communication, graphic design, composition, typography, and creative problem solving.'],

    // Contact Page
    ['เปิดรับโอกาสใหม่และความร่วมมือ', 'Open for Opportunities & Collaborations'],
    ['มาสร้างสรรค์ผลงานร่วมกัน', "Let's Build Together"],
    ['หากคุณมีโปรเจกต์ที่น่าสนใจ ต้องการปรึกษาการออกแบบระบบ Healthcare / Enterprise UX หรือสนใจร่วมงานในตำแหน่ง UX/UI Designer สามารถส่งข้อความหาผมได้โดยตรงครับ', 'If you have an interesting project, need Healthcare / Enterprise UX consultation, or are hiring a UX/UI Designer, feel free to send me a direct message.'],
    ['ส่งข้อความถึงผมโดยตรง', 'Send Me a Direct Message'],
    ['ผมจะตอบกลับข้อความของคุณอย่างเร็วที่สุดครับ', 'I will get back to you as soon as possible.'],
    ['ชื่อของคุณ', 'Your Name'],
    ['อีเมลติดต่อ', 'Email Address'],
    ['หัวข้อข้อความ', 'Subject'],
    ['ข้อความรายละเอียด', 'Message Details'],
    ['ส่งข้อความ', 'Send Message'],
    ['ช่องทางติดต่อโดยตรง', 'Direct Contact Channels'],
    ['คลิกเพื่อส่งอีเมลหาผมทันที', 'Click to email me directly'],
    ['โทรศัพท์', 'Phone'],
    ['จันทร์ - ศุกร์ (09:00 - 18:00)', 'Mon - Fri (09:00 - 18:00)'],
    ['สถานที่', 'Location'],
    ['กรุงเทพมหานคร, ประเทศไทย', 'Bangkok, Thailand'],
    ['ยินดีทำงานทั้ง On-site และ Remote ทั่วโลก', 'Available for both On-site and Remote work worldwide'],
    ['โปรไฟล์และเครือข่ายโซเชียล', 'Social Profiles & Networks'],

    // R9 Health Connect Case Study Page
    ['กรณีศึกษา • พอร์ทัลสุขภาพระดับเขต (89 โรงพยาบาล)', 'Case Study • Regional Health Orchestration (89 Hospitals)'],
    ['พอร์ทัลบริหารคิวและเชื่อมโยงข้อมูลสุขภาพข้ามโรงพยาบาลระดับเขต', 'Regional Queue & Cross-Hospital Health Data Portal'],
    ['พอร์ทัลกลางระดับเขตสุขภาพที่ 9 (Regional Orchestration Portal) เชื่อมโยงข้อมูลสุขภาพและบริหารจัดการคิว/SLA ข้ามเครือข่ายโรงพยาบาลรัฐ 89 แห่งใน 4 จังหวัด (นครราชสีมา 33 • บุรีรัมย์ 23 • สุรินทร์ 17 • ชัยภูมิ 16) ภายใต้มาตรฐาน PDPA, HL7 FHIR / LOINC และ HA / ISO 15189', 'Regional Orchestration Portal for Health Region 9 connecting health data and queue/SLA operations across 89 public hospitals in 4 provinces (Nakhon Ratchasima 33, Buriram 23, Surin 17, Chaiyaphum 16) under PDPA, HL7 FHIR / LOINC, and HA / ISO 15189.'],
    ['ระบบดีไซน์และ UX/UI', 'UX/UI & Design System'],
    ['สถาปัตยกรรมและหน้าจอหลัก', 'Architecture & Core Pages'],
    ['01 บริบทและขอบเขต', '01 Context'],
    ['02 ภาพรวมระบบ', '02 Overview'],
    ['03 กลยุทธ์ UX', '03 UX Strategy'],
    ['04 สถาปัตยกรรมและหน้าจอ', '04 Architecture & Pages'],
    ['05 ระบบดีไซน์', '05 Design System'],
    ['01 // บริบทและขอบเขตระดับเขต', '01 // Context & Regional Scope'],
    ['เครือข่าย 89 โรงพยาบาลใน 4 จังหวัด', '89 Hospitals Across 4 Provinces'],
    ['01 • 89 รพ. (รพศ. 1 / รพท. 10 / รพช. 78)', '01 • 89 Hospitals (1 Regional / 10 General / 78 Community)'],
    ['02 • แดชบอร์ด KPI และ SLA', '02 • KPI & SLA Orchestration'],
    ['03 • ผล Lab ข้าม รพ. (HL7 FHIR / LOINC)', '03 • Cross-Lab (HL7 FHIR / LOINC)'],
    ['04 • การปกปิดข้อมูล PDPA และ Break-Glass', '04 • PDPA Masking & Break-Glass'],
    ['05 • ลงทะเบียนผู้ป่วย ThaID / e-HN', '05 • Patient ThaID / e-HN Mobile'],
    ['06 • สถานะ Gateway 89/89 รพ.', '06 • 89/89 Live Gateway Sync'],
    ['พอร์ทัลกลางระดับเขต • เขตสุขภาพที่ 9', 'Regional Orchestration Portal • Region 9'],
    ['คลิกที่ภาพเพื่อขยาย ↗', 'Click image to zoom ↗'],
    ['02 // ภาพรวมโปรเจกต์', '02 // Project Overview'],
    ['ภาพรวมระบบ', 'Overview'],
    ['บทบาท', 'Role'],
    ['สแต็กเทคโนโลยี', 'Tech Stack'],
    ['ขอบเขต', 'Scope'],
    ['89 โรงพยาบาล (4 จังหวัด)', '89 Hospitals (4 Provinces)'],
    ['03A // โครงสร้างหน้าจอและตัวกรองส่วนกลาง', '03A // Layout Shell & Global Filters'],
    ['สถาปัตยกรรมหน้าจอส่วนกลาง', 'Core Layout Architecture'],
    ['03B // สิทธิ์การใช้งานและความปลอดภัย PDPA', '03B // RBAC & PDPA Guardrails'],
    ['สิทธิ์ 5 บทบาท & ความปลอดภัย', '5-Role RBAC & PDPA Security'],
    ['04 // หน้าจอหลัก, UX ผู้ป่วย และการซิงค์ข้อมูล', '04 // Core Pages, Patient UX & Gateway Sync'],
    ['เส้นทางหลักและเวิร์กโฟลว์ทางคลินิก', 'Core Routes & Clinical Workflows'],
    ['1. แดชบอร์ดผู้บริหาร & ประวัติคิว (/dashboard, /history)', '1. Executive Dashboard & Queue History (/dashboard, /history)'],
    ['2. ผล Lab ข้าม รพ. & ค่าวิกฤต (/cross-lab/*)', '2. Cross-Hospital Lab & Critical Values (/cross-lab/*)'],
    ['3. PDPA Security, Audit Log & ตั้งค่าโควตา/SLA', '3. PDPA Security, Audit Log & Quota/SLA Settings'],
    ['4. UX ฝั่งผู้ป่วย (Patient Mobile Onboarding — ThaID / Health ID)', '4. Patient Mobile Onboarding (ThaID / Health ID)'],
    ['5. การเชื่อมโยงข้อมูล Gateway', '5. Gateway Data Synchronization'],
    ['ผลลัพธ์เชิงสถาปัตยกรรม', 'Key Architectural Outcomes'],
    ['สรุปจุดเด่นของระบบ', 'System Highlights'],
    ['Regional Visibility 89 รพ. — รวมศูนย์ข้อมูลคิว, SLA และผล Lab ข้ามโรงพยาบาลใน 4 จังหวัด', 'Regional Visibility (89 Hospitals) — Unified queue, SLA, and cross-hospital lab data across 4 provinces.'],
    ['PDPA & Clinical Safety — Data Masking, Watermark, Break-Glass 2FA และคู่มือค่าวิกฤต 7 หมวด (SOP-LAB-PHARM-001)', 'PDPA & Clinical Safety — Data masking, watermarks, Break-Glass 2FA, and 7-category Critical Lab guidance (SOP-LAB-PHARM-001).'],
    ['Zero-Friction e-HN — ผู้ป่วยยืนยันตัวตน ThaID ครั้งเดียว เปิด e-HN ข้าม รพ. ได้ทันที', 'Zero-Friction e-HN — Single ThaID verification lets patients open e-HN across hospitals without re-filling forms.'],
    ['Responsive Accessibility — Desktop 1280px+, Tablet 768px และ Mobile 375px+ (Touch Target ≥ 44px)', 'Responsive Accessibility — Supports Desktop 1280px+, Tablet 768px, and Mobile 375px+ (Touch Target ≥ 44px).'],
    ['05 // ระบบดีไซน์และชุดสี', '05 // Design System & Visual Tokens'],
    ['ระบบดีไซน์และโทเค็นสี', 'Design System & Color Tokens'],
    ['โทเค็นสีหลัก', 'Visual Tokens'],
    ['ตัวอักษรและตัวเลข', 'Typography'],
    ['เทคโนโลยี UI และไอคอน', 'UI Stack & Icons'],
    ['อารมณ์ภาพและความชัดเจนทางคลินิก', 'Mood & Clinical Clarity'],
    ['กรณีศึกษาถัดไป', 'Next Case Study'],

    // Shared Case Study UI & Section Headers (All 11 Porjet v2 pages)
    ['สร้างสรรค์ประสบการณ์ดิจิทัลที่ตอบโจทย์', 'Crafting Digital Experiences That'],
    ['ดูข้อมูลเพิ่มเติม', 'View Information'],
    ['ดูไฟล์ Figma', 'View Figma'],
    ['ดูโปรโตไทป์', 'Prototype'],
    ['เว็บไซต์ RoastLine', 'Website RoastLine'],
    ['01 แกลเลอรีและบริบท', '01 Mood Gallery'],
    ['01 โครงสร้างและ UI', '01 Architecture & UI'],
    ['02 ภาพรวมและสิทธิ์', '02 Overview & RBAC'],
    ['03 ลำดับการใช้งาน', '03 User Flows'],
    ['04 โครงสร้างข้อมูล', '04 Data Schema'],
    ['06 ผลลัพธ์และ KPI', '06 Impact & KPI'],
    ['01 // บริบทและบรรยากาศ', '01 // Context & Atmosphere'],
    ['แกลเลอรีบริบทและการวิจัย', 'Visual Context & Research Gallery'],
    ['03A // ระเบียบวิธีออกแบบ', '03A // Methodology'],
    ['03B // สถาปัตยกรรมและแนวคิด', '03B // Architecture'],
    ['04 // กระบวนการ Design Thinking', '04 // Design Thinking Process'],
    ['05 // ระบบดีไซน์และภาษาภาพ', '05 // System & Visual Language'],
    ['ระบบดีไซน์และภาพจำลอง', 'Design System & Visual Mockup'],
    ['06 • ผลลัพธ์และ KPI', '06 • Impact & KPI'],
    ['ผลลัพธ์เปรียบเทียบก่อนและหลังใช้งาน', 'Before & After Impact'],
    ['ฐานเดิม (ก่อนใช้)', 'Before (Baseline)'],
    ['หลังใช้ (WardSync)', 'After (WardSync)'],
    ['หลังใช้ (SafePulse)', 'After (SafePulse)'],
    ['หลังใช้ (DoctorCopilot AI)', 'After (DoctorCopilot AI)'],
    ['หลังใช้ (MediQueue)', 'After (MediQueue)'],
    ['หลังใช้ (ClaimGuard)', 'After (ClaimGuard)'],
    ['หลังใช้ (ClinicSmart)', 'After (ClinicSmart)'],
    ['หลังใช้ (HerbaMed)', 'After (HerbaMed)'],
    ['หลังใช้ (HospiCore)', 'After (HospiCore)'],
    ['หลังใช้ (SafeWave)', 'After (SafeWave)'],
    ['หลังใช้ (R9HealthConnect)', 'After (R9HealthConnect)'],
    ['หลังใช้ (RoastLine)', 'After (RoastLine)'],
    ['กระบวนการ UX', 'UX Process'],
    ['แนวคิดและโซลูชัน', 'Solution & Concept'],
    ['ระยะที่ 01', 'Phase 01'],
    ['ระยะที่ 02', 'Phase 02'],
    ['ระยะที่ 03', 'Phase 03'],
    ['ระยะที่ 04', 'Phase 04'],
    ['ระยะที่ 05', 'Phase 05'],
    ['ทำความเข้าใจผู้ใช้ (Empathize)', 'Empathize'],
    ['นิยามปัญหา (Define)', 'Define'],
    ['ระดมความคิด (Ideate)', 'Ideate'],
    ['สร้างต้นแบบ (Prototype)', 'Prototype'],
    ['ทดสอบและประเมินผล (Test)', 'Test'],
    ['01 / โปรไฟล์ผู้ใช้ (Persona)', '01 / User Persona Profile'],
    ['02 / แผนที่ความเข้าใจผู้ใช้ (Empathy Map)', '02 / Empathy Mapping'],
    ['01 / สถาปัตยกรรม User Flow', '01 / User Flow Architecture'],
    ['02 / แผนผังโครงสร้างระบบ (Sitemap)', '02 / Information Sitemap'],
    ['01 Wireframe โครงร่าง', '01 Low-Fidelity Wireframe'],
    ['02 หน้าจอ Hi-Fi', '02 High-Fidelity UI'],
    ['เปรียบเทียบคู่กัน', 'Compare Side-by-Side'],
    ['ผลการทดสอบและข้อเสนอแนะ', 'Testing Result & Feedback'],
    ['สรุปผลลัพธ์จากการทดสอบ', 'Validation Outcomes'],
    ['ระบบดีไซน์ (Design System)', 'Design System'],
    ['ชุดตัวอักษร (Typography)', 'Typography'],
    ['ระบบไอคอน (Iconography)', 'Iconography'],
    ['อารมณ์และโทนภาพ (Mood & Tone)', 'Mood and tone'],
    ['ภาพจำลองผลิตภัณฑ์', 'Product Mockup'],
    ['ภาพจำลองผลิตภัณฑ์ฉบับสมบูรณ์ • คลิกเพื่อขยาย ↗', 'Final Product Mockup • Click to expand ↗'],
    ['จากความเข้าใจสู่การพิสูจน์ผลลัพธ์', 'From Discovery to Validation'],
    ['ขยาย ↗', 'Zoom ↗'],
    ['ชิ้นงานวิจัยและค้นพบปัญหา', 'Research & Discovery Artifacts'],
    ['ชิ้นงานออกแบบ', 'Visual Artifact'],
    ['หัวหน้าทีมออกแบบ UX/UI', 'Lead UX/UI Designer'],
    ['กรณีศึกษา • เว็บระบบหอผู้ป่วยใน', 'Case Study • Hospital IPD Web'],
    ['กรณีศึกษา • เว็บและมือถือศูนย์สั่งการ', 'Case Study • Mobile & Command Web'],
    ['กรณีศึกษา • พื้นที่ทำงาน AI ทางการแพทย์', 'Case Study • Clinical AI Workspace'],
    ['กรณีศึกษา • แอปและตู้คิวผู้ป่วยนอก', 'Case Study • OPD App & Kiosk'],
    ['กรณีศึกษา • ระบบเคลมองค์กร', 'Case Study • Enterprise Billing'],
    ['กรณีศึกษา • ระบบคลินิกเฉพาะทาง', 'Case Study • Specialized Clinic EHR'],
    ['กรณีศึกษา • ระบบคลินิกแพทย์แผนจีน', 'Case Study • TCM Clinic Platform'],
    ['กรณีศึกษา • ระบบ HIS หลายโมดูล', 'Case Study • Multi-Module HIS'],
    ['กรณีศึกษา • แพลตฟอร์มเตือนภัยล่วงหน้า', 'Case Study • Early Warning Platform'],
    ['แนวโน้มประสิทธิภาพและการส่งต่อเวร (6 สัปดาห์)', 'Efficiency & Shift Handover Accuracy Trend (6 Weeks)'],
    ['ความเร็วการตอบสนองฉุกเฉินและคัดกรอง (6 สัปดาห์)', 'Emergency Response Speed & Triage Readiness (6 Weeks)'],
    ['ประสิทธิภาพการบันทึกและคุณภาพเวชระเบียน (6 สัปดาห์)', 'Documentation Efficiency & Chart Completeness (6 Weeks)'],
    ['ความเร็วคิวผู้ป่วยนอกและความพึงพอใจ (6 สัปดาห์)', 'OPD Queue Throughput & Patient Satisfaction (6 Weeks)'],
    ['อัตราผ่านเคลมครั้งแรกและความเร็วการตรวจ (6 สัปดาห์)', 'First-Pass Claim Approval & Audit Speed (6 Weeks)'],
    ['ความเร็วการบันทึกเวชระเบียนเฉพาะทาง (6 สัปดาห์)', 'Specialty Charting Speed & Doctor Adoption (6 Weeks)'],
    ['ความแม่นยำสูตรยาสมุนไพรและสต็อก (6 สัปดาห์)', 'Herbal Prescription & Inventory Accuracy (6 Weeks)'],
    ['ประสิทธิภาพการส่งต่อข้อมูลข้ามแผนก (6 สัปดาห์)', 'Cross-Departmental Workflow Efficiency (6 Weeks)'],
    ['ความเร็วแจ้งเตือนภัยและความแม่นยำพิกัด (6 สัปดาห์)', 'Alert Dispatch Speed & Geo-Precision (6 Weeks)'],
    ['การปฏิบัติตามเกณฑ์ SLA ข้ามโรงพยาบาล (6 สัปดาห์)', 'Regional SLA Compliance & Inter-Hospital Sync (6 Weeks)'],
    ['ความเร็ว POS และความแม่นยำ KDS & Auto-86 (6 สัปดาห์)', 'POS Speed, KDS Accuracy & Auto-86 Prevention (6 Weeks)'],

    // Projects Filter & RoastLine Extras
    ['POS และค้าปลีก', 'POS & Retail'],
    ['กาแฟพิเศษ (Specialty Coffee)', 'Specialty Coffee'],
    ['เอกสารสเปกผลิตภัณฑ์', 'Product Spec'],
    ['สถาปัตยกรรมและตัวอย่าง UI', '01 • Product Architecture & UI Showcase'],
    ['คอนโซล POS, Barista KDS และ Auto-86', 'POS, Barista KDS & Auto-86 Console'],
    ['สถาปัตยกรรมและตัวอย่างระบบ', 'Architecture & UI'],
    ['ภาพรวมและสิทธิ์ RBAC', 'Overview & RBAC'],
    ['ลำดับการใช้งาน (User Flows)', 'User Flows'],
    ['โครงสร้างข้อมูลหลัก', 'Data Schema'],
    ['ผลลัพธ์และ KPI', 'Impact & KPI'],
    ['02 • สิทธิ์การใช้งานตามบทบาท (RBAC)', '02 • Role-Based Access Control (RBAC)'],
    ['03 • ลำดับการใช้งาน UX/UI User Flows', '03 • UX/UI User Flows'],
    ['04 • โครงสร้างข้อมูลหลัก (Core Data Schema)', '04 • Core Data Schema'],
    ['05 • ระบบการออกแบบภาพ (Visual Design System)', '05 • Visual Design System'],
    ['โทนสี Warm Espresso & Oat Milk', 'Warm Espresso & Oat Milk Tokens'],

    // WardSync Case Study Copy
    [
      'WardSync คือระบบบริหารจัดการหอผู้ป่วยใน (IPD) ที่ออกแบบมาเพื่อสนับสนุนการทำงานร่วมกันระหว่างแพทย์ พยาบาล และเภสัชกร โดยรวบรวมข้อมูลผู้ป่วย แผนการรักษา คำสั่งแพทย์ และบันทึกทางการพยาบาลไว้ในแพลตฟอร์มเดียว ช่วยให้ทีมบุคลากรดูแลผู้ป่วยได้อย่างมีประสิทธิภาพและไร้รอยต่อ',
      'WardSync is an Inpatient Ward Management System designed to support collaboration between doctors, nurses, and pharmacists. It centralizes patient information, treatment plans, medical orders, and nursing records in one platform, helping healthcare teams manage patient care more efficiently and seamlessly.'
    ],
    [
      'WardSync คือระบบบริหารจัดการหอผู้ป่วยในที่ออกแบบมาเพื่อเชื่อมต่อบุคลากรทางการแพทย์และลดความซับซ้อนของขั้นตอนการทำงานในคลินิก รองรับพยาบาล แพทย์ และเภสัชกรในการเข้าถึงข้อมูลผู้ป่วย จัดการงานดูแล ตรวจสอบคำสั่งยา และประสานงานการรักษา โดยมุ่งลดการกระจายตัวของข้อมูลและขั้นตอนที่ซ้ำซ้อน พร้อมยกระดับความชัดเจนและความปลอดภัยผ่านกระบวนการออกแบบที่เน้นผู้ใช้งานเป็นศูนย์กลาง',
      'WardSync is a hospital ward management system designed to connect healthcare professionals and simplify the clinical workflow. The system supports nurses, doctors, and pharmacists in accessing patient information, managing clinical tasks, reviewing medical orders, and coordinating patient care. The project focuses on reducing fragmented information and unnecessary workflow steps while improving information visibility and collaboration across different healthcare roles. Through a user-centered design approach, WardSync aims to create a more efficient, clear, and safer experience for healthcare professionals.'
    ],
    [
      'โปรเจกต์ดำเนินตามกระบวนการ Design Thinking เพื่อทำความเข้าใจผู้ใช้ นิยามปัญหาหลัก สร้างแนวทางแก้ไข และทดสอบความถูกต้อง โดยเริ่มจากวิจัยขั้นตอนการทำงานของพยาบาล แพทย์ และเภสัชกร แล้วแปลงเป็น Persona, Empathy Map, Problem Statement และ User Journey Map จากนั้นออกแบบ Information Architecture, Sitemap และ User Flow ก่อนพัฒนา Wireframe, Prototype และทดสอบการใช้งานเพื่อปรับปรุงผลลัพธ์สุดท้าย',
      'The project followed a Design Thinking approach to understand users, define key problems, explore solutions, and validate the design. I conducted research to understand the workflows and challenges of nurses, doctors, and pharmacists. These insights were translated into personas, empathy maps, problem statements, and user journey maps. I then explored the information architecture, sitemap, and user flows before developing wireframes and high-fidelity prototypes. Usability testing and user feedback were used to identify usability issues and refine the final solution.'
    ],
    [
      'แนวคิดของ WardSync สร้างขึ้นบนหลักการ Unified Clinical Workflow เพื่อเชื่อมโยงข้อมูลผู้ป่วยและงานที่เกี่ยวข้องเข้าด้วยกัน แทนที่จะต้องสลับหลายหน้าจอ ข้อมูลสำคัญจะถูกจัดเรียงตามเส้นทางการดูแลผู้ป่วย แพทย์สามารถดูข้อมูลและสั่งการรักษา เภสัชกรตรวจสอบคำสั่งยาและประวัติแพ้ยา และพยาบาลรับคำสั่ง บันทึกการดูแล และติดตามงานได้ต่อเนื่อง โดยเน้นการรวมศูนย์ข้อมูล ลดความซับซ้อน แสดงสถานะชัดเจน และเสริมการทำงานร่วมกันข้ามทีม',
      "The concept of WardSync is built around a Unified Clinical Workflow, bringing critical patient information and related tasks into a more connected experience. Instead of requiring users to navigate through multiple areas of the system, relevant information is organized around the patient's care journey. Doctors can review clinical information and create orders, pharmacists can verify medication and allergy information, while nurses can receive orders, complete care tasks, and document patient information. The solution focuses on Centralized Information, Simplified Workflow, Clear Status, and Cross-Team Collaboration."
    ],
    [
      'เริ่มต้นจากการศึกษาการทำงานประจำวันของพยาบาล แพทย์ และเภสัชกร เพื่อทำความเข้าใจวิธีเข้าถึงข้อมูลผู้ป่วย การจัดการงาน และจุดติดขัดในการประสานงาน พบว่าแต่ละบทบาทมีเป้าหมายต่างกันแต่ต้องใช้ข้อมูลผู้ป่วยชุดเดียวกัน จึงใช้ User Persona และ Empathy Map เพื่อสรุปพฤติกรรม ความคิด ความรู้สึก และ Pain Point เป็นฐานในการออกแบบ WardSync',
      'To better understand the challenges of healthcare professionals, I started by studying the daily workflows of nurses, doctors, and pharmacists. Through user research, I explored how each role accesses patient information, manages clinical tasks, and collaborates with other teams. The research revealed that each role has different priorities but relies on the same patient information throughout the care process. Nurses focus on patient care and documentation, doctors on clinical decisions, and pharmacists on medication safety. I used User Personas to represent their goals, behaviors, and challenges. Empathy Maps were then created to understand what users say, think, do, and feel during their workflow. These insights became the foundation for identifying key problems and opportunities for WardSync.'
    ],
    [
      'จากผลการวิจัยพบความท้าทายหลักด้านการเข้าถึงข้อมูล การจัดการงาน และการส่งต่อระหว่างเวร พยาบาลต้องจัดการข้อมูลจำนวนมากขณะส่งต่อเวร แพทย์ต้องดูข้อมูลจากหลายแหล่งก่อนตัดสินใจรักษา และเภสัชกรต้องตรวจคำสั่งยาและประวัติแพ้ยาล่วงหน้า จึงกำหนด Problem Statement, Design Goal และ User Journey Map ของแต่ละบทบาทเพื่อหาโอกาสปรับปรุงประสบการณ์ใช้งาน',
      'Based on the research findings, I identified several challenges across the clinical workflow, particularly around information access, task management, and collaboration. Nurses needed to manage large amounts of patient information while completing tasks and handovers. Doctors needed to quickly review clinical data from multiple sources before making treatment decisions. Pharmacists needed to verify medication orders and allergy information before dispensing medication. These challenges highlighted a common issue: critical information was distributed across different parts of the workflow. I used Problem Statements to clearly define the challenges faced by each user role. Design Goals and User Journey Maps were then created to identify opportunities for improving the overall clinical experience.'
    ],
    [
      'หลังนิยามปัญหาหลัก ได้สำรวจแนวทางลดขั้นตอนการทำงานและเชื่อมโยงการประสานงานระหว่างทีมแพทย์ พยาบาล และเภสัชกร โดยสร้าง User Flow ครอบคลุมภารกิจสำคัญของแต่ละบทบาท และจัดทำ Sitemap โดยจัดกลุ่มฟีเจอร์ตามงานจริงของผู้ใช้แทนการแบ่งตามฟังก์ชันระบบ เพื่อให้โครงสร้างหน้าจอรองรับการทำงานทางคลินิกอย่างเป็นธรรมชาติ',
      "After defining the key problems, I explored different ways to simplify the clinical workflow and improve collaboration between healthcare professionals. I focused on creating a more connected experience where users could access relevant patient information without unnecessary navigation. User Flows were created to map the key actions and interactions for each role, from accessing patient information to completing clinical tasks. I also developed a Sitemap to organize the system's information architecture and ensure that features were grouped logically. The structure was designed around real user tasks rather than simply organizing features by system functions. This helped establish a clear foundation for the interface and ensured that the proposed solution could support different clinical workflows."
    ],
    [
      'แปลง User Flow และโครงสร้างข้อมูลเป็นต้นแบบผ่านกระบวนการทำซ้ำ เริ่มจาก Low-Fidelity Wireframe เพื่อวางโครงสร้างเลย์เอาต์และลำดับข้อมูล จากนั้นพัฒนาเป็น High-Fidelity Design ที่ผสานระบบสี คอมโพเนนต์ และ Interaction ตามภารกิจหลักของพยาบาล แพทย์ และเภสัชกร พร้อมเชื่อมเป็น Prototype ที่จำลองการทำงานจริงในหอผู้ป่วย',
      'I translated the proposed workflows and information architecture into interface concepts through an iterative prototyping process. I started with Low-Fidelity Wireframes to explore layout, content hierarchy, navigation, and task flows without focusing heavily on visual details. After reviewing the structure, I developed High-Fidelity Designs that incorporated the visual design system, components, information hierarchy, and interaction patterns. Key screens were designed around the most important tasks for nurses, doctors, and pharmacists. The prototype connected these screens into realistic workflows to simulate how users would interact with WardSync in their daily work. This allowed the design to be evaluated and refined before moving toward the final solution.'
    ],
    [
      'ประเมินต้นแบบผ่านการทดสอบ Usability Testing ในสถานการณ์จริงทางคลินิก เช่น การตรวจดูข้อมูลผู้ป่วย ผลตรวจ คำสั่งยา และงานพยาบาล เพื่อสังเกตจุดที่ค้นหายากหรือมีขั้นตอนเกินจำเป็น แล้วจัดลำดับความสำคัญของปัญหาเพื่อนำไปปรับปรุงความชัดเจนและประสิทธิภาพในการใช้งาน',
      "The prototype was evaluated through usability testing to understand how effectively users could complete their key tasks. Testing focused on common clinical scenarios such as reviewing patient information, checking clinical results, managing medication orders, and completing nursing tasks. Users were asked to perform tasks using the prototype while their interactions, difficulties, and feedback were observed. The testing helped identify areas where information was difficult to find, actions were unclear, or workflows required unnecessary steps. I used these findings to prioritize usability issues based on their impact on the user's workflow. The design was then iterated based on the feedback to improve clarity, efficiency, and overall usability."
    ],
    [
      'ลำดับชั้นข้อมูลชัดเจนขึ้น — บุคลากรยืนยันว่าการจัดวางข้อมูลใหม่ช่วยลดเวลาในการค้นหาข้อมูลสำคัญของผู้ป่วย',
      'Clearer Information Hierarchy — Clinical staff confirmed that the redesigned data presentation reduced the time needed to locate critical patient information.'
    ],
    [
      'ขั้นตอนการทำงานชัดเจนขึ้น — ผู้ใช้เข้าใจได้ทันทีว่าในแต่ละระยะต้องดำเนินการอะไรต่อ',
      'Clearer Clinical Workflow — The redesigned workflow helped users understand what actions needed to be completed at each stage.'
    ],
    [
      'แยกข้อมูลสำคัญได้ง่ายขึ้น — ข้อมูลอย่าง Vital Signs, ผล Lab, คำสั่งยา และประวัติแพ้ยา โดดเด่นและสังเกตเห็นได้ทันที',
      'Better Information Hierarchy — Important information such as Vital Signs, Lab Results, Medication Orders, and Allergy History became easier to identify.'
    ],
    [
      'ปุ่มการทำงานหลักเด่นชัดขึ้น — การตรวจคำสั่ง ยืนยันยา และอัปเดตข้อมูลผู้ป่วย เข้าถึงได้ง่ายกว่าเดิม',
      'More Visible Primary Actions — Key actions such as reviewing orders, confirming medication, and updating patient information were easier to discover.'
    ],
    [
      'ระบบ Design System ของ WardSync ถูกสร้างขึ้นเพื่อรักษาความสม่ำเสมอและการขยายผลของแอปพลิเคชัน ครอบคลุมตั้งแต่สี ตัวอักษร ระยะห่าง ไอคอน ระบบกริด ไปจนถึงคอมโพเนนต์ที่ใช้ซ้ำได้ เช่น ปุ่ม ช่องกรอก การ์ด ตาราง ตัวบอกสถานะ และโมดูลข้อมูลผู้ป่วย',
      'The WardSync Design System was created to maintain consistency, scalability, and usability across the application. It includes foundational elements such as color, typography, spacing, icons, and grid systems, as well as reusable UI components for common clinical workflows. Components such as buttons, input fields, cards, tables, navigation, status indicators, alerts, and patient information modules were designed with different states and use cases in mind. The system helps maintain a consistent visual language across different user roles while allowing the interface to scale as new features and workflows are introduced.'
    ],
    [
      'ทิศทางภาพของ WardSync เน้นความเป็นมืออาชีพ น่าเชื่อถือ สงบ และอ่านเข้าใจง่าย เนื่องจากบุคลากรทำงานภายใต้แรงกดดันด้านเวลา จึงหลีกเลี่ยงความซับซ้อนที่ไม่จำเป็น และเน้นความชัดเจนของลำดับข้อมูล ระยะห่างที่สมดุล และตัวบอกสถานะที่สังเกตได้ทันที',
      'The visual direction of WardSync focuses on creating an interface that feels professional, trustworthy, calm, and easy to understand. Since the system is used in a healthcare environment where users work under time pressure, the design avoids unnecessary visual complexity and emphasizes clarity and information hierarchy. A clean layout, balanced spacing, subtle visual elements, and clear status indicators help users quickly identify important information and actions.'
    ],

    // SafePulse Case Study Copy
    [
      'SafePulse คือระบบแจ้งเตือนและบริหารจัดการเหตุฉุกเฉินแบบเรียลไทม์ที่ช่วยให้ทีมงานติดตาม ประเมิน และสั่งการในสถานการณ์วิกฤตได้อย่างทันท่วงที โดยรวมศูนย์ข้อมูลเหตุการณ์ พื้นที่ได้รับผลกระทบ สถานะแจ้งเตือน และการประสานงานไว้ในที่เดียวเพื่อเพิ่มการรับรู้สถานการณ์และตัดสินใจได้เร็วขึ้น',
      'SafePulse is an emergency alert and incident management system designed to help users monitor, manage, and respond to critical incidents in real time. The system provides centralized information about incidents, affected areas, alert status, and response activities, enabling teams to quickly understand the situation and coordinate appropriate actions. The project focuses on improving situational awareness, reducing information gaps, and supporting faster decision-making during emergency situations.'
    ],
    [
      'SafePulse ออกแบบมาเพื่อยกระดับมาตรฐานการแจ้งเหตุและประสานงานข้ามหน่วยงานในภาวะฉุกเฉิน โดยเน้นการศึกษาพฤติกรรมผู้ใช้งานภายใต้ความกดดัน เพื่อสร้างอินเทอร์เฟซที่รวดเร็ว เชื่อถือได้ และอ่านเข้าใจได้ทันที',
      'SafePulse is an emergency response and incident management platform designed to standardize reporting, coordinate inter-agency response, and reduce delays in critical situations. The design process focused on how users behave under pressure to create a fast, reliable, and clear interface for emergency professionals.'
    ],
    [
      'SafePulse พัฒนาจากแนวคิด "Real-time Situational Awareness" ที่รวมการแจ้งเตือน พิกัดพื้นที่ ระดับความรุนแรง และสถานะการตอบสนองไว้ในหน้าจอเดียว ใช้ตัวบ่งชี้สีและลำดับชั้นข้อมูลที่ชัดเจนเพื่อลดภาระข้อมูลล้นเกินในสถานการณ์วิกฤต',
      'SafePulse is built around the concept of “Real-time Situational Awareness”, providing users with the information they need to understand an incident and respond quickly. The interface brings together incident alerts, affected locations, severity levels, and response status in one centralized experience. Visual indicators and clear information hierarchy help users quickly identify critical events and prioritize their actions. The solution is designed to reduce information overload while ensuring that important emergency information remains highly visible and easy to understand.'
    ],
    [
      'SafePulse ใช้กระบวนการออกแบบที่เน้นผู้ใช้เป็นศูนย์กลาง ศึกษาความต้องการและพฤติกรรมของผู้ปฏิบัติงานภาคสนามและผู้บัญชาการเหตุการณ์ แปลงเป็น Persona, Empathy Map, Journey Map และ Problem Statement ก่อนจัดโครงสร้างข้อมูล Wireframe และ Prototype เพื่อนำไปทดสอบในสถานการณ์จำลอง',
      'The project followed a user-centered design process to understand how users receive, interpret, and respond to emergency information. I explored user needs, pain points, and behaviors related to incident monitoring and emergency response. These insights were translated into user personas, empathy maps, journey maps, and problem statements. I then developed the information architecture, user flows, and wireframes before creating high-fidelity prototypes. Usability testing and feedback were used to identify usability issues and refine the final experience.'
    ],
    [
      'งานวิจัยสำรวจการทำงานของหน่วยกู้ชีพ บุคลากรทางการแพทย์ และผู้ประสานงานภายใต้แรงกดดัน พบว่าผู้ปฏิบัติงานต้องการรูปแบบหน้าที่คุ้นเคย ไม่ซับซ้อน ขณะที่ผู้ประสานงานต้องติดตามหลายเหตุการณ์พร้อมกัน จึงสร้าง User Persona และ Empathy Map แยกตามบทบาท',
      'Research explored how emergency responders, medical personnel, and coordinators operate during incidents. The findings revealed that responders under pressure rely heavily on familiar patterns and struggle with systems that require complex navigation or unclear information hierarchies. Coordinators described the difficulty of tracking multiple concurrent incidents across different communication channels. User Personas were developed for field responders, incident commanders, and inter-agency coordinators, each with distinct goals, time pressures, and decision-making contexts. Empathy Maps captured the emotional states and cognitive demands placed on users during emergency response.'
    ],
    [
      'กำหนด 3 ปัญหาหลัก ได้แก่ การรายงานเหตุที่กระจัดกระจาย ความล่าช้าในการประสานงานข้ามหน่วยงาน และการจัดลำดับความเร่งด่วนด้วยมือที่เสี่ยงผิดพลาด จึงสร้าง Problem Statement, Design Goal และ User Journey Map ตลอดวงจรเหตุการณ์',
      'Three primary challenges were identified: fragmented incident reporting across unstandard channels, delayed inter-agency coordination due to unclear communication protocols, and manual triage leading to errors in urgency prioritization during concurrent incidents. Problem Statements were developed for field responders and coordinators, and Design Goals focused on creating a system that reduces reporting time, standardizes incident data, and gives coordinators immediate situational awareness. User Journey Maps traced the full incident response lifecycle from detection to resolution.'
    ],
    [
      'ออกแบบเพื่อลดจำนวนขั้นตอนการรายงานเหตุให้สั้นที่สุดแต่เก็บข้อมูลสำคัญครบถ้วน ทั้งพิกัด ประเภท ความรุนแรง และทรัพยากรที่มี พร้อมแบ่ง Sitemap เป็นหน้าจอสำหรับทีมภาคสนามและแดชบอร์ดศูนย์สั่งการแบบเรียลไทม์',
      'Ideation focused on how to minimize the steps required to report an incident while capturing all necessary information. User Flows mapped the incident reporting process for field responders and the coordination dashboard interaction for incident commanders. The design explored how to surface the most critical information — incident location, type, severity, and available resources — without overwhelming coordinators. A Sitemap structured the platform into a field-facing reporting interface and a coordinator-facing dashboard for real-time monitoring and resource allocation.'
    ],
    [
      'พัฒนา Wireframe และ High-Fidelity Design ด้วยชุดสีคอนทราสต์สูงเหมาะกับงานภาคสนาม พร้อมตัวบอกระดับความเร่งด่วนและสถานะแจ้งเตือนที่เห็นได้ทันที แล้วเชื่อมเป็น Prototype จำลองเหตุการณ์ตั้งแต่รับแจ้งเหตุจนถึงการสั่งการ',
      'Wireframes established the structure of the incident reporting form, coordination dashboard, resource allocation view, and communication panel. High-fidelity designs applied a high-contrast color system optimized for use in field conditions, with clear priority indicators, alert states, and status colors designed to communicate urgency at a glance. An interactive prototype simulated a complete incident response scenario — from initial report submission to coordinator response and resource deployment.'
    ],
    [
      'ทดสอบในสถานการณ์ฉุกเฉินจำลองกับผู้ปฏิบัติงานและผู้ประสานงาน วัดความเร็วในการกรอกรายงาน ความเข้าใจแดชบอร์ด และการตัดสินใจจัดสรรทรัพยากรภายใต้ความกดดันด้านเวลา เพื่อปรับความหนาแน่นข้อมูลและการมองเห็นการแจ้งเตือน',
      'Usability testing was conducted using simulated emergency scenarios with responders and coordinators. Testing evaluated how quickly users could complete an incident report, understand the coordination dashboard, and execute resource allocation decisions under time pressure. Key findings around information density, alert visibility, and form completion speed were used to refine the interface for high-pressure operational environments.'
    ],
    [
      'รายงานเหตุได้เร็วขึ้น — แบบฟอร์มมีโครงสร้างช่วยลดเวลาส่งรายงานในสภาพแวดล้อมภาคสนาม',
      'Faster Incident Reporting — Structured forms reduced the time needed to submit a complete incident report in field conditions.'
    ],
    [
      'จัดลำดับความสำคัญชัดเจนขึ้น — ตัวบ่งชี้ความเร่งด่วนแบบแยกสีช่วยให้ตัดสินใจได้เร็วเมื่อมีหลายเหตุการณ์พร้อมกัน',
      'Clearer Priority Indicators — Color-coded urgency levels allowed faster visual prioritization during multi-incident management.'
    ],
    [
      'รับรู้ภาพรวมสถานการณ์ดีขึ้น — แดชบอร์ดศูนย์กลางช่วยให้ผู้ประสานงานติดตามเหตุการณ์ที่เกิดพร้อมกันได้ครบถ้วน',
      'Improved Situational Awareness — Coordinators reported better visibility into concurrent incidents through the centralized dashboard.'
    ],
    [
      'ลดความล่าช้าในการประสานงาน — มาตรฐานการสื่อสารช่วยให้การทำงานข้ามหน่วยงานรวดเร็วขึ้นระหว่างการทดสอบ',
      'Reduced Coordination Delays — Standardized communication protocols improved inter-agency response time during testing scenarios.'
    ],
    [
      'Design System ของ SafePulse เน้นความชัดเจนและความเร็วในสภาพแวดล้อมที่มีความเครียดสูง ใช้สีความเปรียบต่างสูงสำหรับระดับความสำคัญและสถานะแจ้งเตือน คู่กับตัวอักษรที่อ่านง่ายและขนาดปุ่มที่กดสะดวกในภาคสนาม',
      'The SafePulse Design System prioritizes clarity and speed in high-stress environments. It uses a high-contrast color palette with clear semantic colors for incident priority levels, alert states, and status indicators, combined with bold typography and accessible component sizing optimized for field use.'
    ],
    [
      'ทิศทางภาพของ SafePulse ให้ความรู้สึกเร่งด่วน เชื่อถือได้ และมีสมาธิ ใช้ธีมสีเข้มคอนทราสต์สูงพร้อมสัญญาณสีชัดเจน เพื่อให้ทุกการตัดสินใจออกแบบมุ่งเน้นความเร็วในการเข้าใจและการลงมือทำ',
      "SafePulse's visual direction is urgent, reliable, and focused. The interface uses a high-contrast dark theme with strong color signals for priority and alert states, communicating the seriousness of emergency situations while maintaining clarity under pressure. Every design decision prioritizes speed of comprehension and action over visual complexity."
    ],

    // DoctorCopilot AI Case Study Copy
    [
      'DoctorCopilot AI คือเว็บแอปพลิเคชันผู้ช่วยแพทย์อัจฉริยะที่ช่วยจัดการข้อมูลผู้ป่วยแบบเรียลไทม์ ลดขั้นตอนการบันทึกข้อมูลและลดโอกาสเกิดความผิดพลาดในการดูแลรักษา',
      'DoctorCopilot AI is a cutting-edge web application designed to streamline patient data management for healthcare professionals. By leveraging real-time data synchronization and intuitive interfaces, it enhances communication among medical staff and reduces the risk of errors in patient care.'
    ],
    [
      'DoctorCopilot AI คือแพลตฟอร์มช่วยบันทึกเวชระเบียนด้วย AI ที่ออกแบบมาเพื่อลดภาระงานเอกสารของแพทย์ โดยสร้างบันทึกทางคลินิกอัตโนมัติระหว่างการตรวจเพื่อให้แพทย์โฟกัสกับการดูแลผู้ป่วยได้เต็มที่',
      'DoctorCopilot AI is an AI-assisted medical documentation platform designed to reduce the administrative burden on physicians. The system automates clinical note generation during consultations, allowing doctors to focus on patient interaction rather than data entry. The project addresses physician burnout caused by excessive documentation, aiming to create a smarter, faster workflow that supports accurate record-keeping without disrupting clinical care.'
    ],
    [
      'เริ่มต้นจากการทำความเข้าใจวิธีที่แพทย์บันทึกข้อมูลผู้ป่วยในปัจจุบันและจุดที่เกิดความติดขัดมากที่สุด พบว่าการเขียนบันทึกหลังตรวจใช้เวลานาน จึงออกแบบระบบ AI ที่ผสานเข้ากับหน้าจอตรวจได้อย่างเป็นธรรมชาติ พร้อมทดสอบกับแพทย์เพื่อปรับความแม่นยำและความน่าเชื่อถือ',
      'The design process began by understanding how physicians currently document patient encounters and where documentation causes the most friction. Research revealed that post-consultation note writing was consuming significant time that could be spent with patients. Insights were mapped into user flows and design priorities, leading to an interface that integrates AI assistance naturally into the consultation workflow. Wireframes and prototypes were iteratively tested with medical professionals to refine accuracy and usability.'
    ],
    [
      'DoctorCopilot AI ใช้ผู้ช่วย AI แบบเรียลไทม์สร้างโครงสร้างบันทึกทางคลินิกระหว่างการตรวจ โดยแสดงผลในรูปแบบที่แพทย์ตรวจสอบและแก้ไขได้ทันทีก่อนยืนยัน เพื่อให้ลดภาระงานเอกสารแต่ยังคงความถูกต้องและอำนาจการตัดสินใจของแพทย์อย่างสมบูรณ์',
      'DoctorCopilot AI uses real-time AI assistance to generate structured clinical notes during consultations, reducing the time physicians spend on documentation after appointments. The system presents AI-generated content in an editable format, giving doctors full control to review and adjust before finalizing records. The core concept focuses on Assisted Documentation, Reduced Administrative Load, Improved Accuracy, and Seamless Integration into existing clinical workflows.'
    ],
    [
      'งานวิจัยได้ติดตามการทำงานของแพทย์ระหว่างการตรวจและช่วงเขียนบันทึกหลังตรวจ พบว่าภาระงานเอกสารเป็นสาเหตุหลักของภาวะหมดไฟ แพทย์ต้องคอยสลับสายตาระหว่างผู้ป่วยกับการพิมพ์ข้อมูล จึงสร้าง Persona และ Empathy Map เพื่อออกแบบเครื่องมือที่ช่วยลดภาระสมองโดยไม่ลดความแม่นยำทางคลินิก',
      'Research involved shadowing physicians during consultations and post-appointment documentation sessions. The findings confirmed that the emotional and cognitive load of documentation was one of the primary contributors to physician burnout. Doctors described feeling pressure to maintain eye contact with patients while simultaneously trying to capture clinical details accurately. User Personas represented physicians across different specialties and practice settings. Empathy Maps captured what physicians say, think, do, and feel during their documentation workflow — revealing a deep need for tools that reduce mental effort without compromising clinical accuracy.'
    ],
    [
      'นิยาม 3 ปัญหาหลัก ได้แก่ เวลาที่ใช้บันทึกหลังตรวจสูง ภาระงานเอกสารที่ทำให้เหนื่อยล้า และความเสี่ยงจากข้อมูลตกหล่นในการพิมพ์ด้วยมือ จึงตั้งเป้าหมายการออกแบบเพื่อลดเวลาบันทึก เพิ่มความครบถ้วน และรักษาคุณภาพการสื่อสารกับผู้ป่วย',
      'Three primary problem areas were identified: physicians spending excessive time writing notes after consultations, heavy administrative burden leading to burnout, and manual data entry creating risks of information omission or inaccuracies. Problem Statements were developed for each challenge, defining what needed to be solved for different physician profiles. Design Goals focused on reducing documentation time, improving note accuracy, and preserving the quality of patient interaction during consultations. User Journey Maps traced the full consultation experience from patient arrival to record submission.'
    ],
    [
      'ออกแบบวิธีการผสาน AI เข้าสู่ขั้นตอนการตรวจโดยไม่รบกวนแพทย์ ให้คำแนะนำ AI ปรากฏควบคู่กับประวัติผู้ป่วยเพื่อให้แพทย์ตรวจและกดอนุมัติได้ทันที แทนการเริ่มพิมพ์ใหม่ทั้งหมด',
      'Ideation explored how AI assistance could be woven into the consultation workflow without creating additional friction. User Flows mapped how physicians would interact with the AI note generation feature from the start to the end of a patient encounter. The system was designed so that AI suggestions appear naturally alongside existing clinical screens, allowing physicians to review and approve content rather than generate it from scratch. A Sitemap structured the platform to keep AI-assisted tools closely integrated with patient records and consultation history.'
    ],
    [
      'พัฒนา Wireframe และ High-Fidelity Design สำหรับหน้าจอสร้างบันทึก AI แผงสรุปผู้ป่วย และประวัติการตรวจ โดยใช้สัญลักษณ์ภาพแยกแยะข้อความจาก AI กับข้อความที่แพทย์ยืนยันแล้วอย่างชัดเจน',
      'Wireframes established the layout and flow of the AI-assisted note generation screen, the patient summary panel, and the consultation history view. High-fidelity designs refined the visual treatment of AI-generated content, using clear visual cues to differentiate between AI suggestions and physician-confirmed entries. The interactive prototype simulated a full patient consultation scenario, allowing physicians to experience how DoctorCopilot AI would integrate into their existing workflow.'
    ],
    [
      'ทดสอบร่วมกับแพทย์ในสถานการณ์ตรวจจำลองเพื่อวัดการลดเวลาเขียนบันทึกและความเชื่อมั่นต่อผลลัพธ์ของ AI ซึ่งนำไปสู่การปรับปรุงวิธีแสดงคำแนะนำและปุ่มยืนยันในหน้าจอคลินิก',
      'Usability testing was conducted with physicians to evaluate how effectively the AI-assisted documentation reduced note-writing time and effort. Participants completed simulated consultation sessions using the prototype and provided feedback on the AI suggestion quality, interface clarity, and workflow integration. Testing revealed that trust in AI-generated content was a key factor, leading to refinements in how suggestions were displayed, reviewed, and confirmed within the clinical interface.'
    ],
    [
      'ลดเวลาเขียนบันทึก — แพทย์ใช้เวลาสรุปเวชระเบียนหลังตรวจน้อยลงอย่างเห็นได้ชัด',
      'Reduced Documentation Time — Physicians reported significantly shorter post-consultation note writing sessions using the AI assistant.'
    ],
    [
      'มีเวลาสื่อสารกับผู้ป่วยมากขึ้น — แพทย์รู้สึกมีสมาธิอยู่กับผู้ป่วยได้เต็มที่เมื่อ AI ช่วยจัดการบันทึกเบื้องหลัง',
      'Better Patient Interaction — Physicians felt more present during consultations when AI handled background note generation.'
    ],
    [
      'ความแม่นยำสูงขึ้น — บันทึกที่มีโครงสร้างจาก AI ช่วยลดการตกหล่นของข้อมูลสำคัญ',
      'Improved Accuracy — Structured AI-generated notes reduced information omission during clinical documentation.'
    ],
    [
      'ความไว้วางใจในระบบ AI — ปุ่มตรวจสอบและยืนยันที่ชัดเจนช่วยให้แพทย์มั่นใจในการใช้งานจริง',
      'Trusted AI Integration — Clear review and approval controls gave physicians confidence in the AI-assisted workflow.'
    ],
    [
      'Design System ของ DoctorCopilot AI ผสานความเป็นมืออาชีพทางการแพทย์เข้ากับความทันสมัยของระบบ AI กำหนดมาตรฐานสี ตัวอักษร การ์ดคำแนะนำ ตัวบ่งชี้ความมั่นใจ และปุ่มตรวจสอบที่สม่ำเสมอทุกหน้าจอ',
      'The DoctorCopilot AI Design System combines clinical professionalism with modern AI product aesthetics. It defines color, typography, spacing, component states, and AI-specific UI patterns such as suggestion cards, confidence indicators, and review controls — ensuring consistency across all physician-facing screens.'
    ],
    [
      'ทิศทางภาพของ DoctorCopilot AI สื่อถึงความฉลาด ความแม่นยำ และความน่าเชื่อถือ ใช้ความสะอาดตาและจุดสังเกตของ AI อย่างพอเหมาะเพื่อช่วยสนับสนุนแพทย์โดยไม่รบกวนสมาธิ',
      "DoctorCopilot AI's visual direction communicates intelligence, precision, and trust. The interface uses a clean, modern aesthetic with subtle AI-themed visual cues to signal where the system is actively assisting. The design balances a clinical environment's need for clarity and focus with the innovative nature of AI-powered tools."
    ],

    // MediQueue Case Study Copy
    [
      'MediQueue คือแพลตฟอร์มจัดการคิวและนัดหมายอัจฉริยะที่เชื่อมต่อผู้ป่วย แพทย์ และเจ้าหน้าที่คลินิก เพื่อลดเวลารอคอยที่ยาวนานในโรงพยาบาลและทำให้ระบบนัดหมายประจำวันราบรื่นขึ้นด้วยข้อมูลแบบเรียลไทม์',
      'MediQueue is a smart queue and scheduling platform connecting patients, doctors, and clinic staff to eliminate long hospital waiting times and streamline daily appointments. It brings transparency to the queue process and empowers both patients and staff with real-time information.'
    ],
    [
      'MediQueue ออกแบบมาเพื่อลดเวลารอคอยและยกระดับประสบการณ์ผู้ป่วยในโรงพยาบาลและคลินิก โดยเชื่อมโยงการจองนัด ติดตามคิวแบบเรียลไทม์ และแจ้งเตือนอัตโนมัติ ลดงานเอกสารและลดความกังวลระหว่างรอตรวจ',
      'MediQueue is a queue management and appointment scheduling platform designed to reduce wait times and improve the overall patient experience at hospitals and clinics. The system connects patients, doctors, and administrative staff with real-time queue tracking, appointment booking, and automated notifications. The project focuses on eliminating manual queue processes, reducing patient anxiety during waiting, and providing operational analytics for clinic management.'
    ],
    [
      'เริ่มต้นจากการสังเกตการณ์พื้นที่รับรองผู้ป่วยและสัมภาษณ์ผู้ป่วย พยาบาล และเจ้าหน้าที่ เพื่อแก้ปัญหาความไม่แน่นอนและการประสานงานด้วยมือ แล้วพัฒนา Wireframe และ Prototype เพื่อทดสอบร่วมกันทั้งฝั่งผู้ป่วยและเจ้าหน้าที่',
      'The design process started with research into how patients and clinic staff currently experience the queue and appointment system. Observations at hospital reception areas and interviews with patients, nurses, and administrative staff revealed pain points around uncertainty, manual coordination, and high workload. These insights were translated into user flows, information architecture, and interface concepts, with wireframes and prototypes developed and tested iteratively to ensure the solution served both patients and clinic operations.'
    ],
    [
      'MediQueue เพิ่มความโปร่งใสให้กระบวนการรอคิว ผู้ป่วยจองนัด ติดตามลำดับคิว และรับแจ้งเตือนล่วงหน้าได้ทันที ขณะที่เจ้าหน้าที่ได้แดชบอร์ดรวมศูนย์สำหรับจัดการคิวนัดและผู้ป่วย Walk-in พร้อมติดตามสถานะห้องตรวจแบบเรียลไทม์',
      'MediQueue brings transparency and intelligence to the queue process. Patients can book appointments, track their queue position in real time, and receive proactive notifications about their turn — reducing unnecessary time spent waiting in the clinic. Clinic staff gain a centralized dashboard to monitor and manage queues across departments, track doctor availability, and handle walk-in patients alongside scheduled appointments. The concept centers on Transparent Waiting, Efficient Scheduling, and Streamlined Operations.'
    ],
    [
      'วิจัยประสบการณ์ทางอารมณ์ของผู้ป่วยขณะรอคิวและภาระงานของเจ้าหน้าที่ พบว่าความกังวลเกิดจากการไม่ทราบสถานะคิวและเวลารอ ส่วนเจ้าหน้าที่ต้องจัดการทั้งเคสนัดและ Walk-in พร้อมกัน จึงจัดทำ Persona และ Empathy Map ครบทั้ง 3 บทบาท',
      'Research explored the emotional and practical experience of patients waiting in hospital queues and the operational challenges faced by clinic administrative staff. Patients reported high anxiety from unpredictable wait times and a lack of information about their position in the queue. Staff described the difficulty of managing walk-in patients, appointment no-shows, and queue disruptions manually across multiple channels. User Personas were developed for patients, clinic staff, and doctors, each with distinct goals and frustrations. Empathy Maps revealed the emotional states and unmet needs that shaped the design priorities for MediQueue.'
    ],
    [
      'สรุปปัญหาหลักของแต่ละกลุ่ม: ผู้ป่วยต้องการเห็นลำดับคิวและเวลารอจริง เจ้าหน้าที่ต้องการเครื่องมือจัดการคิวแบบผสมผสาน และแพทย์ต้องการทราบความพร้อมคิวโดยไม่ถูกรบกวน จึงกำหนด Design Goal และ User Journey Map ตั้งแต่นัดหมายจนถึงเข้าตรวจ',
      'Key challenges were defined for each user group. Patients needed real-time visibility into their queue position and estimated wait times. Staff needed tools to manage mixed appointment and walk-in queues without manual tracking across disconnected systems. Doctors needed to stay informed about their queue without disrupting their consultation flow. Problem Statements and Design Goals were established to guide the solution toward reducing wait time uncertainty, improving operational efficiency, and enabling proactive communication between patients and clinic staff. Journey Maps captured the full patient experience from booking to consultation.'
    ],
    [
      'ออกแบบให้ทุกฝ่ายเข้าถึงสถานะคิวได้ทันทีโดยแบ่ง Sitemap เป็นแอปมือถือสำหรับผู้ป่วยและเว็บแดชบอร์ดสำหรับเจ้าหน้าที่ พร้อมระบบแจ้งเตือนคิวและจัดการคิวเลื่อนนัดอัตโนมัติ',
      "Ideation focused on how to make queue information immediately available to all stakeholders without requiring complex interactions. User Flows mapped the appointment booking journey for patients, the queue management workflow for staff, and the doctor's consultation readiness flow. A Sitemap organized the platform into a patient-facing mobile experience and a staff-facing web dashboard, ensuring that features were logically grouped by role and task rather than by system function. Key interactions such as queue notifications, appointment rescheduling, and doctor availability updates were designed to minimize manual intervention."
    ],
    [
      'พัฒนา Wireframe และ High-Fidelity Design สำหรับหน้าจอติดตามคิว การจองนัด และแดชบอร์ดจัดการคิวเจ้าหน้าที่ พร้อม Prototype ที่เชื่อมทั้งฝั่งผู้ป่วยและฝั่งเจ้าหน้าที่เพื่อทดสอบการใช้งานจริง',
      'Low-fidelity wireframes validated the layout and flow for the patient-facing queue tracker, appointment booking screens, and the staff queue management dashboard. High-fidelity designs introduced the visual design system, real-time status indicators, notification patterns, and queue number displays. An interactive prototype connected the patient booking flow, queue tracking view, and staff management dashboard to simulate a complete MediQueue experience for usability testing.'
    ],
    [
      'ทดสอบการใช้งานกับผู้ป่วยและเจ้าหน้าที่คลินิก ครอบคลุมการจองนัด การดูคิว และจัดการเหตุคิวล่าช้า เพื่อปรับจังหวะการแจ้งเตือนและการแสดงสถานะให้ชัดเจนที่สุด',
      'Usability testing was conducted with patients and clinic staff using the prototype. Patient testing focused on the appointment booking flow, queue tracking visibility, and notification clarity. Staff testing evaluated how quickly team members could manage a combined walk-in and appointment queue. Feedback from both groups informed refinements to the notification timing, queue status display, and the interface for handling queue disruptions or doctor delays.'
    ],
    [
      'สถานะคิวชัดเจน — ทั้งผู้ป่วยและเจ้าหน้าที่เข้าใจลำดับคิวและเวลาโดยประมาณได้ทันที',
      'Clear Queue Status — Patients and staff confirmed that queue position and estimated wait times were easy to understand.'
    ],
    [
      'ลดความกังวลของผู้ป่วย — การเห็นคิวแบบเรียลไทม์ช่วยลดความไม่แน่นอนระหว่างรอตรวจอย่างมาก',
      'Reduced Patient Anxiety — Real-time queue visibility significantly reduced patient uncertainty about waiting times.'
    ],
    [
      'เจ้าหน้าที่ทำงานเร็วขึ้น — จัดการคิวผ่านแดชบอร์ดกลางได้ไวกว่าการทำงานด้วยมือ',
      'Improved Staff Efficiency — Staff were able to manage queues faster using the centralized dashboard compared to manual methods.'
    ],
    [
      'แจ้งเตือนได้ตรงเวลา — การเตือนล่วงหน้าช่วยให้ผู้ป่วยกลับมาหน้าห้องตรวจทันเวลา ลดการพลาดคิว',
      'Effective Notifications — Proactive alerts helped patients return to the clinic at the right time, reducing no-shows.'
    ],
    [
      'Design System ของ MediQueue รองรับทั้ง Mobile App สำหรับผู้ป่วยและ Web Dashboard สำหรับเจ้าหน้าที่ ประกอบด้วย Token สี ตัวอักษร การ์ดสถานะคิว รูปแบบการแจ้งเตือน และคอมโพเนนต์แสดงข้อมูลแบบเรียลไทม์',
      'The MediQueue Design System supports both a patient-facing mobile interface and a staff-facing web dashboard. It includes color tokens, typography, spacing, queue status components, notification patterns, and interactive elements designed to communicate real-time information clearly across both platforms.'
    ],
    [
      'ทิศทางภาพของ MediQueue ให้ความรู้สึกสงบ ชัดเจน และอุ่นใจสำหรับผู้ป่วย ขณะที่ฝั่งเจ้าหน้าที่เน้นความคล่องตัวและข้อมูลที่อ่านสแกนได้รวดเร็ว',
      "MediQueue's visual direction is calm, clear, and reassuring. Since the platform is used by patients experiencing the stress of waiting, the design uses a clean layout, clear status indicators, and approachable visual language to reduce anxiety and build confidence in the process. The staff interface uses a more functional, data-dense layout optimized for operational clarity and speed."
    ],

    // ClaimGuard Case Study Copy
    [
      'ClaimGuard คือแพลตฟอร์มบริหารจัดการการเคลมสิทธิการรักษาพยาบาล ออกแบบมาเพื่อติดตามสถานะการเบิกจ่าย ตรวจสอบสิทธิ ตรวจจับข้อผิดพลาดเอกสาร และควบคุมรายรับคงค้างของโรงพยาบาลอย่างเป็นระบบ',
      'ClaimGuard is a healthcare claims management platform designed to monitor billing workflows, track claim statuses, verify eligibility, audit documentation errors, and manage outstanding revenue. It brings clarity and control to the complex world of healthcare billing operations.'
    ],
    [
      'ClaimGuard คือระบบ Revenue Cycle Management สำหรับฝ่ายการเงินและผู้บริหารโรงพยาบาล โดยรวมศูนย์การติดตามเคลม ตรวจสอบสิทธิ ตรวจเอกสาร และวิเคราะห์รายรับไว้ในหน้าจอเดียว เพื่อลดข้อผิดพลาดที่ทำให้เบิกจ่ายล่าช้า',
      'ClaimGuard is a healthcare revenue cycle management platform designed for billing specialists, financial managers, and hospital administrators. The system centralizes claim tracking, eligibility verification, documentation auditing, and revenue analytics into a unified interface. The project focuses on reducing billing errors that delay reimbursements and providing actionable financial insights that help revenue cycle teams prioritize and resolve claims more efficiently.'
    ],
    [
      'เริ่มต้นจากการวิจัยการทำงานของเจ้าหน้าที่เคลมและผู้จัดการฝ่ายการเงิน เพื่อหาสาเหตุของความล่าช้าจากระบบเดิมและการตรวจเอกสารด้วยมือ จากนั้นจึงออกแบบ User Flow, คิวจัดลำดับข้อผิดพลาด และแดชบอร์ดการเงินเพื่อนำไปทดสอบ',
      'The design process began with research into how billing specialists and financial managers currently track claims, identify errors, and manage outstanding revenue. Research revealed significant friction caused by fragmented legacy systems, manual line-item reviews, and the lack of prioritized error queues. These insights were translated into user flows, information architecture, and interface priorities before being developed into wireframes and high-fidelity prototypes tested with revenue cycle professionals.'
    ],
    [
      'ClaimGuard รวมศูนย์การทำงานด้านการเบิกจ่ายไว้ในแพลตฟอร์มเดียว พร้อมระบบแจ้งเตือนข้อผิดพลาดอัตโนมัติ ตรวจสิทธิผู้ป่วยแบบเรียลไทม์ และวิเคราะห์รายการเคลมมูลค่าสูงที่ต้องเร่งแก้ไข เพื่อเพิ่มอัตราการอนุมัติและลดรอบเวลาการเบิกจ่าย',
      'ClaimGuard consolidates the revenue cycle workflow into a single platform where billing teams can track claim status across all stages, receive automated alerts for documentation errors, verify patient eligibility in real time, and access financial analytics that prioritize high-value outstanding claims. The core concept focuses on Centralized Claim Tracking, Automated Error Detection, Priority-Based Workflows, and Actionable Revenue Insights to improve reimbursement rates and reduce billing cycle time.'
    ],
    [
      'สัมภาษณ์เจ้าหน้าที่เคลมและผู้บริหารการเงิน พบว่าทีมต้องเสียเวลาติดตามเคลมข้ามหลายระบบและตรวจข้อผิดพลาดโดยไม่มีการจัดลำดับความสำคัญ จึงสร้าง User Persona และ Empathy Map เพื่อออกแบบระบบที่ช่วยลดแรงกดดันด้านเวลาเบิกจ่าย',
      'Research explored how billing specialists, financial managers, and hospital administrators manage the revenue cycle and where the process breaks down. Interviews revealed that billing teams spend significant time manually tracking claims across legacy systems and identifying documentation errors without clear prioritization. Financial managers described difficulty in getting a real-time view of outstanding revenue and the status of denied claims. User Personas were developed for billing specialists, revenue cycle managers, and hospital CFOs. Empathy Maps captured the frustration of managing high claim volumes with limited visibility and the pressure of meeting reimbursement timelines.'
    ],
    [
      'นิยาม 3 ปัญหาหลัก: ข้อมูลเคลมกระจัดกระจาย ข้อผิดพลาดเอกสารที่ทำให้ถูกตีกลับโดยไม่มีคิวจัดลำดับ และรายงานการเงินที่ไม่ชี้จุดแก้ไขเร่งด่วน จึงสร้าง Problem Statement และ User Journey Map ตลอดรอบการเบิกจ่าย',
      'Three primary problem areas were identified: claim data scattered across legacy systems requiring manual review, billing errors delaying reimbursements without clear prioritization, and financial reports showing raw data without actionable insights for quick resolution. Problem Statements and Design Goals were established to guide the solution toward a platform that surfaces the right claim at the right time, automates error flagging, and presents financial data in a format that supports fast decision-making. User Journey Maps traced the claim lifecycle from submission to reimbursement for each billing role.'
    ],
    [
      'จัดโครงสร้างแพลตฟอร์มตามขั้นตอนหลักของวงจรรายรับ ตั้งแต่การส่งเคลม ตรวจสิทธิ ติดตามสถานะ แก้ไขข้อผิดพลาด ไปจนถึงรายงาน เพื่อลดงานซ้ำซ้อนและให้แต่ละบทบาทเข้าถึงเครื่องมือที่จำเป็นได้ทันที',
      'Ideation focused on how to organize the revenue cycle workflow in a way that reduces manual effort and surfaces the most important claims at each stage. User Flows mapped the billing specialist\'s claim review workflow, the error resolution process, and the financial manager\'s reporting and analytics interaction. A Sitemap structured the platform around the core revenue cycle stages — submission, verification, tracking, error resolution, and reporting — ensuring that each team member could access the tools most relevant to their responsibilities without navigating through unrelated features.'
    ],
    [
      'สร้าง Wireframe และ High-Fidelity Design สำหรับแดชบอร์ดติดตามเคลม คิวแจ้งเตือนข้อผิดพลาด หน้าตรวจสิทธิ และรายงานรายรับ พร้อม Prototype จำลองการทำงานตั้งแต่รับเรื่องจนถึงส่งเคลมซ้ำ',
      'Wireframes established the layout of the claim tracking dashboard, error alert queue, eligibility verification screen, and revenue analytics view. High-fidelity designs applied a clean, professional visual system with clear status indicators, priority tags, and data visualizations designed to support fast scanning and decision-making in a high-volume billing environment. An interactive prototype simulated a complete billing specialist workflow from claim receipt to error resolution and resubmission.'
    ],
    [
      'ทดสอบกับเจ้าหน้าที่เคลมและผู้จัดการฝ่ายการเงินในสถานการณ์จำลอง วัดความเร็วในการหาบิลที่ถูกปฏิเสธมูลค่าสูงและความเข้าใจคำแนะนำแก้ไข เพื่อปรับปรุงระบบจัดลำดับและหน้ารายงานการเงิน',
      'Usability testing was conducted with billing specialists and financial managers using simulated claim management scenarios. Testing evaluated how quickly users could locate high-priority denied claims, understand error details, and complete a resubmission workflow. Financial manager testing focused on the revenue analytics dashboard clarity and the usefulness of claim status summaries. Feedback was used to refine the claim priority system, error detail presentation, and the financial reporting interface.'
    ],
    [
      'จัดลำดับเคลมสำคัญได้เร็วขึ้น — ทีมเคลมระบุรายการถูกปฏิเสธมูลค่าสูงได้ทันทีผ่านคิวข้อผิดพลาด',
      'Faster Claim Prioritization — Billing specialists could identify and prioritize high-value denied claims more quickly using the error queue.'
    ],
    [
      'รายละเอียดข้อผิดพลาดชัดเจน — การ์ดแสดงสาเหตุพร้อมแนวทางแก้ไขช่วยลดเวลาการตรวจสอบบิล',
      'Clearer Error Details — Structured error cards with resolution guidance reduced the time needed to understand and fix billing issues.'
    ],
    [
      'ขั้นตอนการทำงานลื่นไหลขึ้น — ลดจำนวนขั้นตอนการจัดการเคลมเทียบกับระบบเดิม',
      'Streamlined Workflow — The end-to-end billing workflow required fewer steps to complete compared to existing legacy processes.'
    ],
    [
      'มองเห็นภาพรวมรายรับดีขึ้น — ผู้บริหารการเงินได้ข้อมูลเชิงลึกที่นำไปตัดสินใจต่อได้ทันที',
      'Improved Revenue Visibility — Financial managers confirmed that the analytics dashboard provided clearer actionable insights than previous reporting tools.'
    ],
    [
      'Design System ของ ClaimGuard รองรับหน้าจอข้อมูลทางการเงินที่มีความหนาแน่นสูง กำหนด Token สีสถานะเคลม ป้ายความสำคัญ ตารางข้อมูล กราฟการเงิน และแบบฟอร์มที่เหมาะกับการตรวจบิลปริมาณมาก',
      'The ClaimGuard Design System supports a data-dense billing environment with clean, professional components. It includes claim status color tokens, priority indicators, data table patterns, financial chart guidelines, and form components optimized for high-volume data review and processing workflows.'
    ],
    [
      'ทิศทางภาพของ ClaimGuard เน้นความเป็นมืออาชีพ มีโครงสร้างชัดเจน และแม่นยำ ใช้โทนกลางคู่กับสีสถานะที่มีความหมายชัดเจนเพื่อสื่อถึงความน่าเชื่อถือในงานบัญชีและเคลมโรงพยาบาล',
      "ClaimGuard's visual direction is professional, structured, and precise. The interface uses a clean layout with clear data hierarchy, neutral tones accented by purposeful status colors, and a typography system that supports scanning large volumes of financial data efficiently. The design communicates reliability and accuracy — values essential in a healthcare billing environment."
    ],

    // ClinicSmart Case Study Copy
    [
      'ClinicSmart คือแพลตฟอร์มบริหารจัดการคลินิกเฉพาะทาง (เช่น จักษุ ทันตกรรม ฯลฯ) ที่จัดโครงสร้างแบบฟอร์มตรวจและเวชระเบียนให้ตรงตามลำดับการตรวจจริงของแต่ละสาขา แทนที่เทมเพลต EMR ทั่วไป',
      'ClinicSmart is a tailored management platform designed for specialized medical clinics such as Ophthalmology and Dentistry, structuring workflows and clinical charting around specific clinical requirements. It replaces generic EMR templates with specialty-specific documentation flows.'
    ],
    [
      'ClinicSmart ออกแบบมาเพื่อลดความฝืดเคืองของแพทย์เฉพาะทางเมื่อต้องใช้ระบบ EMR ทั่วไปที่ไม่ตรงกับขั้นตอนการตรวจจริง รองรับทั้งจักษุวิทยา ทันตกรรม และคลินิกเฉพาะทางอื่นๆ',
      "ClinicSmart is a specialty clinic management system designed to replace generic EMR templates with structured, specialty-specific clinical workflows. The platform supports Ophthalmology, Dentistry, and other specialized practices by providing consultation forms, diagnostic charting, and patient management tools tailored to each specialty's clinical requirements. The project focuses on reducing the friction specialists face when using general-purpose systems that do not match their actual clinical workflow."
    ],
    [
      'เริ่มจากการสังเกตการณ์การตรวจของแพทย์เฉพาะทางและวิเคราะห์ความไม่สอดคล้องของระบบ EMR เดิม จากนั้นออกแบบโครงสร้างแบบฟอร์มและขั้นตอนเฉพาะทาง พร้อมทดสอบร่วมกับจักษุแพทย์และทันตแพทย์',
      'The design process began with research into how specialist doctors document consultations and how generic EMR systems fail to support specialty-specific diagnostic routines. Clinicians described navigating multiple screens to complete clinical notes that do not align with the natural order of a specialty consultation. These insights shaped the information architecture, specialty-specific form design, and clinical workflow structure before being tested through wireframes and high-fidelity prototypes with specialist physicians.'
    ],
    [
      'ClinicSmart จัดเรียงหน้าจอบันทึกข้อมูลตามลำดับการตรวจจริงของแต่ละสาขา เช่น ช่องวัดสายตาและตรวจตาสำหรับจักษุวิทยา หรือแผนผังฟันและแผนการรักษาสำหรับทันตกรรม ภายใต้แนวคิด Specialty-First Design',
      "ClinicSmart organizes clinical documentation around the natural flow of each specialty's consultation process. For Ophthalmology, this means structured visual acuity recording, anterior and posterior segment examination fields, and prescription management. For Dentistry, it means dental charting integrated with treatment planning and procedure recording. The core concept is Specialty-First Design — building the interface around the clinical workflow rather than forcing clinicians to adapt to a generic system structure."
    ],
    [
      'สังเกตการณ์การตรวจจริงและสัมภาษณ์จักษุแพทย์กับทันตแพทย์ พบว่าต้องเสียเวลาปรับตัวกับแบบฟอร์มที่ไม่ตรงกับบริบทเฉพาะทาง จึงสร้าง Persona และ Empathy Map เพื่อลดภาระทางความคิดระหว่างตรวจ',
      'Research involved observing specialty consultations and interviewing clinicians about their documentation experience with existing EMR systems. Ophthalmologists described the frustration of entering visual acuity findings and lens prescriptions into fields designed for general medical records. Dentists highlighted the disconnect between dental charting conventions and the linear form structures in standard clinic software. User Personas represented specialist physicians and clinic administrators across different practice types. Empathy Maps captured the cognitive effort required to adapt to non-specialist systems and the impact on consultation efficiency.'
    ],
    [
      'นิยาม 3 ปัญหาหลัก: การขาดเครื่องมือบันทึกเฉพาะทาง การต้องสลับหลายหน้าจอ และลำดับขั้นการบันทึกที่สลับกับขั้นตอนตรวจจริง จึงกำหนด Design Goal เพื่อสร้างการบันทึกที่ไหลลื่นตามการตรวจจริง',
      'Key challenges were identified around three areas: specialty clinics lacking clinical documentation tools aligned with their actual workflow, doctors navigating multiple screens to complete specialty-specific clinical notes, and diagnostic steps being displayed out of sync with real-world consultation sequences. Problem Statements were developed for each specialty context, and Design Goals focused on creating a documentation experience that mirrors the natural progression of a specialty consultation. User Journey Maps traced the full patient encounter from check-in through specialist examination to prescription and follow-up planning.'
    ],
    [
      'ออกแบบโครงสร้างแบบฟอร์มที่ปรับเปลี่ยนตามขั้นตอนของแต่ละคลินิกเฉพาะทางได้โดยไม่ซับซ้อนในการดูแลระบบ พร้อมเชื่อมเข้ากับระบบนัดหมายและบริหารคลินิกมาตรฐาน',
      'Ideation explored how to design consultation forms that adapt to the specific sequence of clinical steps for each specialty without creating a rigid, overly specialized system that is difficult to maintain. User Flows mapped the complete consultation workflow for Ophthalmology and Dental consultations, identifying where specialty-specific components needed to be integrated into the standard clinic management flow. A Sitemap organized the platform to support multiple specialty configurations while maintaining a consistent navigation structure across all practice types.'
    ],
    [
      'พัฒนา Wireframe และ High-Fidelity Design ที่รวมเครื่องมือวาด/บันทึกเฉพาะทางเข้ากับการนัดหมายและสั่งยาอย่างเป็นธรรมชาติ พร้อม Prototype ทดสอบเคสจักษุและทันตกรรม',
      'Wireframes established the specialty-specific consultation form layouts, the patient management screen, appointment scheduling interface, and the prescription and treatment planning views. High-fidelity designs applied a clean, professional aesthetic appropriate for medical settings, with specialty-specific charting components integrated naturally into the consultation flow. Interactive prototypes simulated complete Ophthalmology and Dental consultation sessions for usability testing with specialist physicians.'
    ],
    [
      'ทดสอบร่วมกับจักษุแพทย์และทันตแพทย์เพื่อดูความสอดคล้องของแบบฟอร์มกับลำดับการตรวจจริงและปรับตำแหน่งเครื่องมือบันทึกเฉพาะทางให้เข้าถึงได้สะดวกที่สุด',
      "Usability testing was conducted with Ophthalmologists and Dental specialists using specialty-specific consultation scenarios. Testing evaluated how naturally the consultation form matched the clinician's real-world documentation sequence and whether specialty components were positioned logically within the workflow. Feedback identified areas where field ordering, terminology, and specialty charting elements needed refinement to better align with actual clinical practice patterns."
    ],
    [
      'ขั้นตอนสอดคล้องกับการตรวจจริง — แพทย์ยืนยันว่าแบบฟอร์มตรงกับลำดับการทำงานจริงมากกว่าระบบ EMR ทั่วไป',
      'Natural Clinical Flow — Specialists confirmed that the consultation form matched their real-world documentation sequence more closely than standard EMR systems.'
    ],
    [
      'ลดการสลับหน้าจอ — แพทย์บันทึกข้อมูลเฉพาะทางเสร็จได้โดยเปลี่ยนหน้าน้อยลง',
      'Reduced Screen Navigation — Doctors completed specialty consultation documentation with fewer screen transitions.'
    ],
    [
      'สั่งยา/ออกใบสั่งตัดแว่นเร็วขึ้น — เครื่องมือเฉพาะทางช่วยลดเวลาในห้องตรวจ',
      'Faster Prescription Creation — Specialty-specific prescription tools reduced the time needed to complete prescriptions during consultations.'
    ],
    [
      'แพทย์พร้อมใช้งานจริง — แพทย์เฉพาะทางพึงพอใจและต้องการเปลี่ยนมาใช้ ClinicSmart แทนระบบเดิม',
      'Positive Adoption Intent — Clinicians expressed strong preference for ClinicSmart over their current generic EMR systems.'
    ],
    [
      'Design System ของ ClinicSmart รองรับการปรับแต่งตามสาขาเฉพาะทางภายใต้ฐานภาพที่สม่ำเสมอ ทั้งคอมโพเนนต์บันทึกเฉพาะทาง รูปแบบฟอร์ม ตัวบอกสถานะ และตัวอักษรที่อ่านง่าย',
      'The ClinicSmart Design System supports specialty-configurable clinical interfaces with a consistent visual foundation. It includes specialty charting component guidelines, form layout patterns, clinical status indicators, and typography optimized for dense medical documentation while maintaining readability during consultations.'
    ],
    [
      'ทิศทางภาพของ ClinicSmart เน้นความสะอาดตา แม่นยำ และเหมาะกับคลินิกเฉพาะทาง ใช้โทนสว่างและองค์ประกอบภาพที่ไม่รบกวนสมาธิระหว่างการตรวจรักษา',
      "ClinicSmart's visual direction is clean, precise, and specialty-aware. The interface uses a light, professional aesthetic with clear clinical form structure and neutral tones that support focused documentation during consultations. Specialty-specific visual elements reinforce the tailored nature of the platform without creating visual complexity that distracts from the clinical workflow."
    ],

    // HerbaMed (Chinese Med) Case Study Copy
    [
      'HerbaMed คือแพลตฟอร์มบริหารจัดการคลินิกแพทย์แผนจีน (TCM) ที่รองรับการนัดหมาย ลงทะเบียนผู้ป่วย บันทึกการตรวจเฉพาะทาง (ดูลิ้น แมะชีพจร แยกกลุ่มอาการ) จัดเทียบยาสมุนไพร และติดตามสต็อกคงคลัง',
      'HerbaMed is a specialized management platform for Traditional Chinese Medicine (TCM) clinics. It supports appointments, patient registration, TCM-specific diagnostic records (tongue, pulse, pattern differentiation), herbal prescription management, and inventory tracking — bringing ancient healing practices into a modern, efficient digital system.'
    ],
    [
      'HerbaMed พัฒนาขึ้นเพื่อแก้ปัญหาการขาดเครื่องมือดิจิทัลที่รองรับขั้นตอนการตรวจแบบแพทย์แผนจีน ตั้งแต่การซักประวัติ ตรวจลิ้น-ชีพจร จัดเทียบยาสมุนไพร ไปจนถึงระบบคลังยาสมุนไพรในแพลตฟอร์มเดียว',
      'HerbaMed is a clinic management system designed specifically for Traditional Chinese Medicine (TCM) practices. The project addresses the lack of digital tools tailored to TCM workflows, where standard clinic software fails to capture unique diagnostic modalities such as tongue analysis, pulse diagnosis, and herbal prescription management. Through user-centered design, HerbaMed aims to digitize the entire patient journey — from registration and consultation to prescription and inventory — within a unified, intuitive platform built for TCM practitioners.'
    ],
    [
      'เริ่มต้นจากการศึกษาวิธีที่แพทย์แผนจีนบันทึกผลตรวจและจัดการสูตรยาสมุนไพรหลายชนิดในแต่ละวัน เพื่อนำไปออกแบบโครงสร้างข้อมูลและเครื่องมือเทียบยาที่สอดคล้องกับการทำงานจริง',
      'The design process began with research into how TCM practitioners manage patient records, diagnoses, and herbal prescriptions in their daily clinical workflow. Interviews revealed key pain points around the complexity of documenting TCM-specific diagnoses and tracking multi-ingredient herbal formulas. These insights shaped the information architecture, user flows, and interface structure before being translated into wireframes and high-fidelity prototypes. Iterative testing ensured the solution aligned with real TCM clinical workflows.'
    ],
    [
      'HerbaMed รวมทุกขั้นตอนของคลินิกแพทย์แผนจีนไว้ในที่เดียว แพทย์สามารถบันทึกผลตรวจลิ้นและชีพจร แยกกลุ่มอาการ และสั่งสูตรยาสมุนไพรพร้อมเช็กสต็อกยาคงคลังได้แบบเรียลไทม์',
      'HerbaMed brings all clinic operations into a single platform tailored for TCM. Practitioners can document tongue and pulse findings, apply pattern differentiation, and generate herbal prescriptions within a guided interface that mirrors the natural TCM consultation flow. Integrated inventory tracking ensures herb availability is always visible, reducing operational disruptions. The core concept is to make TCM-specific clinical documentation as simple and efficient as possible.'
    ],
    [
      'สัมภาษณ์แพทย์แผนจีนพบว่าต้องกลับไปจดลงกระดาษเพราะซอฟต์แวร์ทั่วไปไม่มีช่องเฉพาะสำหรับดูลิ้น ชีพจร และสูตรสมุนไพร จึงสร้าง Persona และ Empathy Map เพื่อออกแบบระบบที่ตอบโจทย์จริง',
      'Research focused on understanding how TCM practitioners conduct consultations, document diagnostic findings, and manage herbal prescriptions. Interviews revealed significant frustrations with generic clinic software that lacks fields for TCM-specific data. Practitioners often resorted to paper records or unstructured digital notes to capture tongue appearance, pulse quality, and pattern differentiation. User Personas were developed to represent TCM doctors and clinic administrators, capturing their goals, workflows, and primary pain points. Empathy Maps helped uncover the emotional and functional challenges practitioners face during consultations.'
    ],
    [
      'สรุป 3 ปัญหาหลัก: การบันทึกผลตรวจเฉพาะทาง TCM, ความซับซ้อนของสูตรยาสมุนไพรหลายตัวยา และการติดตามผลการรักษาต่อเนื่องหลายครั้ง จึงกำหนด Design Goal และ User Journey Map ตั้งแต่นัดหมายจนรับยา',
      'From the research, three core problem areas were identified: the inability to document TCM-specific diagnostic data in existing systems, the complexity of managing multi-ingredient herbal prescriptions, and the challenge of tracking long-term treatment progress across multiple visits. Problem Statements were defined for each challenge, and Design Goals were established to guide the solution toward an interface that supports the natural TCM consultation flow. User Journey Maps captured the end-to-end patient experience from booking to prescription fulfillment.'
    ],
    [
      'ออกแบบโครงสร้างข้อมูล TCM โดยจัดกลุ่มฟีเจอร์ตามลำดับการตรวจรักษาจริง ตั้งแต่ดูประวัติผู้ป่วย บันทึกผลตรวจ จัดเทียบสูตรยา และเช็กคลังสมุนไพร เพื่อลดความซับซ้อนของแบบฟอร์ม',
      "The ideation phase explored how to structure TCM-specific data within a clinic management system without overwhelming practitioners with complex forms. User Flows mapped the key interactions for TCM doctors and clinic staff, covering patient registration, consultation documentation, herbal prescription creation, and inventory management. A Sitemap organized the platform's features around the clinical workflow rather than administrative categories, ensuring that the most frequently used functions were easily accessible during consultations."
    ],
    [
      'พัฒนา Wireframe และ High-Fidelity Design ด้วยโทนสีเอิร์ธโทนอบอุ่นที่สะท้อนอัตลักษณ์แพทย์แผนจีนควบคู่ความสะอาดตาทางการแพทย์ พร้อม Prototype จำลองการตรวจและจ่ายยา',
      'Low-fidelity wireframes were first developed to validate the layout structure and navigation flow for key screens including the patient profile, TCM consultation form, herbal prescription builder, and inventory dashboard. High-fidelity designs then refined the visual language, incorporating a warm, earthy color palette to reflect the TCM identity while maintaining clinical professionalism. An interactive prototype was built to simulate the complete patient consultation workflow for user testing and stakeholder review.'
    ],
    [
      'ทดสอบกับแพทย์แผนจีนตั้งแต่เปิดประวัติผู้ป่วยจนถึงจัดสูตรยาสมุนไพร เพื่อปรับปรุงการกรอกฟอร์มและคำศัพท์เฉพาะทางให้เข้าใจง่ายและรวดเร็ว',
      'Usability testing was conducted with TCM practitioners to evaluate how well the interface supported real consultation workflows. Participants were asked to complete a full patient consultation scenario — from accessing the patient profile to generating an herbal prescription. Testing focused on identifying usability issues in the TCM diagnostic documentation flow and the prescription builder. Feedback was used to simplify complex form interactions and improve the clarity of TCM-specific terminology within the interface.'
    ],
    [
      'ขั้นตอนตรวจลื่นไหลขึ้น — แพทย์ยืนยันว่าหน้าจอบันทึกผลสอดคล้องกับการวินิจฉัยแบบแพทย์แผนจีน',
      'Improved Clinical Flow — Users confirmed that the consultation interface matched their natural TCM diagnostic process.'
    ],
    [
      'บันทึกข้อมูลเร็วขึ้น — ลดเวลาการกรอกประวัติและผลตรวจเทียบกับวิธีเดิมอย่างชัดเจน',
      'Faster TCM Documentation — Practitioners completed consultation records significantly faster compared to their existing methods.'
    ],
    [
      'ลดความผิดพลาดในการจัดยา — เครื่องมือสร้างสูตรสมุนไพรช่วยลดการกรอกตัวยาผิดพลาด',
      'Reduced Prescription Errors — The guided herbal prescription builder reduced ingredient entry mistakes during testing.'
    ],
    [
      'เห็นสต็อกสมุนไพรทันที — เจ้าหน้าที่และแพทย์เห็นปริมาณยาคงเหลือขณะสั่งจ่ายยา',
      'Positive Inventory Visibility — Clinic staff appreciated having real-time herb stock levels visible during prescription creation.'
    ],
    [
      'Design System ของ HerbaMed ใช้โทนสีอบอุ่นสไตล์สมุนไพรธรรมชาติ สร้างความสงบและน่าเชื่อถือ พร้อม Token สี ตัวอักษร คอมโพเนนต์ และไอคอนที่สม่ำเสมอ',
      'The HerbaMed Design System uses a warm, earthy palette inspired by traditional herbal medicine to create a calm, trustworthy interface. It includes color tokens, typography, spacing, reusable components, and icon guidelines that maintain consistency across all clinic management workflows.'
    ],
    [
      'ทิศทางภาพของ HerbaMed ผสานความอบอุ่นของภูมิปัญญาแพทย์แผนจีนเข้ากับความชัดเจนของเครื่องมือทางคลินิกสมัยใหม่',
      "HerbaMed's visual direction draws from the warmth and tradition of Chinese medicine, using earthy tones, natural textures, and clean layouts to balance the heritage of TCM with the clarity required in a clinical tool. The interface feels grounded, professional, and approachable — giving practitioners confidence while working through complex clinical documentation."
    ],

    // HospiCore (HIS) Case Study Copy
    [
      'HospiCore คือแพลตฟอร์มระดับองค์กรสำหรับบริหารจัดการโรงพยาบาลทั้งระบบ ครอบคลุมเวชระเบียน OPD, IPD, พยาบาล, เภสัชกรรม, ห้องปฏิบัติการ (Lab), ส่งต่อผู้ป่วย, การเงิน และแดชบอร์ดผู้บริหารภายใต้หน้าตาเดียวที่ใช้งานง่าย',
      'HospiCore is a comprehensive, multi-module enterprise platform designed to support core hospital operations including Patient Registration, OPD, IPD, Nursing, Pharmacy, Laboratory, Referrals, Billing, and Executive Dashboards — unifying the entire hospital information system under a consistent and intuitive interface.'
    ],
    [
      'HospiCore พัฒนาขึ้นเพื่อแก้ปัญหาหน้าตาและรูปแบบ UX ที่กระจัดกระจายระหว่างโมดูลในระบบโรงพยาบาลขนาดใหญ่ ลดความผิดพลาดทางคลินิกด้วยระบบที่สม่ำเสมอและแยกสิทธิ์ตามบทบาท',
      'HospiCore is an enterprise hospital information system designed to unify all core hospital operations under a single, consistent platform. The system covers the full patient lifecycle from registration through outpatient and inpatient care, nursing, pharmacy, laboratory, billing, and executive reporting. The project addresses the fragmented UX patterns and inconsistent UI across existing multi-module hospital systems, aiming to reduce clinical errors and operational inefficiency through a unified, role-based interface.'
    ],
    [
      'เริ่มต้นจากการวิจัยข้ามแผนกในโรงพยาบาลเพื่อเข้าใจจุดติดขัดในการเชื่อมโยงข้อมูลและรูปแบบการใช้งานที่แตกต่างกัน แล้วสร้าง Design System กลางและต้นแบบเพื่อทดสอบกับทีมสหวิชาชีพ',
      'The design process began with research across multiple hospital departments to understand how different roles interact with the hospital information system throughout the patient journey. Research revealed significant UX inconsistencies between modules and the cognitive load placed on users who must operate across different parts of the system simultaneously. These insights shaped a unified design system and role-based interface architecture that was developed through wireframes and high-fidelity prototypes tested with clinical staff across departments.'
    ],
    [
      'HospiCore แก้โจทย์ระบบ HIS ขนาดใหญ่ด้วยการสร้าง Design System กลางที่ให้ทุกแผนกใช้โครงสร้างนำทางและคอมโพเนนต์ร่วมกัน ขณะที่หน้าจอภายในยังคงปรับให้ตรงกับงานเฉพาะของแต่ละแผนกอย่างต่อเนื่อง',
      "HospiCore addresses the enterprise HIS challenge by establishing a unified design system and consistent interaction patterns across all modules. Each department's interface is tailored to its specific workflow while sharing the same navigation structure, component library, and data presentation conventions. The concept centers on Unified Experience, Role-Based Access, Cross-Module Data Continuity, and Scalable Architecture to support growing hospital operations without fragmenting the user experience."
    ],
    [
      'สัมภาษณ์บุคลากรในแผนกเวชระเบียน OPD IPD พยาบาล เภสัชกรรม และ Lab พบปัญหาการต้องเรียนรู้รูปแบบ UI ใหม่ทุกครั้งที่สลับโมดูล จึงจัดทำ Persona และ Empathy Map ของแต่ละบทบาท',
      'Research involved engaging with staff across Registration, OPD, IPD, Nursing, Pharmacy, and Laboratory departments to understand how each role uses the hospital system and where friction occurs. Users across all departments described navigating between system modules with different UI conventions, learning multiple interaction patterns for similar tasks, and dealing with data that did not transfer seamlessly between departments. User Personas were developed for key clinical and administrative roles. Empathy Maps captured the frustration of working within a fragmented enterprise system under time constraints and the impact on care quality and operational efficiency.'
    ],
    [
      'กำหนด 3 ความท้าทายหลัก: โมดูลที่แยกส่วนไม่สอดคล้องกัน ข้อมูลปริมาณมหาศาลภายใต้เวลาจำกัด และลำดับชั้นข้อมูลที่ไม่ชัดจนเสี่ยงต่อความผิดพลาดทางคลินิก',
      "Three primary challenges were defined: enterprise hospital systems with fragmented modules and inconsistent UI patterns, complex clinical workflows requiring management of massive datasets under strict time constraints, and poor data hierarchy with unclear system feedback increasing clinical error risk. Problem Statements and Design Goals were established to guide the solution toward a unified interface that maintains consistency across all modules while supporting each department's specific workflow. User Journey Maps traced patient pathways across multiple departments to identify data continuity requirements and inter-departmental workflow dependencies."
    ],
    [
      'ออกแบบสถาปัตยกรรมแพลตฟอร์มกลางที่รองรับความต้องการของแต่ละแผนกโดยไม่ซับซ้อน จัดเรียง Sitemap ตามเส้นทางผู้ป่วยตั้งแต่ลงทะเบียนจนถึงจำหน่ายและออกรายงาน',
      "Ideation focused on how to create a unified platform architecture that supports the diverse needs of multiple hospital departments without creating a complex, difficult-to-navigate system. User Flows were developed for the core workflows of each department, identifying shared interaction patterns that could be standardized across the platform. A comprehensive Sitemap organized HospiCore's modules around the patient lifecycle, ensuring that information flowed naturally between departments as patients progressed through different stages of care. The design system architecture was established to ensure visual and functional consistency across all modules."
    ],
    [
      'พัฒนา Wireframe และ High-Fidelity Design ครอบคลุมทุกโมดูลหลักภายใต้ Design System เดียวกัน พร้อม Prototype ทดสอบการทำงานข้ามแผนกของทีมโรงพยาบาล',
      'Wireframes were developed for key screens across Registration, OPD, IPD Nursing, Pharmacy, Laboratory, and Billing modules to validate layout consistency and cross-module navigation. High-fidelity designs applied the HospiCore design system across all modules, demonstrating how shared components, navigation patterns, and data presentation conventions create a unified experience across a complex enterprise system. Interactive prototypes simulated cross-departmental patient workflows for usability testing with multi-role hospital teams.'
    ],
    [
      'ทดสอบกับบุคลากรทั้งฝ่ายคลินิกและธุรการข้ามแผนก เพื่อวัดความเร็วในการเรียนรู้โมดูลใหม่และความต่อเนื่องในการส่งต่อข้อมูลระหว่างแผนก',
      "Usability testing was conducted across multiple department-specific scenarios with clinical and administrative staff from Registration, Nursing, Pharmacy, and Billing. Testing evaluated how effectively the unified interface reduced the learning curve for new modules, how well data transferred between departments, and whether the role-based interface surfaced the right information for each user's responsibilities. Feedback drove refinements to navigation clarity, data hierarchy, and cross-module information continuity."
    ],
    [
      'ประสบการณ์ข้ามโมดูลสม่ำเสมอ — ผู้ใช้สับสนน้อยลงมากเมื่อย้ายการทำงานระหว่างแผนกต่างๆ',
      'Consistent Cross-Module Experience — Users reported significantly less confusion when moving between different functional modules of HospiCore.'
    ],
    [
      'ส่งต่อข้อมูลต่อเนื่อง — ข้อมูลผู้ป่วยเชื่อมถึงกันระหว่างแผนก ลดการกรอกข้อมูลซ้ำซ้อน',
      'Improved Data Continuity — Patient information transferred seamlessly between department modules, reducing duplicate data entry.'
    ],
    [
      'ค้นหาข้อมูลผู้ป่วยง่ายขึ้น — มุมมองสรุปผู้ป่วยส่วนกลางช่วยให้เจอข้อมูลสำคัญได้ไวขึ้น',
      'Improved Information Discoverability — Users were able to locate key patient information more easily through a centralized patient overview.'
    ],
    [
      'ลดเวลาเรียนรู้ระบบ — รูปแบบการนำทางและคอมโพเนนต์ที่เหมือนกันช่วยให้ใช้งานโมดูลใหม่ได้เร็วขึ้น',
      'Reduced Module Learning Curve — Consistent navigation and component patterns allowed staff to use new modules faster than with the previous system.'
    ],
    [
      'Design System ของ HospiCore เป็นไลบรารีระดับองค์กรที่กำหนดมาตรฐาน UI Pattern ตามบทบาทและแนวทางการแสดงผลข้อมูลของแต่ละแผนกเพื่อให้ขยายระบบต่อได้โดยไม่แตกแยก',
      'The HospiCore Design System is an enterprise-scale library that establishes visual and functional consistency across all hospital modules. It includes a comprehensive component library, role-based UI patterns, department-specific data display guidelines, and a scalable design token system that allows the platform to grow without fragmenting the user experience.'
    ],
    [
      'ทิศทางภาพของ HospiCore มีความน่าเชื่อถือ เป็นระเบียบ และชัดเจน เหมาะสำหรับการทำงานทางคลินิกและงานบริหารที่ต้องใช้สมาธิต่อเนื่องเป็นเวลานาน',
      "HospiCore's visual direction is authoritative, structured, and reliable. As an enterprise system used across an entire hospital organization, the interface must communicate professionalism and clarity at every level. The design uses a structured layout with clear data hierarchy, consistent component patterns, and a neutral palette that supports long periods of focused clinical and administrative work."
    ],

    // SafeWave Case Study Copy
    [
      'SafeWave คือแพลตฟอร์มเฝ้าระวังและแจ้งเตือนภัยพิบัติล่วงหน้าแบบเรียลไทม์ รวมข้อมูลจากหลายแหล่ง ประเมินความเสี่ยงด้วย AI และส่งการแจ้งเตือนตามพิกัดภูมิศาสตร์เพื่อให้ประชาชนและหน่วยงานรับมือภัยได้ทันท่วงที',
      'SafeWave is a real-time disaster monitoring and early warning platform. It aggregates multi-source data, assesses threats via AI, and delivers geo-targeted emergency alerts to help citizens and authorities prepare and respond effectively to natural and man-made disasters.'
    ],
    [
      'SafeWave ออกแบบมาเพื่อกรองข้อมูลภัยพิบัติด้วย AI และส่งการแจ้งเตือนที่แม่นยำตามตำแหน่งจริง ช่วยลดปัญหาการแจ้งเตือนเหวี่ยงแหและเสริมความพร้อมในการรับมือก่อนภัยลุกลาม',
      'SafeWave is a disaster monitoring and early warning platform designed to aggregate real-time data from multiple sources and deliver targeted alerts to citizens and emergency authorities. The platform uses AI-driven threat assessment to filter and prioritize genuine hazards, reducing the problem of alert fatigue from generic mass notifications. The project focuses on providing accurate, location-specific warnings that enable effective preparation and response before disasters escalate.'
    ],
    [
      'เริ่มต้นจากการศึกษาวิธีที่ประชาชนและหน่วยงานรับข่าวสารภัยพิบัติและอุปสรรคที่ทำให้ตอบสนองช้า ก่อนออกแบบระบบคัดกรองการแจ้งเตือน แผนที่ความเสี่ยง และแดชบอร์ดเฝ้าระวัง',
      "The design process began with research into how citizens and authorities currently receive disaster information and what prevents effective early response. Research revealed that information overload, unverified sources, and generic alerts were the primary barriers to public preparedness. These insights informed the platform's information architecture, alert delivery logic, and monitoring dashboard design. Wireframes and prototypes were tested with both public users and emergency management professionals to validate clarity and usability."
    ],
    [
      'SafeWave รวมข้อมูลจากแหล่งที่เชื่อถือได้ ใช้ AI ประเมินระดับภัยและส่งแจ้งเตือนเฉพาะพื้นที่เสี่ยง ลดความล้าจากการแจ้งเตือนที่ไม่เกี่ยวข้อง พร้อมแดชบอร์ดแผนที่แบบเรียลไทม์สำหรับเจ้าหน้าที่',
      'SafeWave centralizes disaster monitoring data from verified sources and uses AI to assess threat levels before delivering geo-targeted alerts. Citizens receive relevant warnings based on their location and the specific hazard type, reducing unnecessary alerts and improving trust in the system. Authorities access a real-time monitoring dashboard with multi-source data aggregation, threat mapping, and communication tools. The concept focuses on Verified Information, Geo-Targeted Alerts, Reduced Alert Fatigue, and Coordinated Response.'
    ],
    [
      'วิจัยพฤติกรรมประชาชนและเจ้าหน้าที่รับมือภัยพิบัติ พบว่าประชาชนสับสนจากข่าวสารที่ขัดแย้งกัน ส่วนเจ้าหน้าที่ต้องรวมข้อมูลจากหลายระบบพร้อมกัน จึงจัดทำ Persona และ Empathy Map ของทั้งสองกลุ่ม',
      'Research explored how citizens respond to disaster warnings and how emergency management authorities monitor and communicate threats. Citizens reported confusion from conflicting information across social media, news, and official channels, and frustration with receiving alerts that were not relevant to their location. Emergency authorities described the challenge of consolidating real-time data from multiple monitoring systems during active events. User Personas were developed for general public users and emergency management professionals. Empathy Maps captured the fear, uncertainty, and urgency experienced during disaster events and the need for trusted, immediate, and actionable information.'
    ],
    [
      'นิยาม 3 ความท้าทายหลัก: ข้อมูลที่ยังไม่ผ่านการยืนยัน การแจ้งเตือนหว่านแหที่ทำให้คนชินชา และการขาดหน้าจอเฝ้าระวังรวมศูนย์ของเจ้าหน้าที่ จึงออกแบบ Journey ทั้งฝั่งประชาชนและศูนย์สั่งการ',
      'Key challenges were defined around three areas: unverified and scattered disaster information leaving the public confused, generic mass alerts causing warning fatigue and reducing public trust, and emergency authorities lacking a single integrated monitoring view. Problem Statements and Design Goals were established to guide the solution toward a platform that verifies information before alerting, personalizes warnings by location and hazard type, and provides authorities with real-time situational awareness. User Journey Maps traced both the citizen alert experience and the authority monitoring workflow during a disaster event.'
    ],
    [
      'ออกแบบวิธีนำเสนอข้อมูลเฝ้าระวังที่ซับซ้อนให้ตัดสินใจได้ไวทั้งสำหรับประชาชนและเจ้าหน้าที่ โดยแบ่ง Sitemap เป็นหน้าแจ้งเตือน/เตรียมพร้อมของประชาชนและแดชบอร์ดติดตามสถานการณ์ของศูนย์ควบคุม',
      'Ideation explored how to present complex real-time monitoring data in a way that supports fast, confident decision-making for both citizens and authorities. User Flows mapped the citizen alert notification journey and the authority monitoring workflow from threat detection to public communication. A Sitemap organized the platform into a citizen-facing alert and preparedness interface and an authority-facing monitoring and communication dashboard. Key design decisions focused on how to display threat severity, geographic scope, and recommended actions clearly for users with varying levels of emergency awareness.'
    ],
    [
      'พัฒนา Wireframe และ High-Fidelity Design สำหรับหน้าแจ้งเตือนประชาชน แผนที่ความเสี่ยง และแดชบอร์ดศูนย์ควบคุม พร้อม Prototype จำลองเหตุการณ์ตั้งแต่ตรวจพบภัยจนถึงแจ้งเตือนประชาชน',
      'Wireframes established the structure of the citizen alert notification screen, the threat map view, the preparedness information hub, and the authority monitoring dashboard. High-fidelity designs applied a bold, high-contrast visual system with clear severity color coding and intuitive map-based data visualization. An interactive prototype simulated a disaster alert scenario — from threat detection and AI assessment to citizen notification and authority coordination — for testing across both user groups.'
    ],
    [
      'ทดสอบกับประชาชนและผู้เชี่ยวชาญด้านภัยพิบัติในสถานการณ์จำลอง เพื่อปรับปรุงความชัดเจนของข้อความเตือน ความอ่านง่ายของแผนที่ และลำดับข้อมูลสำหรับประชาชน',
      'Usability testing was conducted with general public users and emergency management professionals using simulated disaster scenarios. Citizens evaluated how quickly they could understand the nature of an alert, determine its relevance to their location, and identify the recommended action. Authorities tested how effectively the monitoring dashboard supported situational awareness and communication during a multi-hazard event. Feedback drove improvements to alert clarity, map readability, and the information hierarchy of the citizen-facing interface.'
    ],
    [
      'เข้าใจระดับภัยได้เร็วขึ้น — ผู้ใช้ระบุความรุนแรงและแนวทางปฏิบัติตัวได้ทันทีจากระบบสีแยกความเสี่ยง',
      'Faster Threat Comprehension — Users identified threat severity and recommended actions more quickly with the visual severity system.'
    ],
    [
      'แจ้งเตือนตรงจุดมากขึ้น — การแจ้งเตือนตามพิกัดช่วยเพิ่มความเกี่ยวข้องได้ดีกว่าข้อความแจ้งเตือนแบบเหวี่ยงแห',
      'Higher Alert Relevance — Geo-targeted notifications significantly improved perceived relevance compared to generic mass alerts.'
    ],
    [
      'เพิ่มความไว้วางใจของประชาชน — แหล่งข้อมูลที่ผ่านการตรวจสอบและคำอธิบายที่ชัดเจนช่วยสร้างความมั่นใจ',
      'Increased Public Trust — Verified information sourcing and clear alert explanations improved user confidence in the system.'
    ],
    [
      'ประสานงานระหว่างหน่วยงานดีขึ้น — แดชบอร์ดศูนย์กลางช่วยให้ผู้บริหารสถานการณ์มองเห็นภาพรวมในเหตุภัยซ้อน',
      'Improved Authority Coordination — The centralized dashboard gave emergency managers better situational awareness during multi-hazard scenarios.'
    ],
    [
      'Design System ของ SafeWave ใช้สีที่คมชัดและตัวบ่งชี้ระดับความรุนแรงที่เข้าใจได้ทันที ครอบคลุมคอมโพเนนต์แผนที่ การ์ดแจ้งเตือน การแจ้งเตือนแบบเรียลไทม์ และการแสดงผลกราฟข้อมูล',
      'The SafeWave Design System uses bold colors, high contrast, and clear semantic severity indicators to ensure that critical information is immediately understood. It includes map components, alert cards, severity color tokens, notification patterns, and data visualization guidelines for real-time monitoring dashboards.'
    ],
    [
      'ทิศทางภาพของ SafeWave มีความชัดเจน น่าเชื่อถือ และเด็ดขาด ใช้พื้นเข้มตัดกับสีแจ้งเตือนที่เห็นชัด พร้อมจัดหน้าจอให้ผู้ใช้ยังคงความสงบและโฟกัสสิ่งที่ต้องทำได้ทันที',
      "SafeWave's visual direction is bold, authoritative, and clear. The interface uses strong contrast and a dark base with vivid alert colors to communicate severity and urgency without ambiguity. The design balances the serious nature of disaster communication with an approachable interface that keeps users calm and focused on the most important information and actions."
    ]
  ];

  // Rich HTML pairs (elements containing inline <strong>, <code>, <em>, <br>)
  const HTML_PAIRS = [
    [
      '<strong>R9 Health Connect</strong> ออกแบบในบทบาท <em>พอร์ทัลกลางระดับเขต (Regional Orchestration Portal)</em> สำหรับดูภาพรวมคิว/SLA และเชื่อมโยงข้อมูลสุขภาพข้ามโรงพยาบาลรัฐ 89 แห่งใน 4 จังหวัด (นครราชสีมา 33, บุรีรัมย์ 23, สุรินทร์ 17, ชัยภูมิ 16) โดย<strong>ไม่ใช่</strong>ระบบออกบัตรคิวหรือ LIS/HIS หลักของโรงพยาบาล เพื่อให้ผู้บริหาร แพทย์ พยาบาล เภสัชกร และ IT Admin/DPO ทำงานร่วมกันได้อย่างปลอดภัยตามมาตรฐาน PDPA, HL7 FHIR / LOINC และ HA / ISO 15189',
      '<strong>R9 Health Connect</strong> is designed as a <em>Regional Orchestration Portal</em> for queue/SLA visibility and cross-hospital health data exchange across 89 public hospitals in 4 provinces (Nakhon Ratchasima 33, Buriram 23, Surin 17, Chaiyaphum 16). It is <strong>not</strong> a hospital queue-ticket dispenser or core LIS/HIS, enabling executives, physicians, nurses, pharmacists, and IT Admin/DPOs to collaborate safely under PDPA, HL7 FHIR / LOINC, and HA / ISO 15189.'
    ],
    [
      'ออกแบบโครงสร้าง <strong>LayoutShell</strong> ด้วย Collapsible Sidebar แบ่ง 3 หมวดหลัก (1. ภาพรวมและบริการ, 2. เชื่อมโยงข้อมูลและ PDPA, 3. ตั้งค่าระบบ) ย่อ/ขยายได้บน Desktop (<code>w-64</code> / <code>w-[76px]</code>) และแปลงเป็น Slide-over Drawer บนมือถือ (<code>&lt; 1024px</code>) พร้อม <strong>Global Filter Bar</strong> ที่ส่งผลต่อทุกหน้าจอ (จังหวัด, ระดับ รพ. Multi-Select, โรงพยาบาล 89 แห่ง, ช่วงเวลา, Demo Role Switcher) และ <strong>Live Gateway Status Strip</strong> แสดงสถานะ <code>89/89 รพ. Online (Near Real-time)</code>',
      'Structured the <strong>LayoutShell</strong> with a 3-category Collapsible Sidebar (Overview &amp; Services, Data Exchange &amp; PDPA, System Settings) supporting <code>w-64</code> / <code>w-[76px]</code> on Desktop and a Slide-over Drawer on Mobile (<code>&lt; 1024px</code>), paired with a <strong>Global Filter Bar</strong> (Province, Hospital Level Multi-Select, 89 Hospitals, Date Range, Demo Role Switcher) and a <strong>Live Gateway Status Strip</strong> showing <code>89/89 Hospitals Online (Near Real-time)</code>.'
    ],
    [
      'ฝั่งบุคลากรใช้ <strong>MOPH Provider ID, ThaID หรือ Hospital AD</strong> แบบ <em>Hybrid Provisioning</em> (ล็อกอินครั้งแรกเข้าสถานะ Pending Approval ให้ IT Admin / DPO อนุมัติที่ <code>/settings/users</code>) แบ่งสิทธิ์ 5 บทบาท: <strong>executive</strong> (ดู 89 รพ. + Audit Log + CSV), <strong>opd_staff</strong> (จัดการสล็อตแพทย์, โควตา, GPS Check-in), <strong>physician</strong> (Break-Glass 2FA PIN + ปลดล็อก Sensitive Lab), <strong>nurse_pharmacist</strong> (ดู Cross-Lab ตาม Active Visit / e-Referral โดยซ่อน Sensitive Lab ถาวร) และ <strong>it_admin</strong> (ตรวจ Audit Log เฉพาะ Metadata ไม่เห็นผลเลือดจริง)',
      'Staff authenticate via <strong>MOPH Provider ID, ThaID, or Hospital AD</strong> using <em>Hybrid Provisioning</em> (first SSO login enters Pending Approval for IT Admin / DPO review at <code>/settings/users</code>) across 5 roles: <strong>executive</strong> (89-hospital overview + Audit Log + CSV), <strong>opd_staff</strong> (doctor slots, quotas, GPS check-in), <strong>physician</strong> (Break-Glass 2FA PIN + Sensitive Lab unlock), <strong>nurse_pharmacist</strong> (Cross-Lab via Active Visit / e-Referral with Sensitive Labs permanently hidden), and <strong>it_admin</strong> (metadata-only Audit Log without raw lab values).'
    ],
    [
      'หน้า <code>/login</code> รองรับปุ่ม SSO พร้อมโหมดสาธิต Pending Approval; หน้า <code>/dashboard</code> แสดง 4 การ์ด KPI คิว/SLA (นัดหมาย, เช็กอิน, เวลารอเฉลี่ย, จุดเกิน SLA), กราฟแท่ง 4 จังหวัด, Peak Hours 06:00–17:00 (สลับแท่ง/เส้นได้), 4 มิติบริการ (OPD/IPD/ER/Lab), Donut Chart จุดคอขวด SLA แบบคลิกกรองได้ และตารางประสิทธิภาพ 89 รพ. พร้อมส่งออก CSV (UTF-8 BOM) ส่วนหน้า <code>/history</code> ค้นหา HN/คิว/ชื่อ/CID และเปิด Slide-Over Drawer แสดง Service Journey ทีละขั้นตอน',
      'The <code>/login</code> screen supports SSO buttons with a Pending Approval demo mode; <code>/dashboard</code> presents 4 Queue/SLA KPI cards (appointments, check-ins, avg wait time, SLA breaches), a 4-province bar chart, Peak Hours 06:00–17:00 (bar/line toggle), 4 service dimensions (OPD/IPD/ER/Lab), an interactive SLA bottleneck Donut Chart, and an 89-hospital performance table with UTF-8 BOM CSV export; <code>/history</code> searches by HN/Queue/Name/CID with a step-by-step Service Journey slide-over drawer.'
    ],
    [
      'หน้า <code>/cross-lab/search</code> เช็กสิทธิ์อัตโนมัติ 3 กรณี: Active Visit (24 ชม.), e-Referral (48 ชม.) และ No Visit (บล็อก พร้อมปุ่ม Break-Glass 2 ชม. + 2FA PIN สำหรับแพทย์); หน้า <code>/cross-lab/viewer</code> มี Sticky Patient Banner, รหัส LOINC แปลงเป็นการ์ดบนมือถือ (<code>md:hidden</code>), กราฟแนวโน้มรายผู้ป่วย และเบลอผล Sensitive Lab รอ OTP/ThaID ส่วน <code>/cross-lab/dashboard</code> แสดง STAT/Routine TAT เป้าหมาย 15 นาที, งบที่ประหยัดได้, และคู่มือค่าวิกฤต 7 หมวดตาม <strong>SOP-LAB-PHARM-001</strong> (Read-Only Reference แยกยารักษา/ยาต้านพิษ, ยาสาเหตุ และข้อควรระวัง 5 มิติ)',
      '<code>/cross-lab/search</code> automatically checks 3 access tiers: Active Visit (24h), e-Referral (48h), and No Visit (blocked, with 2h Break-Glass + 2FA PIN for physicians); <code>/cross-lab/viewer</code> includes a Sticky Patient Banner, LOINC tables converting to mobile cards (<code>md:hidden</code>), per-patient trend charts, and blurred Sensitive Labs awaiting OTP/ThaID; <code>/cross-lab/dashboard</code> displays STAT/Routine TAT vs. 15-min target, cost savings, and 7-category Critical Lab guidance per <strong>SOP-LAB-PHARM-001</strong> (Read-Only Reference).'
    ],
    [
      'ปิดบังเลขบัตรประชาชนเป็น <code>1-3099-xxxxx-55-2</code> ทุกหน้าจอ และฝังลายน้ำทแยงมุมระบุชื่อผู้เปิดดู (เลข ว.) • โรงพยาบาล • วัน-เวลา บนหน้าผล Lab และเอกสารพิมพ์ หน้า <code>/cross-lab/audit-log</code> แสดงเฉพาะ Metadata ห้ามแสดงผลเลือดจริง ขณะที่ <code>/settings/users</code>, <code>/settings/quota</code> และ <code>/settings/sla</code> จัดการคำขอ SSO, Pre-Provisioning, พิกัด GPS Check-in, สล็อตตรวจรายชั่วโมง (08:00–15:00 น.) และเกณฑ์ SLA 3 ระดับ 7 จุดบริการ',
      'National IDs are masked as <code>1-3099-xxxxx-55-2</code> across all screens with diagonal watermarks (Viewer Name &amp; License • Hospital • Timestamp) on lab views and printouts. <code>/cross-lab/audit-log</code> exposes metadata only without raw lab values, while <code>/settings/users</code>, <code>/settings/quota</code>, and <code>/settings/sla</code> manage SSO approvals, pre-provisioning, GPS check-in coordinates, hourly slots (08:00–15:00), and 3-tier SLA thresholds.'
    ],
    [
      'ออกแบบการค้นหา HN ข้าม 89 โรงพยาบาลผ่าน Mobile UI / LINE Mini App: ล็อกอินด้วย <strong>ThaID / Health ID</strong> เพื่อนำเลข CID 13 หลักค้นหา HN เดิมผ่าน R9 Gateway / Master Patient Index; ลงทะเบียนผู้ป่วยใหม่ 4 ขั้นตอนโดยล็อกข้อมูลจาก ThaID เป็น Read-Only Auto-Fill กรอกเพิ่มเฉพาะหมู่เลือด เบอร์โทร และผู้ติดต่อฉุกเฉิน; และเลือกโรงพยาบาลเปิด <strong>e-HN</strong> ข้าม รพ. แห่งที่ 2 ได้ทันทีโดยไม่ต้องกรอกฟอร์มซ้ำ พร้อม Touch Target ไม่ต่ำกว่า <code>44px</code>',
      'Designed cross-hospital HN lookup across 89 hospitals for Mobile UI / LINE Mini App: patients sign in with <strong>ThaID / Health ID</strong> to query existing HNs via R9 Gateway / Master Patient Index; new 4-step registration locks ThaID fields as Read-Only Auto-Fill and asks only for blood type, phone, and emergency contact; patients can open a second hospital <strong>e-HN</strong> without re-filling forms, with all touch targets at least <code>44px</code>.'
    ],
    [
      '<strong>ขาขึ้น (HIS 89 รพ. → R9 Center → R9 Portal):</strong> ใช้ Near Real-time Micro-batch ทุก 5–15 นาทีสำหรับสถิติ Dashboard และ Pull on Demand แบบเรียลไทม์สำหรับผล Lab ข้าม รพ. พร้อมป้ายเตือน <em>Sync ล่าช้า</em> หากไม่อัปเดตเกิน 30 นาที<br><br><strong>ขาลง (R9 Portal → R9 Center → HIS):</strong> ห้าม Insert ข้ามเข้า HIS โดยตรง โดยเก็บคำขอนัดหมายไว้ที่ Staging Table กลางในสถานะ <code>PENDING_APPROVAL → CONFIRMED → SYNCED_TO_HIS</code>',
      '<strong>Inbound (89 HIS → R9 Center → R9 Portal):</strong> Uses 5–15 min Near Real-time Micro-batch for Dashboard metrics and real-time Pull-on-Demand for cross-hospital lab results, flagging <em>Sync Delayed</em> if stale &gt; 30 mins.<br><br><strong>Outbound (R9 Portal → R9 Center → HIS):</strong> Direct HIS inserts are prohibited; appointment requests are queued in a central Staging Table via <code>PENDING_APPROVAL → CONFIRMED → SYNCED_TO_HIS</code>.'
    ],
    [
      '<strong>Primary Brand (Navy):</strong> <code>#003B73</code> / Dark <code>#002850</code> (Sidebar, หัวตาราง, Modal)<br> <strong>Secondary Accent (Emerald):</strong> <code>#00856A</code> / Hover <code>#006E57</code> (Active Nav, Primary Action)<br> <strong>Canvas &amp; Surfaces:</strong> <code>#F8FAFC</code> / Card <code>#FFFFFF</code> (<code>border-[#E2E8F0]</code>)<br> <strong>Semantic Status:</strong> <code>#10B981</code> ปกติ • <code>#F59E0B</code> เฝ้าระวัง • <code>#EF4444</code> วิกฤต/เกิน SLA',
      '<strong>Primary Brand (Navy):</strong> <code>#003B73</code> / Dark <code>#002850</code> (Sidebar, Table Headers, Modals)<br> <strong>Secondary Accent (Emerald):</strong> <code>#00856A</code> / Hover <code>#006E57</code> (Active Nav, Primary Actions)<br> <strong>Canvas &amp; Surfaces:</strong> <code>#F8FAFC</code> / Card <code>#FFFFFF</code> (<code>border-[#E2E8F0]</code>)<br> <strong>Semantic Status:</strong> <code>#10B981</code> Normal • <code>#F59E0B</code> Warning • <code>#EF4444</code> Critical / SLA Breach'
    ],
    [
      'สะท้อนภาพลักษณ์ระบบสาธารณสุขระดับกระทรวงฯ ที่น่าเชื่อถือ อ่านตัวเลขง่ายด้วย <code>tabular-nums</code> กับตัวเลข KPI, เวลาคิว, Masked CID, เลขใบประกอบฯ และค่าผล Lab ทุกจุด เพื่อลดความผิดพลาดในการแปลผลทางคลินิก',
      'Reflects a trustworthy ministerial public-health identity with crisp numerical legibility using <code>tabular-nums</code> across KPIs, queue times, masked CIDs, license numbers, and lab values to minimize clinical misinterpretation.'
    ]
  ];

  // Placeholder pairs: [selector, th, en]
  const PLACEHOLDERS = [
    ['#search-input', 'ค้นหาตามชื่อโปรเจกต์ หรือเทคโนโลยี...', 'Search by project name or technology...'],
    ['#req-name', 'ชื่อของคุณ', 'Your name'],
    ['#req-email', 'you@company.com', 'you@company.com'],
    ['#req-project', 'เล่าสั้นๆ เกี่ยวกับโปรเจกต์ ระยะเวลา และเป้าหมายของคุณ', 'A few words about your project, timeline, and goals.'],
    ['#contact-name', 'ชื่อของคุณ', 'Your name'],
    ['#contact-subject', 'หัวข้อที่ต้องการติดต่อ', 'Subject'],
    ['#contact-message', 'รายละเอียดโปรเจกต์หรือข้อความที่ต้องการแจ้ง...', 'Tell me about your project or message...']
  ];

  function normalize(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  function injectStyles() {
    if (document.getElementById('railgun-lang-style')) return;
    const style = document.createElement('style');
    style.id = 'railgun-lang-style';
    style.textContent = `
      .header-right .clock-chip {
        display: none !important;
      }
      @media (min-width: 1024px) {
        .header-right .menu-btn {
          display: none !important;
        }
      }
      .lang-switch {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 3px;
        border-radius: 9999px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font-size: 0.72rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        line-height: 1;
      }
      .lang-switch--light {
        border-color: rgba(10, 10, 10, 0.14);
        background: rgba(10, 10, 10, 0.05);
        color: #0a0a0a;
      }
      .lang-switch-btn {
        padding: 0.35rem 0.6rem;
        border-radius: 9999px;
        border: none;
        background: transparent;
        color: rgba(255, 255, 255, 0.62);
        cursor: pointer;
        transition: background-color 180ms ease, color 180ms ease;
      }
      .lang-switch--light .lang-switch-btn {
        color: rgba(10, 10, 10, 0.62);
      }
      .lang-switch-btn:hover { color: #ffffff; }
      .lang-switch--light .lang-switch-btn:hover { color: #0a0a0a; }
      .lang-switch-btn.is-active {
        background: #ffffff;
        color: #0a0a0a;
      }
      .lang-switch--light .lang-switch-btn.is-active {
        background: #0a0a0a;
        color: #ffffff;
      }
      @media (max-width: 640px) {
        .lang-switch-btn {
          padding: 0.3rem 0.48rem;
          font-size: 0.68rem;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function buildToggle() {
    const headerRight = document.querySelector('.header-right');
    if (!headerRight || headerRight.querySelector('.lang-switch')) return;

    const headerEl = document.querySelector('.site-header');
    const isLightHeader = headerEl ? getComputedStyle(headerEl).color === 'rgb(17, 17, 17)' : false;

    const wrap = document.createElement('div');
    wrap.className = 'lang-switch' + (isLightHeader ? ' lang-switch--light' : '');
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language switcher');

    ['th', 'en'].forEach(function (code) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-switch-btn';
      btn.dataset.lang = code;
      btn.textContent = code.toUpperCase();
      btn.addEventListener('click', function () {
        applyLanguage(code);
      });
      wrap.appendChild(btn);
    });

    const menuBtn = headerRight.querySelector('#open-menu-btn');
    if (menuBtn) {
      headerRight.insertBefore(wrap, menuBtn);
    } else {
      headerRight.appendChild(wrap);
    }
  }

  function buildLookup(list, targetLang) {
    const map = new Map();
    list.forEach(function (pair) {
      const th = normalize(pair[0]);
      const en = normalize(pair[1]);
      if (targetLang === 'en') {
        map.set(th, pair[1]);
        map.set(en, pair[1]);
      } else {
        map.set(en, pair[0]);
        map.set(th, pair[0]);
      }
    });
    return map;
  }

  function translateRichHtml(targetLang) {
    const htmlMap = buildLookup(HTML_PAIRS, targetLang);
    document.querySelectorAll('.cs-prose, .cs-lead').forEach(function (el) {
      const key = normalize(el.innerHTML);
      const translated = htmlMap.get(key);
      if (translated) {
        el.innerHTML = translated;
      }
    });
  }

  function translateTextNodes(targetLang) {
    const map = buildLookup(PAIRS, targetLang);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'NOSCRIPT') {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest('.lang-switch')) return NodeFilter.FILTER_REJECT;
        const text = normalize(node.nodeValue);
        if (!text) return NodeFilter.FILTER_REJECT;
        return map.has(text) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      nodes.push(current);
    }

    nodes.forEach(function (node) {
      const key = normalize(node.nodeValue);
      const translated = map.get(key);
      if (translated) {
        const leading = node.nodeValue.match(/^\s*/)[0];
        const trailing = node.nodeValue.match(/\s*$/)[0];
        node.nodeValue = leading + translated + trailing;
      }
    });
  }

  function translatePlaceholders(targetLang) {
    PLACEHOLDERS.forEach(function (item) {
      const el = document.querySelector(item[0]);
      if (el) {
        el.setAttribute('placeholder', targetLang === 'en' ? item[2] : item[1]);
      }
    });
  }

  function applyLanguage(lang) {
    const targetLang = lang === 'en' ? 'en' : 'th';
    try {
      localStorage.setItem(STORAGE_KEY, targetLang);
    } catch (_) {
      // Ignore storage errors
    }

    document.documentElement.lang = targetLang;
    translateRichHtml(targetLang);
    translateTextNodes(targetLang);
    translatePlaceholders(targetLang);

    document.querySelectorAll('.lang-switch-btn').forEach(function (btn) {
      const active = btn.dataset.lang === targetLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function init() {
    injectStyles();
    buildToggle();

    let saved = 'th';
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'en' || stored === 'th') saved = stored;
    } catch (_) {
      // Default to th
    }
    applyLanguage(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
