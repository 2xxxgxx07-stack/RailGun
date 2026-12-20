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
    ['กรณีศึกษาถัดไป', 'Next Case Study']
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
