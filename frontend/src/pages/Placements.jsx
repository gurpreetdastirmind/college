import { useEffect, useState } from 'react';
import api from '../services/api';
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

const BACKEND_BASE =
  import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function Placements() {
  const [placements, setPlacements] = useState([]);

  useEffect(() => {
    api.get('/placements')
      .then(({ data }) => setPlacements(data.placements || []))
      .catch(() => { });
  }, []);

  const resolveImg = (url) => {
    if (!url) return null;
    if (url.startsWith('http')) return url;
    return `${BACKEND_BASE}${url}`;
  };

  const stats = [
    { value: '₹6 LPA', label: 'Highest Package' },
    { value: '₹3.5 LPA', label: 'Average Package' },
    { value: '200+', label: 'Placement Offers' },
    { value: '50+', label: 'Recruiting Partners' },
  ];

  const supportAreas = [
    { title: 'Placement Assistance', desc: 'Support in exploring career opportunities in government, NGOs, private-sector organizations and self-employment.' },
    { title: 'Career Counselling', desc: 'Guidance to help students identify and pursue suitable career paths.' },
    { title: 'Industry Interaction', desc: 'Connecting students with industry opportunities and facilitating selection processes according to employer requirements.' },
    { title: 'Self-Employment Guidance', desc: 'Encouragement and guidance for students exploring self-employment and entrepreneurial paths.' },
  ];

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
            Our Training & Placement Cell (TPC) is dedicated to bridging the gap between academia and industry. We conduct regular skill development programs, interview coaching, and soft-skills training to prepare students for successful careers. Top recruiters from IT, banking, education, and corporate sectors visit our campus every year.
          </p>
          <p className="text-sm text-gray-600">
            <strong>Placement Assistance Cell in-charges (2026–27):</strong> Dr. Seema Rani and Mr. Karun Madan.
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
              <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 flex items-center justify-center h-24 hover:shadow-md transition">
                <img src={r.logo} alt={`${r.name} logo`} className="max-h-12 max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Past Student Placements — from backend */}
                {/* Past Student Placements — from backend (vertical card style) */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2 text-center">Past Student Placements</h2>
          <p className="text-sm text-gray-500 text-center mb-8">
            Historical placement records. Employer names are shown for information only and do not imply a current corporate partnership.
          </p>

          {placements.length === 0 ? (
            <p className="text-center text-gray-500">No placement records yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {placements.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col"
                >
                  {p.photo ? (
                    <div className="w-full aspect-[4/5] bg-gray-100 overflow-hidden">
                      <img
                        src={resolveImg(p.photo)}
                        alt={p.student_name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full aspect-[4/5] bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                      No Photo
                    </div>
                  )}

                  <div className="p-4 text-center">
                    <h4 className="font-bold text-primary text-lg">{p.student_name}</h4>
                    {p.role && (
                      <p className="text-sm text-accent font-semibold mt-1">{p.role}</p>
                    )}
                    {p.company && (
                      <p className="text-xs text-gray-600 mt-0.5">{p.company}</p>
                    )}
                    {p.course && (
                      <p className="text-xs text-gray-500 mt-0.5">{p.course}</p>
                    )}
                    {p.package && (
                      <p className="text-xs text-accent font-semibold mt-0.5">{p.package}</p>
                    )}
                    {p.quote && (
                      <p className="text-xs text-gray-500 italic mt-1">"{p.quote}"</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}