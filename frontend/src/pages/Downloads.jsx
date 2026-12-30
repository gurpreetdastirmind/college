import { Link } from 'react-router-dom';
import { FaFilePdf, FaExternalLinkAlt } from 'react-icons/fa';

export default function Downloads() {
  const internalResources = [
    {
      title: 'College Prospectus 2026–27',
      desc: 'Programmes, eligibility, fees and admission guidelines',
      to: '/academics/prospectus',
    },
    {
      title: 'Academic Calendar 2026–27',
      desc: 'Revised Panjab University calendar for affiliated colleges',
      to: '/academics/calendar',
    },
    {
      title: 'Fee Structure 2026–27',
      desc: 'Published fee details for programmes',
      to: '/fees',
    },
  ];

  const externalResources = [
    {
      title: 'Panjab University — Revised Academic Calendar',
      desc: 'Official PU academic calendar for affiliated colleges',
      href: 'https://puchd.ac.in',
    },
    {
      title: 'Panjab University — Syllabus Directory',
      desc: 'Official Panjab University syllabus portal',
      href: 'https://puchd.ac.in',
    },
    {
      title: 'Panjab University — Examination Forms',
      desc: 'Official examination forms and notifications',
      href: 'https://puchd.ac.in',
    },
    {
      title: 'Panjab University — Date Sheets',
      desc: 'Official date sheets for university examinations',
      href: 'https://results.puexam.in/',
    },
    {
      title: 'Panjab University — Results',
      desc: 'Official examination results portal',
      href: 'https://results.puexam.in/',
    },
  ];

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Download Center</h1>
          <p className="text-gray-200">Verified resources & official university links</p>
        </div>
      </section>

      <div className="container-custom py-12 space-y-10 max-w-5xl">
        {/* College Resources */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-4">College Resources</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {internalResources.map((r, i) => (
              <Link
                key={i}
                to={r.to}
                className="flex items-start gap-3 p-4 bg-white rounded-lg shadow hover:shadow-md hover:bg-red-50 transition"
              >
                <FaFilePdf className="text-red-600 text-xl mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-primary">{r.title}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{r.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Official PU Links */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-4">Panjab University Official Portals</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {externalResources.map((r, i) => (
              <a
                key={i}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-white rounded-lg shadow hover:shadow-md hover:bg-blue-50 transition"
              >
                <FaExternalLinkAlt className="text-primary text-lg mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-primary">{r.title} ↗</p>
                  <p className="text-xs text-gray-600 mt-0.5">{r.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Note about offline forms */}
        <div className="bg-yellow-50 border-l-4 border-accent p-5 rounded text-sm text-gray-700">
          <p className="font-semibold text-primary mb-1">Offline College Forms</p>
          <p>
            Leave application, bonafide certificate, category certificate and other
            administrative forms are available from the college office. Hostel and
            transport forms will be published once confirmed by the college.
          </p>
        </div>
      </div>
    </div>
  );
}