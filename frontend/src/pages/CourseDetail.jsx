import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaFilePdf, FaCheckCircle } from 'react-icons/fa';
import api from '../services/api';

const BCA_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'Introduction to web technologies',
      'Fundamentals of mathematical statistics',
      'Problem solving through C',
      'E-commerce',
      'English-A',
      'Computer Fundamentals and personal computing software',
      'Punjabi/HCP',
      'Introduction to Computer hardware',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'Introduction to Artificial intelligence and Data Science',
      'Object oriented programming with c++',
      'Desktop publishing using GIMP',
      'English',
      'Punjabi',
      'Computer Organisation',
      'Management Information System',
      'Environment',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'Computer Architecture',
      'Data Structures',
      'Practical Based on BCA-DSC-3 (Min) 302',
      'Computer Oriented Numerical Methods',
      'Practical Based on BCA-DSC-3 (Min) 303',
      'Introduction to Machine Learning',
      'English-3',
      'Introduction to Information Technology',
      'Backend Web Development',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'Operating System Concepts',
      'Database Management System',
      'Practical Based on BCA-DSC-4 (Maj) 402',
      'Information System Design and Implementation',
      'Python Programming',
      'Practical Based on BCA-DSC-4 (Min) 405',
      'Introduction to Blockchain Technology',
      'English - 4',
      'Cyber Security',
    ],
  },
  {
    title: 'Semester - V & VI',
    subjects: [
      'Subjects as per Panjab University website as and when uploaded',
    ],
  },
];

const PGDCA_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      '(PGD-1101) Computer Fundamentals',
      '(PGD-1102) Computer Programming using C',
      '(PGD-1103) Data Base Management System',
      '(PGD-1104) Data Communications and Networks',
      '(PGD-PR-1105) Lab 1 (Based on PGD-1101 & PGD-1102)',
      '(PGD-PR--1106) Lab 2 (Based on PGD-1103)',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'PGD-2101 Object Oriented Concepts Using JAVA',
      'PGD-2102 Web Technologies',
      'PGD-2103 Software Engineering',
      'PGD-2104 Computer Based Accounting',
      '(PGD-PR-2105) Lab 3 (Practical Based on PGD-2101)',
      '(PGD-PR-2106) Lab 4 (Practical Based on PGD-2102)',
      '(PGD-2107) Project Work: Project will involve Development of Business Application/ Web Site',
    ],
  },
];

const BBA_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'Fundamentals of Management',
      'Micro Economics',
      'Financial Accounting',
      'Commercial Law',
      'English',
      'Punjabi',
      'Digital Marketing',
      'Financial literacy',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'Human Resource Management',
      'Macro Economics',
      'Financial Statement Analysis',
      'Business Law',
      'English',
      'Punjabi',
      'E-commerce',
      'Environment BBA',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'Psychology for Managers',
      'Marketing Management',
      'Business Statistics',
      'Goods Aand Services Tax',
      'Company Law',
      'English',
      'Skill Enhancement Course BBA',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'Cost Analysis and Decision Making',
      'Investment Planning & Management',
      'Consumer Behaviour',
      'Business Environment',
      'Project Management',
      'English',
      'Value Added Course',
    ],
  },
  {
    title: 'Semester - V',
    subjects: [
      'Income Tax',
      'Business Policy & Strategic Management',
      'Production & Operations Management',
      'Business Ethics & Corporate Governance',
      'Organizational Change & Development',
      'VAC - Options',
      'Internship',
    ],
  },
  {
    title: 'Semester - VI',
    subjects: [
      'Financial Management',
      'Economics of Money & Banking',
      'Operations Research',
      'Entrepreneurship & Start Up',
      'Advertisement & Brand Management',
      'Retail Marketing',
    ],
  },
];

