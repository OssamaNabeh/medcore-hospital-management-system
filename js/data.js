/* ==========================================================================
   MedCore HMS — Realistic Enterprise Healthcare Dataset & State Management
   ========================================================================== */

const DEFAULT_HMS_DATA = {
    hospitalInfo: {
        name: "MedCore Enterprise Medical Center",
        code: "MC-NYC-01",
        email: "admin@medcore-hospital.org",
        phone: "+1 (212) 555-0199",
        address: "450 Lexington Medical Plaza, New York, NY 10017",
        emergencyHotline: "911 / +1 (212) 555-0911",
        bedCapacity: 420,
        accreditation: "JCI & HIPAA Gold Certified"
    },
    currentUser: {
        name: "Dr. Sarah Jenkins",
        role: "Chief Medical Officer",
        email: "s.jenkins@medcore-hospital.org",
        phone: "+1 (212) 555-0142",
        department: "Cardiology",
        avatar: "SJ",
        theme: "light",
        emailAlerts: true,
        smsAlerts: true,
        autoRefresh: true,
        twoFactor: true
    },
    notifications: [
        { id: "N-101", title: "Critical Lab Result Ready", message: "Troponin-I elevated for patient Eleanor Vance (PT-1001).", time: "10 mins ago", unread: true, targetPage: "records" },
        { id: "N-102", title: "New Appointment Booked", message: "Marcus Sterling scheduled with Dr. Robert Chen at 10:30 AM.", time: "25 mins ago", unread: true, targetPage: "appointments" },
        { id: "N-103", title: "Invoice Paid in Full", message: "Payment of $1,450 received from Sophia Martinez (INV-5001).", time: "1 hour ago", unread: true, targetPage: "billing" },
        { id: "N-104", title: "ICU Bed Capacity Alert", message: "Cardiology ICU currently at 78% occupancy (18/23 beds).", time: "2 hours ago", unread: true, targetPage: "departments" },
        { id: "N-105", title: "Shift Handover Completed", message: "Morning nursing shift logged by Charge Nurse Elena Rostova.", time: "4 hours ago", unread: false, targetPage: "staff" }
    ],
    departments: [
        {
            id: "DEPT-01",
            name: "Cardiology",
            head: "Dr. Sarah Jenkins",
            description: "Comprehensive heart care, interventional catheterization, arrhythmia management, and cardiac rehabilitation.",
            patientsCount: 142,
            bedsTotal: 45,
            bedsOccupied: 36,
            location: "Building A — Floor 3",
            status: "Active",
            color: "#0284c7"
        },
        {
            id: "DEPT-02",
            name: "Neurology",
            head: "Dr. Robert Chen",
            description: "Advanced stroke unit, epilepsy monitoring, neuro-critical care, and neurodegenerative disorder clinic.",
            patientsCount: 98,
            bedsTotal: 35,
            bedsOccupied: 27,
            location: "Building A — Floor 5",
            status: "Active",
            color: "#0d9488"
        },
        {
            id: "DEPT-03",
            name: "Orthopedics",
            head: "Dr. Marcus Thorne",
            description: "Joint replacement, sports medicine, spinal reconstruction, and acute trauma fracture treatment.",
            patientsCount: 116,
            bedsTotal: 40,
            bedsOccupied: 29,
            location: "Building B — Floor 2",
            status: "Active",
            color: "#6366f1"
        },
        {
            id: "DEPT-04",
            name: "Pediatrics",
            head: "Dr. Amira Al-Mansoor",
            description: "Neonatal intensive care, pediatric immunology, developmental care, and child wellness center.",
            patientsCount: 134,
            bedsTotal: 50,
            bedsOccupied: 38,
            location: "Building C — Floor 1",
            status: "Active",
            color: "#10b981"
        },
        {
            id: "DEPT-05",
            name: "Oncology",
            head: "Dr. Jonathan Hayes",
            description: "Precision radiation therapy, chemotherapy infusion suites, surgical oncology, and genomic diagnostics.",
            patientsCount: 84,
            bedsTotal: 30,
            bedsOccupied: 24,
            location: "Building B — Floor 4",
            status: "Active",
            color: "#f59e0b"
        },
        {
            id: "DEPT-06",
            name: "Emergency & Trauma",
            head: "Dr. Olivia Bennett",
            description: "24/7 Level-1 trauma center, rapid triage, acute resuscitation bays, and critical life support.",
            patientsCount: 168,
            bedsTotal: 60,
            bedsOccupied: 49,
            location: "Ground Wing — West",
            status: "Active",
            color: "#ef4444"
        }
    ],
    doctors: [
        {
            id: "DOC-201",
            name: "Dr. Sarah Jenkins",
            specialty: "Interventional Cardiology",
            department: "Cardiology",
            status: "Available",
            experience: "14 yrs",
            patientsTreated: 1240,
            rating: 4.9,
            fee: 250,
            email: "s.jenkins@medcore-hospital.org",
            phone: "+1 (212) 555-0142",
            schedule: ["Mon 08:00-16:00", "Wed 08:00-16:00", "Fri 09:00-15:00"],
            bio: "Board-certified interventional cardiologist specializing in structural heart disease and coronary angiography."
        },
        {
            id: "DOC-202",
            name: "Dr. Robert Chen",
            specialty: "Clinical Neurology",
            department: "Neurology",
            status: "Available",
            experience: "11 yrs",
            patientsTreated: 980,
            rating: 4.8,
            fee: 240,
            email: "r.chen@medcore-hospital.org",
            phone: "+1 (212) 555-0188",
            schedule: ["Mon 09:00-17:00", "Tue 09:00-17:00", "Thu 10:00-18:00"],
            bio: "Senior neurologist focused on acute cerebrovascular stroke intervention and neurophysiology."
        },
        {
            id: "DOC-203",
            name: "Dr. Marcus Thorne",
            specialty: "Orthopedic Surgery",
            department: "Orthopedics",
            status: "In Surgery",
            experience: "16 yrs",
            patientsTreated: 1520,
            rating: 4.9,
            fee: 280,
            email: "m.thorne@medcore-hospital.org",
            phone: "+1 (212) 555-0164",
            schedule: ["Tue 07:30-16:00", "Thu 07:30-16:00", "Sat 09:00-13:00"],
            bio: "Lead orthopedic surgeon specializing in minimally invasive arthroplasty and complex spinal trauma."
        },
        {
            id: "DOC-204",
            name: "Dr. Amira Al-Mansoor",
            specialty: "Pediatric Specialist",
            department: "Pediatrics",
            status: "Available",
            experience: "9 yrs",
            patientsTreated: 1120,
            rating: 5.0,
            fee: 190,
            email: "a.mansoor@medcore-hospital.org",
            phone: "+1 (212) 555-0173",
            schedule: ["Mon 08:30-15:30", "Wed 08:30-15:30", "Thu 08:30-15:30", "Fri 08:30-14:00"],
            bio: "Dedicated pediatrician with fellowship training in neonatal intensive care and childhood asthma."
        },
        {
            id: "DOC-205",
            name: "Dr. Jonathan Hayes",
            specialty: "Medical Oncology",
            department: "Oncology",
            status: "On Leave",
            experience: "18 yrs",
            patientsTreated: 1690,
            rating: 4.9,
            fee: 300,
            email: "j.hayes@medcore-hospital.org",
            phone: "+1 (212) 555-0191",
            schedule: ["Tue 10:00-17:00", "Wed 10:00-17:00", "Fri 10:00-16:00"],
            bio: "Director of targeted immunotherapy and clinical oncology trials."
        },
        {
            id: "DOC-206",
            name: "Dr. Olivia Bennett",
            specialty: "Emergency Medicine",
            department: "Emergency & Trauma",
            status: "Available",
            experience: "12 yrs",
            patientsTreated: 2310,
            rating: 4.8,
            fee: 220,
            email: "o.bennett@medcore-hospital.org",
            phone: "+1 (212) 555-0115",
            schedule: ["Mon 07:00-19:00", "Thu 07:00-19:00", "Sun 07:00-19:00"],
            bio: "Attending trauma physician experienced in rapid critical care triage and emergency ultrasound."
        }
    ],
    patients: [
        {
            id: "PT-1001",
            name: "Eleanor Vance",
            age: 62,
            gender: "Female",
            bloodType: "O+",
            department: "Cardiology",
            doctor: "Dr. Sarah Jenkins",
            status: "In Treatment",
            admittedDate: "2026-11-18",
            phone: "+1 (917) 555-0131",
            email: "eleanor.vance@mail.com",
            address: "214 West 72nd St, Apt 8B, New York, NY",
            emergencyContact: "Arthur Vance (Spouse) — +1 (917) 555-0132",
            allergies: "Penicillin, Sulfa Drugs",
            chronicConditions: "Hypertension, Atrial Fibrillation",
            vitals: { bp: "138/86 mmHg", hr: "84 bpm", temp: "98.6 °F", spo2: "97%" }
        },
        {
            id: "PT-1002",
            name: "Marcus Sterling",
            age: 45,
            gender: "Male",
            bloodType: "A+",
            department: "Neurology",
            doctor: "Dr. Robert Chen",
            status: "Outpatient",
            admittedDate: "2026-11-21",
            phone: "+1 (646) 555-0148",
            email: "m.sterling@sterlingcorp.com",
            address: "88 Greenwich St, New York, NY",
            emergencyContact: "Claire Sterling (Wife) — +1 (646) 555-0149",
            allergies: "None Known",
            chronicConditions: "Chronic Migraine",
            vitals: { bp: "122/78 mmHg", hr: "72 bpm", temp: "98.4 °F", spo2: "99%" }
        },
        {
            id: "PT-1003",
            name: "Sophia Martinez",
            age: 29,
            gender: "Female",
            bloodType: "B+",
            department: "Orthopedics",
            doctor: "Dr. Marcus Thorne",
            status: "Completed",
            admittedDate: "2026-11-14",
            phone: "+1 (347) 555-0194",
            email: "sophia.m@designstudio.io",
            address: "420 Park Ave South, New York, NY",
            emergencyContact: "Carlos Martinez (Father) — +1 (347) 555-0195",
            allergies: "Latex",
            chronicConditions: "ACL Reconstruction Recovery",
            vitals: { bp: "116/74 mmHg", hr: "68 bpm", temp: "98.5 °F", spo2: "100%" }
        },
        {
            id: "PT-1004",
            name: "Liam O'Connor",
            age: 8,
            gender: "Male",
            bloodType: "A-",
            department: "Pediatrics",
            doctor: "Dr. Amira Al-Mansoor",
            status: "In Treatment",
            admittedDate: "2026-11-24",
            phone: "+1 (212) 555-0277",
            email: "fiona.oconnor@familymail.org",
            address: "19 East 88th St, New York, NY",
            emergencyContact: "Fiona O'Connor (Mother) — +1 (212) 555-0277",
            allergies: "Peanuts",
            chronicConditions: "Pediatric Bronchial Asthma",
            vitals: { bp: "104/66 mmHg", hr: "96 bpm", temp: "99.1 °F", spo2: "96%" }
        },
        {
            id: "PT-1005",
            name: "David Kim",
            age: 54,
            gender: "Male",
            bloodType: "AB+",
            department: "Emergency & Trauma",
            doctor: "Dr. Olivia Bennett",
            status: "Critical",
            admittedDate: "2026-11-25",
            phone: "+1 (917) 555-0321",
            email: "david.kim@finvest.com",
            address: "505 Fifth Ave, New York, NY",
            emergencyContact: "Grace Kim (Spouse) — +1 (917) 555-0322",
            allergies: "Aspirin",
            chronicConditions: "Type 2 Diabetes, Acute Chest Trauma",
            vitals: { bp: "152/94 mmHg", hr: "106 bpm", temp: "99.8 °F", spo2: "93%" }
        },
        {
            id: "PT-1006",
            name: "Hannah Abbott",
            age: 37,
            gender: "Female",
            bloodType: "O-",
            department: "Oncology",
            doctor: "Dr. Jonathan Hayes",
            status: "Outpatient",
            admittedDate: "2026-11-10",
            phone: "+1 (646) 555-0412",
            email: "hannah.abbott@brooklynarts.org",
            address: "112 Montague St, Brooklyn, NY",
            emergencyContact: "Nathan Abbott (Brother) — +1 (646) 555-0413",
            allergies: "Iodine Contrast",
            chronicConditions: "Stage II Lymphoma (Remission Monitoring)",
            vitals: { bp: "118/76 mmHg", hr: "74 bpm", temp: "98.3 °F", spo2: "98%" }
        },
        {
            id: "PT-1007",
            name: "Omar Al-Farsi",
            age: 49,
            gender: "Male",
            bloodType: "O+",
            department: "Cardiology",
            doctor: "Dr. Sarah Jenkins",
            status: "In Treatment",
            admittedDate: "2026-11-23",
            phone: "+1 (212) 555-0519",
            email: "omar.alfarsi@globaltrade.com",
            address: "300 Central Park West, New York, NY",
            emergencyContact: "Layla Al-Farsi (Wife) — +1 (212) 555-0520",
            allergies: "None Known",
            chronicConditions: "Coronary Artery Disease",
            vitals: { bp: "132/82 mmHg", hr: "78 bpm", temp: "98.6 °F", spo2: "98%" }
        }
    ],
    appointments: [
        {
            id: "APT-3001",
            patientId: "PT-1001",
            patientName: "Eleanor Vance",
            doctorId: "DOC-201",
            doctorName: "Dr. Sarah Jenkins",
            department: "Cardiology",
            date: "2026-11-26",
            time: "09:30",
            type: "Echocardiogram Follow-up",
            status: "Confirmed",
            notes: "Review Holter monitor telemetry and adjust beta-blocker dosage."
        },
        {
            id: "APT-3002",
            patientId: "PT-1002",
            patientName: "Marcus Sterling",
            doctorId: "DOC-202",
            doctorName: "Dr. Robert Chen",
            department: "Neurology",
            date: "2026-11-26",
            time: "10:30",
            type: "MRI Brain Consultation",
            status: "Pending",
            notes: "Evaluate high-resolution cranial MRI scan for recurring migraine aura."
        },
        {
            id: "APT-3003",
            patientId: "PT-1004",
            patientName: "Liam O'Connor",
            doctorId: "DOC-204",
            doctorName: "Dr. Amira Al-Mansoor",
            department: "Pediatrics",
            date: "2026-11-26",
            time: "11:45",
            type: "Pulmonary Function Check",
            status: "Confirmed",
            notes: "Nebulizer response check and pediatric spirometry test."
        },
        {
            id: "APT-3004",
            patientId: "PT-1003",
            patientName: "Sophia Martinez",
            doctorId: "DOC-203",
            doctorName: "Dr. Marcus Thorne",
            department: "Orthopedics",
            date: "2026-11-26",
            time: "14:00",
            type: "Post-Op Knee Mobility Assessment",
            status: "Completed",
            notes: "Range of motion reached 125 degrees. Cleared for light resistance therapy."
        },
        {
            id: "APT-3005",
            patientId: "PT-1005",
            patientName: "David Kim",
            doctorId: "DOC-206",
            doctorName: "Dr. Olivia Bennett",
            department: "Emergency & Trauma",
            date: "2026-11-26",
            time: "15:30",
            type: "Acute Trauma CT Review",
            status: "Confirmed",
            notes: "Thoracic CT trauma stabilization review with surgical consult."
        },
        {
            id: "APT-3006",
            patientId: "PT-1006",
            patientName: "Hannah Abbott",
            doctorId: "DOC-205",
            doctorName: "Dr. Jonathan Hayes",
            department: "Oncology",
            date: "2026-11-27",
            time: "10:00",
            type: "Quarterly PET-CT Review",
            status: "Pending",
            notes: "Routine remission blood panel and oncology consultation."
        },
        {
            id: "APT-3007",
            patientId: "PT-1007",
            patientName: "Omar Al-Farsi",
            doctorId: "DOC-201",
            doctorName: "Dr. Sarah Jenkins",
            department: "Cardiology",
            date: "2026-11-25",
            time: "16:00",
            type: "Stress Test Evaluation",
            status: "Cancelled",
            notes: "Rescheduled at patient request due to travel."
        }
    ],
    medicalRecords: [
        {
            id: "REC-4001",
            patientId: "PT-1001",
            patientName: "Eleanor Vance",
            doctorName: "Dr. Sarah Jenkins",
            department: "Cardiology",
            date: "2026-11-24",
            diagnosis: "Paroxysmal Atrial Fibrillation & Stage 1 Hypertension",
            prescription: "Metoprolol Succinate 50mg QD, Apixaban 5mg BID",
            labResults: "Troponin-I: 0.03 ng/mL (Borderline), BNP: 145 pg/mL, INR: 1.1",
            notes: "ECG shows normal sinus rhythm at rest with occasional premature atrial contractions. Continue anticoagulation."
        },
        {
            id: "REC-4002",
            patientId: "PT-1002",
            patientName: "Marcus Sterling",
            doctorName: "Dr. Robert Chen",
            department: "Neurology",
            date: "2026-11-22",
            diagnosis: "Migraine with Visual Aura (ICD-10 G43.109)",
            prescription: "Sumatriptan 50mg PRN, Magnesium Glycinate 400mg QD",
            labResults: "Brain MRI without contrast: Normal parenchyma, no acute ischemia",
            notes: "Advised sleep hygiene and hydration tracking. Follow up in 4 weeks."
        },
        {
            id: "REC-4003",
            patientId: "PT-1004",
            patientName: "Liam O'Connor",
            doctorName: "Dr. Amira Al-Mansoor",
            department: "Pediatrics",
            date: "2026-11-25",
            diagnosis: "Acute Exacerbation of Mild Persistent Asthma",
            prescription: "Albuterol Sulfate Inhaler 90mcg PRN, Fluticasone 44mcg BID",
            labResults: "SpO2: 96% on room air, Peak Expiratory Flow: 88% predicted",
            notes: "Wheezing resolved post-nebulization. Provided updated Asthma Action Plan to parents."
        },
        {
            id: "REC-4004",
            patientId: "PT-1005",
            patientName: "David Kim",
            doctorName: "Dr. Olivia Bennett",
            department: "Emergency & Trauma",
            date: "2026-11-25",
            diagnosis: "Blunt Thoracic Contusion & Non-displaced 5th Rib Fracture",
            prescription: "Acetaminophen 1000mg TID, Ketorolac 15mg IV, Incentive Spirometry",
            labResults: "Chest CT: Left 5th rib fracture, no pneumothorax or hemothorax; HbA1c: 7.4%",
            notes: "Continuous telemetry monitoring in Observation Unit. Pain well controlled."
        },
        {
            id: "REC-4005",
            patientId: "PT-1003",
            patientName: "Sophia Martinez",
            doctorName: "Dr. Marcus Thorne",
            department: "Orthopedics",
            date: "2026-11-20",
            diagnosis: "Right Knee Arthroscopic ACL Graft Rehabilitation",
            prescription: "Celecoxib 200mg QD, Physical Therapy 3x/week",
            labResults: "Knee X-Ray: Interference screws intact, joint space well preserved",
            notes: "Incision site clean and fully healed. Cleared for stationary cycling."
        }
    ],
    invoices: [
        {
            id: "INV-5001",
            patientId: "PT-1003",
            patientName: "Sophia Martinez",
            department: "Orthopedics",
            service: "Arthroscopic Knee Follow-up & Physical Therapy Package",
            date: "2026-11-20",
            amount: 1450,
            method: "Insurance (BlueCross PPO)",
            status: "Paid"
        },
        {
            id: "INV-5002",
            patientId: "PT-1001",
            patientName: "Eleanor Vance",
            department: "Cardiology",
            service: "24h Holter Telemetry, Echocardiogram & Consultation",
            date: "2026-11-24",
            amount: 2180,
            method: "Medicare + Co-Pay",
            status: "Paid"
        },
        {
            id: "INV-5003",
            patientId: "PT-1002",
            patientName: "Marcus Sterling",
            department: "Neurology",
            service: "3T Cranial MRI Scan & Specialist Evaluation",
            date: "2026-11-22",
            amount: 1890,
            method: "Aetna Enterprise",
            status: "Pending"
        },
        {
            id: "INV-5004",
            patientId: "PT-1005",
            patientName: "David Kim",
            department: "Emergency & Trauma",
            service: "Level-1 Trauma Triage, Thoracic CT & ICU Observation",
            date: "2026-11-25",
            amount: 4650,
            method: "UnitedHealthcare",
            status: "Pending"
        },
        {
            id: "INV-5005",
            patientId: "PT-1006",
            patientName: "Hannah Abbott",
            department: "Oncology",
            service: "Oncology Genomic Panel & Outpatient Infusion",
            date: "2026-11-12",
            amount: 3120,
            method: "Self-Pay / Credit Card",
            status: "Overdue"
        },
        {
            id: "INV-5006",
            patientId: "PT-1007",
            patientName: "Omar Al-Farsi",
            department: "Cardiology",
            service: "Coronary Stress Echo & Lipid Biomarker Panel",
            date: "2026-11-23",
            amount: 1640,
            method: "Cigna Global",
            status: "Paid"
        }
    ],
    staff: [
        {
            id: "STF-601",
            name: "Elena Rostova, RN",
            role: "Head ICU Charge Nurse",
            department: "Cardiology",
            shift: "Morning (07:00 - 15:00)",
            phone: "+1 (212) 555-0811",
            email: "e.rostova@medcore-hospital.org",
            joinedDate: "2021-03-15",
            status: "Active"
        },
        {
            id: "STF-602",
            name: "Michael Vance, PharmD",
            role: "Chief Clinical Pharmacist",
            department: "Oncology",
            shift: "Day (08:00 - 16:00)",
            phone: "+1 (212) 555-0824",
            email: "m.vance@medcore-hospital.org",
            joinedDate: "2019-07-22",
            status: "Active"
        },
        {
            id: "STF-603",
            name: "Priya Patel",
            role: "Senior Diagnostic Lab Technologist",
            department: "Neurology",
            shift: "Morning (07:00 - 15:00)",
            phone: "+1 (212) 555-0839",
            email: "p.patel@medcore-hospital.org",
            joinedDate: "2022-01-10",
            status: "Active"
        },
        {
            id: "STF-604",
            name: "Carlos Mendez, RN",
            role: "Emergency Trauma Triage Nurse",
            department: "Emergency & Trauma",
            shift: "Night (19:00 - 07:00)",
            phone: "+1 (212) 555-0852",
            email: "c.mendez@medcore-hospital.org",
            joinedDate: "2020-11-04",
            status: "Active"
        },
        {
            id: "STF-605",
            name: "Rebecca Lindqvist",
            role: "Patient Billing & Insurance Coordinator",
            department: "Orthopedics",
            shift: "Day (09:00 - 17:00)",
            phone: "+1 (212) 555-0866",
            email: "r.lindqvist@medcore-hospital.org",
            joinedDate: "2023-05-18",
            status: "On Leave"
        },
        {
            id: "STF-606",
            name: "Tariq Al-Zahrani",
            role: "MRI & Radiology Specialist",
            department: "Neurology",
            shift: "Evening (14:00 - 22:00)",
            phone: "+1 (212) 555-0890",
            email: "t.zahrani@medcore-hospital.org",
            joinedDate: "2021-09-01",
            status: "Active"
        }
    ],
    analytics: {
        monthlyAdmissions: [
            { label: "Jun", admissions: 320, outpatients: 510, revenue: 142000 },
            { label: "Jul", admissions: 365, outpatients: 560, revenue: 158000 },
            { label: "Aug", admissions: 340, outpatients: 590, revenue: 151000 },
            { label: "Sep", admissions: 410, outpatients: 640, revenue: 176000 },
            { label: "Oct", admissions: 445, outpatients: 695, revenue: 194000 },
            { label: "Nov", admissions: 482, outpatients: 740, revenue: 218500 }
        ],
        weeklyAdmissions: [
            { label: "Mon", admissions: 74, outpatients: 118 },
            { label: "Tue", admissions: 82, outpatients: 132 },
            { label: "Wed", admissions: 69, outpatients: 115 },
            { label: "Thu", admissions: 91, outpatients: 144 },
            { label: "Fri", admissions: 86, outpatients: 129 },
            { label: "Sat", admissions: 52, outpatients: 74 },
            { label: "Sun", admissions: 28, outpatients: 28 }
        ]
    }
};

const STORAGE_KEY = "MEDCORE_ENTERPRISE_HMS_V1";

function loadHmsData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return JSON.parse(JSON.stringify(DEFAULT_HMS_DATA));
        }
        const parsed = JSON.parse(raw);
        return Object.assign(JSON.parse(JSON.stringify(DEFAULT_HMS_DATA)), parsed);
    } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_HMS_DATA));
    }
}

function saveHmsData(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn("Could not persist HMS state to localStorage:", e);
    }
}

function resetHmsData() {
    localStorage.removeItem(STORAGE_KEY);
    return JSON.parse(JSON.stringify(DEFAULT_HMS_DATA));
}
