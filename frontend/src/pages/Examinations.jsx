import { FaExternalLinkAlt } from 'react-icons/fa';

export default function Examinations() {
  const puLinks = [
    {
      name: 'Panjab University Examinations',
      url: 'https://puchd.ac.in',
    },
    {
      name: 'Panjab University Date Sheets',
      url: 'https://results.puexam.in/',
    },
    {
      name: 'Panjab University Results',
      url: 'https://results.puexam.in/',
    },
  ];

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Examinations & Results</h1>
          <p className="text-gray-200">Official Panjab University examination resources</p>
        </div>
      </section>

      <div className="container-custom py-12 space-y-10 max-w-4xl">
        {/* University Exam Portals */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-4">Panjab University Examination Links</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {puLinks.map((p, i) => (
              <a
                key={i}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-white shadow rounded hover:shadow-lg transition"
              >
                <span className="font-medium">{p.name}</span>
                <FaExternalLinkAlt className="text-accent" />
              </a>
            ))}
          </div>
        </div>

        {/* College-level schedules notice */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-primary mb-2">College Exam Schedules</h2>
          <p className="text-sm text-gray-700">
            Mid-term, practical and internal assessment schedules are announced by the
            college office when published. Please contact the college office for current
            internal schedules.
          </p>
        </div>

        {/* Verified Guidelines */}
        <div className="bg-yellow-50 border-l-4 border-accent p-6 rounded">
          <h3 className="font-bold text-primary mb-3">Examination Guidelines</h3>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            <li>
              At least 75% attendance in theory and practical lectures is required to be
              eligible for university examinations (college prospectus).
            </li>
            <li>
              For other examination policies, admit cards, re-evaluation and result
              queries, refer to Panjab University notifications or contact the college
              office.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}