const BCOM_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'Principles of Financial Accounting',
      'Psychology For Managers',
      'Micro Economics',
      'Commercial Law (Multi disciplinary course)',
      'Financial Literacy (Value Added course)',
      'Digital Marketing (Skill Enhancement course)',
      'English',
      'Punjabi / HCP',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'Corporate Accounting',
      'Human Resource Management',
      'Micro Economics',
      'Business Laws',
      'Environmental Science (Value Added course)',
      'E-Commerce (Skill Enhancement course)',
      'English',
      'Punjabi / HCP',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'Cost Accounting',
      'Goods And Service Tax (GST)',
      'Business Mathematics And Statistics',
      'Marketing Management',
      'Company Law (Multi disciplinary course)',
      'Personality Development And Professional Skills (Skill Enhancement course)',
      'Ability Enhancement Course / Modern Indian Language (AEC / MIL)',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'Cost Management',
      'Auditing And Secretarial Practice',
      'Quantitative Teachniques And Methods',
      'Financial Markets And Services',
      'Security Analysis And Portfolio Mgt.',
      'Ability Enhancement Course / Modern Indian Language (AEC / MIL)',
      'Value Added Course',
    ],
  },
  {
    title: 'Semester - V',
    subjects: [
      'Direct Tax Law - I',
      'Management Accounting',
      'Production And Operation Management',
      'Indian Economy',
      'Security Analysis & Portfolio Management',
      'Value Added Course-Options',
      'Internship',
    ],
  },
  {
    title: 'Semester - VI',
    subjects: [
      'Direct Tax Law - II',
      'Financial Management',
      'Operational Research',
      'Entrepreneurship & Start Up',
      'Financial Reporting Issues & Practices',
      'Banking & Insurance Management',
    ],
  },
];

const MA_HINDI_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'प्रथम: हिन्दी साहित्य का आदिकाल व मध्य काल',
      'द्वितीय: आधुनिक हिन्दी काव्य',
      'तृतीय: आधुनिक हिन्दी गद्य साहित्य',
      'चतुर्थ: भारतीय काव्य शास्त्र के सिद्धान्त और हिन्दी आलोचक',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'प्रथम: हिन्दी साहित्य का आधुनिक काल',
      'द्वितीय: आधुनिक हिन्दी काव्य',
      'तृतीय: आधुनिक हिन्दी गद्य साहित्य',
      'चतुर्थ: पाश्चात्य काव्य शास्त्र एवं समकालीन आलोचना सिद्धान्त',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'प्रथम: भाषा विज्ञान एवं हिन्दीकार भाषाओं का अध्ययन',
      'द्वितीय: प्राचीन एवं मध्यकालीन काव्य',
      'तृतीय: विकल्प तृतीय – उपन्यास',
      'चतुर्थ: व्यावहारिक पत्रकारिता',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'प्रथम: भाषा विज्ञान एवं हिन्दी भाषा का अध्ययन',
      'द्वितीय: प्राचीन एवं मध्यकालीन काव्य',
      'तृतीय: विकल्प तृतीय – उपन्यास',
      'चतुर्थ: भारतीय साहित्य',
    ],
  },
];

