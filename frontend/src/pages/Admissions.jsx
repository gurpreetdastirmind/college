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
          <p className="text-gray-200">Academic Session 2026–27</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-4xl space-y-10">
        {/* Admission Information */}
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-primary">
          <h2 className="text-2xl font-bold text-primary mb-3">Admission Information</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Academic session <strong>2026–27</strong>. For current registration dates and the online
            application process, visit the official Punjab Admission Portal.
          </p>
          <div className="bg-yellow-50 border-l-4 border-accent p-4 rounded mb-4">
            <p className="text-gray-800 text-sm">
              <strong>Status:</strong> UG and PG registration and admission on the state portal are
              currently <strong>closed</strong> (checked 29 December 2026). Contact the college office
              for further guidance on upcoming admissions.
            </p>
          </div>
          <a
            href="https://admissions.punjab.gov.in"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-semibold text-sm"
          >
            Visit Punjab Admission Portal <FaExternalLinkAlt className="text-xs" />
          </a>
          <p className="text-gray-700 text-sm mt-5">
            <strong>For admission enquiries:</strong> 0161-2740380, 79732-78522 or 99882-33666 •{' '}
            <a href="mailto:mtsmcldh@gmail.com" className="text-primary underline">
              mtsmcldh@gmail.com
            </a>
          </p>
        </div>

        {/* Documents Required */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-3">
            Documents Required at the Time of Admission
          </h2>
          <p className="text-gray-700 mb-4">
            Admissions are subject to available seats. Submit the following documents:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Signed admission form</li>
            <li>Three passport-size colour photographs</li>
            <li>Birth certificate issued by the Municipal Corporation or matric certificate</li>
            <li>Photocopy of detailed marks of the previous class passed</li>
            <li>Attested registration card</li>
            <li>Character certificate from the last institution attended</li>
            <li>
              SC/BC applicants must attach Punjab domicile certificate and caste declaration
            </li>
            <li>
              Applicants from boards other than PSEB must also submit:
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Migration certificate</li>
                <li>Original detailed marks certificate</li>
                <li>Eligibility certificate from the relevant education board</li>
                <li>Proof of having passed English in the previous examination</li>
              </ul>
            </li>
          </ul>
          <p className="mt-4 font-bold text-red-600">
            NOTE: Carry all originals for verification.
          </p>
        </div>

        {/* Admission Documents from CMS */}
        <div>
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
        </div>

        {/* Student Welfare Initiatives */}
        <div className="bg-accent/10 border border-accent p-6 rounded-lg text-center">
          <h3 className="text-xl font-bold text-primary mb-3">Student Welfare Initiatives</h3>
          <p className="font-semibold text-gray-800">
            WI-FI LABS &nbsp;|&nbsp; SCHOLARSHIPS &nbsp;|&nbsp; BOOK BANK FACILITY &nbsp;|&nbsp; ASSISTANCE IN PLACEMENT &nbsp;|&nbsp; GUIDANCE FOR COMPETITIVE EXAMS
          </p>
        </div>
      </div>
    </div>
  );
}