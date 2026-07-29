import { CadetProfile, Notice, PlatoonEvent, AlumniProfile, AuditLog, FieldPrivacySettings, GoogleSheetsConfig } from '../types';

export const initialPrivacySettings: FieldPrivacySettings = {
  showPhoneToCadets: false, // Hidden by default, admin can enable
  showEmergencyPhoneToCadets: false,
  showEmailToCadets: true,
  showAddressToCadets: false,
  showBloodGroupToCadets: true,
  showDOBToCadets: false,
  showAchievementsToCadets: true,
  showCampsToCadets: true,
};

export const initialSheetsConfig: GoogleSheetsConfig = {
  scriptUrl: "https://script.google.com/macros/s/AKfycbx_EXAMPLE_BNCC_SHEETS_SCRIPT_URL/exec",
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc_EXAMPLE_BNCC_FORM/viewform",
  sheetUrl: "https://docs.google.com/spreadsheets/d/1_EXAMPLE_BNCC_CADET_DATABASE/edit",
  lastSyncedAt: new Date().toISOString(),
  syncMode: "Webhook"
};

export const initialCadets: CadetProfile[] = [
  {
    id: "cadet-101",
    cadetNumber: "2023-RAM-1001",
    fullName: "Cadet Under Officer Tahmid Hasan",
    fullNameBn: "ক্যাডেট আন্ডার অফিসার তাহমিদ হাসান",
    rank: "Cadet Under Officer (CUO)",
    wing: "Army",
    regiment: "3 Ramna Regiment",
    battalion: "1 Battalion",
    platoon: "Platoon 2 (Male)",
    institution: "University of Dhaka",
    department: "Computer Science & Engineering",
    session: "2021-2022",
    email: "tahmid.cuo@bncc.gov.bd",
    phone: "+8801712345678",
    emergencyPhone: "+8801811223344",
    bloodGroup: "O+",
    dateOfBirth: "2002-04-12",
    joiningYear: 2022,
    gender: "Male",
    address: "Curzon Hall Area, Dhaka University Campus, Dhaka",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    validationStatus: "Approved",
    validatedBy: "PUO Md. Rafiqul Islam",
    validatedAt: "2023-01-15",
    bio: "Senior Cadet Under Officer passionate about military drill perfection, shooting discipline, and student mentorship.",
    skills: ["Section Drill Commander", "0.22 Rifle Firing", "Map Reading & Navigation", "First Aid"],
    campsAttended: ["Central Annual Training Camp 2023", "Victory Day Parade 2023", "Winter Exercise Camp 2024"],
    achievements: [
      {
        id: "ach-1",
        title: "Best Cadet - Central Annual Training Camp",
        description: "Awarded Best Cadet Gold Medal among 400 cadets at Savar Cantonment.",
        date: "2023-11-20",
        category: "Camp",
        verified: true
      },
      {
        id: "ach-2",
        title: "1st Position in 0.22 Rifle Firing Competition",
        description: "Scored 48/50 points in target shooting at Ramna Regiment Firing Range.",
        date: "2024-02-10",
        category: "Firing",
        verified: true
      }
    ],
    createdAt: "2023-01-10T09:00:00Z",
    updatedAt: "2024-03-01T10:00:00Z"
  },
  {
    id: "cadet-102",
    cadetNumber: "2023-RAM-1014",
    fullName: "Sergeant Naila Sharmin",
    fullNameBn: "সার্জেন্ট নাইলা শারমিন",
    rank: "Sergeant",
    wing: "Navy",
    regiment: "3 Ramna Regiment",
    battalion: "1 Battalion",
    platoon: "Platoon 5 (Female)",
    institution: "University of Dhaka",
    department: "International Relations",
    session: "2022-2023",
    email: "naila.sharmin@bncc.gov.bd",
    phone: "+8801898765432",
    emergencyPhone: "+8801900112233",
    bloodGroup: "B+",
    dateOfBirth: "2003-08-22",
    joiningYear: 2022,
    gender: "Female",
    address: "Rokeya Hall, Dhaka University, Dhaka",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    validationStatus: "Approved",
    validatedBy: "PUO Md. Rafiqul Islam",
    validatedAt: "2023-02-01",
    bio: "Navy Wing Section Commander, dedicated to disaster relief management and ceremonial parade choreography.",
    skills: ["Naval Semaphore & Signaling", "Seamanship Drill", "Disaster Management", "Cultural Leadership"],
    campsAttended: ["Combined Naval Camp 2023", "Independence Day Parade 2024"],
    achievements: [
      {
        id: "ach-3",
        title: "Best Female Drill Commander",
        description: "Led the 1 Battalion Female Contingent in National Parade Ground.",
        date: "2024-03-26",
        category: "Drill",
        verified: true
      }
    ],
    createdAt: "2023-01-18T11:00:00Z",
    updatedAt: "2024-03-26T12:00:00Z"
  },
  {
    id: "cadet-103",
    cadetNumber: "2024-RAM-1052",
    fullName: "Corporal Tanvir Ahmed",
    fullNameBn: "করপোরাল তানভীর আহমেদ",
    rank: "Corporal",
    wing: "Air",
    regiment: "3 Ramna Regiment",
    battalion: "1 Battalion",
    platoon: "Platoon 2 (Male)",
    institution: "University of Dhaka",
    department: "Physics",
    session: "2023-2024",
    email: "tanvir.physics@du.ac.bd",
    phone: "+8801655443322",
    emergencyPhone: "+8801755667788",
    bloodGroup: "A+",
    dateOfBirth: "2004-01-15",
    joiningYear: 2023,
    gender: "Male",
    address: "A.F. Rahman Hall, Dhaka University",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    validationStatus: "Approved",
    validatedBy: "PUO Md. Rafiqul Islam",
    validatedAt: "2023-11-05",
    bio: "Air Wing cadet enthusiastic about aircraft aerodynamics, flight simulation, and physical fitness.",
    skills: ["Aero-modeling", "Radio Communication", "Physical Training Drill"],
    campsAttended: ["Air Wing Training Camp 2023"],
    achievements: [],
    createdAt: "2023-10-12T14:00:00Z",
    updatedAt: "2023-11-05T08:00:00Z"
  },
  {
    id: "cadet-104",
    cadetNumber: "2024-RAM-1090",
    fullName: "Cadet Sabiha Rahman",
    fullNameBn: "ক্যাডেট সাবিহা রহমান",
    rank: "Cadet",
    wing: "Army",
    regiment: "3 Ramna Regiment",
    battalion: "1 Battalion",
    platoon: "Platoon 5 (Female)",
    institution: "Dhaka College / DU",
    department: "English Literature",
    session: "2023-2024",
    email: "sabiha.cadet@gmail.com",
    phone: "+8801311223344",
    emergencyPhone: "+8801511223344",
    bloodGroup: "AB+",
    dateOfBirth: "2004-11-03",
    joiningYear: 2024,
    gender: "Female",
    address: "Sufia Kamal Hall, Dhaka",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    validationStatus: "Pending",
    bio: "Newly enrolled cadet eager to participate in annual training camp and blood donation drives.",
    skills: ["First Aid", "Debating", "Public Speaking"],
    campsAttended: [],
    achievements: [],
    createdAt: "2024-07-01T10:30:00Z",
    updatedAt: "2024-07-01T10:30:00Z"
  }
];