const MA_PUNJABI_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'ਪ੍ਰਸ਼ਨ ਪਹਿਲਾ: ਮੱਧਕਾਲੀ ਪੰਜਾਬੀ ਸਾਹਿਤ ਦਾ ਇਤਿਹਾਸ',
      'ਪ੍ਰਸ਼ਨ ਦੂਜਾ: ਸਾਹਿਤ ਸਿਧਾਂਤ, ਸਨਾਤਨੀ ਕਾਵਿ ਸ਼ਾਸਤਰ ਅਤੇ ਪੰਜਾਬੀ ਆਲੋਚਨਾ',
      'ਪ੍ਰਸ਼ਨ ਤੀਜਾ: ਅਪਸ਼ਨ 1: ਮੱਧਕਾਲੀ ਪੰਜਾਬੀ ਕਾਵਿ / ਅਪਸ਼ਨ 2: ਗੁਰਮਤਿ ਅਤੇ ਸੂਫੀ ਕਾਵਿ',
      'ਪ੍ਰਸ਼ਨ ਚੌਥਾ: ਅਪਸ਼ਨ 1: ਪੰਜਾਬੀ ਨਾਵਲ / ਅਪਸ਼ਨ 2: ਪੰਜਾਬੀ ਕਹਾਣੀ',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'ਪ੍ਰਸ਼ਨ ਪੰਜਵਾਂ: ਆਧੁਨਿਕ ਪੰਜਾਬੀ ਸਾਹਿਤ ਦਾ ਇਤਿਹਾਸ',
      'ਪ੍ਰਸ਼ਨ ਛੇਵਾਂ: ਆਧੁਨਿਕ ਪੰਜਾਬੀ ਕਾਵਿ ਸ਼ਾਸਤਰ ਅਤੇ ਵਿਹਾਰਕ ਆਲੋਚਨਾ',
      'ਪ੍ਰਸ਼ਨ ਸੱਤਵਾਂ: ਅਪਸ਼ਨ 1: ਮੱਧਕਾਲੀ ਪੰਜਾਬੀ ਕਾਵਿ -II / ਅਪਸ਼ਨ 2: ਸੂਫੀ, ਵਿਕਾਸ ਅਤੇ ਬੀਰ ਕਾਵਿ',
      'ਪ੍ਰਸ਼ਨ ਅੱਠਵਾਂ: ਅਪਸ਼ਨ 1: ਪੰਜਾਬੀ ਨਾਵਲ ਦਾ ਅਧਿਐਨ / ਅਪਸ਼ਨ 2: ਪੰਜਾਬੀ ਅਤੇ ਪਰਵਾਸੀ ਕਹਾਣੀ ਦਾ ਅਧਿਐਨ',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'ਪ੍ਰਸ਼ਨ ਨੌਵਾਂ: ਭਾਸ਼ਾ ਵਿਗਿਆਨ ਅਤੇ ਪੰਜਾਬੀ ਭਾਸ਼ਾ',
      'ਪ੍ਰਸ਼ਨ ਦਸਵਾਂ: ਸੱਭਿਆਚਾਰ, ਲੋਕਧਾਰਾ ਅਤੇ ਪੰਜਾਬੀ ਸੱਭਿਆਚਾਰ',
      'ਪ੍ਰਸ਼ਨ ਗਿਆਰਵਾਂ: ਅਪਸ਼ਨ 1: ਆਧੁਨਿਕ ਪੰਜਾਬੀ ਕਵਿਤਾ -I / ਅਪਸ਼ਨ 2: ਆਧੁਨਿਕ ਪੰਜਾਬੀ ਬਿਰਤਾਂਤਕ ਕਾਵਿਤਾ -I',
      'ਪ੍ਰਸ਼ਨ ਬਾਰ੍ਹਵਾਂ: ਅਪਸ਼ਨ 1: ਪੰਜਾਬੀ ਨਾਟਕ ਅਤੇ ਰੰਗਮੰਚ ਦਾ ਅਧਿਐਨ -I / ਅਪਸ਼ਨ 2: ਪੰਜਾਬੀ ਵਿੱਚ ਅਨੁਵਾਦਿਤ ਵਿਸ਼ਵ ਨਾਟਕ -I',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'ਪ੍ਰਸ਼ਨ ਤੇਰ੍ਹਵਾਂ: ਭਾਸ਼ਾ ਵਿਗਿਆਨ, ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਅਤੇ ਗੁਰਮੁਖੀ ਲਿਪੀ',
      'ਪ੍ਰਸ਼ਨ ਚੌਦਵਾਂ: ਪੰਜਾਬੀ ਲੋਕਧਾਰਾ ਅਤੇ ਲੋਕ ਸਾਹਿਤ',
      'ਪ੍ਰਸ਼ਨ ਪੰਦਰਵਾਂ: ਅਪਸ਼ਨ 1: ਆਧੁਨਿਕ ਪੰਜਾਬੀ ਕਵਿਤਾ -II / ਅਪਸ਼ਨ 2: ਆਧੁਨਿਕ ਪੰਜਾਬੀ ਬਿਰਤਾਂਤਕ ਕਾਵਿਤਾ -II',
      'ਪ੍ਰਸ਼ਨ ਸੋਲ੍ਹਵਾਂ: ਅਪਸ਼ਨ 1: ਪੰਜਾਬੀ ਨਾਟਕ ਅਤੇ ਰੰਗਮੰਚ ਦਾ ਅਧਿਐਨ -II / ਅਪਸ਼ਨ 2: ਪੰਜਾਬੀ ਵਿੱਚ ਅਨੁਵਾਦਿਤ ਵਿਸ਼ਵ ਨਾਟਕ -II / ਅਪਸ਼ਨ 3: ਪੰਜਾਬੀ ਵਰਤਕ ਦਾ ਅਧਿਐਨ',
    ],
  },
];

const MA_ENGLISH_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'Paper-1: Literary Movements-I',
      'Paper-2: Approaches to Literature- I',
      'Paper-3: Language & Linguistics- I',
      'Paper-4: British Literature- II',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'Paper-1: Literary Movements-II',
      'Paper-2: Approaches to Literature-II',
      'Paper-3: Language & Linguistics-II',
      'Paper-4: British Literature- IV',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'Paper-1: Critical Theory-I',
      'Paper-2: Indian writings (in translation)-I',
      'Paper-3: Postcolonial Literature-I',
      'Paper-4: American Literature-I',
      'Paper-5: Dissertation Work',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'Paper-1: Critical Theory- II',
      'Paper-2: Indian writings (in translation)-II',
      'Paper-3: Postcolonial Literature-II',
      'Paper-4: American Literature-II',
      'Paper-5: Social Outreach',
    ],
  },
];

