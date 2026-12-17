// ======= DATA =======
const roleData = {
  // ── ARMY ROLES ──────────────────────────────────────────────────────────
  Infantry: {
    military: ['Tactical Planning','Weapons Handling','Leadership','Team Command','Physical Training','Crisis Response'],
    civilian: ['Project Management','Safety Officer','Leadership Trainer','Operations Manager','Physical Trainer','Disaster Management'],
    careers: [
      {type:'govt',title:'CAPF Officer',sector:'Government · UPSC',track:'command',desc:'Central Armed Police Forces — ideal match for infantry background. CISF, BSF, CRPF, SSB, ITBP recruitment.'},
      {type:'govt',title:'State Police SI / ASI',sector:'Government · State PSC',track:'command',desc:'Sub-Inspector or ASI via state police boards. Direct lateral entry for ex-defence in many states.'},
      {type:'psu',title:'NDRF Rescue Team',sector:'Public Sector · MHA',track:'rescue',desc:'National Disaster Response Force — direct skills alignment with crisis response and fieldwork.'},
      {type:'govt',title:'Forest / Wildlife Guard',sector:'Government · State',track:'patrol',desc:'Forest Department armed guard and ranger roles valuing physical fitness and discipline.'},
      {type:'private',title:'Corporate Security Head',sector:'Private · BFSI / IT',track:'securityLead',desc:'Banks, IT parks, malls and hospitality chains hire ex-infantry as security managers. ₹4–8 LPA.'},
      {type:'private',title:'G4S / Securitas Guard Supervisor',sector:'Private · Security Firms',track:'security',desc:'Top private security agencies like G4S, SIS, Securitas offer leadership roles. ₹3–5 LPA.'},
      {type:'private',title:'Bodyguard / Executive Protection',sector:'Private · VIP Security',track:'protection',desc:'High-net-worth individuals and celebrities hire trained infantry personnel. ₹6–15 LPA.'},
      {type:'private',title:'Physical Training Instructor',sector:'Private · Schools / Gyms',track:'fitness',desc:'Schools, colleges and fitness chains hire ex-infantry as PTI. Good work-life balance.'},
    ],
    exams: [
      {name:'UPSC CAPF AC',body:'UPSC',post:'Assistant Commandant',status:'eligible'},
      {name:'SSC GD Constable',body:'SSC',post:'Constable GD',status:'eligible'},
      {name:'State Police SI',body:'State PSC',post:'Sub-Inspector',status:'eligible'},
      {name:'CISF Head Constable',body:'CISF',post:'Head Constable',status:'eligible'},
      {name:'NDA (Next Batch)',body:'UPSC',post:'Officer Cadet',status:'partial'},
    ],
    roadmap: [
      {phase:'Month 1–2',title:'Self-Assessment & Enrollment',desc:'Register on SkillBridge. Download digital portfolio. Identify target exam (CAPF recommended). Apply to 2–3 private security firms simultaneously.',tags:['Portfolio','CAPF','Shortlisting']},
      {phase:'Month 3–5',title:'CAPF Written Preparation',desc:'Study GS, English, Essay and Reasoning. Use NDA/CAPF previous year papers.',tags:['GS','Reasoning','Mock Tests']},
      {phase:'Month 6',title:'Physical Standards Training',desc:'Prepare for 100m run, long jump, shot put. Meet CAPF physical standards.',tags:['PT','Physical Test','Drills']},
      {phase:'Month 7',title:'Exam & Interview',desc:'Appear for CAPF AC exam. Prepare personality test / interview.',tags:['Exam','Interview','PIB']},
    ],
    certs: [
      {title:'Disaster Management Course',body:'NDMA / IGNOU',duration:'3 Months',tag:'Free'},
      {title:'Security Supervisor Certification',body:'NSDC',duration:'6 Weeks',tag:'Paid'},
      {title:'First Aid & Emergency Response',body:'Red Cross India',duration:'2 Weeks',tag:'Free'},
    ]
  },
  Signals: {
    military: ['Communication Systems','Radio Operation','Network Setup','Signals Intelligence','Electronic Warfare','Code Protocols'],
    civilian: ['Telecom Technician','Network Engineer','IT Support','Cybersecurity Analyst','System Administrator','Data Communications'],
    careers: [
      {type:'psu',title:'BSNL / BPCL JTO',sector:'Public Sector · PSU',track:'telecom',desc:'Junior Telecom Officer at BSNL or technical roles at BPCL — direct skills alignment.'},
      {type:'govt',title:'ISRO Technical Support',sector:'Government · ISRO/DRDO',track:'electronics',desc:'Technical support and communication roles at ISRO, DRDO, and NTRO centres.'},
      {type:'private',title:'Network Engineer – Jio / Airtel',sector:'Private · Telecom',track:'routing',desc:'Jio, Airtel, TATA Comm hire ex-signals for field network engineers. ₹5–10 LPA.'},
      {type:'private',title:'Cybersecurity Analyst',sector:'Private · IT / Defence',track:'cyber',desc:'KPMG, Deloitte, HCL, TCS hire signals veterans for SOC analyst and cyber roles. ₹6–12 LPA.'},
      {type:'private',title:'IT Field Support Engineer',sector:'Private · Tech Companies',track:'network',desc:'On-site IT support at MNCs and tech parks. Strong demand for disciplined field technicians.'},
      {type:'private',title:'Drone / UAV Operator',sector:'Private · AgriTech / Defence',track:'flight',desc:'Emerging drone sector (ideaForge, Garuda) values signals expertise for UAV ops. ₹5–9 LPA.'},
      {type:'private',title:'Telecom Tower Technician',sector:'Private · Indus / ATC',track:'telecom',desc:'Telecom tower companies hire for installation and maintenance. Field-ready candidates preferred.'},
      {type:'private',title:'Data Center Operations',sector:'Private · AWS / Infosys',track:'datacenter',desc:'AWS, Infosys, HCL data center operations teams value disciplined technical staff.'},
    ],
    exams: [
      {name:'BSNL JTO Recruitment',body:'BSNL',post:'Junior Telecom Officer',status:'eligible'},
      {name:'DRDO Technician',body:'DRDO',post:'Technician B',status:'eligible'},
      {name:'SSC CHSL',body:'SSC',post:'LDC / DEO',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
      {name:'State Police Telecom',body:'State',post:'Wireless Operator',status:'eligible'},
    ],
    roadmap: [
      {phase:'Month 1',title:'Skill Certification',desc:'Get CCNA or CompTIA Network+ certified. Online courses available via Coursera / NIELIT.',tags:['CCNA','NIELIT','Online']},
      {phase:'Month 2–3',title:'PSU Exam Prep + Private Apply',desc:'Apply for BSNL JTO and DRDO Technician. Simultaneously apply to Jio/Airtel via LinkedIn.',tags:['BSNL','DRDO','LinkedIn']},
      {phase:'Month 4–5',title:'Private Sector Applications',desc:'Build LinkedIn profile using civilian skill translation. Apply to Jio, Airtel, TATA.',tags:['LinkedIn','Resume','Networking']},
      {phase:'Month 6',title:'Interview & Selection',desc:'Technical interviews and certification-based assessments.',tags:['Interview','Assessment','Offer']},
    ],
    certs: [
      {title:'CCNA – Cisco Networking',body:'Cisco / Coursera',duration:'3 Months',tag:'Paid'},
      {title:'NIELIT CCC (Computer Course)',body:'NIELIT',duration:'3 Months',tag:'Low Cost'},
      {title:'Ethical Hacking Foundation',body:'EC-Council',duration:'6 Weeks',tag:'Paid'},
    ]
  },
  Logistics: {
    military: ['Supply Chain Management','Inventory Control','Transport Coordination','Field Operations','Resource Allocation','Documentation'],
    civilian: ['Supply Chain Manager','Warehouse Manager','Logistics Coordinator','Operations Manager','Fleet Manager','Procurement Officer'],
    careers: [
      {type:'psu',title:'FCI / CWC Officer',sector:'Public Sector · PSU',track:'warehouse',desc:'Food Corporation of India and Central Warehousing Corporation — strong fit for supply chain.'},
      {type:'govt',title:'Supply Officer (Govt)',sector:'Government · State',track:'purchasing',desc:'State government supply and civil provisions departments. Steady career with good benefits.'},
      {type:'private',title:'Amazon / Flipkart Operations',sector:'Private · E-Commerce',track:'operations',desc:'Operations manager and logistics coordinator at Amazon, Flipkart, Meesho. ₹5–10 LPA.'},
      {type:'private',title:'Delhivery / BlueDart Manager',sector:'Private · Logistics',track:'fleet',desc:'Last-mile delivery and hub operations management. High growth, structured hierarchy. ₹4–8 LPA.'},
      {type:'private',title:'Warehouse / 3PL Manager',sector:'Private · FMCG / Retail',track:'warehouseLead',desc:'DTDC, Gati, DHL, DB Schenker hire experienced supply chain professionals. ₹5–9 LPA.'},
      {type:'private',title:'Fleet Operations Manager',sector:'Private · Transport / Auto',track:'fleet',desc:'Tata Motors, Ashok Leyland, and transport cos hire veterans for fleet management. ₹5–8 LPA.'},
      {type:'private',title:'Procurement Executive',sector:'Private · Manufacturing',track:'purchasing',desc:'Manufacturing firms (L&T, BHEL, Mahindra) hire for procurement and vendor management.'},
      {type:'private',title:'Retail Store / Distribution Mgr',sector:'Private · Retail',track:'operations',desc:'Big Bazaar, DMart, Reliance Retail hire logistics veterans for store operations management.'},
    ],
    exams: [
      {name:'FCI Management Trainee',body:'FCI',post:'MT (Logistics)',status:'eligible'},
      {name:'CWC Superintendent',body:'CWC',post:'Warehouse Superintendent',status:'eligible'},
      {name:'SSC CGL',body:'SSC',post:'Inspector / Officer',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
    ],
    roadmap: [
      {phase:'Month 1',title:'SCM Certification',desc:'Complete Supply Chain Management certificate from APICS or NSDC.',tags:['APICS','NSDC','Certification']},
      {phase:'Month 2–3',title:'PSU + Private Apply',desc:'Apply FCI, CWC Recruitment. Also apply on Naukri / LinkedIn for Amazon/Delhivery roles.',tags:['FCI','CWC','Amazon']},
      {phase:'Month 3–4',title:'Private Sector Job Hunt',desc:'Apply on Naukri / LinkedIn for logistics coordinator roles.',tags:['Naukri','LinkedIn','Resume']},
      {phase:'Month 5',title:'Selection & Joining',desc:'Interviews, background verification, joining formalities.',tags:['Interview','BGV','Offer']},
    ],
    certs: [
      {title:'Certified Logistics Associate',body:'APICS / NSDC',duration:'2 Months',tag:'Paid'},
      {title:'Warehouse Operations (Level 3)',body:'NSDC',duration:'6 Weeks',tag:'Subsidised'},
      {title:'GST & Supply Chain Finance',body:'ICAI Online',duration:'4 Weeks',tag:'Low Cost'},
    ]
  },
  Medical: {
    military: ['Emergency Response','First Aid & Triage','Patient Care','Medical Records','Paramedic Skills','Health Monitoring','Field Surgery Assist','Evacuation Planning'],
    civilian: ['Emergency Medical Technician','Healthcare Coordinator','Hospital Admin','Disaster Relief Officer','Ambulance Technician','Public Health Worker','Pharmacy Assistant','Nursing Assistant'],
    careers: [
      {type:'govt',title:'AIIMS / CGHS Health Worker',sector:'Government · Health Min',track:'care',desc:'Central government hospitals and health centres recruit trained medical support staff.'},
      {type:'psu',title:'ESI / ESIC Medical Staff',sector:'Public Sector · ESIC',track:'care',desc:'Employees State Insurance Corporation hospitals hire medical support staff with field experience.'},
      {type:'private',title:'Apollo / Fortis EMT',sector:'Private · Hospitals',track:'emergency',desc:'Apollo, Fortis, Max, Manipal hospitals hire trained EMTs and healthcare coordinators. ₹3–6 LPA.'},
      {type:'private',title:'Ambulance Technician – GVK EMRI',sector:'Private · Emergency Services',track:'emergency',desc:'GVK EMRI (108 ambulance) and Ziqitza hire trained paramedics and EMTs. ₹2.5–4.5 LPA.'},
      {type:'private',title:'Pharma Company Medical Rep',sector:'Private · Pharma',track:'sales',desc:'Sun Pharma, Cipla, Dr. Reddy\'s hire medically trained candidates for MR roles. ₹3–7 LPA.'},
      {type:'private',title:'Corporate Health & Safety Officer',sector:'Private · Manufacturing / IT',track:'healthSafety',desc:'Large factories and IT parks hire health officers. High demand post-COVID. ₹4–7 LPA.'},
      {type:'private',title:'NGO Disaster Relief Coordinator',sector:'Private · NGO / UN',track:'rescue',desc:'Red Cross, Doctors Without Borders, UNICEF India hire experienced field medical staff.'},
      {type:'private',title:'Gym / Rehabilitation Trainer',sector:'Private · Wellness',track:'care',desc:'Physiotherapy clinics and fitness centers hire trained medical support staff.'},
    ],
    exams: [
      {name:'ESIC Staff Nurse / MTS',body:'ESIC',post:'MTS / Staff Nurse',status:'eligible'},
      {name:'AIIMS Group B & C',body:'AIIMS',post:'Healthcare Support',status:'eligible'},
      {name:'SSC MTS / CHSL',body:'SSC',post:'Multi-Tasking Staff',status:'eligible'},
      {name:'State Health Dept Recruitment',body:'State NHM',post:'ANM / Health Worker',status:'eligible'},
      {name:'UPSC CAPF (Medical)',body:'UPSC',post:'Medical Officer',status:'partial'},
    ],
    roadmap: [
      {phase:'Month 1',title:'EMT Certification',desc:'Get certified as Emergency Medical Technician via St. John Ambulance or IAP. Highly valued.',tags:['EMT','St. John','Certificate']},
      {phase:'Month 2–3',title:'Hospital Job Applications',desc:'Apply to Apollo, Fortis, Max Hospital networks and GVK EMRI for immediate EMT roles.',tags:['Apollo','GVK EMRI','Apply']},
      {phase:'Month 3–4',title:'Govt Exam Preparation',desc:'Prepare for ESIC and AIIMS Group C / D exams. Use previous year papers.',tags:['ESIC','AIIMS','Prep']},
      {phase:'Month 5–6',title:'Placement & Upskilling',desc:'Join employer, simultaneously pursue B.Sc Nursing (lateral entry) or Diploma in Medical Lab.',tags:['B.Sc','Lateral Entry','Upskill']},
    ],
    certs: [
      {title:'Emergency Medical Technician',body:'St. John Ambulance / NHM',duration:'3 Months',tag:'Low Cost'},
      {title:'Basic Life Support (BLS)',body:'American Heart Association',duration:'1 Day',tag:'Paid'},
      {title:'First Responder Certificate',body:'NDMA',duration:'2 Weeks',tag:'Free'},
    ]
  },
  Engineering: {
    military: ['Construction Management','Equipment Operation','Technical Drawing','Site Supervision','Electrical Systems','Civil Works','Safety Compliance','Maintenance Planning'],
    civilian: ['Site Engineer','Electrical Technician','Construction Supervisor','Equipment Operator','Safety Officer','Maintenance Manager','Civil Estimator','Project Coordinator'],
    careers: [
      {type:'govt',title:'PWD / CPWD Engineer',sector:'Government · PWD',track:'construction',desc:'Public Works Department and CPWD hire construction-experienced personnel for site supervision.'},
      {type:'psu',title:'ONGC / NTPC Field Engineer',sector:'Public Sector · PSU',track:'maintenance',desc:'ONGC, NTPC, NHPC, SAIL hire engineering support and site operation staff with field experience.'},
      {type:'private',title:'L&T Construction Manager',sector:'Private · Construction',track:'construction',desc:'Larsen & Toubro, NCC, Shapoorji Pallonji hire experienced site supervisors. ₹5–12 LPA.'},
      {type:'private',title:'Safety Officer – NEBOSH',sector:'Private · All Industries',track:'safety',desc:'Health & Safety Officers are in high demand across construction, oil, mining. ₹5–10 LPA.'},
      {type:'private',title:'Electrical Maintenance Engineer',sector:'Private · Manufacturing',track:'maintenance',desc:'Siemens, ABB, Schneider Electric hire trained electrical maintenance staff. ₹4–8 LPA.'},
      {type:'private',title:'Heavy Equipment Operator',sector:'Private · Mining / Infra',track:'equipment',desc:'Coal India, Vedanta, JSW hire for JCB, crane, bulldozer operation at mine sites. ₹4–7 LPA.'},
      {type:'private',title:'Project Coordinator – Real Estate',sector:'Private · Real Estate',track:'project',desc:'DLF, Prestige, Godrej Properties hire for on-site project management and execution.'},
      {type:'private',title:'Oil & Gas Maintenance Tech',sector:'Private · Oil / Energy',track:'maintenance',desc:'Reliance, HPCL, IOCL hire mechanical/electrical technicians for plant maintenance. ₹5–9 LPA.'},
    ],
    exams: [
      {name:'CPWD Junior Engineer',body:'SSC',post:'Junior Engineer (Civil)',status:'eligible'},
      {name:'ONGC Technical Assistant',body:'ONGC',post:'Technical Assistant B',status:'eligible'},
      {name:'SSC JE (Technical)',body:'SSC',post:'Junior Engineer',status:'eligible'},
      {name:'NTPC Diploma Trainee',body:'NTPC',post:'Diploma Trainee',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
    ],
    roadmap: [
      {phase:'Month 1',title:'Safety Certification (NEBOSH/IOSH)',desc:'Get NEBOSH IGC or IOSH Managing Safely. Opens doors across all industries globally. ₹15K–40K course.',tags:['NEBOSH','IOSH','Safety']},
      {phase:'Month 2–3',title:'PSU Applications',desc:'Apply to ONGC, NTPC, CPWD through official portals. Prepare technical papers.',tags:['ONGC','NTPC','CPWD']},
      {phase:'Month 3–5',title:'Private Sector Hunt',desc:'Apply to L&T, NCC, Tata Projects for site engineer / supervisor roles via Naukri.',tags:['L&T','Naukri','Site']},
      {phase:'Month 6',title:'Interview & Placement',desc:'Technical interviews, site visit assessments, and safety protocol tests.',tags:['Interview','BGV','Placement']},
    ],
    certs: [
      {title:'NEBOSH International General Certificate',body:'NEBOSH',duration:'3 Months',tag:'Paid'},
      {title:'AutoCAD for Engineers',body:'NSDC / Coursera',duration:'6 Weeks',tag:'Low Cost'},
      {title:'Project Management (PMP Foundation)',body:'PMI / Udemy',duration:'2 Months',tag:'Paid'},
    ]
  },
  // Army: Signals
  ArmySignals: {
    military:['Communication Systems','Radio Operation','Network Setup','Signals Intelligence','Code Protocols','Electronic Maintenance','Field Communication','Encryption Basics'],
    civilian:['Telecom Technician','Network Engineer','IT Support Engineer','Cybersecurity Analyst','System Administrator','Radio Frequency Engineer','Data Communications','NOC Analyst'],
    careers:[
      {type:'psu',title:'BSNL Junior Telecom Officer',sector:'Public Sector · BSNL',track:'telecom',desc:'Direct skills match — telecom infrastructure operation and maintenance. Stable career with pension.'},
      {type:'govt',title:'DRDO Technical Assistant',sector:'Government · DRDO',track:'electronics',desc:'Defence Research labs value signals and electronics background for technical support roles.'},
      {type:'govt',title:'ISRO Communication Support',sector:'Government · ISRO',track:'satellite',desc:'ISRO ground station and satellite communication support roles — high demand for radio operators.'},
      {type:'private',title:'Network Engineer – Jio / Airtel',sector:'Private · Telecom',track:'routing',desc:'Jio, Airtel, TATA Comm hire for field network engineers and NOC analysts. ₹5–10 LPA.'},
      {type:'private',title:'Cybersecurity Analyst',sector:'Private · IT / Fintech',track:'cyber',desc:'Banks, IT companies, KPMG, Deloitte hire signals veterans for SOC and cyber roles. ₹6–12 LPA.'},
      {type:'private',title:'Drone / UAV Operator',sector:'Private · Defence / AgriTech',track:'flight',desc:'Drone companies (ideaForge, Garuda Aerospace) value signals/electronics expertise. ₹5–9 LPA.'},
      {type:'private',title:'Data Center Ops Engineer',sector:'Private · AWS / Infosys',track:'infrastructure',desc:'AWS, Infosys, HCL data center operations teams value disciplined technical staff.'},
      {type:'private',title:'Tower Technician – Indus/ATC',sector:'Private · Telecom Infra',track:'telecom',desc:'Telecom tower maintenance and installation. Strong field-ready demand. ₹3–6 LPA.'},
    ],
    exams:[
      {name:'BSNL JTO Recruitment',body:'BSNL',post:'Junior Telecom Officer',status:'eligible'},
      {name:'DRDO Technician B',body:'DRDO',post:'Technician B',status:'eligible'},
      {name:'SSC CHSL',body:'SSC',post:'LDC / DEO',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
      {name:'State Police Telecom Wing',body:'State',post:'Wireless Operator',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'CCNA / Network+ Certification',desc:'Get CCNA or CompTIA Network+ via Coursera/NIELIT. Industry-recognized and valued by all telecom employers.',tags:['CCNA','NIELIT','Online']},
      {phase:'Month 2–3',title:'PSU & Govt Applications',desc:'Apply for BSNL JTO, DRDO Technician B. Study technical domain papers simultaneously.',tags:['BSNL','DRDO','Apply']},
      {phase:'Month 4–5',title:'Private Sector Campaign',desc:'Build LinkedIn profile with civilian skill translation. Apply to Jio, Airtel, TATA Comm, and cybersecurity firms.',tags:['LinkedIn','Jio','Airtel']},
      {phase:'Month 6',title:'Interview & Placement',desc:'Technical interviews, certification-based assessments, and background verification.',tags:['Interview','BGV','Offer']},
    ],
    certs:[
      {title:'CCNA – Cisco Networking Associate',body:'Cisco / Coursera',duration:'3 Months',tag:'Paid'},
      {title:'NIELIT CCC (Computer Basics)',body:'NIELIT',duration:'3 Months',tag:'Low Cost'},
      {title:'Certified Ethical Hacker (Foundation)',body:'EC-Council',duration:'6 Weeks',tag:'Paid'},
    ]
  },
  // Army: Engineers
  ArmyEngineers: {
    military:['Construction Management','Field Engineering','Equipment Operation','Demolition Safety','Site Supervision','Technical Drawing','Bridge Construction','Combat Engineering'],
    civilian:['Site Engineer','Construction Supervisor','Project Coordinator','Safety Officer','Equipment Operator','Civil Estimator','Structural Assistant','Facility Manager'],
    careers:[
      {type:'govt',title:'CPWD / PWD Junior Engineer',sector:'Government · PWD/CPWD',track:'construction',desc:'Central and state PWD hire construction-experienced Army Engineers for site supervision roles.'},
      {type:'psu',title:'ONGC / NTPC Field Technician',sector:'Public Sector · PSU',track:'maintenance',desc:'ONGC, NTPC, NHPC, SAIL hire field engineering support with strong safety compliance background.'},
      {type:'private',title:'L&T / Tata Projects Site Engineer',sector:'Private · Construction',track:'construction',desc:'Larsen & Toubro, Tata Projects, NCC hire Army Engineers as site supervisors. ₹5–12 LPA.'},
      {type:'private',title:'NEBOSH Safety Officer',sector:'Private · All Industries',track:'safety',desc:'Health & Safety Officers in high demand post-NEBOSH certification. ₹5–10 LPA across all sectors.'},
      {type:'private',title:'Heavy Equipment Operator',sector:'Private · Mining / Infra',track:'equipment',desc:'Coal India, Vedanta, JSW hire for JCB, crane, bulldozer ops at mine sites. ₹4–7 LPA.'},
      {type:'private',title:'Oil & Gas Field Technician',sector:'Private · Energy',track:'maintenance',desc:'Reliance, HPCL, IOCL, and EPC companies hire Army Engineers for plant maintenance.'},
      {type:'private',title:'Real Estate Project Manager',sector:'Private · Real Estate',track:'project',desc:'DLF, Prestige, Godrej Properties hire for on-site project management roles.'},
      {type:'private',title:'Facility Management Executive',sector:'Private · FM Companies',track:'maintenance',desc:'Sodexo, JLL, CBRE hire trained facility ops managers for large commercial properties.'},
    ],
    exams:[
      {name:'CPWD Junior Engineer',body:'SSC',post:'JE (Civil/Electrical)',status:'eligible'},
      {name:'ONGC Technical Assistant',body:'ONGC',post:'Technical Assistant B',status:'eligible'},
      {name:'SSC JE (Technical)',body:'SSC',post:'Junior Engineer',status:'eligible'},
      {name:'NTPC Diploma Trainee',body:'NTPC',post:'Diploma Trainee',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
    ],
    roadmap:[
      {phase:'Month 1',title:'NEBOSH / IOSH Safety Certification',desc:'Get NEBOSH IGC or IOSH Managing Safely. Opens doors across construction, oil, and manufacturing globally.',tags:['NEBOSH','IOSH','Safety']},
      {phase:'Month 2–3',title:'PSU Applications',desc:'Apply to ONGC, NTPC, CPWD through official portals. Prepare engineering technical papers.',tags:['ONGC','NTPC','CPWD']},
      {phase:'Month 3–5',title:'Private Sector Hunt',desc:'Apply to L&T, Tata Projects, NCC for site supervisor / engineer roles via Naukri.',tags:['L&T','Naukri','Site']},
      {phase:'Month 6',title:'Interview & Placement',desc:'Technical rounds, site visit assessments, and safety protocol certification verification.',tags:['Interview','BGV','Placement']},
    ],
    certs:[
      {title:'NEBOSH International General Certificate',body:'NEBOSH',duration:'3 Months',tag:'Paid'},
      {title:'AutoCAD Drafting',body:'NSDC / Coursera',duration:'6 Weeks',tag:'Low Cost'},
      {title:'PMP Foundation',body:'PMI / Udemy',duration:'2 Months',tag:'Paid'},
    ]
  },
  // Army: Medical
  ArmyMedical: {
    military:['Emergency Response','First Aid & Triage','Patient Care','Medical Records','Field Surgery Assist','Evacuation Planning','Combat Casualty Care','Health Monitoring'],
    civilian:['Emergency Medical Technician','Healthcare Coordinator','Hospital Administrator','Paramedic','Ambulance Technician','Public Health Worker','Pharmacy Assistant','Nursing Assistant'],
    careers:[
      {type:'govt',title:'AIIMS / CGHS Health Worker',sector:'Government · Health Ministry',track:'care',desc:'Central government hospitals recruit trained medical support staff with defence backgrounds.'},
      {type:'psu',title:'ESIC Medical Staff',sector:'Public Sector · ESIC',track:'care',desc:'Employees State Insurance Corporation hospitals hire experienced medical support staff.'},
      {type:'private',title:'Apollo / Fortis EMT',sector:'Private · Hospitals',track:'emergency',desc:'Apollo, Fortis, Max, Manipal hospitals hire EMTs and healthcare coordinators. ₹3–6 LPA.'},
      {type:'private',title:'GVK EMRI Ambulance Technician',sector:'Private · Emergency Services',track:'emergency',desc:'GVK EMRI (108 ambulance) and Ziqitza hire trained paramedics and EMTs. ₹2.5–4.5 LPA.'},
      {type:'private',title:'Corporate Health & Safety Officer',sector:'Private · Manufacturing / IT',track:'healthSafety',desc:'Large factories and IT parks hire health officers. High demand post-COVID. ₹4–7 LPA.'},
      {type:'private',title:'Pharma Medical Representative',sector:'Private · Pharma',track:'sales',desc:'Sun Pharma, Cipla, Dr. Reddy\'s hire medically trained MR candidates. ₹3–7 LPA.'},
      {type:'private',title:'NGO Disaster Relief Coordinator',sector:'Private · NGO / UN Agencies',track:'rescue',desc:'Red Cross, Doctors Without Borders, UNICEF India hire experienced field medical staff.'},
      {type:'private',title:'Physiotherapy / Rehab Assistant',sector:'Private · Wellness',track:'care',desc:'Clinics and wellness chains hire trained medical support staff for rehabilitation assistance.'},
    ],
    exams:[
      {name:'ESIC Staff Nurse / MTS',body:'ESIC',post:'MTS / Healthcare Support',status:'eligible'},
      {name:'AIIMS Group B & C',body:'AIIMS',post:'Healthcare Support Staff',status:'eligible'},
      {name:'SSC MTS / CHSL',body:'SSC',post:'Multi-Tasking Staff',status:'eligible'},
      {name:'State NHM Health Worker',body:'State NHM',post:'ANM / Health Worker',status:'eligible'},
      {name:'UPSC CAPF (Medical)',body:'UPSC',post:'Medical Officer',status:'partial'},
    ],
    roadmap:[
      {phase:'Month 1',title:'EMT Certification',desc:'Get certified as Emergency Medical Technician via St. John Ambulance or Indian Academy of Pediatrics.',tags:['EMT','St. John','Certificate']},
      {phase:'Month 2–3',title:'Hospital Applications',desc:'Apply to Apollo, Fortis, Max Hospital networks and GVK EMRI for immediate EMT/paramedic roles.',tags:['Apollo','GVK EMRI','Apply']},
      {phase:'Month 3–4',title:'Govt Exam Preparation',desc:'Prepare for ESIC and AIIMS Group C/D exams using previous year papers.',tags:['ESIC','AIIMS','Prep']},
      {phase:'Month 5–6',title:'Lateral Entry & Upskilling',desc:'Join employer; simultaneously pursue B.Sc Nursing lateral entry or Diploma in Medical Lab Tech.',tags:['B.Sc','Lateral Entry','Upskill']},
    ],
    certs:[
      {title:'Emergency Medical Technician',body:'St. John Ambulance / NHM',duration:'3 Months',tag:'Low Cost'},
      {title:'Basic Life Support (BLS)',body:'American Heart Association',duration:'1 Day',tag:'Paid'},
      {title:'First Responder Certificate',body:'NDMA',duration:'2 Weeks',tag:'Free'},
    ]
  },
  // Army: Logistics
  ArmyLogistics: {
    military:['Supply Chain Management','Inventory Control','Transport Coordination','Resource Allocation','Documentation','Procurement','Field Operations','Stores Management'],
    civilian:['Supply Chain Manager','Warehouse Manager','Logistics Coordinator','Operations Manager','Fleet Manager','Procurement Officer','Inventory Analyst','Distribution Manager'],
    careers:[
      {type:'psu',title:'FCI / CWC Officer',sector:'Public Sector · FCI/CWC',track:'warehouse',desc:'Food Corporation of India and Central Warehousing Corporation — strong supply chain alignment.'},
      {type:'govt',title:'Government Supply Officer',sector:'Government · State Dept',track:'purchasing',desc:'State government supply and civil provisions departments. Stable career with good benefits.'},
      {type:'private',title:'Amazon / Flipkart Operations Mgr',sector:'Private · E-Commerce',track:'operations',desc:'Amazon, Flipkart, Meesho hire operations and logistics managers. High growth. ₹5–10 LPA.'},
      {type:'private',title:'Delhivery / BlueDart Hub Manager',sector:'Private · Logistics',track:'fleet',desc:'Last-mile delivery and hub operations at Delhivery, BlueDart, DTDC. ₹4–8 LPA.'},
      {type:'private',title:'Warehouse / 3PL Manager',sector:'Private · FMCG / Cold Chain',track:'warehouseLead',desc:'DHL, DB Schenker, Gati hire supply chain professionals for warehouse operations. ₹5–9 LPA.'},
      {type:'private',title:'Fleet Operations Manager',sector:'Private · Transport',track:'fleet',desc:'Tata Motors, Ashok Leyland, transport cos hire veterans for fleet management. ₹5–8 LPA.'},
      {type:'private',title:'Procurement Executive',sector:'Private · Manufacturing',track:'purchasing',desc:'L&T, BHEL, Mahindra hire for procurement and vendor management roles.'},
      {type:'private',title:'Retail Distribution Manager',sector:'Private · Retail',track:'operations',desc:'BigBazaar, DMart, Reliance Retail hire logistics veterans for store ops management.'},
    ],
    exams:[
      {name:'FCI Management Trainee',body:'FCI',post:'MT (Logistics)',status:'eligible'},
      {name:'CWC Superintendent',body:'CWC',post:'Warehouse Superintendent',status:'eligible'},
      {name:'SSC CGL',body:'SSC',post:'Inspector / Officer',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
      {name:'RRB NTPC (Goods Guard)',body:'RRB',post:'Goods Guard / JE',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'SCM Certification',desc:'Complete Supply Chain Management certificate from APICS or NSDC. Highly valued by private sector.',tags:['APICS','NSDC','Certification']},
      {phase:'Month 2–3',title:'PSU + Private Applications',desc:'Apply FCI, CWC, and simultaneously apply on Naukri / LinkedIn for Amazon/Delhivery roles.',tags:['FCI','CWC','Amazon']},
      {phase:'Month 3–4',title:'Naukri / LinkedIn Campaign',desc:'Build professional profile highlighting Army logistics experience. Apply to top 3PL companies.',tags:['Naukri','LinkedIn','Resume']},
      {phase:'Month 5',title:'Selection & Joining',desc:'Interviews, background verification, and joining formalities.',tags:['Interview','BGV','Offer']},
    ],
    certs:[
      {title:'Certified Logistics Associate',body:'APICS / NSDC',duration:'2 Months',tag:'Paid'},
      {title:'Warehouse Operations Level 3',body:'NSDC',duration:'6 Weeks',tag:'Subsidised'},
      {title:'GST & Supply Chain Finance',body:'ICAI Online',duration:'4 Weeks',tag:'Low Cost'},
    ]
  },
  // Army: Intelligence
  ArmyIntelligence: {
    military:['Intelligence Analysis','Surveillance','Threat Assessment','Report Writing','Strategic Planning','Investigation','Counter-Intelligence','Human Intelligence (HUMINT)'],
    civilian:['Intelligence Analyst','Risk Analyst','Corporate Investigator','Fraud Investigator','Security Consultant','Compliance Officer','Research Analyst','Threat Intelligence'],
    careers:[
      {type:'govt',title:'IB / RAW Support Staff',sector:'Government · Intelligence',track:'risk',desc:'Intelligence Bureau and related agencies hire defence intelligence veterans for analysis roles.'},
      {type:'govt',title:'CBI / ED Investigation Officer',sector:'Government · Law Enforcement',track:'investigation',desc:'CBI, ED, NCB hire ex-intelligence personnel for investigation and surveillance roles.'},
      {type:'private',title:'Corporate Intelligence Analyst',sector:'Private · Consulting',track:'risk',desc:'Deloitte, KPMG, Control Risks hire for corporate intelligence and due diligence. ₹7–15 LPA.'},
      {type:'private',title:'Fraud Investigation Specialist',sector:'Private · BFSI',track:'investigation',desc:'Banks, insurance companies hire fraud investigators with military intelligence background. ₹6–12 LPA.'},
      {type:'private',title:'Cybersecurity Threat Analyst',sector:'Private · Cybersecurity',track:'cyber',desc:'Threat intelligence firms value HUMINT and strategic assessment skills from Army Intelligence.'},
      {type:'private',title:'Risk Management Consultant',sector:'Private · Consulting',track:'risk',desc:'EY, PWC, Accenture hire risk analysts with structured reporting and analytical skills.'},
      {type:'psu',title:'DRDO Intelligence Support',sector:'Public Sector · DRDO',track:'risk',desc:'DRDO research labs hire technical intelligence support staff for sensitive defence projects.'},
      {type:'private',title:'Due Diligence Researcher',sector:'Private · Legal / Finance',track:'risk',desc:'Law firms and PE firms hire structured report writers for background and entity verification.'},
    ],
    exams:[
      {name:'SSC CGL (Inspector)',body:'SSC',post:'Income Tax Inspector / CBI',status:'eligible'},
      {name:'UPSC CAPF AC',body:'UPSC',post:'Assistant Commandant',status:'eligible'},
      {name:'IB ACIO (Grade II)',body:'MHA',post:'Assistant Central Intelligence Officer',status:'eligible'},
      {name:'State Police SI',body:'State PSC',post:'Sub-Inspector',status:'eligible'},
      {name:'CBI Sub-Inspector',body:'SSC',post:'Sub-Inspector (CBI)',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'Legal & Investigation Fundamentals',desc:'Complete a course in criminal law basics, investigation procedures, and evidence documentation.',tags:['Law','Investigation','Certificate']},
      {phase:'Month 2–3',title:'UPSC / SSC CGL Prep',desc:'Target IB ACIO and SSC CGL Inspector. These align directly with intelligence skills.',tags:['UPSC','IB ACIO','SSC CGL']},
      {phase:'Month 3–5',title:'Private Sector Apply',desc:'Apply to corporate intelligence firms, BFSI fraud departments, and risk consulting companies.',tags:['Corporate','KPMG','Deloitte']},
      {phase:'Month 6',title:'Interview & Placement',desc:'Case study interviews, written assessment tests, and psychometric evaluations.',tags:['Interview','Assessment','Offer']},
    ],
    certs:[
      {title:'Certified Fraud Examiner (Foundation)',body:'ACFE',duration:'3 Months',tag:'Paid'},
      {title:'Diploma in Criminology',body:'IGNOU',duration:'6 Months',tag:'Low Cost'},
      {title:'OSINT & Digital Investigation',body:'Coursera',duration:'4 Weeks',tag:'Paid'},
    ]
  },
  // Army: Security / Military Police
  ArmySecurity: {
    military:['Security Operations','Law Enforcement','Investigation','Crowd Control','Escort Duty','Security Protocols','Crime Scene Management','Witness Handling'],
    civilian:['Security Supervisor','Corporate Security Manager','Bodyguard / Executive Protection','Loss Prevention Officer','Event Security Head','Prison Officer','Traffic Marshal','Security Trainer'],
    careers:[
      {type:'govt',title:'CAPF / CISF Officer',sector:'Government · MHA',track:'command',desc:'CISF, CRPF, BSF, SSB, ITBP — ideal for military police background with law enforcement skills.'},
      {type:'govt',title:'State Police Sub-Inspector',sector:'Government · State Police',track:'command',desc:'Direct lateral entry for ex-defence in many states. SI / ASI via state police boards.'},
      {type:'psu',title:'NDRF Rescue Team',sector:'Public Sector · MHA',track:'rescue',desc:'National Disaster Response Force values crisis management and command experience.'},
      {type:'private',title:'Corporate Security Head',sector:'Private · BFSI / IT Parks',track:'securityLead',desc:'Banks, IT parks, malls hire ex-Army security as security managers. ₹4–8 LPA.'},
      {type:'private',title:'Bodyguard / VIP Protection',sector:'Private · HNI / Celebrities',track:'protection',desc:'High-net-worth individuals and celebrities hire trained Army Security personnel. ₹6–15 LPA.'},
      {type:'private',title:'G4S / SIS / Securitas Supervisor',sector:'Private · Security Agencies',track:'security',desc:'Leading private security agencies offer leadership roles. Immediate hiring. ₹3–5 LPA.'},
      {type:'private',title:'Loss Prevention Manager',sector:'Private · Retail',track:'security',desc:'Reliance Retail, DMart, Walmart India hire loss prevention officers for store security.'},
      {type:'private',title:'Airport / Metro Security',sector:'Private · Transport Security',track:'screening',desc:'CISF-contracted private firms and airport security agencies hire trained personnel.'},
    ],
    exams:[
      {name:'UPSC CAPF AC',body:'UPSC',post:'Assistant Commandant',status:'eligible'},
      {name:'SSC GD Constable',body:'SSC',post:'Constable GD',status:'eligible'},
      {name:'CISF Head Constable',body:'CISF',post:'Head Constable',status:'eligible'},
      {name:'State Police SI',body:'State PSC',post:'Sub-Inspector',status:'eligible'},
      {name:'Delhi Police Head Constable',body:'SSC',post:'Head Constable',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1–2',title:'CAPF Written Preparation',desc:'Study GS, English, Essay and Reasoning. Use CAPF previous year papers. CISF direct entry available.',tags:['CAPF','CISF','GS']},
      {phase:'Month 3',title:'Physical Training',desc:'Prepare 100m run, long jump, shot put. Maintain peak physical fitness for CAPF physicals.',tags:['PT','Physical','Fitness']},
      {phase:'Month 4',title:'Private Security Applications',desc:'Apply to G4S, SIS, Securitas for immediate supervisor roles. Parallel income while exam prep.',tags:['G4S','SIS','Security']},
      {phase:'Month 5–6',title:'Exam & Interview',desc:'Appear for CAPF AC exam, personality test, medical examination.',tags:['Exam','Interview','Medical']},
    ],
    certs:[
      {title:'Security Supervisor Certification',body:'NSDC / PSSAI',duration:'6 Weeks',tag:'Paid'},
      {title:'First Aid & Emergency Response',body:'Red Cross India',duration:'2 Weeks',tag:'Free'},
      {title:'Disaster Management Certificate',body:'NDMA / IGNOU',duration:'3 Months',tag:'Free'},
    ]
  },
  // Army: Artillery
  ArmyArtillery: {
    military:['Heavy Weapons Systems','Targeting & Fire Control','Ballistics Calculation','Team Coordination','Safety Compliance','Sensor Operations','RADAR Systems','Combat Planning'],
    civilian:['Weapons Systems Analyst','Defence Contractor','Project Coordinator','Safety & Compliance Officer','Technical Trainer','Operations Manager','RADAR Technician','QA Inspector'],
    careers:[
      {type:'govt',title:'DRDO Weapons Researcher',sector:'Government · DRDO',track:'electronics',desc:'DRDO labs hire Army Artillery veterans for weapons development and testing support.'},
      {type:'govt',title:'Ordnance Factory Employee',sector:'Government · OFB',track:'equipment',desc:'Ordnance Factory Board hires weapons-trained personnel for production and QA roles.'},
      {type:'psu',title:'HAL / BEL Technical Staff',sector:'Public Sector · Defence PSU',track:'electronics',desc:'Hindustan Aeronautics Limited and Bharat Electronics Limited value weapons systems expertise.'},
      {type:'private',title:'Defence Contractor – Tata / L&T',sector:'Private · Defence',track:'project',desc:'Tata Advanced Systems, L&T Defence, BrahMos Aerospace hire experienced Artillery veterans.'},
      {type:'private',title:'Safety & Compliance Officer',sector:'Private · Mining / Explosives',track:'safety',desc:'Explosives and mining companies value ballistics and safety compliance expertise. ₹5–9 LPA.'},
      {type:'private',title:'Technical Trainer – Defence Academy',sector:'Private · Training Institutes',track:'training',desc:'Private defence academies and security training centres hire experienced trainers. ₹4–7 LPA.'},
      {type:'private',title:'RADAR / Sensor Technician',sector:'Private · Aviation / Defence',track:'electronics',desc:'Aviation and defence electronics firms hire for RADAR maintenance and operation support.'},
      {type:'private',title:'Project Coordinator – Manufacturing',sector:'Private · Manufacturing',track:'project',desc:'Manufacturing firms value the precision, coordination, and compliance mindset of Artillery veterans.'},
    ],
    exams:[
      {name:'DRDO Technical Assistant',body:'DRDO',post:'Technical Assistant B',status:'eligible'},
      {name:'OFB Trade Apprentice',body:'OFB',post:'Semi-Skilled Worker',status:'eligible'},
      {name:'HAL Technician (Mechanical)',body:'HAL',post:'Technician Apprentice',status:'eligible'},
      {name:'SSC JE (Technical)',body:'SSC',post:'Junior Engineer',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
    ],
    roadmap:[
      {phase:'Month 1',title:'Identify Target Sector',desc:'Choose between Defence PSU track (DRDO/HAL) or private defence contractor route (Tata, L&T).',tags:['DRDO','HAL','Strategy']},
      {phase:'Month 2–3',title:'Domain Certification',desc:'Get AutoCAD, technical drawing, or explosives safety certification relevant to chosen sector.',tags:['AutoCAD','Safety','Certificate']},
      {phase:'Month 3–5',title:'Apply to PSUs + Private Defence',sector:'Defence PSU / Private',desc:'Submit applications to DRDO, OFB, HAL and simultaneously to Tata Advanced Systems, L&T Defence.',tags:['DRDO','Tata','L&T']},
      {phase:'Month 6',title:'Interview & Placement',desc:'Technical interviews, background verification, and security clearance formalities.',tags:['Interview','Clearance','Offer']},
    ],
    certs:[
      {title:'Explosives Safety Management',body:'PESO / DGMS',duration:'2 Months',tag:'Paid'},
      {title:'AutoCAD for Technical Drawings',body:'NSDC / Coursera',duration:'6 Weeks',tag:'Low Cost'},
      {title:'Quality Assurance Fundamentals',body:'ASQ / Coursera',duration:'4 Weeks',tag:'Paid'},
    ]
  },

  // ── NAVY ROLES ──────────────────────────────────────────────────────────
  NavySeaman: {
    military:['Seamanship','Navigation','Deck Operations','Rigging','Watch Keeping','Maritime Safety','Anchor Handling','Cargo Operations'],
    civilian:['Merchant Navy Sailor','Deck Hand','Port Operations Staff','Maritime Safety Officer','Harbour Pilot Assistant','Shipping Agent','Tug Boat Crew','Offshore Platform Worker'],
    careers:[
      {type:'psu',title:'Cochin / Mumbai Port Trust Staff',sector:'Public Sector · Port Trust',track:'seafarer',desc:'Major Port Trusts (Mumbai, JNPT, Cochin, Chennai) hire trained seamen for port operations.'},
      {type:'govt',title:'Indian Coast Guard',sector:'Government · Defence',track:'navigation',desc:'Coast Guard directly absorbs trained Navy personnel for maritime patrol and rescue roles.'},
      {type:'private',title:'Merchant Navy – Shipping Corp',sector:'Private · Shipping',track:'navigation',desc:'Shipping Corporation of India, Maersk, MSC hire trained sailors for merchant vessels. ₹6–15 LPA+'},
      {type:'private',title:'Offshore Platform Crew',sector:'Private · Oil & Gas',track:'seafarer',desc:'ONGC, Reliance, and international offshore companies hire trained deckhands. ₹8–18 LPA.'},
      {type:'private',title:'Marine Safety Officer',sector:'Private · Shipping / Ports',track:'safety',desc:'IMO-certified safety officers are in high demand across shipping and port industries worldwide.'},
      {type:'private',title:'Harbour Tugboat Crew',sector:'Private · Port Services',track:'seafarer',desc:'Port service companies hire experienced seamen for tug, barge, and harbour support operations.'},
      {type:'private',title:'Yacht / Cruise Ship Crew',sector:'Private · Tourism / Luxury',track:'seafarer',desc:'Luxury cruise lines and yacht charter companies hire trained sailors with seamanship skills.'},
      {type:'private',title:'Hydrographic Survey Technician',sector:'Private · Maritime Survey',track:'survey',desc:'Marine survey companies hire for bathymetric and hydrographic survey vessel operations.'},
    ],
    exams:[
      {name:'Indian Coast Guard Navik (GD)',body:'Coast Guard',post:'Navik General Duty',status:'eligible'},
      {name:'Merchant Navy GP Rating',body:'DG Shipping',post:'GP Rating Officer',status:'eligible'},
      {name:'Port Trust Recruitment',body:'MoPSW / Port Trust',post:'Dock Worker / Officer',status:'eligible'},
      {name:'ONGC Offshore Technician',body:'ONGC',post:'Offshore Support Staff',status:'eligible'},
      {name:'SSC GD Constable',body:'SSC',post:'Constable GD',status:'partial'},
    ],
    roadmap:[
      {phase:'Month 1',title:'IMO / DG Shipping Certification',desc:'Complete STCW (Standards of Training) certification from DG Shipping — mandatory for all merchant navy roles.',tags:['STCW','DG Shipping','Mandatory']},
      {phase:'Month 2–3',title:'Merchant Navy Applications',desc:'Apply to SCI, Maersk, MSC for sailor roles. Simultaneously apply to Port Trusts for shore-based roles.',tags:['SCI','Maersk','Port Trust']},
      {phase:'Month 3–4',title:'Offshore Industry Campaign',desc:'Register on rigzone.com and apply to ONGC, Reliance for offshore deck crew positions.',tags:['Offshore','ONGC','Rigzone']},
      {phase:'Month 5–6',title:'Sea Time + Upgrade',desc:'Accumulate sea time for next certificate upgrade. Apply for Coast Guard simultaneously.',tags:['Sea Time','Upgrade','Coast Guard']},
    ],
    certs:[
      {title:'STCW Basic Safety Training',body:'DG Shipping Approved Institute',duration:'1 Month',tag:'Paid'},
      {title:'Advanced Firefighting (STCW)',body:'DG Shipping',duration:'1 Week',tag:'Paid'},
      {title:'Survival Craft & Rescue Boat',body:'DG Shipping',duration:'1 Week',tag:'Paid'},
    ]
  },
  NavyTechnical: {
    military:['Marine Engineering','Mechanical Systems','Electrical Maintenance','Engine Room Operations','Hydraulics','Technical Troubleshooting','Propulsion Systems','Damage Control'],
    civilian:['Marine Engineer','Mechanical Maintenance Engineer','Electrical Engineer','Engine Room Officer','Offshore Mechanical Technician','Power Plant Operator','Industrial Maintenance Tech','Service Engineer'],
    careers:[
      {type:'govt',title:'GRSE / MDL Naval Shipyard',sector:'Government · Defence PSU',track:'marine',desc:'Garden Reach Shipbuilders (GRSE) and Mazagon Dock (MDL) hire trained Marine Engineers for shipbuilding.'},
      {type:'psu',title:'ONGC / GAIL Offshore Technician',sector:'Public Sector · Oil & Gas',track:'marine',desc:'ONGC, GAIL, HPCL hire marine mechanical technicians for offshore platform operations.'},
      {type:'private',title:'Offshore Platform Engineer',sector:'Private · Oil & Gas / Marine',track:'marine',desc:'Reliance, Vedanta, and international offshore operators hire qualified marine engineers. ₹10–20 LPA.'},
      {type:'private',title:'Marine Service Engineer',sector:'Private · Shipping',track:'marine',desc:'Wartsila, MAN Energy, Cummins Marine hire for onboard and dockside engine service. ₹6–12 LPA.'},
      {type:'private',title:'Power Plant Operator',sector:'Private · Energy',track:'equipment',desc:'Thermal power plants and gas turbine stations hire trained mechanical and electrical staff. ₹5–9 LPA.'},
      {type:'private',title:'Industrial Maintenance Tech',sector:'Private · Manufacturing',track:'maintenance',desc:'Siemens, ABB, Thermax hire for plant maintenance and breakdown repair. ₹4–8 LPA.'},
      {type:'private',title:'Drydock Repair Technician',sector:'Private · Shipyards',track:'marine',desc:'Private shipyards (Pipavav, ABG Shipyard) hire experienced marine technicians for repair work.'},
      {type:'private',title:'HVAC / Refrigeration Engineer',sector:'Private · Facilities / Marine',track:'maintenance',desc:'Marine HVAC expertise translates directly to commercial and industrial refrigeration roles.'},
    ],
    exams:[
      {name:'DRDO Junior Research Fellow',body:'DRDO',post:'JRF / Technical Staff',status:'partial'},
      {name:'ONGC Technical Assistant',body:'ONGC',post:'Technical Assistant B',status:'eligible'},
      {name:'MDL / GRSE Apprentice',body:'MoD PSU',post:'Apprentice Technician',status:'eligible'},
      {name:'SSC JE (Mechanical)',body:'SSC',post:'Junior Engineer',status:'eligible'},
      {name:'NLC / NTPC Trainee',body:'PSU',post:'Plant Technician',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'Marine Engineer Officer Certification',desc:'Obtain Class 4 Marine Engineer Officer (MEO) certificate from DG Shipping for merchant navy eligibility.',tags:['MEO','DG Shipping','Class 4']},
      {phase:'Month 2–3',title:'PSU + Shipyard Applications',desc:'Apply to GRSE, MDL, ONGC, GAIL through official portals. Prepare mechanical/electrical technical papers.',tags:['GRSE','ONGC','MDL']},
      {phase:'Month 3–5',title:'Offshore & Private Sector',desc:'Register on rigzone.com, Naukri. Apply to Wartsila, MAN Energy, offshore operators for marine roles.',tags:['Offshore','Wartsila','Rigzone']},
      {phase:'Month 6',title:'Interview & Sea Time',desc:'Technical interviews, class/certification verification, and offshore safety induction (BOSIET).',tags:['Interview','BOSIET','Offer']},
    ],
    certs:[
      {title:'MEO Class 4 Certificate',body:'DG Shipping',duration:'6 Months',tag:'Paid'},
      {title:'BOSIET (Offshore Safety)',body:'Opito Approved',duration:'3 Days',tag:'Paid'},
      {title:'Diesel Engine Maintenance',body:'Cummins / NSDC',duration:'6 Weeks',tag:'Paid'},
    ]
  },
  NavySignals: {
    military:['Maritime Communications','Radio Operations','Satellite Systems','Electronic Warfare','Naval Codes & Cipher','IT Systems','RADAR Operation','Electronic Intelligence'],
    civilian:['Telecom Engineer','Network Administrator','Satellite Communications Tech','Cybersecurity Analyst','IT Support Engineer','RADAR Systems Technician','Signal Processing Analyst','Electronic Warfare Consultant'],
    careers:[
      {type:'govt',title:'ISRO Ground Station Operator',sector:'Government · ISRO',track:'satellite',desc:'ISRO ground stations and INSAT control facilities hire Naval Signals personnel for satellite comms.'},
      {type:'psu',title:'BSNL / MTNL Telecom Officer',sector:'Public Sector · Telecom',track:'telecom',desc:'BSNL and MTNL hire experienced signals personnel for network operations and maintenance.'},
      {type:'private',title:'Cybersecurity Analyst',sector:'Private · IT / Defence',track:'cyber',desc:'KPMG, Deloitte, IBM Security, TCS hire Naval Signals veterans for advanced cyber roles. ₹7–15 LPA.'},
      {type:'private',title:'Satellite Communications Engineer',sector:'Private · Telecom / Space',track:'satellite',desc:'Intelsat, SES, ISRO-partner firms hire for satellite uplink/downlink and ground segment ops.'},
      {type:'private',title:'RADAR Systems Technician',sector:'Private · Aviation / Defence',track:'electronics',desc:'BEL, Bharat Electronics, and airport agencies hire RADAR-trained technicians. ₹5–10 LPA.'},
      {type:'private',title:'Maritime IT Specialist',sector:'Private · Shipping / Ports',track:'marineIT',desc:'Port IT systems, vessel management software companies hire maritime IT specialists.'},
      {type:'private',title:'Network Engineer – Jio / Airtel',sector:'Private · Telecom',track:'routing',desc:'Top telecom companies hire for field NE and NOC analyst roles. ₹5–10 LPA.'},
      {type:'private',title:'Electronic Warfare Consultant',sector:'Private · Defence Consulting',track:'satellite',desc:'Defence consulting firms and private security agencies value EW experience for advisory roles.'},
    ],
    exams:[
      {name:'ISRO Technical Assistant',body:'ISRO',post:'Technical Assistant',status:'eligible'},
      {name:'BSNL JTO',body:'BSNL',post:'Junior Telecom Officer',status:'eligible'},
      {name:'DRDO Technical Assistant',body:'DRDO',post:'Technical Assistant B',status:'eligible'},
      {name:'SSC CHSL / CGL',body:'SSC',post:'LDC / Inspector',status:'eligible'},
      {name:'BEL Trainee Engineer',body:'BEL',post:'Trainee Engineer',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'CCNA + Cybersecurity Cert',desc:'Get CCNA and CompTIA Security+. Opens doors in both telecom and cybersecurity. Online through Coursera.',tags:['CCNA','Security+','Coursera']},
      {phase:'Month 2–3',title:'Govt PSU Applications',desc:'Apply to ISRO, BSNL JTO, BEL, DRDO through official portals with technical domain focus.',tags:['ISRO','BSNL','BEL']},
      {phase:'Month 3–5',title:'Cybersecurity & Telecom Apply',desc:'Target IBM Security, TCS-Cyber, Jio/Airtel NOC teams with LinkedIn and Naukri campaigns.',tags:['IBM','TCS','Jio']},
      {phase:'Month 6',title:'Interview & Placement',desc:'Technical interviews with lab practicals, certification verification.',tags:['Interview','Lab','Offer']},
    ],
    certs:[
      {title:'CCNA – Cisco Networking',body:'Cisco / Coursera',duration:'3 Months',tag:'Paid'},
      {title:'CompTIA Security+',body:'CompTIA',duration:'2 Months',tag:'Paid'},
      {title:'Ethical Hacking Foundation',body:'EC-Council',duration:'6 Weeks',tag:'Paid'},
    ]
  },
  NavyMedical: {
    military:['Emergency Response','First Aid & Triage','Maritime Medicine','Patient Transport','Medical Records Management','Triage Protocols','Diving Medicine Assist','Mass Casualty Response'],
    civilian:['Paramedic / EMT','Naval Hospital Staff','Healthcare Coordinator','Ambulance Technician','Diving Medical Technician','Medical Records Officer','Public Health Worker','Hospital Admin'],
    careers:[
      {type:'govt',title:'Navy Hospital / INHS Staff',sector:'Government · Navy Medical',track:'care',desc:'Indian Naval Hospital Ships and shore establishments hire experienced Naval Medical Assistants.'},
      {type:'psu',title:'ESIC / CGHS Medical Staff',sector:'Public Sector · Health',track:'care',desc:'Employee State Insurance hospitals and CGHS hire maritime-trained medical support staff.'},
      {type:'private',title:'Apollo / Fortis Emergency Care',sector:'Private · Hospitals',track:'emergency',desc:'Corporate hospitals in coastal cities especially value maritime emergency medicine. ₹3–6 LPA.'},
      {type:'private',title:'Offshore Medical Technician',sector:'Private · Oil & Gas',track:'care',desc:'ONGC, Reliance offshore platforms and drilling rigs require certified medics. ₹8–14 LPA.'},
      {type:'private',title:'GVK EMRI / Ziqitza EMT',sector:'Private · Emergency Services',track:'emergency',desc:'108 ambulance operators hire trained paramedics with triage and mass casualty experience.'},
      {type:'private',title:'Cruise Ship Medical Staff',sector:'Private · Maritime / Tourism',track:'care',desc:'International cruise lines hire medics for onboard medical facilities. Tax-free packages. ₹6–12 LPA.'},
      {type:'private',title:'Hyperbaric / Dive Medicine Tech',sector:'Private · Diving / Marine',track:'care',desc:'Diving companies and hyperbaric chambers hire Navy Medical staff for diving medicine support.'},
      {type:'private',title:'Corporate HSE Medical Officer',sector:'Private · Ports / Shipping',track:'safety',desc:'Large port operators and shipping companies hire medical officers for health & safety compliance.'},
    ],
    exams:[
      {name:'ESIC MTS / Para-Medical Staff',body:'ESIC',post:'Para-Medical Staff',status:'eligible'},
      {name:'AIIMS Group B & C',body:'AIIMS',post:'Healthcare Support',status:'eligible'},
      {name:'SSC MTS / CHSL',body:'SSC',post:'Multi-Tasking Staff',status:'eligible'},
      {name:'State NHM Health Worker',body:'NHM',post:'ANM / Health Worker',status:'eligible'},
      {name:'Coast Guard Medical',body:'Coast Guard',post:'Navik (General Duty)',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'EMT & Offshore Medical Certs',desc:'Get EMT certification (St. John) and MFIRSTC (Maritime First Aid) for offshore medical roles.',tags:['EMT','MFIRSTC','Certificate']},
      {phase:'Month 2–3',title:'Hospital + Offshore Applications',desc:'Apply to corporate hospitals in coastal cities and ONGC/Reliance offshore medical positions.',tags:['Apollo','ONGC','Offshore']},
      {phase:'Month 3–4',title:'Govt Exam Preparation',desc:'Prepare for ESIC and AIIMS Group C/D exams. Coastal state NHM boards also have openings.',tags:['ESIC','AIIMS','NHM']},
      {phase:'Month 5–6',title:'Upskilling & Placement',desc:'Pursue B.Sc Nursing lateral entry or Diploma in Medical Lab Tech for career progression.',tags:['B.Sc','Upskill','Placement']},
    ],
    certs:[
      {title:'MFIRSTC – Maritime First Aid',body:'DG Shipping Approved',duration:'3 Days',tag:'Paid'},
      {title:'STCW Medical First Aid',body:'IMO / DG Shipping',duration:'1 Week',tag:'Paid'},
      {title:'Basic Life Support (BLS)',body:'American Heart Association',duration:'1 Day',tag:'Paid'},
    ]
  },
  NavyLogistics: {
    military:['Naval Supply Chain','Stores Management','Inventory Control','Requisition Handling','Documentation','Port Logistics','Naval Budget Administration','Procurement'],
    civilian:['Supply Chain Manager','Port Operations Manager','Procurement Officer','Warehouse Manager','Naval Logistics Consultant','Import-Export Executive','Shipping Documentation Officer','Freight Coordinator'],
    careers:[
      {type:'psu',title:'JNPT / Mumbai Port Operations',sector:'Public Sector · Port Trust',track:'freight',desc:'Major port trusts hire naval logistics staff for cargo handling and port operations management.'},
      {type:'govt',title:'DG Shipping / MoPSW Officer',sector:'Government · Shipping Ministry',track:'admin',desc:'Directorate General of Shipping and Maritime regulatory bodies hire naval logistics veterans.'},
      {type:'private',title:'Maersk / MSC Freight Operations',sector:'Private · Global Shipping',track:'freight',desc:'Maersk, MSC, CMA CGM hire for port agent and freight operations roles. ₹6–12 LPA.'},
      {type:'private',title:'Amazon / Flipkart Import-Export',sector:'Private · E-Commerce',track:'freight',desc:'E-commerce companies with international supply chains value naval logistics expertise.'},
      {type:'private',title:'Freight Forwarding Executive',sector:'Private · Logistics',track:'freight',desc:'Agility Logistics, Kuehne+Nagel, DB Schenker hire for ocean freight coordination. ₹5–10 LPA.'},
      {type:'private',title:'Customs Documentation Officer',sector:'Private · Trade / Logistics',track:'admin',desc:'Import/export firms and customs brokers hire for documentation and regulatory compliance.'},
      {type:'private',title:'Warehouse Manager – Port Zone',sector:'Private · FMCG / Warehousing',track:'warehouse',desc:'Warehouses near port zones (JNPT, Mundra) hire experienced supply chain managers.'},
      {type:'private',title:'Ship Chandling & Procurement',sector:'Private · Marine Services',track:'purchasing',desc:'Ship chandling companies supplying vessels hire for procurement and supply coordination.'},
    ],
    exams:[
      {name:'Port Trust (MoPSW) Staff',body:'MoPSW',post:'Operations / Admin Staff',status:'eligible'},
      {name:'FCI Management Trainee',body:'FCI',post:'MT (Logistics)',status:'eligible'},
      {name:'SSC CGL',body:'SSC',post:'Inspector / Officer',status:'eligible'},
      {name:'CWC Superintendent',body:'CWC',post:'Warehouse Superintendent',status:'eligible'},
      {name:'RRB NTPC (Goods Guard)',body:'RRB',post:'Goods Guard',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'SCM + EXIM Certification',desc:'Get Supply Chain Management and Export-Import (EXIM) certification — valued in port and shipping sectors.',tags:['SCM','EXIM','Certificate']},
      {phase:'Month 2–3',title:'Port Trust + Shipping Apply',desc:'Apply to Port Trusts and Maersk, MSC, DHL for freight and port operations roles.',tags:['Port Trust','Maersk','DHL']},
      {phase:'Month 3–4',title:'Private Logistics Campaign',desc:'Apply on Naukri / LinkedIn for freight forwarding, warehouse manager, and customs roles.',tags:['Naukri','LinkedIn','Freight']},
      {phase:'Month 5',title:'Interview & Placement',desc:'Documentation verification, background check, and domain-specific interview rounds.',tags:['Interview','BGV','Offer']},
    ],
    certs:[
      {title:'EXIM Export-Import Management',body:'IIFT / NSDC',duration:'3 Months',tag:'Paid'},
      {title:'Customs & Regulatory Compliance',body:'NACIN',duration:'6 Weeks',tag:'Low Cost'},
      {title:'SAP SCM Foundation',body:'SAP / Coursera',duration:'2 Months',tag:'Paid'},
    ]
  },
  NavySecurity: {
    military:['Maritime Security','Law Enforcement at Sea','Investigation','Port Security','Access Control','Weapons Handling','Anti-Piracy Operations','Search & Seizure'],
    civilian:['Maritime Security Officer','Port Security Manager','Anti-Piracy Consultant','Coast Guard Auxiliary','Shipping Security Escort','Corporate Maritime Security','Offshore Security Specialist','Maritime Intelligence Analyst'],
    careers:[
      {type:'govt',title:'Indian Coast Guard',sector:'Government · Defence',track:'navigation',desc:'Coast Guard directly absorbs Navy Security personnel for maritime patrol and law enforcement.'},
      {type:'govt',title:'Customs / DRI Intelligence',sector:'Government · Finance Min',track:'investigation',desc:'Directorate of Revenue Intelligence and Customs hire maritime law enforcement veterans.'},
      {type:'psu',title:'Port Security Force',sector:'Public Sector · Port Authority',track:'maritime',desc:'CISF Port Units and Port Trust Security hire trained naval security personnel.'},
      {type:'private',title:'Anti-Piracy Security Officer',sector:'Private · Shipping',track:'maritime',desc:'International shipping companies hire armed maritime security escorts for high-risk voyages. ₹10–25 LPA.'},
      {type:'private',title:'Offshore Security Specialist',sector:'Private · Oil & Gas',track:'maritime',desc:'ONGC, Reliance, and international offshore operators hire for platform and vessel security.'},
      {type:'private',title:'Corporate Maritime Security Head',sector:'Private · Shipping / Ports',track:'maritime',desc:'Shipping conglomerates hire security managers with maritime law enforcement background.'},
      {type:'private',title:'Maritime Intelligence Analyst',sector:'Private · Security Consulting',track:'risk',desc:'Risk consulting firms (Control Risks, Dryad Global) hire maritime intelligence analysts.'},
      {type:'private',title:'Port / Dock Security Supervisor',sector:'Private · Port Services',track:'maritime',desc:'Private container terminals (DP World, APM Terminals) hire security supervisors for gate control.'},
    ],
    exams:[
      {name:'Coast Guard Navik / Yantrik',body:'Coast Guard',post:'Navik / Yantrik',status:'eligible'},
      {name:'CISF Constable (Port Unit)',body:'CISF',post:'Constable Tradesmen',status:'eligible'},
      {name:'Customs Inspector',body:'SSC',post:'Inspector (Central Excise)',status:'eligible'},
      {name:'SSC GD Constable',body:'SSC',post:'Constable GD',status:'eligible'},
      {name:'State Marine Police',body:'State',post:'Marine Police Constable',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'PMSC / Maritime Security Cert',desc:'Get STCW Ship Security Officer (SSO) or PMSC armed security certification for anti-piracy roles.',tags:['STCW SSO','PMSC','Certificate']},
      {phase:'Month 2–3',title:'Coast Guard + Customs Apply',desc:'Apply to Indian Coast Guard and Customs/DRI for immediate maritime law enforcement roles.',tags:['Coast Guard','Customs','DRI']},
      {phase:'Month 3–5',title:'Anti-Piracy & Offshore Apply',sector:'Maritime Security',desc:'Apply to international anti-piracy firms (G4S Maritime, MAST) and offshore security operators.',tags:['Anti-Piracy','G4S','Offshore']},
      {phase:'Month 6',title:'Placement & Deployment',desc:'Security clearance, medical fitness, BOSIET certification for offshore deployments.',tags:['Clearance','BOSIET','Deployment']},
    ],
    certs:[
      {title:'Ship Security Officer (STCW)',body:'DG Shipping',duration:'3 Days',tag:'Paid'},
      {title:'BOSIET – Offshore Safety',body:'Opito',duration:'3 Days',tag:'Paid'},
      {title:'Armed Security for Vessels (PMSC)',body:'BIMCO',duration:'1 Week',tag:'Paid'},
    ]
  },
  NavyAviation: {
    military:['Aircraft Maintenance','Aviation Safety','Ground Support Operations','Pre-flight Checks','Technical Inspection','Air Operations','FOD Prevention','Aircraft Marshalling'],
    civilian:['Aircraft Maintenance Engineer','Aviation Safety Officer','Ground Crew Supervisor','DGCA Licensed AME','MRO Technician','Airport Operations Officer','Avionics Technician','Air Traffic Support'],
    careers:[
      {type:'govt',title:'HAL Aircraft Maintenance',sector:'Government · HAL',track:'aircraft',desc:'Hindustan Aeronautics Limited hires experienced aviation maintenance staff for aircraft overhaul.'},
      {type:'govt',title:'AAI Airport Operations',sector:'Government · AAI',track:'ground',desc:'Airports Authority of India hires aviation support staff for airfield operations and safety.'},
      {type:'psu',title:'Air India Engineering',sector:'Public Sector · Air India',track:'aircraft',desc:'Air India MRO division hires qualified aircraft maintenance technicians. DGCA AME preferred.'},
      {type:'private',title:'IndiGo / SpiceJet AME / Technician',sector:'Private · Airlines',track:'aircraft',desc:'IndiGo, SpiceJet, Air Arabia hire DGCA-licensed AME and aircraft technicians. ₹6–14 LPA.'},
      {type:'private',title:'Aviation MRO Engineer',sector:'Private · MRO',track:'aircraft',desc:'GMR Aviation MRO, Air Works, Lufthansa Technik India hire Navy Aviation veterans. ₹5–12 LPA.'},
      {type:'private',title:'Avionics Technician',sector:'Private · Defence / Aviation',track:'avionics',desc:'Tata Advanced Systems, Bharat Electronics hire avionics technicians for defence platforms.'},
      {type:'private',title:'Drone Maintenance Technician',sector:'Private · UAV / AgriTech',sector:'Private · Drone Industry',track:'electronics',desc:'Fast-growing drone sector (ideaForge, Garuda) hires aviation maintenance staff for UAV fleets.'},
      {type:'private',title:'Airport Ground Services',sector:'Private · Ground Handling',track:'ground',desc:'Air India SATS, Celebi, Bird Group hire ground support staff at major Indian airports.'},
    ],
    exams:[
      {name:'HAL Technician Apprentice',body:'HAL',post:'Apprentice Technician',status:'eligible'},
      {name:'AAI Junior Executive (Technical)',body:'AAI',post:'Junior Executive',status:'eligible'},
      {name:'Air Force AFCAT (Technical)',body:'IAF',post:'Technical Officer',status:'partial'},
      {name:'DRDO Junior Research',body:'DRDO',post:'Technical Staff',status:'eligible'},
      {name:'SSC JE (Technical)',body:'SSC',post:'Junior Engineer',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'DGCA AME License Application',desc:'Apply for DGCA Aircraft Maintenance Engineer license via conversion of military aviation experience. Category B1/B2.',tags:['DGCA','AME','License']},
      {phase:'Month 2–3',title:'MRO + Airline Applications',desc:'Apply to IndiGo, SpiceJet, Air Works MRO, GMR Aviation. LinkedIn profile highlighting aircraft types.',tags:['IndiGo','Air Works','GMR']},
      {phase:'Month 3–4',title:'HAL + AAI Applications',desc:'Apply to HAL Technician and AAI Junior Executive (Technical) through official portals.',tags:['HAL','AAI','DRDO']},
      {phase:'Month 5–6',title:'License + Placement',desc:'Complete DGCA AME type rating course. Join employer with structured upgrade pathway.',tags:['AME','Type Rating','Placement']},
    ],
    certs:[
      {title:'DGCA AME License (B1/B2)',body:'DGCA India',duration:'3–6 Months',tag:'Paid'},
      {title:'Aviation Safety Management',body:'IATA / Coursera',duration:'6 Weeks',tag:'Paid'},
      {title:'Drone Pilot License (RPAS)',body:'DGCA India',duration:'1 Month',tag:'Low Cost'},
    ]
  },
  NavySubmarine: {
    military:['Submarine Systems','Pressure Management','Navigation','Sonar Operations','Emergency Procedures','Teamwork under Extreme Pressure','Electrical Systems','Damage Control'],
    civilian:['Underwater Systems Engineer','Subsea Technician','Marine Systems Analyst','Offshore Safety Engineer','Hydrographic Survey Tech','Saturation Diver','Submarine Cable Technician','Defence R&D Engineer'],
    careers:[
      {type:'govt',title:'DRDO Underwater Systems',sector:'Government · DRDO',track:'electronics',desc:'DRDO Naval Systems labs hire submarine veterans for underwater weapon and sonar development.'},
      {type:'psu',title:'ONGC Offshore / Subsea',sector:'Public Sector · Oil & Gas',track:'marine',desc:'ONGC subsea division and offshore platforms value submarine-trained pressure management skills.'},
      {type:'private',title:'Subsea / ROV Technician',sector:'Private · Oil & Gas / Marine',track:'marine',desc:'Oceaneering, TechnipFMC, Fugro hire submarine personnel as ROV and subsea technicians. ₹12–25 LPA.'},
      {type:'private',title:'Saturation Diver',sector:'Private · Offshore',track:'seafarer',desc:'Commercial saturation diving companies value pressure management experience. High-paying global roles.'},
      {type:'private',title:'Submarine Cable Tech',sector:'Private · Telecom / Marine',track:'telecom',desc:'Alcatel Submarine Networks, SubCom hire for cable laying vessel operations and maintenance.'},
      {type:'private',title:'Marine Survey Hydrographer',sector:'Private · Survey',track:'survey',desc:'Fugro, Teledyne, DOF hire for hydrographic and bathymetric survey operations globally.'},
      {type:'private',title:'Defence Systems Consultant',sector:'Private · Defence Tech',track:'project',desc:'Private defence contractors value submarine systems expertise for R&D and testing support.'},
      {type:'private',title:'Emergency Response Specialist',sector:'Private · Industrial Safety',track:'rescue',desc:'High-pressure industrial environments value submarine-trained emergency management expertise.'},
    ],
    exams:[
      {name:'DRDO Junior Research Fellow',body:'DRDO',post:'JRF / Technical Staff',status:'eligible'},
      {name:'ONGC Offshore Technical',body:'ONGC',post:'Technical Assistant',status:'eligible'},
      {name:'HAL Systems Engineer',body:'HAL',post:'Apprentice Engineer',status:'eligible'},
      {name:'NIO Research Support',body:'CSIR-NIO',post:'Research Support Staff',status:'partial'},
      {name:'Coast Guard Yantrik',body:'Coast Guard',post:'Yantrik (Technical)',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'Offshore Safety + ROV Training',desc:'Get BOSIET offshore survival and ROV Pilot Technician certification — opens high-paying subsea roles globally.',tags:['BOSIET','ROV','Subsea']},
      {phase:'Month 2–3',title:'DRDO + ONGC Applications',desc:'Apply to DRDO Naval labs and ONGC subsea division. These are the best direct matches for submarine skills.',tags:['DRDO','ONGC','Subsea']},
      {phase:'Month 3–5',title:'International Offshore Market',desc:'Register on rigzone.com, apply to Oceaneering, TechnipFMC for ROV technician and subsea roles.',tags:['Oceaneering','Rigzone','Global']},
      {phase:'Month 6',title:'Certification + Placement',desc:'Complete ROV or commercial diver certification upgrade. Join employer with offshore rotation schedule.',tags:['ROV','Diver','Rotation']},
    ],
    certs:[
      {title:'BOSIET – Offshore Safety',body:'Opito',duration:'3 Days',tag:'Paid'},
      {title:'ROV Pilot Technician',body:'IMCA',duration:'3 Months',tag:'Paid'},
      {title:'Hydrographic Surveyor',body:'FIG / IHO Category B',duration:'6 Months',tag:'Paid'},
    ]
  },

  // ── AIR FORCE ROLES ──────────────────────────────────────────────────────
  IAFTechnical: {
    military:['Aircraft Maintenance','Airframe Repair','Engine Overhaul','Technical Inspection','Avionics','Safety Standards','NDT Inspection','Aircraft Systems'],
    civilian:['DGCA-Licensed AME','Aircraft Maintenance Engineer','Avionics Technician','MRO Technician','Aviation Safety Officer','Quality Inspector','Defence Systems Tech','Drone Technician'],
    careers:[
      {type:'govt',title:'HAL Aircraft Maintenance',sector:'Government · HAL',track:'aircraft',desc:'HAL hires IAF Technical veterans for aircraft overhaul and production support. Direct skills match.'},
      {type:'govt',title:'AAI / DGCA Technical Officer',sector:'Government · AAI / DGCA',track:'aircraft',desc:'Airports Authority and DGCA hire licensed AMEs for airworthiness inspection and oversight.'},
      {type:'psu',title:'Air India Engineering / MRO',sector:'Public Sector · Air India',track:'aircraft',desc:'Air India MRO and engineering services hire IAF Technical graduates. DGCA type rating required.'},
      {type:'private',title:'IndiGo / Go First AME',sector:'Private · Airlines',track:'aircraft',desc:'IndiGo, SpiceJet, Go First hire DGCA-licensed AME. Among highest-demand roles. ₹7–16 LPA.'},
      {type:'private',title:'Lufthansa Technik / Air Works MRO',sector:'Private · MRO',track:'aircraft',desc:'International MRO companies in India hire IAF Technical staff for aircraft overhaul. ₹6–14 LPA.'},
      {type:'private',title:'Avionics / Defence Systems Engineer',sector:'Private · Defence Tech',track:'avionics',desc:'Tata Advanced Systems, BEL, L&T Defence hire for avionics and integrated systems work.'},
      {type:'private',title:'Drone / UAV Maintenance Lead',sector:'Private · Drone Industry',track:'aircraft',desc:'Rapidly growing drone companies hire IAF Technical personnel for UAV fleet management. ₹5–10 LPA.'},
      {type:'private',title:'Ground Support Equipment Technician',sector:'Private · Ground Handling',track:'maintenance',desc:'Airport ground handling companies hire IAF Technical staff for GSE maintenance.'},
    ],
    exams:[
      {name:'DGCA AME License (B1/B2)',body:'DGCA',post:'Aircraft Maintenance Engineer',status:'eligible'},
      {name:'HAL Technician Apprentice',body:'HAL',post:'Apprentice Technician',status:'eligible'},
      {name:'AAI Junior Executive (Technical)',body:'AAI',post:'Junior Executive',status:'eligible'},
      {name:'DRDO Technical Assistant',body:'DRDO',post:'Technical Assistant B',status:'eligible'},
      {name:'BEL Trainee Engineer',body:'BEL',post:'Trainee Engineer',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'DGCA AME License Conversion',desc:'Apply for DGCA AME License (Category B1/B2) conversion — IAF Technical experience significantly reduces the process.',tags:['DGCA','AME','Category B']},
      {phase:'Month 2–3',title:'Airline + MRO Applications',desc:'Apply to IndiGo, SpiceJet, Lufthansa Technik India, Air Works with DGCA license. Highest demand segment.',tags:['IndiGo','Lufthansa','Air Works']},
      {phase:'Month 3–4',title:'HAL + Defence PSU Apply',desc:'Apply to HAL, BEL, DRDO for defence aviation roles. Govt stability with good pay.',tags:['HAL','BEL','DRDO']},
      {phase:'Month 5–6',title:'Type Rating + Placement',desc:'Complete fleet type rating for specific aircraft. Join employer and build flight hours log.',tags:['Type Rating','Fleet','Placement']},
    ],
    certs:[
      {title:'DGCA AME License B1 (Airframe)',body:'DGCA India',duration:'3–6 Months',tag:'Paid'},
      {title:'NDT Level II Certification',body:'NDE Society of India',duration:'2 Months',tag:'Paid'},
      {title:'Drone Pilot License (RPAS)',body:'DGCA India',duration:'1 Month',tag:'Low Cost'},
    ]
  },
  IAFLogistics: {
    military:['Air Force Logistics','Accounts Management','Supply Chain','Documentation','Stores Management','Procurement','Budget Administration','Asset Tracking'],
    civilian:['Supply Chain Manager','Accounts Officer','Procurement Manager','Warehouse Manager','Finance Analyst','Logistics Coordinator','Inventory Analyst','ERP Specialist'],
    careers:[
      {type:'psu',title:'Air India Cargo / Logistics',sector:'Public Sector · Air India',track:'freight',desc:'Air India cargo operations and logistics departments hire IAF Logistics staff.'},
      {type:'govt',title:'DGCA / AAI Administrative Staff',sector:'Government · AAI / DGCA',track:'admin',desc:'Airports Authority administrative and logistics roles align well with IAF Logistics background.'},
      {type:'private',title:'Blue Dart / FedEx Air Cargo Mgr',sector:'Private · Air Cargo',track:'freight',desc:'Blue Dart, FedEx, DHL Express hire experienced air cargo and logistics managers. ₹6–12 LPA.'},
      {type:'private',title:'Airport Retail / Airside Ops',sector:'Private · Airport Retail',track:'ground',desc:'DUFRY, Flemingo, and airport concession managers hire for airside operations and accounts.'},
      {type:'private',title:'ERP / SAP Consultant (Logistics)',sector:'Private · IT / Consulting',track:'erp',desc:'SAP logistics module consultants are in high demand. IAF logistics experience + SAP = excellent profile.'},
      {type:'private',title:'Procurement Manager – Aviation',sector:'Private · Airlines / MRO',track:'sourcing',desc:'Airlines and MRO companies hire procurement managers for aircraft spares and consumables. ₹6–11 LPA.'},
      {type:'private',title:'E-Commerce Logistics Manager',sector:'Private · E-Commerce',track:'operations',desc:'Amazon Air, Flipkart, Delhivery hire logistics managers with strong documentation skills.'},
      {type:'private',title:'Finance & Accounts Executive',sector:'Private · Across Industries',track:'finance',desc:'IAF accounts management background translates to corporate finance and accounting roles. ₹4–8 LPA.'},
    ],
    exams:[
      {name:'FCI Management Trainee',body:'FCI',post:'MT (Accounts / Logistics)',status:'eligible'},
      {name:'SSC CGL',body:'SSC',post:'Auditor / Inspector',status:'eligible'},
      {name:'AAI Junior Executive (Admin)',body:'AAI',post:'Junior Executive',status:'eligible'},
      {name:'CWC Superintendent',body:'CWC',post:'Warehouse Superintendent',status:'eligible'},
      {name:'UPSC CDS',body:'UPSC',post:'Commission Officer',status:'partial'},
    ],
    roadmap:[
      {phase:'Month 1',title:'SAP & Tally Certification',desc:'Get SAP ERP (MM module) and Tally Prime certification. Immediately boosts eligibility for corporate logistics/accounts.',tags:['SAP','Tally','ERP']},
      {phase:'Month 2–3',title:'Air Cargo + E-Commerce Apply',desc:'Apply to Blue Dart, FedEx, DHL Express and Amazon, Flipkart for logistics manager roles.',tags:['Blue Dart','FedEx','Amazon']},
      {phase:'Month 3–4',title:'Govt PSU Applications',desc:'Apply to AAI, FCI, SSC CGL (Auditor track) for stable government logistics and accounts roles.',tags:['AAI','FCI','SSC CGL']},
      {phase:'Month 5–6',title:'Interview & Placement',desc:'Aptitude tests, document verification, and finance/logistics domain interview rounds.',tags:['Interview','SAP','Offer']},
    ],
    certs:[
      {title:'SAP ERP (MM/SD Logistics Module)',body:'SAP / Coursera',duration:'2 Months',tag:'Paid'},
      {title:'Tally Prime with GST',body:'Tally Education',duration:'6 Weeks',tag:'Low Cost'},
      {title:'Certified Supply Chain Professional',body:'APICS',duration:'3 Months',tag:'Paid'},
    ]
  },
  IAFSignals: {
    military:['Airfield Communications','RADAR Operations','Electronic Warfare','Network Setup','IT Systems','Signal Analysis','IFF Systems','Satcom Operations'],
    civilian:['RADAR Technician','Avionics Systems Engineer','Cybersecurity Analyst','Telecom Engineer','Air Traffic Control Support','Electronic Warfare Consultant','Satcom Engineer','Network Security Engineer'],
    careers:[
      {type:'govt',title:'AAI RADAR / CNS Officer',sector:'Government · AAI',track:'electronics',desc:'Airports Authority of India Communication Navigation Surveillance (CNS) wing. Prime posting for IAF Signals.'},
      {type:'govt',title:'ISRO Satellite Communications',sector:'Government · ISRO',track:'satellite',desc:'ISRO ground stations and satellite control facilities hire IAF Signals for satcom operations.'},
      {type:'psu',title:'BEL RADAR Systems',sector:'Public Sector · BEL',track:'electronics',desc:'Bharat Electronics Limited hires for RADAR production, testing, and field support roles.'},
      {type:'private',title:'Air Traffic Control Systems Eng',sector:'Private · Aviation Tech',track:'telecom',desc:'Thales, Indra, Frequentis — ATC technology firms hire IAF Signals veterans for systems integration.'},
      {type:'private',title:'Cybersecurity Analyst',sector:'Private · IT / Defence',track:'cyber',desc:'IBM Security, TCS Cyber, KPMG Digital hire IAF electronic warfare veterans. ₹7–15 LPA.'},
      {type:'private',title:'Satellite / Satcom Engineer',sector:'Private · Telecom / Space',track:'satellite',desc:'Hughes India, Tata Communications, Intelsat hire for VSAT and satcom network operations.'},
      {type:'private',title:'Drone / UAV Communications Lead',sector:'Private · Drone Industry',track:'telecom',desc:'Drone companies need IAF Signals personnel for datalink, telemetry, and communications setup.'},
      {type:'private',title:'Network Security Engineer',sector:'Private · IT / Telecom',track:'cyber',desc:'Cisco, Fortinet, Palo Alto partners hire signal-trained engineers for network security roles.'},
    ],
    exams:[
      {name:'AAI Junior Executive (CNS)',body:'AAI',post:'Junior Executive – CNS',status:'eligible'},
      {name:'ISRO Technical Assistant',body:'ISRO',post:'Technical Assistant',status:'eligible'},
      {name:'BEL Trainee Engineer',body:'BEL',post:'Trainee Engineer',status:'eligible'},
      {name:'DRDO Technical Assistant',body:'DRDO',post:'Technical Assistant B',status:'eligible'},
      {name:'SSC CHSL / CGL',body:'SSC',post:'LDC / Inspector',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'CCNA + CompTIA Security+',desc:'Get CCNA Network Associate and CompTIA Security+ — core certifications for private sector cybersecurity and telecom.',tags:['CCNA','Security+','CompTIA']},
      {phase:'Month 2–3',title:'AAI + ISRO + BEL Apply',desc:'Apply to AAI CNS, ISRO Technical Assistant, and BEL Trainee Engineer through official portals.',tags:['AAI','ISRO','BEL']},
      {phase:'Month 3–5',title:'ATC Tech & Cyber Sector Apply',desc:'Apply to Thales, Indra, IBM Security, TCS Cyber for ATC systems and cybersecurity roles.',tags:['Thales','IBM','TCS']},
      {phase:'Month 6',title:'Interview & Placement',desc:'Technical interviews with domain assessments, background verification, security clearance check.',tags:['Interview','Clearance','Offer']},
    ],
    certs:[
      {title:'CCNA – Cisco Network Associate',body:'Cisco',duration:'3 Months',tag:'Paid'},
      {title:'CompTIA Security+ (SY0-701)',body:'CompTIA',duration:'2 Months',tag:'Paid'},
      {title:'RADAR Systems Fundamentals',body:'DRDO / Online',duration:'4 Weeks',tag:'Low Cost'},
    ]
  },
  IAFMedical: {
    military:['Emergency Response','First Aid & Triage','Aviation Medicine','Patient Care','Medical Records','Health Monitoring','Flight Crew Medical Support','Mass Casualty Response'],
    civilian:['Aviation Medical Examiner Assistant','EMT / Paramedic','Hospital Healthcare Support','Occupational Health Officer','Flight Crew Medical Support','Corporate HSE Medical Officer','NGO Relief Coordinator','Pharmaceutical Rep'],
    careers:[
      {type:'govt',title:'DGCA Medical Wing Support',sector:'Government · DGCA',track:'care',desc:'DGCA medical certification wing and aviation medicine board hire IAF Medical Assistants.'},
      {type:'govt',title:'AIIMS / CGHS Hospital Staff',sector:'Government · Health Min',track:'care',desc:'Central government health facilities hire IAF medical staff for healthcare support roles.'},
      {type:'psu',title:'ESIC Medical Staff',sector:'Public Sector · ESIC',track:'care',desc:'ESIC hospitals hire medical support staff with structured military medical background.'},
      {type:'private',title:'Airlines Occupational Health Officer',sector:'Private · Airlines',track:'safety',desc:'IndiGo, Air India, SpiceJet hire occupational health officers for flight crew medical management.'},
      {type:'private',title:'Apollo / Fortis Emergency Care',sector:'Private · Hospitals',track:'emergency',desc:'Corporate hospitals hire IAF Medical Assistants as EMT and emergency care staff. ₹3–6 LPA.'},
      {type:'private',title:'Offshore Medical Technician',sector:'Private · Oil & Gas',track:'care',desc:'Aviation-trained medics are preferred for helipad and offshore rig medical support. ₹8–14 LPA.'},
      {type:'private',title:'Corporate HSE Medical Officer',sector:'Private · Manufacturing / IT',track:'safety',desc:'Large factories and IT parks hire health officers. Post-COVID demand very high. ₹4–7 LPA.'},
      {type:'private',title:'Pharma Medical Representative',sector:'Private · Pharma',track:'sales',desc:'Sun Pharma, Cipla, Lupin hire medically trained MR candidates for doctor outreach. ₹3–7 LPA.'},
    ],
    exams:[
      {name:'ESIC MTS / Para-Medical',body:'ESIC',post:'Para-Medical Staff',status:'eligible'},
      {name:'AIIMS Group B & C',body:'AIIMS',post:'Healthcare Support',status:'eligible'},
      {name:'SSC MTS / CHSL',body:'SSC',post:'Multi-Tasking Staff',status:'eligible'},
      {name:'State NHM Health Worker',body:'NHM',post:'ANM / Health Worker',status:'eligible'},
      {name:'DGCA Medical Assessor Support',body:'DGCA',post:'Medical Support Staff',status:'partial'},
    ],
    roadmap:[
      {phase:'Month 1',title:'Aviation Medicine + EMT Cert',desc:'Get Aviation Medical Examiner Assistant certification and EMT certification (St. John Ambulance).',tags:['AME','EMT','Certificate']},
      {phase:'Month 2–3',title:'Airlines + Hospital Apply',desc:'Apply to airline occupational health departments, Apollo/Fortis hospitals, and offshore medical roles.',tags:['IndiGo','Apollo','Offshore']},
      {phase:'Month 3–4',title:'Govt Health Exam Prep',desc:'Prepare for ESIC and AIIMS Group C/D exams. Competitive but excellent job security.',tags:['ESIC','AIIMS','Prep']},
      {phase:'Month 5–6',title:'Placement + Upskilling',desc:'Join employer; pursue B.Sc Nursing or Diploma in Medical Lab Technology for career growth.',tags:['B.Sc','Lateral','Upskill']},
    ],
    certs:[
      {title:'Emergency Medical Technician',body:'St. John Ambulance',duration:'3 Months',tag:'Low Cost'},
      {title:'Aviation Medicine Basics',body:'ISAM / Coursera',duration:'4 Weeks',tag:'Paid'},
      {title:'Basic Life Support (BLS)',body:'American Heart Association',duration:'1 Day',tag:'Paid'},
    ]
  },
  IAFSecurity: {
    military:['Airbase Security','Access Control','Armed Guard Duty','Quick Reaction Team','Law Enforcement','Security Protocols','Anti-Drone Defence','Fire & Emergency Response'],
    civilian:['Airport Security Manager','CISF Airbase Constable','Corporate Security Head','BCAS Security Screener','Fire Safety Officer','Event Security Manager','VIP Protection Officer','Emergency Response Team Lead'],
    careers:[
      {type:'govt',title:'CISF Airbase / Airport Security',sector:'Government · CISF',track:'security',desc:'CISF Airport Security Units directly recruit IAF Security Airmen. Best-matched pathway. Immediate hiring.'},
      {type:'govt',title:'State Police / CAPF',sector:'Government · State / CAPF',track:'patrol',desc:'CRPF, BSF, State Police accept IAF Security veterans with lateral entry benefits in many states.'},
      {type:'psu',title:'BCAS Security Screener',sector:'Public Sector · BCAS / AAI',track:'security',desc:'Bureau of Civil Aviation Security and AAI hire trained airport security screeners.'},
      {type:'private',title:'Airport Security Supervisor',sector:'Private · Ground Handling',track:'screening',desc:'Celebi, Air India SATS, AISATS hire experienced security supervisors for airport ground ops. ₹4–7 LPA.'},
      {type:'private',title:'Corporate Security Head',sector:'Private · IT / BFSI / Hospitality',track:'securityLead',desc:'MNCs, banks, and 5-star hotels hire IAF Security veterans as security managers. ₹5–10 LPA.'},
      {type:'private',title:'VIP / Executive Protection',sector:'Private · HNI / Corporate',track:'protection',desc:'High-net-worth individuals and CEOs hire disciplined IAF security personnel. ₹8–16 LPA.'},
      {type:'private',title:'Fire & Safety Officer',sector:'Private · Manufacturing / Infra',track:'safety',desc:'IAF airbase fire & emergency training is valued by industrial safety teams. ₹4–8 LPA.'},
      {type:'private',title:'Anti-Drone Security Specialist',sector:'Private · Critical Infrastructure',track:'security',desc:'Emerging anti-drone security segment at airports, data centers, and events. Growing demand.'},
    ],
    exams:[
      {name:'CISF Constable (Tradesmen)',body:'CISF',post:'Constable Tradesmen',status:'eligible'},
      {name:'UPSC CAPF AC',body:'UPSC',post:'Assistant Commandant',status:'eligible'},
      {name:'SSC GD Constable',body:'SSC',post:'Constable GD',status:'eligible'},
      {name:'State Police SI / ASI',body:'State PSC',post:'Sub-Inspector',status:'eligible'},
      {name:'Delhi Police Constable',body:'SSC',post:'Constable (Delhi Police)',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'CISF Airport Direct Apply',desc:'Apply directly to CISF for Airport Security Unit posts — IAF Security is the most direct match. Immediate hiring possible.',tags:['CISF','Airport','Direct']},
      {phase:'Month 2–3',title:'Private Airport Security Apply',desc:'Apply to Celebi, Air India SATS, AISATS for supervisor roles at major airports while CISF process continues.',tags:['Celebi','AISATS','Airport']},
      {phase:'Month 3–4',title:'CAPF / State Police Prep',desc:'Prepare for CAPF written exam and state police boards for officer-grade government roles.',tags:['CAPF','State Police','GS']},
      {phase:'Month 5–6',title:'Placement & Clearance',desc:'Background verification, medical exam, and airside security clearance process.',tags:['BGV','Medical','Clearance']},
    ],
    certs:[
      {title:'Airport Security Screener Certification',body:'BCAS',duration:'4 Weeks',tag:'Free'},
      {title:'Fire Fighting & HSE',body:'NSDC / OISD',duration:'6 Weeks',tag:'Low Cost'},
      {title:'Security Supervisor Certificate',body:'PSSAI / NSDC',duration:'6 Weeks',tag:'Paid'},
    ]
  },
  IAFWeapons: {
    military:['Weapons Maintenance','Armament Safety','Bomb Disposal Assist','Munitions Handling','Technical Compliance','Inventory Control','Pyrotechnics','Weapons Loading'],
    civilian:['Armament Safety Inspector','EOD Technician','Explosives Safety Officer','Defence Contractor Technical Staff','Weapons Systems QA','Industrial Safety Officer','Pyrotechnics Handler','DRDO Research Support'],
    careers:[
      {type:'govt',title:'DRDO Weapons Systems',sector:'Government · DRDO',track:'electronics',desc:'DRDO armament and weapons system labs hire IAF Weapons Airmen for development and testing.'},
      {type:'govt',title:'Ordnance Factory Technical Staff',sector:'Government · OFB',track:'equipment',desc:'Ordnance Factory Board hires weapons-trained staff for production, QA, and safety compliance.'},
      {type:'psu',title:'BEL / HAL Armament Systems',sector:'Public Sector · Defence PSU',track:'electronics',desc:'BEL and HAL armament divisions hire IAF Weapons staff for systems integration and maintenance.'},
      {type:'private',title:'Defence Contractor – L&T / Tata',sector:'Private · Defence',track:'project',desc:'L&T Defence, Tata Advanced Systems hire IAF Weapons veterans for armament projects. ₹6–12 LPA.'},
      {type:'private',title:'EOD / Bomb Disposal Consultant',sector:'Private · Security / Mining',track:'safety',desc:'Mine clearance and explosives handling companies hire trained EOD technicians. ₹7–14 LPA.'},
      {type:'private',title:'Explosives & Mining Safety Officer',sector:'Private · Mining / Infra',track:'safety',desc:'Coal India, Vedanta, JSW hire for explosives safety compliance at mine sites. ₹5–9 LPA.'},
      {type:'private',title:'Pyrotechnics & Special Effects',sector:'Private · Events / Film',track:'safety',desc:'Film industry, stadium events, and entertainment companies hire licensed pyrotechnics handlers.'},
      {type:'private',title:'Industrial Safety Inspector',sector:'Private · Manufacturing',track:'safety',desc:'Chemical, pharma, and manufacturing firms value explosives safety compliance training.'},
    ],
    exams:[
      {name:'DRDO Technical Assistant B',body:'DRDO',post:'Technical Assistant B',status:'eligible'},
      {name:'OFB Trade Apprentice',body:'OFB',post:'Trade Apprentice',status:'eligible'},
      {name:'SSC JE (Technical)',body:'SSC',post:'Junior Engineer',status:'eligible'},
      {name:'HAL Technician',body:'HAL',post:'Apprentice Technician',status:'eligible'},
      {name:'UPSC CAPF',body:'UPSC',post:'Assistant Commandant',status:'partial'},
    ],
    roadmap:[
      {phase:'Month 1',title:'Explosives Safety Certification',desc:'Get PESO (Petroleum & Explosives Safety Organisation) license — mandatory for civilian explosives and armament roles.',tags:['PESO','Explosives','Safety']},
      {phase:'Month 2–3',title:'DRDO + OFB + HAL Apply',desc:'Apply to DRDO, Ordnance Factory, and HAL for weapons systems and armament support roles.',tags:['DRDO','OFB','HAL']},
      {phase:'Month 3–5',title:'Private Defence + Mining Apply',desc:'Apply to L&T Defence, Tata Advanced Systems, and mining explosives companies.',tags:['L&T','Tata','Mining']},
      {phase:'Month 6',title:'Security Clearance + Placement',desc:'Security clearance process, background verification, technical interview rounds.',tags:['Clearance','BGV','Offer']},
    ],
    certs:[
      {title:'PESO Explosives Handling License',body:'PESO India',duration:'3 Months',tag:'Paid'},
      {title:'NEBOSH Safety Management',body:'NEBOSH',duration:'3 Months',tag:'Paid'},
      {title:'Quality Assurance Fundamentals',body:'ASQ / Coursera',duration:'4 Weeks',tag:'Paid'},
    ]
  },
  IAFAirTrafficCtrl: {
    military:['ATC Communications','Flight Coordination','Traffic Management','Emergency Procedures','Radio Operations','Situational Awareness','IFR / VFR Procedures','Flight Progress Strips'],
    civilian:['Air Traffic Controller','ATCO Trainee','Flight Data Officer','Aerodrome Operations Officer','Flight Operations Coordinator','Aviation Safety Officer','Airline Operations Control','ATC Systems Engineer'],
    careers:[
      {type:'govt',title:'AAI Air Traffic Controller (ATCO)',sector:'Government · AAI',track:'flight',desc:'Airports Authority of India directly recruits IAF ATC Support as trainee ATCOs. Best possible match. ₹8–15 LPA.'},
      {type:'govt',title:'Indian Air Force Civilian ATC',sector:'Government · Defence',track:'flight',desc:'Civilian ATC support roles at IAF air bases for ex-servicemen with ATC background.'},
      {type:'psu',title:'Pawan Hans / Air India Ops',sector:'Public Sector · Aviation',track:'flight',desc:'Pawan Hans helicopter operations and Air India Operations Control hire ATC-trained staff.'},
      {type:'private',title:'Private Airstrip / Heli-Ops ATC',sector:'Private · Corporate Aviation',track:'flight',desc:'Corporate aviation companies, private airports (Hindon, Juhu) hire for ATC and flight ops coordination.'},
      {type:'private',title:'Airline Operations Control Officer',sector:'Private · Airlines',track:'flight',desc:'IndiGo, SpiceJet, Air India hire Operations Control Center staff with ATC background. ₹6–12 LPA.'},
      {type:'private',title:'Drone Traffic Management',sector:'Private · UTM / Drone',track:'flight',desc:'Emerging UAV/UTM companies (Asteria, Skye Air) hire ATC-trained staff for drone airspace management.'},
      {type:'private',title:'ATC Training Instructor',sector:'Private · Aviation Academy',track:'training',desc:'NFTI, CAE, and aviation training academies hire experienced ATC trainers. ₹6–10 LPA.'},
      {type:'private',title:'Flight Dispatcher (FDIO)',sector:'Private · Airlines',track:'flight',desc:'Flight operations dispatch officer — works alongside ATCOs and pilots for flight release. ₹5–9 LPA.'},
    ],
    exams:[
      {name:'AAI ATC Officer (Junior Executive)',body:'AAI',post:'Junior Executive (ATC)',status:'eligible'},
      {name:'AAI CNS / Electronics (JE)',body:'AAI',post:'Junior Executive (CNS)',status:'eligible'},
      {name:'UPSC CDS',body:'UPSC',post:'Officer',status:'partial'},
      {name:'DGCA FDIO License',body:'DGCA',post:'Flight Dispatch Officer',status:'eligible'},
      {name:'Air India Operations Staff',body:'Air India',post:'Ops Control Staff',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'DGCA ATCO / FDIO License Application',desc:'Apply for DGCA ATCO validation or FDIO (Flight Dispatcher) license using IAF ATC experience. Key document.',tags:['DGCA','ATCO','FDIO']},
      {phase:'Month 2–3',title:'AAI ATCO Application',desc:'Apply to Airports Authority of India ATCO recruitment — the most direct and lucrative pathway for IAF ATC Airmen.',tags:['AAI','ATCO','Apply']},
      {phase:'Month 3–4',title:'Airline Ops + Private Aviation',sector:'Airlines / Private Airports',desc:'Apply to airline operations control at IndiGo, Air India, and private airstrip operators.',tags:['IndiGo','Air India','Ops']},
      {phase:'Month 5–6',title:'Rating + Placement',desc:'Obtain aerodrome/approach rating. Complete AAI medical and training pipeline. Join as ATCO trainee.',tags:['Rating','Medical','ATCO']},
    ],
    certs:[
      {title:'DGCA ATC Validation',body:'DGCA India',duration:'3 Months',tag:'Paid'},
      {title:'FDIO Flight Dispatch License',body:'DGCA India',duration:'2 Months',tag:'Paid'},
      {title:'Drone UTM Operator Certificate',body:'DGCA India',duration:'1 Month',tag:'Low Cost'},
    ]
  },
  IAFMeteorology: {
    military:['Weather Observation','Meteorological Data Collection','Forecasting Basics','Instrument Calibration','Aviation Weather Briefing','TAF/METAR Reports','Synoptic Analysis','Report Writing'],
    civilian:['Meteorological Observer','Weather Data Analyst','Aviation Weather Forecaster','Agricultural Meteorologist','Climate Data Researcher','Weather Station Operator','Disaster Management Analyst','Environment Monitoring Officer'],
    careers:[
      {type:'govt',title:'IMD Meteorological Observer',sector:'Government · IMD',track:'weather',desc:'India Meteorological Department directly recruits IAF Meteorology observers. Near-perfect skills match.'},
      {type:'govt',title:'AAI / DGCA Aviation Met Officer',sector:'Government · AAI / IMD',track:'weather',desc:'Aviation meteorological units at airports (IMD-AAI stations) hire qualified met observers.'},
      {type:'psu',title:'ONGC / GAIL Offshore Met',sector:'Public Sector · Oil & Gas',track:'weather',desc:'Offshore platforms hire meteorological observers for weather and sea state forecasting support.'},
      {type:'private',title:'The Weather Company / Skymet',sector:'Private · Commercial Met',track:'climate',desc:'Skymet, DTN, Weather Company hire met-trained analysts for commercial forecasting. ₹4–8 LPA.'},
      {type:'private',title:'AgriTech Weather Analyst',sector:'Private · AgriTech',track:'climate',desc:'Agrostar, Ninjacart, DeHaat hire weather analysts for crop advisory and farm risk management.'},
      {type:'private',title:'Renewable Energy Met Analyst',sector:'Private · Solar / Wind Energy',track:'climate',desc:'Solar and wind energy companies need met analysts for resource assessment and yield prediction. ₹5–10 LPA.'},
      {type:'private',title:'Disaster Risk Analyst',sector:'Private · NGO / Insurance',track:'climate',desc:'Insurance companies and NGOs hire met-trained analysts for climate risk and disaster modelling.'},
      {type:'private',title:'Aviation Weather Briefer',sector:'Private · Airlines / FBO',track:'weather',desc:'Private FBO operators, charter airlines, and heli-ops companies hire aviation weather briefers.'},
    ],
    exams:[
      {name:'IMD Observer / Scientist',body:'IMD / MoES',post:'Met Observer / Scientist',status:'eligible'},
      {name:'ISRO / NRSC Earth Obs Staff',body:'ISRO',post:'Technical Support',status:'partial'},
      {name:'SSC CHSL / CGL',body:'SSC',post:'LDC / Inspector',status:'eligible'},
      {name:'NDA (Post-Service Officer)',body:'UPSC',post:'Officer Cadet',status:'partial'},
      {name:'State Disaster Mgmt Staff',body:'SDMA',post:'Disaster Analyst',status:'eligible'},
    ],
    roadmap:[
      {phase:'Month 1',title:'IMD Application + GIS Cert',desc:'Apply directly to IMD Meteorological Observer recruitment. Get QGIS/GIS Certificate to boost data analysis profile.',tags:['IMD','GIS','Apply']},
      {phase:'Month 2–3',title:'Commercial Forecasting Apply',desc:'Apply to Skymet, DTN, Weather Company for commercial forecasting and data analyst roles.',tags:['Skymet','DTN','Weather']},
      {phase:'Month 3–4',title:'Renewable Energy Sector',desc:'Apply to Suzlon, ReNew Power, Greenko for wind/solar meteorological analyst positions.',tags:['Suzlon','ReNew','Solar']},
      {phase:'Month 5–6',title:'Certification & Placement',desc:'Complete WMO Technical Meteorologist certification for international recognition.',tags:['WMO','Certificate','Placement']},
    ],
    certs:[
      {title:'WMO Technical Meteorologist',body:'World Met Organization',duration:'3 Months',tag:'Paid'},
      {title:'QGIS / Climate Data Analysis',body:'Coursera / ESRI',duration:'6 Weeks',tag:'Low Cost'},
      {title:'Renewable Energy Met Assessment',body:'IWPA / Coursera',duration:'4 Weeks',tag:'Paid'},
    ]
  }
};

// Branch → Roles mapping
const branchRoles = {
  Army: [
    {value:'Infantry',           label:'Infantry'},
    {value:'ArmySignals',        label:'Corps of Signals'},
    {value:'ArmyEngineers',      label:'Corps of Engineers'},
    {value:'ArmyMedical',        label:'Army Medical Corps'},
    {value:'ArmyLogistics',      label:'Army Service Corps (Logistics)'},
    {value:'ArmyIntelligence',   label:'Military Intelligence'},
    {value:'ArmySecurity',       label:'Military Police / Security'},
    {value:'ArmyArtillery',      label:'Regiment of Artillery'},
  ],
  Navy: [
    {value:'NavySeaman',         label:'Seaman / Sailor'},
    {value:'NavyTechnical',      label:'Naval Technical (MER/MEA)'},
    {value:'NavySignals',        label:'Naval Signals & Communications'},
    {value:'NavyMedical',        label:'Naval Medical Assistant'},
    {value:'NavyLogistics',      label:'Naval Logistics & Supply'},
    {value:'NavySecurity',       label:'Naval Security / Master at Arms'},
    {value:'NavyAviation',       label:'Naval Air Arm'},
    {value:'NavySubmarine',      label:'Submarine Service'},
  ],
  AirForce: [
    {value:'IAFTechnical',       label:'Technical Trade (Airframe/Engine)'},
    {value:'IAFLogistics',       label:'Logistics & Accounts'},
    {value:'IAFSignals',         label:'Signals & Communications'},
    {value:'IAFMedical',         label:'Medical Assistant'},
    {value:'IAFSecurity',        label:'Ground Duty – Security (Airmen)'},
    {value:'IAFWeapons',         label:'Weapons & Armament'},
    {value:'IAFAirTrafficCtrl',  label:'Air Traffic Control Support'},
    {value:'IAFMeteorology',     label:'Meteorology Observer'},
  ]
};

const allSkillChips = {
  // ARMY
  Infantry:             ['Leadership','Tactical Planning','Weapons Handling','Team Command','Physical Fitness','Crisis Response','Field Navigation','Patrol Operations'],
  ArmySignals:          ['Communication Systems','Radio Operation','Network Setup','Signals Intelligence','Code Protocols','Electronics Maintenance'],
  ArmyEngineers:        ['Construction Management','Field Engineering','Equipment Operation','Demolition Safety','Site Supervision','Technical Drawing'],
  ArmyMedical:          ['Emergency Response','First Aid & Triage','Patient Care','Medical Records','Field Surgery Assist','Evacuation Planning'],
  ArmyLogistics:        ['Supply Chain','Inventory Control','Transport Coordination','Resource Allocation','Documentation','Procurement'],
  ArmyIntelligence:     ['Intelligence Analysis','Surveillance','Threat Assessment','Report Writing','Strategic Planning','Investigation'],
  ArmySecurity:         ['Security Operations','Law Enforcement','Investigation','Crowd Control','Escort Duty','Security Protocols'],
  ArmyArtillery:        ['Heavy Weapons','Targeting Systems','Fire Control','Ballistics','Team Coordination','Safety Compliance'],
  // NAVY
  NavySeaman:           ['Seamanship','Navigation','Deck Operations','Rigging','Watch Keeping','Maritime Safety'],
  NavyTechnical:        ['Marine Engineering','Mechanical Systems','Electrical Maintenance','Engine Room Ops','Hydraulics','Technical Troubleshooting'],
  NavySignals:          ['Maritime Communications','Radio Operations','Satellite Systems','Electronic Warfare','Naval Codes','IT Systems'],
  NavyMedical:          ['Emergency Response','First Aid','Maritime Medicine','Patient Transport','Medical Records','Triage'],
  NavyLogistics:        ['Naval Supply Chain','Inventory','Stores Management','Requisition Handling','Documentation','Port Logistics'],
  NavySecurity:         ['Maritime Security','Law Enforcement at Sea','Investigation','Port Security','Access Control','Weapons Handling'],
  NavyAviation:         ['Aircraft Maintenance','Aviation Safety','Ground Support','Pre-flight Checks','Technical Inspection','Air Operations'],
  NavySubmarine:        ['Submarine Systems','Pressure Management','Navigation','Sonar Operations','Emergency Procedures','Teamwork under Pressure'],
  // AIR FORCE
  IAFTechnical:         ['Aircraft Maintenance','Airframe Repair','Engine Overhaul','Technical Inspection','Avionics','Safety Standards'],
  IAFLogistics:         ['Air Force Logistics','Accounts Management','Supply Chain','Documentation','Stores','Procurement'],
  IAFSignals:           ['Airfield Communications','Radar Operations','Electronic Warfare','Network Setup','IT Systems','Signal Analysis'],
  IAFMedical:           ['Emergency Response','First Aid','Aviation Medicine','Patient Care','Medical Records','Health Monitoring'],
  IAFSecurity:          ['Airbase Security','Access Control','Armed Guard Duty','Quick Reaction','Law Enforcement','Security Protocols'],
  IAFWeapons:           ['Weapons Maintenance','Armament Safety','Bomb Disposal Assist','Munitions Handling','Technical Compliance','Inventory'],
  IAFAirTrafficCtrl:    ['ATC Communications','Flight Coordination','Traffic Management','Emergency Procedures','Radio Ops','Situational Awareness'],
  IAFMeteorology:       ['Weather Observation','Data Collection','Forecasting Basics','Instrument Calibration','Report Writing','Analysis'],
};

// ======= STATE =======
let currentProfile = {name:'',role:'',state:'',edu:'',years:'',sid:'',phone:'',docName:''};
let currentRole = 'Infantry';
let isCandidate = false;
let isRecruiter = false;
let selectedDocument = null;
function escapeText(value) {
  const el = document.createElement('span');
  el.textContent = String(value);
  return el.innerHTML;
}
let selectedLoginRole = 'candidate';

// ======= LOGIN =======
// ── Auth Tab Switcher ─────────────────────────────────────────────────────────
function switchAuthTab(role, tab) {
  document.getElementById('auth-title').textContent = tab==='login'?'Welcome back':'Create your account';
  if(role === 'candidate') {
    const isLogin = tab === 'login';
    document.getElementById('cform-login').style.display    = isLogin ? 'block' : 'none';
    document.getElementById('cform-register').style.display = isLogin ? 'none'  : 'block';
    document.getElementById('ctab-login').style.background    = isLogin ? 'var(--gold)' : 'transparent';
    document.getElementById('ctab-login').style.color         = isLogin ? '#08090e'     : 'var(--text)';
    document.getElementById('ctab-register').style.background = isLogin ? 'transparent' : 'var(--gold)';
    document.getElementById('ctab-register').style.color      = isLogin ? 'var(--text)'  : '#08090e';
  } else {
    const isLogin = tab === 'login';
    document.getElementById('rform-login').style.display    = isLogin ? 'block' : 'none';
    document.getElementById('rform-register').style.display = isLogin ? 'none'  : 'block';
    document.getElementById('rtab-login').style.background    = isLogin ? 'var(--teal)' : 'transparent';
    document.getElementById('rtab-login').style.color         = isLogin ? '#08090e'     : 'var(--text)';
    document.getElementById('rtab-register').style.background = isLogin ? 'transparent' : 'var(--teal)';
    document.getElementById('rtab-register').style.color      = isLogin ? 'var(--text)'  : '#08090e';
  }
}

// ── Quick Register (candidate quick signup OR recruiter signup) ───────────────
async function doQuickRegister(role) {
  const errEl = document.getElementById(role === 'candidate' ? 'quick-reg-error' : 'rec-reg-error');
  errEl.style.display = 'none';

  let name, email, pass, pass2, company, designation;

  if(role === 'candidate') {
    name  = document.getElementById('quick-name').value.trim();
    email = document.getElementById('quick-email').value.trim();
    pass  = document.getElementById('quick-pass').value;
    pass2 = document.getElementById('quick-pass2').value;
  } else {
    name        = document.getElementById('rec-name').value.trim();
    email       = document.getElementById('rec-email').value.trim();
    pass        = document.getElementById('rec-pass').value;
    pass2       = document.getElementById('rec-pass2').value;
    company     = document.getElementById('rec-company').value.trim();
    designation = document.getElementById('rec-designation').value.trim();
  }

  // Validate
  const errors = [];
  if(!name)                      errors.push('Full name is required');
  if(!email || !email.includes('@')) errors.push('Valid email is required');
  if(!pass || pass.length < 8)   errors.push('Password must be at least 8 characters');
  if(pass !== pass2)             errors.push('Passwords do not match');
  if(role === 'recruiter') {
    if(!company)     errors.push('Company name is required');
    if(!designation) errors.push('Designation is required');
  }

  if(errors.length) {
    errEl.textContent = errors.join(' · ');
    errEl.style.display = 'block';
    return;
  }

  try {
    // 1. Register
    const data = await apiCall('/api/auth/register', 'POST', { name, email, password: pass, role }, false);
    authToken = data.accessToken;
    authRefreshToken = data.refreshToken;

    if(role === 'recruiter') {
      // 2. Update recruiter profile with company info
      await apiCall('/api/recruiters/me', 'PUT', { company_name: company, designation });
      isRecruiter = true;
      afterLogin('recruiter', name);
      showToast('Welcome to SkillBridge! 🏢', 'Recruiter account created for ' + company);
    } else {
      // For candidates: go to full register form to fill Agniveer details
      isCandidate = true;
      authToken = data.accessToken;
      authRefreshToken = data.refreshToken;
      currentProfile = { name, email, userId: data.user.id };
      // Pre-fill the registration form with name + email
      document.getElementById('f-name').value  = name;
      document.getElementById('f-email').value = email;
      // Hide login screen and show register screen
      document.getElementById('screen-login').classList.remove('active');
      showScreen('register');
      showToast('Account Created! 🎉', 'Now complete your Agniveer service profile.');
    }
  } catch(err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
  }
}

function selectLoginRole(role) {
  selectedLoginRole = role;
  const employer = role === 'recruiter';
  document.getElementById('welcome-title').innerHTML = employer ? 'Meet talent<br><em>shaped by service.</em>' : 'Your next chapter<br><em>after service.</em>';
  document.getElementById('welcome-copy').textContent = employer ?
    'Find Agniveers by experience, skills and location. Review their profiles and send offers.' :
    'See how your military experience translates into civilian skills and explore careers that use them.';
  switchAuthTab(role,'login');
  document.getElementById('rcard-candidate').classList.toggle('selected', role==='candidate');
  document.getElementById('rcard-recruiter').classList.toggle('selected', role==='recruiter');
  document.getElementById('panel-candidate').style.display = role==='candidate' ? 'block' : 'none';
  document.getElementById('panel-recruiter').style.display = role==='recruiter' ? 'block' : 'none';
}

// ======= API CONFIG =======
const API_BASE = location.port === '5500' || location.port === '3000' || location.protocol === 'file:' ? 'http://localhost:5000' : '';
let authToken = null;
let authRefreshToken = null;

async function apiCall(path, method='GET', body=null, auth=true) {
  const headers = { 'Content-Type': 'application/json' };
  if(auth && authToken) headers['Authorization'] = 'Bearer ' + authToken;
  const opts = { method, headers };
  if (body instanceof FormData) {
    delete headers['Content-Type'];
    opts.body = body;
  } else if(body) opts.body = JSON.stringify(body);
  try {
    const res = await fetch(API_BASE + path, opts);
    const data = await res.json();
    if(!res.ok) throw new Error(data.error || (data.errors && data.errors[0] && data.errors[0].msg) || 'Request failed');
    return data;
  } catch(err) {
    if(err.message.includes('Failed to fetch')) throw new Error('Cannot connect to server. Make sure backend is running on port 5000.');
    throw err;
  }
}

function goToRegister() {
  if (authToken && isCandidate) {
    if (!currentProfile.role) return showScreen('register');
    showScreen('dashboard');
    return showDashSection('portfolio');
  }
  if (authToken) return showToast('Candidate account required','Sign out first.');
  showScreen('login');
  selectLoginRole('candidate');
  switchAuthTab('candidate','register');
}

async function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  const errEl = document.getElementById('login-error');
  errEl.style.display = 'none';
  if(!email || !pass) { errEl.textContent = 'Please enter email and password.'; errEl.style.display = 'block'; return; }
  try {
    const data = await apiCall('/api/auth/login', 'POST', { email, password: pass }, false);
    authToken = data.accessToken;
    authRefreshToken = data.refreshToken;
    const user = data.user;
    if(user.role !== selectedLoginRole) {
      errEl.textContent = 'This account is a ' + user.role + '. Please select the correct role tab.';
      errEl.style.display = 'block';
      authToken = null; authRefreshToken = null;
      return;
    }
    if(user.role === 'candidate') {
      const profileData = await apiCall('/api/candidates/me');
      const p = profileData.profile || {};
      currentProfile = {
        name: user.name, email: user.email, skills: profileData.skills,
        role: p.trade_role || 'Infantry',
        state: p.state || '', edu: p.education || '',
        years: (p.years_service || 4) + ' years',
        sid: p.defence_id || '', phone: p.phone || '',
        verified: !!p.is_verified, docName: p.doc_name || '', branch: p.branch || 'Army',
        roleDataKey: p.role_data_key || 'Infantry',
        userId: user.id
      };
      currentRole = p.role_data_key || 'Infantry';
      isCandidate = true;
      if (!p.trade_role) {
        document.getElementById('f-name').value = user.name;
        currentProfile.role = '';
        return showScreen('register');
      }
    } else {
      isRecruiter = true;
    }
    afterLogin(user.role, user.name);
    showToast('Welcome back!', 'Logged in as ' + user.name);
  } catch(err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
  }
}

function afterLogin(role, name) {
  document.getElementById('screen-login').classList.remove('active');
  document.getElementById('nav-user-info').style.display = 'block';
  document.getElementById('btn-logout').style.display = 'block';
  if(role === 'candidate') {
    document.getElementById('nav-user-info').textContent = '🪖 ' + name.split(' ')[0].toUpperCase();
    document.getElementById('nav-badge').textContent = 'CANDIDATE';
    document.getElementById('nav-badge').style.background = 'var(--olive-light)';
    document.getElementById('ntab-recruiter').classList.add('locked');
    showScreen('home');
  } else {
    document.getElementById('nav-user-info').textContent = '🏢 RECRUITER';
    document.getElementById('nav-badge').textContent = 'RECRUITER';
    document.getElementById('nav-badge').style.background = '#4a6b7a';
    showScreen('recruiter');
  }
}

function doLogout() {
  document.getElementById('logout-modal').classList.add('open');
}

async function confirmLogout() {
  // Call backend to invalidate refresh token
  try {
    if(authRefreshToken) await apiCall('/api/auth/logout', 'POST', { refreshToken: authRefreshToken }, false);
  } catch(e) {}
  location.reload();
}

// ======= NAVIGATION =======
function showScreen(id) {
  if (id === 'recruiter' && !isRecruiter) return tryRecruiterAccess();
  if (['home','register','dashboard'].includes(id) && !isCandidate) return goToRegister();
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('screen-'+id).classList.add('active');
  const tabMap = {home:'ntab-home',register:'ntab-register',dashboard:'ntab-dashboard',recruiter:'ntab-recruiter'};
  if(tabMap[id]) document.getElementById(tabMap[id]).classList.add('active');
  window.scrollTo(0,0);
  if(id==='register') {
    document.getElementById('f-email').value = currentProfile.email;
    document.getElementById('f-name').value = currentProfile.name;
  }
  if(id==='dashboard') renderDashboard();
  if (isCandidate && currentProfile.role) document.getElementById('ntab-register').textContent='Portfolio';
  if(id==='recruiter') renderRecruiter();
}

function tryRecruiterAccess() {
  if(!isCandidate && !isRecruiter) {
    showScreen('login');
    selectLoginRole('recruiter');
    return;
  }
  if(isCandidate && !isRecruiter) {
    document.getElementById('access-denied-modal').classList.add('open');
    return;
  }
  showScreen('recruiter');
}

async function doRecruiterLogin() {
  const email = document.getElementById('r-login-email').value.trim();
  const pass = document.getElementById('r-login-pass').value;
  const errEl = document.getElementById('r-login-error');
  errEl.style.display = 'none';
  try {
    const data = await apiCall('/api/auth/login', 'POST', { email, password: pass }, false);
    if(data.user.role !== 'recruiter') {
      errEl.textContent = 'This account is not a recruiter.';
      errEl.style.display = 'block';
      return;
    }
    authToken = data.accessToken;
    authRefreshToken = data.refreshToken;
    isRecruiter = true;

    afterLogin('recruiter', data.user.name);
    showToast('Welcome!', 'Logged in as ' + data.user.name);
  } catch(err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
  }
}

function setActive(el) {
  document.querySelectorAll('.sidebar-item').forEach(i=>i.classList.remove('active'));
  el.classList.add('active');
}

function showDashSection(name) {
  const tab = document.querySelector(`.sidebar-item[onclick*="'${name}'"]`);
  if (tab) setActive(tab);
  document.querySelectorAll('.content-section').forEach(s=>s.classList.remove('active'));
  document.getElementById('sec-'+name).classList.add('active');
  if (name==='resume') openResume();
}

// ======= CAREER FILTER =======
let careerType = 'all';
const finder = document.getElementById('career-query');
const shortlist = document.getElementById('shortlist');
const updateCareers = () => filterCareers(careerType,document.querySelector('.career-filter-btn.active'));
finder.oninput = updateCareers;
shortlist.onclick = () => {
  shortlist.setAttribute('aria-pressed',shortlist.getAttribute('aria-pressed')!=='true');
  updateCareers();
};
function filterCareers(type, btn) {
  careerType = type;
  const key = 'skillbridge:saved:'+currentProfile.userId;
  const saved = new Set(JSON.parse(localStorage.getItem(key)||'[]'));
  shortlist.textContent = 'Saved ('+saved.size+')';
  const term = finder.value.trim().toLowerCase();
  document.querySelectorAll('.career-filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const ranked = rankProfile(currentProfile.skills,currentProfile.edu);
  const own = new Set((roleData[currentRole]?.careers||[]).map(c=>c.title));
  const filtered = ranked.filter(c=>(own.has(c.title)||c.matched.length||term||saved.has(c.title)) && (type==='all'||c.type===type) &&
    (shortlist.getAttribute('aria-pressed')!=='true'||saved.has(c.title)) &&
    [c.title,c.sector,...c.matched,...c.gaps].join(' ').toLowerCase().includes(term));
  const cg = document.getElementById('career-grid');
  if(!filtered.length) {
    cg.innerHTML = `<div style="grid-column:1/-1;padding:32px;text-align:center;color:var(--text);font-size:15px">No matching careers. Change your search, sector or saved filter.</div>`;
    return;
  }
  cg.innerHTML = filtered.map(c=>`
    <div class="career-card ${c.type}">
      <div class="sector">${c.sector}</div>
      <h4>${c.title}</h4>
      <div class="match-pct">${c.score === null ? 'Add skills to score' : c.score+'% match'} · ${c.matched.length}/4 skills</div>
      <div class="match-bar"><div class="match-bar-fill" style="width:${c.score||0}%"></div></div>
      <div class="fit-list"><b>Matched</b> ${c.matched.join(' · ')||'None recorded'}</div>
      <div class="fit-list gap"><b>Skill gaps</b> ${c.gaps.join(' · ')||'All four covered'}</div>
      <div class="fit-list"><b>Education · ${c.aligned?'+20':'0 pts'}</b> ${c.target} target · ${c.aligned?'Aligned':'Check requirements'}</div>
      <details><summary>Next step & role details</summary><p>${CareerFit.nextStep(c)}</p><p>${c.desc}</p></details>
      <button class="save-role" aria-pressed="${saved.has(c.title)}">${saved.has(c.title)?'✓ Saved':'＋ Save career'}</button>
    </div>`).join('');
  cg.querySelectorAll('.save-role').forEach((button,index)=>{
    button.onclick = () => {
      const title = filtered[index].title;
      if (saved.has(title)) saved.delete(title); else saved.add(title);
      localStorage.setItem(key,JSON.stringify([...saved]));
      updateCareers();
    };
  });
}

// ======= PHONE VALIDATION =======
function validatePhone(input) {
  input.value = input.value.replace(/\D/g,'');
  if(input.value.length > 10) input.value = input.value.slice(0,10);
  const errEl = document.getElementById('phone-error');
  if(input.value.length > 0 && input.value.length < 10) {
    errEl.textContent = input.value.length + '/10 digits entered — must be exactly 10 digits';
    errEl.style.display = 'block';
    input.classList.add('input-error');
  } else {
    errEl.style.display = 'none';
    input.classList.remove('input-error');
  }
}

function validateDOB(input) {
  const errEl = document.getElementById('dob-error');
  if(!input.value) { errEl.style.display='none'; return; }
  const age = Math.floor((new Date()-new Date(input.value))/(365.25*24*3600*1000));
  if(age < 17) { errEl.textContent = 'Minimum age is 17 years for Agniveer'; errEl.style.display='block'; input.classList.add('input-error'); }
  else if(age > 35) { errEl.textContent = 'Maximum age is 35 years for Agniveer scheme'; errEl.style.display='block'; input.classList.add('input-error'); }
  else { errEl.style.display='none'; input.classList.remove('input-error'); }
}

// Set DOB max date (must be at least 17 years old)
(function(){ const d = new Date(); d.setFullYear(d.getFullYear()-17); const el = document.getElementById('f-dob'); if(el) el.max = d.toISOString().split('T')[0]; })();

// ======= DOCUMENT UPLOAD =======
const docLabels = {
  'Class 10 (Matriculation)': 'Upload Class 10 Marksheet / Certificate',
  'Class 12 (Intermediate)': 'Upload Class 12 Marksheet / Certificate',
  'Diploma': 'Upload Diploma Certificate',
  'Graduate (B.A / B.Sc)': 'Upload Degree Certificate / Marksheet',
};

function updateDocLabel() {
  const edu = document.getElementById('f-edu').value;
  const label = document.getElementById('doc-upload-label');
  const subText = document.getElementById('upload-sub-text');
  if(edu && docLabels[edu]) {
    label.innerHTML = docLabels[edu] + ' <span style="color:var(--rose);font-size:12px">*Required</span>';
    subText.textContent = 'PDF, JPG, PNG — Max 5MB · ' + edu;
  } else {
    label.innerHTML = 'Upload Qualification Document <span style="color:var(--text);font-size:11px;font-family:\'DM Mono\',monospace">(Select education first)</span>';
    subText.textContent = 'PDF, JPG, PNG — Max 5MB';
  }
}

function uploadDragOver(e) { e.preventDefault(); document.getElementById('upload-box').classList.add('dragover'); }
function uploadDragLeave(e) { document.getElementById('upload-box').classList.remove('dragover'); }
function uploadDrop(e) {
  e.preventDefault();
  document.getElementById('upload-box').classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if(file) processUploadedFile(file);
}
function handleDocUpload(input) {
  if(input.files && input.files[0]) processUploadedFile(input.files[0]);
}
function processUploadedFile(file) {
  selectedDocument = null;
  document.getElementById('upload-box').classList.remove('uploaded');
  document.getElementById('upload-preview').style.display='none';
  document.getElementById('upload-main-text').textContent='Select a document';
  updateProgress();
  const maxSize = 5 * 1024 * 1024;
  const allowed = ['application/pdf','image/jpeg','image/png'];
  if(!allowed.includes(file.type)) { showToast('Invalid File Type ❌','Only PDF, JPG, and PNG files are accepted.'); return; }
  if(file.size > maxSize) { showToast('File Too Large ❌','Maximum allowed size is 5MB.'); return; }
  const sizeKB = (file.size/1024).toFixed(0);
  const sizeMB = (file.size/1024/1024).toFixed(2);
  const displaySize = file.size > 1024*1024 ? sizeMB+' MB' : sizeKB+' KB';
  const icon = file.type==='application/pdf'?'📋':'🖼️';
  selectedDocument = file;
  const box = document.getElementById('upload-box');
  box.classList.add('uploaded');
  document.getElementById('upload-main-text').textContent = 'Document selected';
  document.getElementById('upload-sub-text').textContent = 'Click to replace';
  const preview = document.getElementById('upload-preview');
  preview.style.display = 'block';
  preview.innerHTML = `<div class="upload-preview-file"><div class="file-icon">${icon}</div><div class="file-info"><div class="file-name">${escapeText(file.name)}</div><div class="file-size">${displaySize} · ${file.type.split('/')[1].toUpperCase()}</div></div><div class="file-status">Selected</div></div>`;
  updateProgress();
}

// ======= BRANCH SELECTION =======
let selectedBranch = '';
const branchEmoji = { Army:'🪖', Navy:'⚓', AirForce:'✈️' };

function selectBranch(branch) {
  selectedBranch = branch;
  document.getElementById('f-branch').value = branch;
  document.getElementById('branch-error').style.display = 'none';
  // Highlight selected card
  ['Army','Navy','AirForce'].forEach(b => {
    document.getElementById('bcard-'+b).classList.toggle('selected', b === branch);
  });
  // Populate role dropdown based on branch
  const roles = branchRoles[branch] || [];
  const select = document.getElementById('f-role');
  select.innerHTML = '<option value="">— Select your trade / role —</option>' +
    roles.map(r => `<option value="${r.value}">${r.label}</option>`).join('');
  // Show role section with branch-specific label
  document.getElementById('role-section').style.display = 'block';
  const branchFullName = branch === 'AirForce' ? 'Indian Air Force' : 'Indian ' + branch;
  document.getElementById('role-label').innerHTML =
    `<span style="background:var(--gold);color:var(--bg);font-family:'DM Mono',monospace;font-size:10px;font-weight:700;padding:2px 7px;border-radius:8px">STEP 2</span> ${branchEmoji[branch]} ${branchFullName} — Trade / Role`;
  document.getElementById('role-sublabel').textContent =
    branch === 'Army' ? 'Select your regiment, corps, or trade (e.g. Infantry, Signals, Medical)' :
    branch === 'Navy'  ? 'Select your branch / trade (e.g. Seaman, Technical, Security)' :
                         'Select your trade group (e.g. Technical, Security, Logistics)';
  // Reset skills
  document.getElementById('skills-section').style.display = 'none';
  document.getElementById('skills-chips').innerHTML = '';
  updateProgress();
}

// ======= REGISTER =======
function roleSelected() {
  const role = document.getElementById('f-role').value;
  if(!role) return;
  const chips = allSkillChips[role] || [];
  const grid = document.getElementById('skills-chips');
  grid.innerHTML = chips.map(s=>`<button type="button" class="skill-chip" aria-pressed="false" onclick="this.setAttribute('aria-pressed',this.classList.toggle('selected'))">${s}</button>`).join('');
  document.getElementById('skills-section').style.display = 'block';
  updateProgress();
}

function updateProgress() {
  const fields = ['f-name','f-email','f-phone','f-dob','f-sid','f-state','f-edu','f-role','f-years'];
  let filled = fields.filter(id=>document.getElementById(id).value).length;
  if(document.getElementById('f-branch').value) filled++;
  if(selectedDocument) filled++;
  document.getElementById('reg-progress').style.width = (filled/(fields.length+2)*100)+'%';
}

async function submitRegistration() {
  const errEl = document.getElementById('form-submit-error');
  const name = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const phone = document.getElementById('f-phone').value.trim();
  const dob = document.getElementById('f-dob').value;
  const sid = document.getElementById('f-sid').value.trim();
  const state = document.getElementById('f-state').value;
  const edu = document.getElementById('f-edu').value;
  const branch = document.getElementById('f-branch').value;
  const role = document.getElementById('f-role').value;
  const years = document.getElementById('f-years').value;
  const errors = [];
  if(!name) errors.push('Full Name is required');
  if(!email || !email.includes('@')) errors.push('Valid email address is required');
  if(!phone || phone.length !== 10) errors.push('Phone number must be exactly 10 digits');
  if(!dob) errors.push('Date of Birth is required');
  else { const age = Math.floor((new Date()-new Date(dob))/(365.25*24*3600*1000)); if(age<17||age>35) errors.push('Age must be between 17 and 35 years'); }
  if(!sid) errors.push('Defence / Service ID is required');
  if(!state) errors.push('State is required');
  if(!edu) errors.push('Education qualification is required');
  if(!branch) errors.push('Please select your Service Branch');
  if(!role) errors.push('Defence Trade / Role is required');
  if(!years) errors.push('Years of Service is required');
  if(!selectedDocument) errors.push('Please upload your qualification document');
  if(errors.length > 0) {
    errEl.innerHTML = '⚠ Please fix the following:<br>• ' + errors.join('<br>• ');
    errEl.style.display = 'block';
    errEl.scrollIntoView({behavior:'smooth',block:'nearest'});
    if(!branch) document.getElementById('branch-error').style.display = 'block';
    return;
  }
  errEl.style.display = 'none';
  if (!authToken || !isCandidate) return goToRegister();
  const submit = document.querySelector('#screen-register button[onclick="submitRegistration()"]');
  if (submit.disabled) return;
  submit.disabled = true;
  try {
    const form = new FormData();
    form.append('document', selectedDocument);
    submit.textContent='Uploading…';
    const uploaded = await apiCall('/api/candidates/me/document','POST',form);
    document.getElementById('upload-main-text').textContent = 'Uploaded · Pending review';
    // 2. Update profile with service details
    const roleDataKey = getRoleDataKey(role);
    await apiCall('/api/candidates/me', 'PUT', {
      name, phone,
      defence_id: sid, state, education: edu,
      branch, trade_role: role,
      years_service: parseInt(years),
      role_data_key: roleDataKey
    });
    // 3. Save selected skills
    const selectedSkillEls = document.querySelectorAll('.skill-chip.selected');
    const skills = Array.from(selectedSkillEls).map(el => ({ skill_name: el.textContent.trim(), skill_type: 'military' }));
    await apiCall('/api/candidates/me/skills', 'POST', { skills });
    // 4. Set local state
    const rKey = roleDataKey;
    currentProfile = {userId:currentProfile.userId,skills,name, email, phone, dob, sid, state, edu, branch, role, years, docName: uploaded.originalname, roleDataKey: rKey};
    currentRole = rKey;
    isCandidate = true;
    document.getElementById('screen-login').classList.remove('active');
    document.getElementById('nav-user-info').textContent = (branchEmoji[branch]||'🪖')+' '+name.split(' ')[0].toUpperCase();
    document.getElementById('nav-user-info').style.display = 'block';
    document.getElementById('btn-logout').style.display = 'block';
    document.getElementById('nav-badge').textContent = branch.toUpperCase();
    document.getElementById('nav-badge').style.background = branch==='Army'?'var(--olive-light)':branch==='Navy'?'#2e5f8a':'#1a6e8a';
    document.getElementById('ntab-recruiter').classList.add('locked');
    showToast('Profile Created! ⭐', 'Welcome, '+name+'. Your '+branch+' profile is live!');
    setTimeout(()=>showScreen('dashboard'), 800);
  } catch(err) {
    errEl.textContent = '❌ ' + err.message;
    errEl.style.display = 'block';
  } finally {
    submit.textContent='Save my profile →';
    submit.disabled = false;
  }
}

// Map granular role to a roleData key — now all 24 roles have their own data
function getRoleDataKey(role) {
  return roleData[role] ? role : 'Infantry';
}

// ======= DASHBOARD RENDER =======
function renderDashboard() {
  const p = currentProfile;
  const r = p.roleDataKey || currentRole || 'Infantry';
  const data = roleData[r] || roleData.Infantry;
  const branchLabel = p.branch ? (branchEmoji[p.branch]||'🪖')+' '+p.branch : '🪖 Army';
  document.getElementById('dash-name').textContent = p.name || 'Raj Singh';
  document.getElementById('dash-role').textContent = (p.role||r)+' · '+(p.years||'4 years');
  document.getElementById('dash-meta').textContent = branchLabel+' · '+(p.state||'UP');
  const ml = document.getElementById('mil-skills-list');
  const cl = document.getElementById('civ-skills-list');
  const names = (p.skills||[]).map(item=>item.skill_name);
  const recognised = [...CareerFit.competencies(names)];
  const rows = list => list.map(name=>`<div class="skill-row"><div class="skill-dot"></div>${escapeText(name)}</div>`).join('');
  ml.innerHTML = rows(names) || 'No saved skills yet.';
  cl.innerHTML = rows(recognised) || 'Add a skill from the suggestions to start matching.';
  document.getElementById('fit-summary').textContent = (p.edu||'Education missing')+' · '+names.length+' saved skills';
  document.getElementById('fit-note').textContent = recognised.length
    ? recognised.length+' recognised competencies. Gaps mean skills missing from your profile.'
    : 'Add a recognised skill to calculate matches.';
  document.getElementById('download-doc').hidden = !p.docName;
  document.getElementById('doc-status').textContent = p.verified ? 'Verified' : p.docName ? 'Pending review' : 'No document uploaded';
  filterCareers('all',document.querySelector('.career-filter-btn'));
  const tb = document.getElementById('exam-table-body');
  tb.innerHTML = data.exams.map(e=>`
    <tr>
      <td style="color:var(--white);font-weight:600">${e.name}</td>
      <td style="color:var(--text)">${e.body}</td>
      <td style="color:var(--text)">${e.post}</td>
      <td><span class="status-badge status-${e.status==='eligible'?'eligible':e.status==='partial'?'partial':'no'}">${e.status==='eligible'?'✅ Eligible':e.status==='partial'?'⚠ Partial Eligibility':'❌ Not Eligible'}</span></td>
    </tr>`).join('');
  const rm = document.getElementById('roadmap-view');
  rm.innerHTML = data.roadmap.map((s,i)=>`
    <div class="roadmap-step">
      <div class="step-line"></div>
      <div class="step-num">${i+1}</div>
      <div class="step-body">
        <div class="step-phase">${s.phase}</div>
        <div class="step-title">${s.title}</div>
        <div class="step-desc">${s.desc}</div>
        <div class="step-tags">${s.tags.map(t=>`<span class="step-tag">${t}</span>`).join('')}</div>
      </div>
    </div>`).join('');
  document.getElementById('p-name').textContent = p.name || 'Raj Singh';
  document.getElementById('p-role').textContent = (p.role||r) + (p.branch?' · '+p.branch:'');
  document.getElementById('p-skills').innerHTML = names.map(s=>`<div class="portfolio-item">${escapeText(s)}</div>`).join('');
  document.getElementById('p-details').innerHTML = [
    'Service Branch: '+(p.branch||'Army'),
    'Service ID: '+(p.sid||'Not provided'),
    p.dob ? 'Date of Birth: '+new Date(p.dob).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}) : '',
    'Years of Service: '+(p.years||'4 years'),
    'State: '+(p.state||'Not provided'),
    'Education: '+(p.edu||'Not provided'),
    p.docName ? '📄 '+p.docName : ''
  ].filter(Boolean).map(d=>`<div class="portfolio-item">${escapeText(d)}</div>`).join('');
  const certg = document.getElementById('cert-grid');
  certg.innerHTML = data.certs.map(c=>`
    <div class="career-card private">
      <div class="sector">Certification</div>
      <h4>${c.title}</h4>
      <div class="match">${c.body} · Duration: ${c.duration}</div>
      <div style="margin-top:12px">
        <span class="status-badge ${c.tag==='Free'?'status-eligible':c.tag==='Paid'?'status-no':'status-partial'}">${c.tag}</span>
      </div>
    </div>`).join('');
}

// ======= RECRUITER =======
async function renderRecruiter(listOrNull) {
  const cl = document.getElementById('candidate-list');
  cl.innerHTML = '<div style="color:var(--text);padding:40px;text-align:center">Loading candidates...</div>';
  let items;
  if(listOrNull && Array.isArray(listOrNull)) {
    items = listOrNull;
  } else {
    try {
      items = (await apiCall('/api/recruiters/candidates')).candidates;
    } catch (error) {
      cl.textContent = error.message + ' Use Search Candidates to retry.';
      return;
    }
  }
  if(!items.length) {
    cl.innerHTML = '<div style="color:var(--text);padding:40px;text-align:center">No candidates found.</div>';
    return;
  }
  cl.innerHTML = items.map(c => {
    const skillArr = c.skills || [];
    const emoji = c.branch==='Navy'?'⚓':c.branch==='AirForce'?'✈️':'🪖';

    return `
    <div class="candidate-card">
      <div class="candidate-avatar">${emoji}</div>
      <div class="candidate-info">
        <div class="candidate-name">${escapeText(c.name)}</div>
        <div class="candidate-meta">${escapeText(c.trade_role||'Candidate')} · ${c.years_service||c.years||4} yrs · ${escapeText(c.state||'')}</div>
        <div class="candidate-skills">${skillArr.slice(0,3).map(s=>`<span class="candidate-skill">${escapeText(s)}</span>`).join('')}</div>
      </div>
      <div class="candidate-actions">
        <button class="btn-small btn-small-outline" onclick='openCandidateProfileById(${c.id})'>View Profile</button>
        <button class="btn-small btn-small-primary">Hire</button>
      </div>
    </div>`;
  }).join('');
  cl.querySelectorAll('.btn-small-primary').forEach((button,index) => {
    button.onclick = () => sendOfferById(items[index].id,items[index].name);
  });
}

async function searchCandidatesAPI() {
  const search = document.getElementById('r-role') ? document.getElementById('r-role').value : '';
  const state  = document.getElementById('r-location') ? document.getElementById('r-location').value : '';
  try {
    let url = '/api/recruiters/candidates?';
    if(search) url += 'search=' + encodeURIComponent(search) + '&';
    if(state) url += 'state=' + encodeURIComponent(state) + '&';
    const skill = document.getElementById('r-skill').value;
    if(skill) url += 'skill=' + encodeURIComponent(skill);
    const data = await apiCall(url);
    renderRecruiter(data.candidates || []);
    showToast('Search Done', 'Found ' + (data.candidates||[]).length + ' candidates');
  } catch(err) {
    showToast('Search Error', err.message);
  }
}

async function sendOfferById(candidateId, name) {
  try {
    await apiCall('/api/recruiters/offer/' + candidateId, 'POST', { message: 'We would love to have you on our team!' });
    showToast('Offer Sent! 🎉', 'Job offer sent to ' + name + '. Awaiting their response.');
  } catch(err) {
    showToast('Error', err.message);
  }
}

async function openCandidateProfileById(candidateId) {
  try {
    const data = await apiCall('/api/recruiters/candidates/' + candidateId);
    const c = data.user;
    const p = data.profile || {};
    const skills = data.skills || [];
    const roleKey = p.role_data_key || 'Infantry';
    const fits = rankProfile(skills,p.education).filter(c=>c.matched.length);
    const emoji = p.branch==='Navy'?'⚓':p.branch==='AirForce'?'✈️':'🪖';
    document.getElementById('m-avatar').textContent = emoji;
    document.getElementById('m-name').textContent = c.name;
    document.getElementById('m-role').textContent = p.trade_role || roleKey;
    document.getElementById('m-skills').innerHTML = skills.slice(0,5).map(s=>`<div class="modal-item">${escapeText(s.skill_name)}</div>`).join('') || 'No skills recorded';
    document.getElementById('m-details').innerHTML = [
      'Verification: '+(p.is_verified ? 'Verified' : 'Unverified'),
      'Years: '+(p.years_service||4),
      'State: '+(p.state||'N/A'),
      'Education: '+(p.education||'N/A'),
      'Branch: '+(p.branch||'Army')
    ].map(d=>`<div class="modal-item">${escapeText(d)}</div>`).join('');
    document.getElementById('m-careers').innerHTML = fits.slice(0,2).map(career=>`
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;padding:10px 14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:8px">
        <div style="flex:1">
          <div style="font-family:'Syne',sans-serif;font-size:17px;font-weight:700;color:var(--white)">${career.title}</div>
          <div style="font-size:13px;color:var(--text)">${career.sector}</div>
        </div>
        <div style="font-family:'DM Mono',monospace;font-size:13px;color:var(--gold)">${career.score}%</div>
      </div>`).join('');
    if (!fits.length) document.getElementById('m-careers').textContent='No matching skills recorded.';
    document.getElementById('m-hire-btn').onclick = ()=>{ sendOfferById(candidateId, c.name); closeModal(); };
    document.getElementById('toast').classList.remove('show');
    document.getElementById('profile-modal').classList.add('open');
  } catch(err) {
    showToast('Error', err.message);
  }
}

function closeModal() { document.getElementById('profile-modal').classList.remove('open'); }
function closeModalOnOverlay(e) { if(e.target===document.getElementById('profile-modal')) closeModal(); }


function searchCandidates() { searchCandidatesAPI(); }

// ======= FORGOT PASSWORD =======
let fpEmail = '';
let fpOTP   = '';

function openForgotPassword(role) {
  fpEmail = ''; fpOTP = '';
  showFPStep(1);
  document.getElementById('fp-email').value  = '';
  document.getElementById('fp-otp').value    = '';
  document.getElementById('fp-newpass').value  = '';
  document.getElementById('fp-newpass2').value = '';
  ['fp-error','fp-otp-error','fp-pass-error'].forEach(id => {
    document.getElementById(id).style.display = 'none';
  });
  document.getElementById('forgot-modal').classList.add('open');
}

function showFPStep(n) {
  [1,2,3,4].forEach(i => {
    document.getElementById('forgot-step'+i).style.display = i===n ? 'block' : 'none';
  });
}

async function submitForgotEmail() {
  const email = document.getElementById('fp-email').value.trim();
  const errEl = document.getElementById('fp-error');
  errEl.style.display = 'none';
  if(!email || !email.includes('@')) {
    errEl.textContent = 'Please enter a valid email address.';
    errEl.style.display = 'block';
    return;
  }
  try {
    const data = await apiCall('/api/auth/forgot-password', 'POST', { email }, false);
    fpEmail = email;
    document.getElementById('fp-email-display').textContent = email;
    showFPStep(2);
  } catch(err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
  }
}

async function verifyOTP() {
  const otp   = document.getElementById('fp-otp').value.trim();
  const errEl = document.getElementById('fp-otp-error');
  errEl.style.display = 'none';
  if(!otp || otp.length < 6) {
    errEl.textContent = 'Please enter the 6-digit code.';
    errEl.style.display = 'block';
    return;
  }
  try {
    await apiCall('/api/auth/verify-otp', 'POST', { email: fpEmail, otp }, false);
    fpOTP = otp;
    showFPStep(3);
  } catch(err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
  }
}

async function submitNewPassword() {
  const pass  = document.getElementById('fp-newpass').value;
  const pass2 = document.getElementById('fp-newpass2').value;
  const errEl = document.getElementById('fp-pass-error');
  errEl.style.display = 'none';
  if(!pass || pass.length < 8) { errEl.textContent = 'Password must be at least 8 characters.'; errEl.style.display = 'block'; return; }
  if(pass !== pass2)            { errEl.textContent = 'Passwords do not match.'; errEl.style.display = 'block'; return; }
  try {
    await apiCall('/api/auth/reset-password', 'POST', { email: fpEmail, otp: fpOTP, newPassword: pass }, false);
    showFPStep(4);
  } catch(err) {
    errEl.textContent = err.message;
    errEl.style.display = 'block';
  }
}

let toastTimer;
function showToast(title,message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'),4000);
}

async function downloadDocument() {
  try {
    const response = await fetch(API_BASE+'/api/candidates/me/document',{headers:{Authorization:'Bearer '+authToken}});
    if (!response.ok) throw new Error('Document unavailable. Please sign in again or replace the file.');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(await response.blob());
    const ext = {'application/pdf':'pdf','image/jpeg':'jpg','image/png':'png'}[response.headers.get('content-type')];
    link.download = 'qualification.'+(ext||'bin');
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  } catch(error) { showToast('Download failed',error.message); }
}

document.querySelectorAll('.login-role-card,.branch-card,.upload-box,.sidebar-item,.feature-card').forEach(control=>{
  control.tabIndex = 0;
  control.setAttribute('role','button');
  control.onkeydown = event => {
    if (event.key==='Enter'||event.key===' ') { event.preventDefault(); control.click(); }
  };
});
document.querySelectorAll('.recruiter-filters select').forEach(select=>select.onchange=searchCandidatesAPI);

document.getElementById('replace-doc').onchange = async event => {
  const input = event.target;
  const file = input.files[0];
  if (!file) return;
  const data = new FormData();
  data.append('document',file);
  input.disabled = true;
  try {
    const result = await apiCall('/api/candidates/me/document','POST',data);
    currentProfile.docName = result.originalname;
    currentProfile.verified = false;
    renderDashboard();
    showToast('Document saved','Your new document is pending review.');
  } catch(error) {
    showToast('Upload failed',error.message);
  } finally {
    input.value = '';
    input.disabled = false;
  }
};

// Use one entry per title across service branches, including saved careers.
const careerCatalog = [...new Map(Object.values(roleData).flatMap(role=>
  role.careers.map(c=>[c.title,c]))).values()];
const rankProfile = (skills,education) => CareerFit.rank(careerCatalog,skills||[],education);
const fitEditor = document.getElementById('fit-editor');
const fitEdu = document.getElementById('fit-edu');
const fitSkill = document.getElementById('fit-skill');
const fitPreview = document.getElementById('fit-preview');
const suggestions = new Set([...Object.values(CareerFit.targets).flatMap(t=>t.slice(1)),
  ...Object.values(allSkillChips).flat()]);
for (const name of [...suggestions].sort()) {
  document.getElementById('skill-options').append(new Option(name,name));
}
let draftSkills = [];
function editFit() {
  draftSkills = [...(currentProfile.skills||[])];
  fitEdu.replaceChildren(...Array.from(document.getElementById('f-edu').options,option=>option.cloneNode(true)));
  if (currentProfile.edu && !Array.from(fitEdu.options).some(o=>o.value===currentProfile.edu))
    fitEdu.add(new Option(currentProfile.edu,currentProfile.edu));
  fitEdu.value = currentProfile.edu || '';
  fitSkill.value = '';
  drawDraft();
  fitEditor.showModal();
}
function drawDraft() {
  const chips = document.getElementById('fit-chips');
  chips.replaceChildren();
  draftSkills.forEach(({skill_name},i)=>{
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.textContent = skill_name+' ×';
    chip.setAttribute('aria-label','Remove '+skill_name);
    chip.onclick = () => {draftSkills.splice(i,1);drawDraft();};
    chips.append(chip);
  });
  const top = rankProfile(draftSkills,fitEdu.value)[0];
  const unscored = draftSkills.filter(s=>!CareerFit.competencies([s]).size);
  fitPreview.textContent = (top.score===null ? 'Choose a suggested skill to see your first match.' :
    'Preview · '+top.title+' · '+top.score+'%') +
    (unscored.length ? ' Saved without scoring: '+unscored.map(s=>s.skill_name).join(', ')+'.' : '');
}
function addDraftSkill() {
  const name = fitSkill.value.trim();
  if (!name) return;
  if (draftSkills.length>=50) {
    fitPreview.textContent='You can save up to 50 skills.';
    return;
  }
  if (!draftSkills.some(s=>s.skill_name.toLowerCase()===name.toLowerCase()))
    draftSkills.push({skill_name:name,skill_type:'civilian'});
  fitSkill.value='';
  drawDraft();
}
fitEdu.onchange=drawDraft;
document.getElementById('fit-add').onclick=addDraftSkill;
fitSkill.onkeydown = e=>{
  if (e.key==='Enter') {e.preventDefault();addDraftSkill();}
};
document.getElementById('fit-form').onsubmit = async e=>{
  e.preventDefault();
  addDraftSkill();
  if (fitSkill.value.trim()) return;
  if (!fitEdu.value) {fitPreview.textContent='Select your education.';return;}
  const skills = [...draftSkills], education = fitEdu.value;
  const form = e.currentTarget;
  const controls = Array.from(form.elements);
  controls.forEach(el=>el.disabled=true);
  fitEditor.oncancel = event=>event.preventDefault();
  try {
    if (education!==currentProfile.edu) {
      await apiCall('/api/candidates/me','PUT',{education});
      currentProfile.edu=education;
    }
    await apiCall('/api/candidates/me/skills','POST',{skills});
    currentProfile.skills=skills;
    finder.value='';
    shortlist.setAttribute('aria-pressed','false');
    renderDashboard();
    fitEditor.close();
    showDashSection('careers');
  } catch (error) {
    fitPreview.textContent='Check your profile before retrying. '+error.message;
    renderDashboard();
  } finally {
    controls.forEach(el=>el.disabled=false);
    fitEditor.oncancel=null;
  }
};
