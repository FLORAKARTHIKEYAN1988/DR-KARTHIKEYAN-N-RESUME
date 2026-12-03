export interface EducationItem {
  degree: string;
  specialization: string;
  college: string;
  university: string;
  year: string;
  grade: string;
  classObtained: string;
}

export interface ExperienceItem {
  institution: string;
  designation: string;
  period: string;
  duration: string;
  current?: boolean;
}

export interface PublicationItem {
  id: number;
  authors: string;
  title: string;
  journal: string;
  volumeIssue: string;
  pages: string;
  date: string;
  issn: string;
  indexed?: string;
}

export interface ProjectItem {
  title: string;
  year: string;
  level: string;
  studentsCount: number;
  category: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: number }[];
}

export const resumeData = {
  personal: {
    name: 'Dr. N. Karthikeyan',
    designation: 'Assistant Professor (Sr.Gr) — ECE',
    qualification: 'B.E., M.E., Ph.D.',
    department: 'Electronics and Communication Engineering',
    institution: 'Velalar College of Engineering and Technology',
    photoUrl: '/profile.jpg',
    resumeUrl: '/NK_Faculty_Resume.docx',
    resumeFileName: 'Dr_N_Karthikeyan_Resume.docx',
    email: 'florakarth1988@gmail.com',
    officialEmail: 'karthikeyann@velalarengg.ac.in',
    phones: ['+91 9790438632', '+91 7904650916'],
    address: '477/C, Chakra Nagar, Nehruji Street, Velur, Namakkal District - 638182, Tamil Nadu, India',
    languages: ['Tamil', 'English'],
    totalExperience: '15 Years 2 Months',
    phdAwarded: 'July 27, 2026 (Anna University, Chennai)',
    summary:
      'Dedicated academician and researcher with over 15 years of teaching and research experience in Electronics and Communication Engineering. Ph.D. in Image Processing from Anna University, Chennai, specializing in Embedded IoT, Real-Time Systems (QNX RTOS), Digital Image Processing, and Deep Learning. Published 12+ journal articles, presented 19+ national/international conferences, and guided numerous UG/PG engineering projects.',
  },
  academicIds: [
    { label: 'ORCID ID', value: '0000-0002-1387-7325', url: 'https://orcid.org/0000-0002-1387-7325' },
    { label: 'Scopus ID', value: '59905005800', url: 'https://www.scopus.com/authid/detail.uri?authorId=59905005800' },
    { label: 'Web of Science / Publons', value: 'AAT-3260-2020', url: 'https://www.webofscience.com/wos/author/record/AAT-3260-2020' },
    { label: 'Anna University Faculty ID', value: '7329172' },
    { label: 'AICTE ID', value: '1-2187006846' },
  ],
  stats: [
    { label: 'Academic Experience', value: '15+ Yrs' },
    { label: 'Journal Publications', value: '12' },
    { label: 'Conferences', value: '20' },
    { label: 'FDPs / STTPs', value: '30+' },
  ],
  education: [
    {
      degree: 'Ph.D. (Part-Time)',
      specialization: 'Image Processing',
      college: 'Anna University, Chennai',
      university: 'Anna University, Chennai',
      year: '2026',
      grade: '10 CGPA',
      classObtained: 'Completed (Awarded July 27, 2026)',
    },
    {
      degree: 'M.E. (Full-Time)',
      specialization: 'Applied Electronics',
      college: 'Paavai Engineering College',
      university: 'Anna University, Coimbatore',
      year: '2011',
      grade: '8.7 CGPA',
      classObtained: 'First Class with Distinction',
    },
    {
      degree: 'B.E. (Full-Time)',
      specialization: 'Electronics & Communication Engineering',
      college: 'M. Kumarasamy College of Engineering',
      university: 'Anna University, Chennai',
      year: '2009',
      grade: '75%',
      classObtained: 'First Class',
    },
    {
      degree: 'HSLC',
      specialization: 'Maths, Physics, Chemistry, Biology',
      college: 'Sri Maha Bharathi Higher Secondary School',
      university: 'State Board',
      year: '2005',
      grade: '80%',
      classObtained: 'First Class',
    },
    {
      degree: 'SSLC',
      specialization: 'General',
      college: 'Kandasamy Kandar Higher Secondary School',
      university: 'State Board',
      year: '2003',
      grade: '83%',
      classObtained: 'First Class',
    },
  ] as EducationItem[],
  experience: [
    {
      institution: 'Velalar College of Engineering and Technology',
      designation: 'Assistant Professor (Sr.Gr) — ECE',
      period: '01.07.2013 – Till Date',
      duration: '13 Years 3 Months',
      current: true,
    },
    {
      institution: 'Selvam College of Technology',
      designation: 'Assistant Professor — ECE',
      period: '01.06.2011 – 27.05.2013',
      duration: '1 Year 11 Months',
      current: false,
    },
  ] as ExperienceItem[],
  skills: [
    {
      category: 'Core Research & Specializations',
      items: [
        { name: 'Digital Image Processing', level: 95 },
        { name: 'Embedded IoT & Edge Systems', level: 92 },
        { name: 'Deep Learning & Computer Vision', level: 88 },
        { name: 'Embedded & Real-Time Systems (QNX RTOS)', level: 90 },
      ],
    },
    {
      category: 'Hardware & Communication',
      items: [
        { name: 'Microprocessors & Microcontrollers', level: 94 },
        { name: 'Raspberry Pi Pico / Embedded Platforms', level: 90 },
        { name: 'Computer Communication Networks', level: 88 },
        { name: 'Fuzzy Logic & Control Systems', level: 85 },
      ],
    },
  ] as SkillGroup[],
  publications: [
    {
      id: 12,
      authors: 'Karthikeyan N, Anupraba P.C, Dinesh K',
      title: 'Integrated Disaster Warning System For Multi-Hazard Management',
      journal: 'Electrical Engineering and Informatics',
      volumeIssue: 'Vol. 12, Issue 6',
      pages: '1–7',
      date: 'Jan 2026',
      issn: 'ISSN 978-83315-92721',
    },
    {
      id: 11,
      authors: 'Karthikeyan N, Gomathi A',
      title: 'Plant Disease Detection using Raspberry Pi Pico',
      journal: 'Inventive Material Science and Applications (ICIMA)',
      volumeIssue: 'Vol. 2, Issue 1',
      pages: '1397–1401',
      date: 'July 2025',
      issn: 'ISSN 979-8-3315-2151-6',
    },
    {
      id: 10,
      authors: 'Karthikeyan N, Gokul C, Sudha S',
      title: 'Cervixnet: An Efficient approach for the detection and classification of the cervigram images using Modified deep learning Architecture',
      journal: 'Current Medical Imaging',
      volumeIssue: 'Vol. 21, Issue 1',
      pages: '1–13',
      date: 'Jan 2025',
      issn: 'ISSN 1573-4056',
      indexed: 'SCOPUS / SCI',
    },
    {
      id: 9,
      authors: 'Ramakrishan C, Veena P, Arun V, Karthikeyan N',
      title: 'Nine Level Double Boost Inverter with Modified PWM Control',
      journal: 'ICMSI SCOPUS',
      volumeIssue: 'Vol. 22',
      pages: '1117–1122',
      date: 'Jan 2025',
      issn: 'ISSN 9798-3315',
      indexed: 'SCOPUS',
    },
    {
      id: 8,
      authors: 'Karthikeyan N, Thamilarasu S, Rethanya L, Yamuna Shree K, Swathi S',
      title: 'IOT Based Home Automation with Integrated Energy Monitoring System',
      journal: 'IJIRCCE Journal',
      volumeIssue: 'Vol. 6, Issue 2',
      pages: '128–135',
      date: 'April 2024',
      issn: 'ISSN (Online) 2320-9801',
    },
    {
      id: 7,
      authors: 'Karthikeyan N, Adhikesavan G, Haripriya P, Jagadeesh B K',
      title: 'Optimizing water supply through IOT enabled smart distributed system',
      journal: 'IJNIET - International Journal of New Innovations in Engineering and Technology',
      volumeIssue: 'Vol. 22, Issue 1',
      pages: '1061–1066',
      date: 'April 2023',
      issn: 'ISSN 2319-6319',
    },
    {
      id: 6,
      authors: 'Dr. I. Chandra, N. Karthikeyan, Abirami Pradisha M, Aishwarya R, Esvarya Sree S T',
      title: 'A Survey on plant disease identification techniques',
      journal: 'Annals of R.S.C.B',
      volumeIssue: 'Vol. 25, Issue 4',
      pages: '12330–12336',
      date: 'April 2021',
      issn: 'ISSN 1583-6258',
    },
    {
      id: 5,
      authors: 'N Karthikeyan, R Ramya, P Soundharya, A V S Sudharsanji',
      title: 'Implementation of Smart Trolley System in Malls',
      journal: 'International Research Journal of Engineering and Technology',
      volumeIssue: 'Vol. 7, Issue 5',
      pages: '5986–5990',
      date: 'May 2020',
      issn: 'e-ISSN 2395-0056',
    },
    {
      id: 4,
      authors: 'N. Karthikeyan, N Praveen Kumar, R Priyanka, R Sangavee, A Suthin Raj',
      title: 'Real time Traffic Light Controller Using Image Processing',
      journal: 'International Journal Advanced Research in Computer & Communication Engineering',
      volumeIssue: 'Vol. 8, Issue 2',
      pages: '105–108',
      date: 'Feb 2019',
      issn: 'ISSN 2278-1021',
    },
    {
      id: 3,
      authors: 'N. Karthikeyan, D. Nandhini, M. Sinduja, S. Swathiga, M. Manojkumar',
      title: 'Automatic Ambulance Rescue with Intelligent Traffic Light System',
      journal: 'International Journal of Advance Research in Engineering Science and Technology',
      volumeIssue: 'Vol. 5, Issue 3',
      pages: '418–425',
      date: 'March 2018',
      issn: 'e-ISSN 2393-9877',
    },
    {
      id: 2,
      authors: 'Karthikeyan N, Murugesan K.S, Senthil Kumar P, Pooranachandran S',
      title: 'SOLAR based E-MILITARY',
      journal: 'International Journal Advanced Research in Computer & Communication Engineering',
      volumeIssue: 'Vol. 6, Issue 4',
      pages: '16–18',
      date: 'April 2017',
      issn: 'ISSN 2278-1021',
    },
    {
      id: 1,
      authors: 'T Sathya, R Premalatha, GB Raja, N Karthikeyan',
      title: 'Performance Comparison of Conventional and Fuzzy Logic Controller on DC motor',
      journal: 'International Journal Advanced Research in Computer & Communication Engineering',
      volumeIssue: 'Vol. 4, Issue 3',
      pages: '13–17',
      date: 'Apr–May 2016',
      issn: 'ISSN 2278-1021',
    },
  ] as PublicationItem[],
  projects: [
    {
      title: 'Early Forest Fire Detection Using Image Processing',
      year: '2016–2017',
      level: 'UG Guided Project',
      studentsCount: 4,
      category: 'Image Processing',
    },
    {
      title: 'SOLAR Based E-MILITARY System',
      year: '2016–2017',
      level: 'UG Guided Project',
      studentsCount: 4,
      category: 'Embedded & Renewable',
    },
    {
      title: 'Monitoring & Control of Coal Mining Safety System',
      year: '2015–2016',
      level: 'UG Guided Project',
      studentsCount: 4,
      category: 'Embedded IoT',
    },
    {
      title: 'Automatic Traffic Control Using Digital Image Processing',
      year: '2014–2015',
      level: 'UG Guided Project',
      studentsCount: 3,
      category: 'Image Processing',
    },
    {
      title: 'A Secure Intrusion Detection System Against DDOS Attack in Wireless Mobile Ad-Hoc Network',
      year: '2013–2014',
      level: 'UG Guided Project',
      studentsCount: 4,
      category: 'Communication Networks',
    },
  ] as ProjectItem[],
  memberships: [
    { organization: 'MISTE (Indian Society for Technical Education)', type: 'Life Time Member' },
    { organization: 'ISSE (Indian Society of Systems for Science and Engineering)', type: 'Life Time Member' },
  ],
  contributions: {
    institution: ['Discipline Committee'],
    department: [
      'R&D Coordinator',
      'Class Mentor for 22EC06B',
      'ERP Coordinator',
      'UMIS Coordinator',
      'Devices and Electronics Laboratory Incharge',
      'Placement Coordinator',
      'Spoken Tutorial and NPTEL Coordinator',
    ],
  },
};