const MFDM_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'MFDM 101: Concepts of Fashion',
      'MFDM 102: Principles of Management & Fashion Merchandising',
      'MFDM 103: Concepts of Design',
      'MFDM 104: Fashion Illustration –I',
      'MFDM 105: Pattern Making -I',
      'MFDM 106: Product Design and Development (Kids wear )',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'MFDM 201: Fashion Retailing and Marketing',
      'MFDM 202: Product, Organisation and Supply chain Management',
      'MFDM 203: Pattern making through Draping',
      'MFDM 204: Product Design and Development (Women’s Wear)',
      'MFDM 205: Computer Designing (Adobe Photoshop)',
      'MFDM 206: Fashion Illustration- II',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'MFDM 301: Historic Costumes & Contemporary Fashion',
      'MFDM 302: Garment Manufacturing Technology',
      'MFDM 303: Knitting and Weaving Technology',
      'MFDM 304: Textile Science',
      'MFDM 305: Entrepreneurship Development',
      'MFDM 306: Fashion Illustration-II (Coral Draw)',
      'MFDM 307: Product Design and Development- Men’s wear',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'MFDM 401: Research Methodology & Statistics',
      'MFDM 402: Fashion Communication',
      'MFDM 403: Advance Pattern Making through (TUKA CAD)',
      'MFDM 404: Design Research for Line Dev. (Folio Presentation)',
      'MFDM 405: Fashion Promotion Management',
      'MFDM 406: Industrial Project Report & Viva- voce',
    ],
  },
];

const MCOM_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'M.C. 101: Managerial Economics',
      'M.C. 102: Quantitative Methods for Business',
      'M.C. 103: Modern Accounting theory & Reporting Practices',
      'M.C. 104: Organization theory and Behaviour',
      'M.C. 105: Marketing Management',
      'M.C. 106: Management Information System',
      'M.C. 107: Workshop on IT App. in Commerce',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'M.C. 201: Business Environment',
      'M.C. 202: Research Methodology in Commerce',
      'M.C. 203: Financial Management and Policy',
      'M.C. 204: Production and Materials Management',
      'M.C. 205: Operations Research',
      'M.C. 206: Business Policy & Strategic Management',
      'M.C. 207: Summer Training Report and Viva-Voce',
      'Note: After second semester examinations all students will be required to undergo Summer Training for 6-8 weeks in approved organization and submit report there on.',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'M.C. 301: Business Performance Measurement',
      'M.C. 302: Tax Planning and Managment',
      'For Paper 3, Paper 4, Paper 5, Paper 6 Students hast to select two groups from group A-F:',
      'Group A - Marketing | Group B - Human Resource Management | Group C - International Business | Group D - Accounting & Finance | Group E - Applied Economics | Group F - Banking & Insurance',
      'M.C. 315: Workshop on Financial Markets and Instruments',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'M.C. 401: Project planning and control',
      'M.C. 402: Knowledge Management',
      'M.C. 403: Business Ethics and Corporate Governance',
      'Every Student has to select one group from the two groups selected in the third semester.',
      'M.C. 422: Comprehensive VIVA-VOCE',
    ],
  },
];

const MBACIT_SEMESTERS = [
  {
    title: 'Semester - I',
    subjects: [
      'MBT101: Financial Management and Financial Services',
      'MBT102: Management for Organisation',
      'MBT103: Fundamentals of Information Technology',
      'MBT104: C - Programming Language',
      'MBT105: Web Technology',
      'MBT106: Practical based on MBT 104 & MBT 105',
      'MBT107: Computer Workshop',
    ],
  },
  {
    title: 'Semester - II',
    subjects: [
      'MBT 201: Business Statistics and Operation Reasearch',
      'MBT 202: Functional Management and Business Legal Environment',
      'MBT 203: Entrepreneurship Development and Small Scale Business',
      'MBT 204: Data Communication & Networks',
      'MBT 205: Visual Basic',
      'MBT 206: RDBMS with Oracle',
      'MBT 207: Practical based on MBT 205 & MBT 206',
      'MBT 208: Summer Training Report',
    ],
  },
  {
    title: 'Semester - III',
    subjects: [
      'MBT 301: Cost Analysis and Control',
      'MBT 302: Managerial Economics',
      'MBT 303: Marketing Research and Consumer behaviour',
      'MBT 304: Multimedia Techniques and Application',
      'MBT 305: E-Commerce',
      'MBT 306: Networking operating system with Linux',
      'MBT 307: Practical based on MBT 304 & MBT 306',
      'MBT 308: Workshop on Retail and Rural Marketing',
    ],
  },
  {
    title: 'Semester - IV',
    subjects: [
      'MBT 401: Banking and Insurance',
      'MBT 402: Strategic Management',
      'MBT 404: .NET Technology',
      'MBT 405: Management Information System',
      'MBT 406: Software Engineering',
      'MBT 407: Research Project',
      'MBT 408: Goods and Services Tax',
    ],
  },
];