export const initialNotices: Notice[] = [
  {
    id: "notice-1",
    title: "Urgent: Mandatory Drill Parade for Upcoming National Day",
    titleBn: "জরুরি: আসন্ন জাতীয় দিবস উপলক্ষে বাধ্যতামূলক ড্রিল প্যারেড",
    content: "All active cadets must report to the Platoon Parade Ground in full Ceremonial Uniform (Uniform-1) at 0630 hrs sharp on Saturday. Attendance is compulsory for all ranks.",
    contentBn: "সকল সক্রিয় ক্যাডেটদের আগামী শনিবার সকাল ০৬:৩০ টায় পূর্ণ পোশাক (ইউনিফর্ম-১) পরিধান করে প্লাটুন প্যারেড গ্রাউন্ডে উপস্থিত থাকার নির্দেশ দেওয়া যাচ্ছে। উপস্থিতি বাধ্যতামূলক।",
    date: "2026-07-25",
    category: "Parade",
    priority: "High",
    author: "PUO Md. Rafiqul Islam (Platoon Commander)",
    pinned: true
  },
  {
    id: "notice-2",
    title: "Central Annual Training Camp (CATC 2026) Selection Circular",
    titleBn: "কেন্দ্রীয় বার্ষিক প্রশিক্ষণ ক্যাম্প (CATC 2026) বাছাই সার্কুলার",
    content: "Cadets interested in participating in CATC 2026 at Mainamati Cantonment must submit their medical fitness certificate and guardian consent form by 5th August.",
    contentBn: "ময়নামতি সেনানিবাসে অনুষ্ঠেয় CATC 2026 ক্যাম্পে অংশগ্রহণে ইচ্ছুক ক্যাডেটদের আগামী ৫ই আগস্টের মধ্যে মেডিকেল ফিটনেস সার্টিফিকেট ও অভিভাবকের সম্মতিপত্র জমা দিতে হবে।",
    date: "2026-07-20",
    category: "Camp",
    priority: "Medium",
    author: "CUO Tahmid Hasan",
    pinned: true
  },
  {
    id: "notice-3",
    title: "Voluntary Blood Donation Drive & Free Health Camp",
    titleBn: "স্বেচ্ছায় রক্তদান কর্মসূচি ও বিনামূল্যে স্বাস্থ্য সেবা ক্যাম্প",
    content: "Our platoon in collaboration with Red Crescent is organizing a voluntary blood donation drive at the Student Teacher Centre (STC). All cadets are requested to volunteer.",
    contentBn: "আমাদের প্লাটুন রেড ক্রিসেন্টের যৌথ উদ্যোগে টিএসসিতে স্বেচ্ছায় রক্তদান কর্মসূচির আয়োজন করছে। সকল ক্যাডেটকে স্বেচ্ছাসেবক হিসেবে অংশগ্রহণের আহ্বান জানানো হচ্ছে।",
    date: "2026-07-15",
    category: "General",
    priority: "Normal",
    author: "Sergeant Naila Sharmin",
    pinned: false
  }
];

