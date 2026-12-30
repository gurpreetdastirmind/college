import tcsImg from "../image/tcs.webp";
import infosysImg from "../image/infosys.png";
import wiproImg from "../image/wipro.jpg";
import hdfcImg from "../image/hdfc-bank.png";
import iciciImg from "../image/ICICI-Bank-Logo.png";
import relianceImg from "../image/relinace_4.webp";
import TechMahindra from "../image/Tech_Mahindra-Logo.wine.png";
import Cognizantimg from "../image/Cognizant.png";
import accentureLogo from "../image/accenture-Logo.png";
import CapgeniLogo from "../image/capgeni.png";
import HCLImg from "../image/HCL.png";

export default function Placements() {
  // Stats cards
  const stats = [
    { value: '₹6 LPA', label: 'Highest Package' },
    { value: '₹3.5 LPA', label: 'Average Package' },
    { value: '200+', label: 'Placement Offers' },
    { value: '50+', label: 'Recruiting Partners' },
  ];

  // Support areas
  const supportAreas = [
    {
      title: 'Placement Assistance',
      desc: 'Support in exploring career opportunities in government, NGOs, private-sector organizations and self-employment.',
    },
    {
      title: 'Career Counselling',
      desc: 'Guidance to help students identify and pursue suitable career paths.',
    },
    {
      title: 'Industry Interaction',
      desc: 'Connecting students with industry opportunities and facilitating selection processes according to employer requirements.',
    },
    {
      title: 'Self-Employment Guidance',
      desc: 'Encouragement and guidance for students exploring self-employment and entrepreneurial paths.',
    },
  ];

  // Top Recruiters (with logos)
  const recruiters = [
    { name: 'TCS', logo: tcsImg },
    { name: 'Infosys', logo: infosysImg },
    { name: 'Wipro', logo: wiproImg },
    { name: 'HDFC Bank', logo: hdfcImg },
    { name: 'ICICI Bank', logo: iciciImg },
    { name: 'Reliance', logo: relianceImg },
    { name: 'Tech Mahindra', logo: TechMahindra },
    { name: 'Cognizant', logo: Cognizantimg },
    { name: 'Capgemini', logo: CapgeniLogo },
    { name: 'Accenture', logo: accentureLogo },
    { name: 'HCL', logo: HCLImg },
  ];

  // Past student placements — historical records only
  const pastPlacements = [
    { name: 'Simran Chauhan', employer: 'Infosys Ltd., Chandigarh' },
    { name: 'Saniya Kumari', employer: 'Infosys, Chandigarh' },
    { name: 'Yamini Shreasha', employer: 'HDFC Bank, Rishi Nagar, Ludhiana' },
    { name: 'Aarchi Arora', employer: 'ITX Web Technologies, Mohali' },
    { name: 'Bhawna', employer: 'Axis Bank, Malhar Road, Ludhiana' },
    { name: 'Simranjeet Kaur', employer: 'BEBO Technologies, IT Park, Chandigarh' },
    { name: 'Pooja Singh', employer: 'Senior Executive, Cognizant, Noida' },
    { name: 'Ankita', employer: 'Project Coordinator, Devexhub Pvt. Ltd., Chandigarh' },
    { name: 'Megha', employer: 'Executive, Scotia Bank, Canada' },
    { name: 'Pooja Chand', employer: 'Floor Manager, SBI Main Branch, Ludhiana' },
    { name: 'Palak', employer: 'Senior Officer, HDFC Bank' },
    { name: 'Harshita', employer: 'Web Developer, Digital View India, Ludhiana' },
  ];

  const universityMerit = [
    { student: 'Harpreet Kaur', programme: 'BCA I', position: '10th', session: 'Dec 2025' },
    { student: 'Bandhanpreet', programme: 'BCA IV', position: '3rd', session: 'May 2025' },
    { student: 'Jaspreet Kaur', programme: 'BCA IV', position: '4th', session: 'May 2025' },
    { student: 'Kanchan', programme: 'BCA II', position: '10th', session: 'May 2025' },
    { student: 'Archana', programme: 'BCA I', position: '1st', session: 'Dec 2024' },
    { student: 'Damini', programme: 'BCA VI', position: '1st (Gold Medal)', session: 'May 2024' },
  ];

  const pgdcaMerit = [
    { student: 'Silvia', semester: 'I', position: '7th', session: 'Dec 2022' },
    { student: 'Ishu', semester: 'II', position: '6th', session: 'May 2022' },
    { student: 'Ishu', semester: 'I', position: '6th', session: 'Dec 2021' },
    { student: 'Chandini', semester: 'II', position: '3rd', session: 'May 2018' },
    { student: 'Chandini', semester: 'I', position: '5th', session: 'Dec 2017' },
    { student: 'Navjot Kaur', semester: 'II', position: '10th', session: 'May 2017' },
  ];

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Placements</h1>
          <p className="text-gray-200">Building careers, shaping futures</p>
        </div>
      </section>

      <div className="container-custom py-12 space-y-12">
        {/* Training & Placement Cell */}
        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-4">Training & Placement Cell</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our Training & Placement Cell (TPC) is dedicated to bridging the gap between academia
            and industry. We conduct regular skill development programs, interview coaching, and
            soft-skills training to prepare students for successful careers. Top recruiters from IT,
            banking, education, and corporate sectors visit our campus every year.
          </p>
          <p className="text-sm text-gray-600">
            <strong>Placement Assistance Cell in-charges (2026–27):</strong> Dr. Seema Rani and
            Mr. Karun Madan.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-accent text-white p-6 rounded-lg text-center shadow">
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Support Areas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {supportAreas.map((a, i) => (
            <div key={i} className="bg-white border border-gray-100 p-6 rounded-lg shadow-sm">
              <h3 className="font-bold text-primary text-lg mb-2">{a.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>

        {/* Top Recruiters */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 text-center">Top Recruiters</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {recruiters.map((r, i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 flex items-center justify-center h-24 hover:shadow-md transition"
              >
                <img
                  src={r.logo}
                  alt={`${r.name} logo`}
                  className="max-h-12 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Past Student Placements */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2 text-center">
            Past Student Placements
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            Historical placement records. Employer names are shown for information only and do not
            imply a current corporate partnership.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pastPlacements.map((p, i) => (
              <div key={i} className="bg-white p-5 rounded-lg shadow">
                <h4 className="font-bold text-primary">{p.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{p.employer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* University Merit Holders */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 text-center">
            University Merit Holders
          </h2>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full text-sm text-left">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Programme / Semester</th>
                  <th className="px-4 py-3">University Position</th>
                  <th className="px-4 py-3">Session</th>
                </tr>
              </thead>
              <tbody>
                {universityMerit.map((m, i) => (
                  <tr key={i} className="border-b last:border-b-0">
                    <td className="px-4 py-2 font-medium text-gray-800">{m.student}</td>
                    <td className="px-4 py-2 text-gray-700">{m.programme}</td>
                    <td className="px-4 py-2 text-gray-700">{m.position}</td>
                    <td className="px-4 py-2 text-gray-700">{m.session}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PGDCA Merit */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 text-center">
            PGDCA Merit Holders
          </h2>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full text-sm text-left">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Semester</th>
                  <th className="px-4 py-3">Position</th>
                  <th className="px-4 py-3">Session</th>
                </tr>
              </thead>
              <tbody>
                {pgdcaMerit.map((m, i) => (
                  <tr key={i} className="border-b last:border-b-0">
                    <td className="px-4 py-2 font-medium text-gray-800">{m.student}</td>
                    <td className="px-4 py-2 text-gray-700">{m.semester}</td>
                    <td className="px-4 py-2 text-gray-700">{m.position}</td>
                    <td className="px-4 py-2 text-gray-700">{m.session}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}