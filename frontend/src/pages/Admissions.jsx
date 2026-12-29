// pages/Admissions.jsx
import { useEffect, useState } from 'react';
import { FaFilePdf, FaExternalLinkAlt } from 'react-icons/fa';
import api from '../services/api';

export default function Admissions() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/admissions');
        setItems(data.admissions || []);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const resolveFile = (url) => {
    if (!url) return '#';
    if (url.startsWith('http')) return url;
    const base = import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
    return `${base}${url}`;
  };

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Admissions</h1>
          <p className="text-gray-200">Notifications, forms and important PDFs</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-4xl">
        <h2 className="text-2xl font-bold text-primary mb-6">Admission Documents</h2>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : items.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow text-center text-gray-500">
            No admission documents available yet. Please check back later.
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((it) => (
              <div
                key={it.id}
                className="bg-white p-5 rounded-lg shadow flex items-center justify-between gap-4 hover:shadow-md transition"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="bg-red-50 p-3 rounded-lg">
                    <FaFilePdf className="text-red-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary">{it.title}</h3>
                    {it.description && (
                      <p className="text-sm text-gray-600 mt-1">{it.description}</p>
                    )}
                    <div className="flex gap-3 mt-2 text-xs text-gray-500">
                      {it.academic_year && <span>📅 {it.academic_year}</span>}
                      {it.publish_date && <span>Published: {it.publish_date}</span>}
                    </div>
                  </div>
                </div>

                {it.file_url ? (
                  <a
                    href={resolveFile(it.file_url)}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
                  >
                    <FaFilePdf /> View PDF
                  </a>
                ) : it.link_url ? (
                  <a
                    href={it.link_url}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
                  >
                    <FaExternalLinkAlt /> Open Link
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        )}

        {/* Important Guidelines & Aid To Students */}
        <div className="mt-12 space-y-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-primary mb-4">Important Guidelines</h2>
            <ol className="list-decimal pl-5 space-y-3 text-gray-700">
              <li>Students shall be admitted as per seats available.</li>
              <li>
                At the time of admission, the following documents are to be submitted in the office:
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Admission form duly filled in and signed.</li>
                  <li>Three passport size coloured photographs of the student.</li>
                  <li>Birth Certificate issued by the Municipal Corporation/Matric Certificate.</li>
                  <li>Photo copy of Detailed marks of previous class passed.</li>
                  <li>Attested copy of registration card.</li>
                  <li>Character Certificate from Head of the Institution, last attended.</li>
                  <li>
                    A student belonging to Scheduled Caste/Backward class is required to attach Punjab Domicile
                    certificate and declaration of the caste with the admission form.
                  </li>
                  <li>
                    A student from other than Punjab School Education Board is required to submit the following
                    additional documents at the time of admission:
                    <ul className="list-disc pl-5 mt-1">
                      <li>Migration Certificate</li>
                      <li>Original detailed marks certificate issued by the university or the board as the case may be.</li>
                      <li>Eligibility certificate from the Education Board in which appeared.</li>
                      <li>Proof of having passed the previous examination with English as one of the subjects.</li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ol>
            <p className="mt-4 font-bold text-red-600">NOTE: Carry all original documents for verification.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-primary mb-4">Aid To Students</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Govt. Scholarships for scheduled caste/ scheduled tribes.</li>
              <li>Scholarship/ Financial help from various organisations for needy and deserving students.</li>
              <li>
                Various incentives are given to outstanding sports students viz stipends from state government, free
                coaching by experts, free sports kit to national achievers, medal certificates and cash prizes.
              </li>
              <li>Roll of honour for outstanding achievements in sports, Community service and extra curricular activities.</li>
              <li>Merit Prizes on the basis of college and university examination.</li>
              <li>
                Free Remedial classes are organized for the benefit of slow learners and special attention is also given
                to advance learners for promoting their excellence in various subjects.
              </li>
              <li>
                Help line cell is there to provide counselling to students who fall prey to the stress and strain of
                academic burden or personal problems.
              </li>
              <li>
                Grievance redressal cell takes care of the grievances of the students in order to create congenial
                academic environment.
              </li>
              <li>Various committees are there in college to protect the interest of the students.</li>
              <li>To explore the hidden talent of the students various clubs and societies remain operative throughout the year.</li>
              <li>Free seminars are organized for the students for enhancing their professional skills.</li>
              <li>Student Welfare Scheme.</li>
            </ul>
          </div>

          <div className="bg-accent/10 border border-accent p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold text-primary mb-3">Student Welfare Initiatives</h3>
            <p className="font-semibold text-gray-800">
              WI-FI LABS &nbsp;|&nbsp; SCHOLARSHIPS &nbsp;|&nbsp; BOOK BANK FACILITY &nbsp;|&nbsp; ASSISTANCE IN PLACEMENT &nbsp;|&nbsp; GUIDANCE FOR COMPETITIVE EXAMS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}