export const initialEvents: PlatoonEvent[] = [
  {
    id: "evt-1",
    title: "National Victory Day Parade at National Parade Ground",
    titleBn: "জাতীয় প্যারেড গ্রাউন্ডে বিজয় দিবস কুচকাওয়াজ",
    description: "Our Platoon contingent represented 3 Ramna Regiment at the prestigious Victory Day Parade in front of the Honorable President and Prime Minister.",
    descriptionBn: "আমাদের প্লাটুনের কন্টিনজেন্ট মাননীয় রাষ্ট্রপতি ও প্রধানমন্ত্রীর উপস্থিতিতে জাতীয় প্যারেড স্কোয়ারে ৩ রমনা রেজিমেন্টের প্রতিনিধিত্ব করে।",
    date: "2025-12-16",
    location: "National Parade Ground, Sher-e-Bangla Nagar, Dhaka",
    category: "National Day",
    imageUrl: "/src/assets/images/bncc_hero_parade_1785335762158.jpg",
    participatedCadetCount: 42,
    featured: true
  },
  {
    id: "evt-2",
    title: "Central Annual Firing & Tactical Exercise",
    titleBn: "কেন্দ্রীয় বার্ষিক ফাইরিং ও ট্যাকটিক্যাল অনুশীলন",
    description: "Cadets underwent rigorous target practice with 0.22 rifles, map reading navigation, section attack simulation, and night bivouac camp.",
    descriptionBn: "ক্যাডেটরা ০.২২ রাইফেল দিয়ে টার্গেট শ্যুটিং, ম্যাপ রিডিং, সেকশন অ্যাটাক এবং নৈশকালীন ক্যাম্পিং অনুশীলনে অংশ গ্রহণ করে।",
    date: "2025-11-10",
    location: "Savar Cantonment Firing Range",
    category: "Firing Camp",
    imageUrl: "/src/assets/images/bncc_camp_training_1785335776254.jpg",
    participatedCadetCount: 35,
    featured: true
  },
  {
    id: "evt-3",
    title: "Flood Relief & Emergency Rescue Operation",
    titleBn: "বন্যা দুর্গতদের মাঝে ত্রাণ বিতরণ ও জরুরি উদ্ধার অভিযান",
    description: "BNCC Cadets voluntarily operated boats, distributed cooked food, fresh water, and medicine to over 1,200 affected families.",
    descriptionBn: "বিএনসিসি ক্যাডেটবৃন্দ স্বেচ্ছাসেবী হিসেবে নৌকা পরিচালনা করে ১,২০০টিরও বেশি পরিবারের মাঝে খাবার, বিশুদ্ধ পানি ও জরুরি ওষুধ বিতরণ করে।",
    date: "2025-08-22",
    location: "Feni & Noakhali Districts",
    category: "Social Service",
    imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
    participatedCadetCount: 28,
    featured: false
  }
];