const BA_SEMESTERS = [
  {
    title: 'Compulsory Subjects',
    subjects: [
      '1. Ability Enhancement Course (AEC)',
      '2. General Punjabi / History & Culture of Punjab',
      '3. MDC',
      '4. SEC',
      '5. VAC',
    ],
  },
  {
    title: 'Elective Subjects (Select 3, max 1 from each set)',
    subjects: [
      'Set 1: English / Hindi / Punjabi / Sanskrit',
      'Set 2: Political Science / Sanskrit',
      'Set 3: History / Computer Science / Music (Inst.) / Math',
      'Set 4: Economics / Fine Arts / Home Science / Music Vocal',
      'Set 5: Psychology / *Physical Education',
      'Set 6: Sociology / Fashion Designing / Office Management / Early Childhood Care & Education',
    ],
  },
];

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/courses/${id}`)
      .then(({ data }) => setCourse(data.course || data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container-custom py-20 text-center text-gray-500">
        Loading...
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-2xl font-bold text-primary mb-4">Course not found</h1>
        <Link to="/courses" className="text-accent hover:underline">
          ← Back to Courses
        </Link>
      </div>
    );
  }

  
  // ✅ Block unpublished M.Ed / B.Ed records from direct detail route
  const blockedName = (course.name || '').toUpperCase();
  const isBlockedEducation =
    blockedName.includes('M.ED') ||
    blockedName.includes('B.ED') ||
    (course.stream || '').toUpperCase() === 'EDUCATION';

  if (isBlockedEducation) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-2xl font-bold text-primary mb-4">Course not available</h1>
        <p className="text-gray-600 mb-4">
          This programme is not currently published in the college catalogue.
        </p>
        <Link to="/courses" className="text-accent hover:underline">
          ← Back to Courses
        </Link>
      </div>
    );
  }

  const facilities = [
    'ICT Classroom',
    'Language Lab',
    'Library Access',
    'Teaching Practice School',
    'Psychology Lab',
  ];

  const displayFees =
    typeof course.fees === 'string' && course.fees.includes('₹')
      ? course.fees
      : `₹${course.fees}`;

  const nameUpper = (course.name || '').toUpperCase();
  const isBCA =
    nameUpper.includes('BCA') ||
    nameUpper.includes('BACHELOR OF COMPUTER APPLICATIONS');
  const isPGDCA =
    nameUpper.includes('PGDCA') ||
    nameUpper.includes('P.G.D.C.A') ||
    nameUpper.includes('POST GRADUATE DIPLOMA IN COMPUTER APPLICATIONS');
  const isBBA =
    nameUpper.includes('BBA') ||
    nameUpper.includes('B.B.A') ||
    nameUpper.includes('BACHELOR OF BUSINESS ADMINISTRATION');
  const isBCOM =
    !isBCA &&
    !isPGDCA &&
    !isBBA &&
    (nameUpper.includes('B.COM') ||
      nameUpper.includes('BCOM') ||
      nameUpper.includes('BACHELOR OF COMMERCE'));
  const isMAHindi =
    (nameUpper.includes('M.A') || nameUpper.includes('MA')) &&
    nameUpper.includes('HINDI');
  const isMAPunjabi =
    (nameUpper.includes('M.A') || nameUpper.includes('MA')) &&
    nameUpper.includes('PUNJABI');
  const isMAEnglish =
    (nameUpper.includes('M.A') || nameUpper.includes('MA')) &&
    nameUpper.includes('ENGLISH');
  const isMFDM =
    nameUpper.includes('MFDM') ||
    nameUpper.includes('FASHION DESIGNING');
  const isMCOM =
    !isMAHindi &&
    !isMAPunjabi &&
    !isMAEnglish &&
    (nameUpper.includes('M.COM') ||
      nameUpper.includes('MCOM') ||
      nameUpper.includes('MASTER OF COMMERCE'));
  const isMBACIT =
    nameUpper.includes('MBACIT') ||
    nameUpper.includes('MBA CIT') ||
    nameUpper.includes('BUSINESS ADMINISTRATION COMMERCE');
  const isBA =
    !isBCA &&
    !isBBA &&
    !isBCOM &&
    (nameUpper === 'BA' ||
      nameUpper.includes('B.A') ||
      nameUpper.includes('BACHELOR OF ARTS'));

  const hasStructuredContents =
    isBCA ||
    isPGDCA ||
    isBBA ||
    isBCOM ||
    isMAHindi ||
    isMAPunjabi ||
    isMAEnglish ||
    isMFDM ||
    isMCOM ||
    isMBACIT ||
    isBA;

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom">
          <p className="text-accent mb-2">{course.stream}</p>
          <h1 className="text-4xl font-bold">{course.name}</h1>
        </div>
      </section>

      <div className="container-custom py-12 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {/* Overview */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-primary mb-3">Overview</h2>
            <p className="text-gray-700 leading-relaxed">
              {course.description ||
                `The ${course.name} program prepares students for a successful career with strong theoretical foundations and practical experience.`}
            </p>
          </div>

          {/* BCA Course Contents */}
          {isBCA && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {BCA_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* P.G.D.C.A. Course Contents */}
          {isPGDCA && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {PGDCA_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* B.B.A. Course Contents */}
          {isBBA && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {BBA_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* B.COM Course Contents */}
          {isBCOM && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {BCOM_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* M.A. Hindi Course Contents */}
          {isMAHindi && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {MA_HINDI_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* M.A. Punjabi Course Contents */}
          {isMAPunjabi && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {MA_PUNJABI_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* M.A. English Course Contents */}
          {isMAEnglish && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {MA_ENGLISH_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MFDM Course Contents */}
          {isMFDM && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {MFDM_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* M.COM Course Contents */}
          {isMCOM && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {MCOM_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MBACIT Course Contents */}
          {isMBACIT && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {MBACIT_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* B.A. Course Contents */}
          {isBA && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-4">Course Contents</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {BA_SEMESTERS.map((sem, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-primary mb-2">{sem.title}</h3>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((sub, i) => (
                        <li key={i}>{sub}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Real syllabus PDF only if uploaded in admin (skip for structured courses) */}
          {!hasStructuredContents && course.syllabus_pdf && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold text-primary mb-3">Syllabus</h2>
              <a
                href={
                  course.syllabus_pdf.startsWith('http')
                    ? course.syllabus_pdf
                    : `${import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000'}${course.syllabus_pdf}`
                }
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 p-3 bg-red-50 hover:bg-red-100 rounded transition"
              >
                <FaFilePdf className="text-red-600" />
                <span className="font-medium">Download Syllabus PDF</span>
              </a>
            </div>
          )}

          {/* Facilities */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-primary mb-3">Facilities</h2>
            <div className="grid grid-cols-2 gap-3">
              {facilities.map((f) => (
                <div key={f} className="flex items-center gap-2 text-gray-700">
                  <FaCheckCircle className="text-green-600" /> {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="bg-white p-6 rounded-lg shadow h-fit sticky top-24">
          <h2 className="text-xl font-bold text-primary mb-4">Quick Info</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Duration</span>
              <span className="font-semibold">
              {String(course.duration || '').toUpperCase().includes('YEAR')
                ? course.duration
                : `${course.duration} Years`}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Seats</span>
              <span className="font-semibold">{course.seats}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Fees</span>
              <span className="font-semibold">{displayFees}/yr</span>
            </div>
            <span className="font-semibold">
              {nameUpper.includes('MBACIT') ? '80' : 'As per college office'}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-1">Eligibility</p>
            <p className="text-sm font-semibold">{course.eligibility}</p>
          </div>
          <Link
            to="/admissions/apply"
            className="block mt-6 bg-accent hover:bg-accent-dark text-white text-center py-3 rounded-lg font-semibold transition"
          >
            Apply Now
          </Link>
        </aside>
      </div>
    </div>
  );
}