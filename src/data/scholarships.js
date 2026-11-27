// Sample Indian scholarship dataset (2026–27 cycle + 2026 Scam Alerts) for educational demo purposes
const scholarships = [
  {
    id: "1",
    name: "PM-USP Central Sector Scheme of Scholarship (CSSS) 2026–27",
    organization: "Ministry of Education, Government of India",
    amount: 20000,
    deadline: "2026-11-30",
    eligibility:
      "Students who passed Class 12 above the 80th percentile from a recognized board. Family income below ₹8 lakh per annum.",
    category: "Merit",
    verified: true,
    description:
      "The PM-USP Central Sector Scheme of Scholarships for College and University Students is an active 2026–27 merit-based scheme for regular undergraduate and postgraduate students. Requires a mandatory 14-digit NSP One Time Registration (OTR) number via Aadhaar Face Authentication.",
    requiredDocuments: [
      "14-digit NSP OTR (One Time Registration) number",
      "Class 12 marksheet (above 80th percentile)",
      "Income certificate (below ₹8 lakh)",
      "Aadhaar-seeded bank passbook (NPCI mapped)",
      "College admission / bonafide certificate",
    ],
    howToApply:
      "Apply online through the official National Scholarship Portal (scholarships.gov.in) before November 30, 2026. Institute verification and defective-application corrections run until December 15, 2026.",
    website: "https://scholarships.gov.in",
    tags: ["2026-27", "Merit", "NSP OTR"],
  },
  {
    id: "2",
    name: "AICTE Pragati Scholarship for Girl Students 2026–27",
    organization: "All India Council for Technical Education (AICTE)",
    amount: 50000,
    deadline: "2026-11-30",
    eligibility:
      "Girl students admitted to 1st year of AICTE-approved technical degree or diploma. Family income below ₹8 lakh per annum (up to two girls per family).",
    category: "Women",
    verified: true,
    description:
      "Active 2026–27 AICTE scheme supporting meritorious girl students pursuing technical degree or diploma courses. Provides ₹50,000 per annum towards tuition, books, and equipment via Direct Benefit Transfer (DBT).",
    requiredDocuments: [
      "14-digit NSP OTR number & Aadhaar card",
      "Class 10 / 12 or Diploma marksheet",
      "AICTE-approved institution admission proof",
      "Family income certificate (below ₹8 lakh)",
      "Aadhaar-seeded bank account passbook",
    ],
    howToApply:
      "Register on the National Scholarship Portal (scholarships.gov.in) using your OTR ID and submit the AICTE Pragati form before November 30, 2026. Institute verification closes December 15, 2026.",
    website: "https://scholarships.gov.in",
    tags: ["2026-27", "Women", "AICTE"],
  },
  {
    id: "3",
    name: "AICTE Saksham Scholarship Scheme 2026–27",
    organization: "All India Council for Technical Education (AICTE)",
    amount: 50000,
    deadline: "2026-11-30",
    eligibility:
      "Differently-abled students (minimum 40% disability) admitted to 1st year of AICTE-approved technical degree/diploma. Family income below ₹8 lakh per annum.",
    category: "Need-based",
    verified: true,
    description:
      "An active 2026–27 scheme providing financial assistance to specially-abled students for technical education. Applicants must link their UDID portal details before submitting on NSP.",
    requiredDocuments: [
      "UDID card / Disability certificate (40% or more)",
      "14-digit NSP OTR number",
      "Income certificate (below ₹8 lakh)",
      "AICTE-approved college admission letter",
      "Aadhaar-seeded bank passbook",
    ],
    howToApply:
      "Log into the official UDID portal to grant consent, then apply on scholarships.gov.in under AICTE Saksham before November 30, 2026.",
    website: "https://scholarships.gov.in",
    tags: ["2026-27", "AICTE", "UDID"],
  },
  {
    id: "4",
    name: "Prime Minister's Scholarship Scheme (PMSS) CAPF & Assam Rifles 2026–27",
    organization: "Ministry of Home Affairs, Government of India",
    amount: 36000,
    deadline: "2026-11-30",
    eligibility:
      "Wards and widows of CAPF, Assam Rifles, and State Police personnel martyred in terror/Naxal attacks pursuing professional degree courses.",
    category: "Government",
    verified: true,
    description:
      "Active 2026–27 central scheme supporting higher technical and professional education (Engineering, Medicine, MBA, MCA, etc.) for wards and widows of CAPF, Assam Rifles, and eligible police personnel.",
    requiredDocuments: [
      "Service / Martyrdom certificate from Force HQ",
      "14-digit NSP OTR number",
      "Qualifying exam marksheet (min 60%)",
      "Bonafide certificate from institution",
      "Aadhaar-linked bank account details",
    ],
    howToApply:
      "Submit fresh or renewal applications on the National Scholarship Portal (scholarships.gov.in) by November 30, 2026. Ministry-level verification continues until December 31, 2026.",
    website: "https://scholarships.gov.in",
    tags: ["2026-27", "Government", "CAPF"],
  },
  {
    id: "5",
    name: "Post-Matric Scholarship for SC / OBC / Minority Students 2026–27",
    organization: "Ministry of Social Justice & Empowerment, Government of India",
    amount: 92000,
    deadline: "2026-12-15",
    eligibility:
      "SC, OBC, and Minority students in post-matriculation courses. Family income below ₹2.5 lakh per annum.",
    category: "Need-based",
    verified: true,
    description:
      "Active 2026–27 central assistance scheme covering tuition fees and maintenance allowance for post-matric students. Under 2026–27 NSP rules, students may combine one merit scheme with eligible welfare schemes.",
    requiredDocuments: [
      "Caste / Community certificate",
      "Income certificate (below ₹2.5 lakh)",
      "14-digit NSP OTR & Aadhaar card",
      "Previous year marksheet & fee receipt",
      "NPCI-seeded bank account passbook",
    ],
    howToApply:
      "Apply via the National Scholarship Portal (scholarships.gov.in) or your State Scholarship Portal. Funds are disbursed via DBT directly to Aadhaar-seeded bank accounts.",
    website: "https://scholarships.gov.in",
    tags: ["2026-27", "Need-based", "DBT"],
  },
  {
    id: "6",
    name: "INSPIRE Scholarship for Higher Education (SHE) 2026–27",
    organization: "Department of Science & Technology (DST), Government of India",
    amount: 80000,
    deadline: "2026-12-31",
    eligibility:
      "Students in top 1% of Class 12 board exams or top 10,000 rank in JEE/NEET pursuing BSc/BS/Int. MSc in natural sciences.",
    category: "STEM",
    verified: true,
    description:
      "Active 2026–27 DST fellowship encouraging talented Indian youth to pursue basic and natural sciences at the undergraduate and integrated postgraduate levels.",
    requiredDocuments: [
      "Class 12 marksheet & top 1% eligibility certificate",
      "JEE/NEET rank card (if applicable)",
      "Institution admission endorsement form",
      "Aadhaar card & bank passbook",
    ],
    howToApply:
      "Apply online directly at the official DST INSPIRE portal (online-inspire.gov.in) before December 31, 2026.",
    website: "https://online-inspire.gov.in",
    tags: ["2026-27", "STEM", "Research"],
  },
  {
    id: "7",
    name: "AICTE Swanath Scholarship Scheme 2026–27",
    organization: "All India Council for Technical Education (AICTE)",
    amount: 50000,
    deadline: "2026-11-30",
    eligibility:
      "Orphans, students whose parents died due to COVID-19, or wards of Armed Forces/Central Paramilitary Forces martyred in action.",
    category: "Government",
    verified: true,
    description:
      "Active 2026–27 AICTE scheme providing ₹50,000 per year for up to 4 years to support students in AICTE-approved degree and diploma technical programs.",
    requiredDocuments: [
      "Death / Martyrdom certificate of parent(s)",
      "14-digit NSP OTR number",
      "Family income certificate (below ₹8 lakh)",
      "AICTE college bonafide certificate",
      "Aadhaar-seeded bank account details",
    ],
    howToApply:
      "Apply online via the National Scholarship Portal (scholarships.gov.in) before November 30, 2026.",
    website: "https://scholarships.gov.in",
    tags: ["2026-27", "AICTE", "Government"],
  },
  {
    id: "8",
    name: "Sitaram Jindal Foundation Scholarship 2026–27",
    organization: "Sitaram Jindal Foundation",
    amount: 36000,
    deadline: "2026-12-31",
    eligibility:
      "Students scoring 60%+ in Class 10/12 from economically weaker sections (ITI, Diploma, Graduation, PG). Family income below ₹2.5 lakh.",
    category: "Need-based",
    verified: true,
    description:
      "Ongoing 2026–27 philanthropic scholarship supporting meritorious students across India from economically weaker backgrounds across ITI, Diploma, UG, and PG programs.",
    requiredDocuments: [
      "Income certificate (below ₹2.5 lakh)",
      "Previous year marksheet (60%+)",
      "Institution admission & fee receipt",
      "Aadhaar card & bank passbook",
    ],
    howToApply:
      "Download the free application form from sitaramjindalfoundation.org and submit with attested documents. No application fee is charged.",
    website: "https://sitaramjindalfoundation.org",
    tags: ["2026-27", "Need-based", "Foundation"],
  },
  {
    id: "9",
    name: "⚠️ SCAM ALERT: National Student Free Laptop Scheme 2026",
    organization: "Unverified Viral Forward (Debunked by PIB Fact Check)",
    amount: 50000,
    deadline: "2026-12-31",
    eligibility:
      "SCAM WARNING: Claims all Indian students are pre-approved for a free laptop + ₹50,000 grant upon paying a ₹499 registration fee.",
    category: "Scam Alert",
    verified: false,
    description:
      "WARNING — FAKE 2026 SCHEME: Viral WhatsApp and Telegram links promote a 'National Student Free Laptop Scheme 2026' using non-.gov.in websites. PIB Fact Check has confirmed no such central scheme exists. Scammers ask for UPI registration/shipping fees and Aadhaar/bank details.",
    requiredDocuments: [
      "DO NOT SHARE Aadhaar, OTP, or bank details",
      "DO NOT PAY any UPI registration or shipping fee",
      "Verify government schemes only on .gov.in / .nic.in domains",
    ],
    howToApply:
      "DO NOT APPLY. Report phishing links immediately at cybercrime.gov.in or call the national cybercrime helpline 1930.",
    website: "https://cybercrime.gov.in",
    tags: ["2026 Scam", "PIB Fact Check", "Do Not Apply"],
  },
  {
    id: "10",
    name: "⚠️ SCAM ALERT: Fake NSP KYC & Processing Fee Grant 2026",
    organization: "Phishing SMS / WhatsApp Impersonators",
    amount: 25000,
    deadline: "2026-12-31",
    eligibility:
      "SCAM WARNING: Messages claiming 'You have been selected for ₹25,000 NSP grant—pay processing fee via UPI to complete KYC immediately.'",
    category: "Scam Alert",
    verified: false,
    description:
      "WARNING — FAKE 2026 SCHEME: Fraudsters impersonate the National Scholarship Portal (NSP) on fake .in/.org domains, claiming students are selected immediately and must pay a security deposit or processing fee to release DBT funds.",
    requiredDocuments: [
      "DO NOT CLICK unknown SMS/WhatsApp KYC links",
      "Real NSP scholarships NEVER charge processing fees",
      "Check official status only at scholarships.gov.in",
    ],
    howToApply:
      "DO NOT APPLY. Legitimate NSP scholarships use official OTR login and never ask for UPI fees. Report at cybercrime.gov.in (Helpline 1930).",
    website: "https://cybercrime.gov.in",
    tags: ["2026 Scam", "NSP Phishing", "Do Not Apply"],
  },
];

export default scholarships;