export const initialAlumni: AlumniProfile[] = [
  {
    id: "alum-1",
    fullName: "Ex-CSUO Major Mahmudul Hassan",
    fullNameBn: "সাবেক সিএসইউও মেজর মাহমুদুল হাসান",
    cadetNumber: "2012-RAM-0412",
    rankAchieved: "Cadet Senior Under Officer (CSUO)",
    passingYear: 2016,
    currentProfession: "Executive Officer, Bangladesh Army",
    currentOrganization: "Bangladesh Military Academy / Army HQ",
    phone: "+8801700998877",
    email: "mahmudul.army@gov.bd",
    bloodGroup: "B+",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    note: "Former Platoon Senior Under Officer, now serving in Bangladesh Army Infantry Regiment."
  },
  {
    id: "alum-2",
    fullName: "Ex-CUO Dr. Nusrat Jahan",
    fullNameBn: "সাবেক সিইউও ড. নুশরাত জাহান",
    cadetNumber: "2015-RAM-0620",
    rankAchieved: "Cadet Under Officer (CUO)",
    passingYear: 2019,
    currentProfession: "Assistant Professor & Researcher",
    currentOrganization: "Dhaka Medical College Hospital",
    phone: "+8801811990011",
    email: "dr.nusrat@dmc.edu.bd",
    bloodGroup: "O+",
    photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    note: "Awarded Best Cadet Gold Medal 2018. Active in BNCC Alumni Welfare Trust."
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: "log-1",
    timestamp: "2026-07-28T14:22:00Z",
    actorId: "admin-1",
    actorName: "PUO Md. Rafiqul Islam",
    actorRole: "Admin / Platoon Commander",
    action: "PROFILE_APPROVE",
    details: "Approved cadet profile for Cadet Under Officer Tahmid Hasan (2023-RAM-1001)",
    targetId: "cadet-101"
  },
  {
    id: "log-2",
    timestamp: "2026-07-29T08:10:00Z",
    actorId: "cadet-104",
    actorName: "Cadet Sabiha Rahman",
    actorRole: "Cadet",
    action: "PROFILE_REGISTER",
    details: "Submitted new cadet profile via Google Form Sync integration",
    targetId: "cadet-104"
  }
];
