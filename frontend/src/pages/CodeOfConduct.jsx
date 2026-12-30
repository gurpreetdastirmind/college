import { Link } from 'react-router-dom';

export default function CodeOfConduct() {
  // Verified student rules from the prospectus only
  const collegeRules = [
    'Carry your college identity card on campus.',
    'Ragging is prohibited; students found guilty may be suspended.',
    'Maintain at least 75% attendance in theory and practical lectures to be eligible for university examinations.',
    'Apply personally for leave on the prescribed form; support illness-related leave with a medical certificate.',
    'Subject changes are permitted within 15 days of the commencement of classes on the prescribed form.',
    'Do not leave before the seventh period without permission of the Principal/Tutor.',
    'Report any change of address or telephone number immediately to the office.',
    'Mobile phones are prohibited on campus.',
    'Students should not bring valuable articles; lost or damaged library books must be paid for.',
  ];

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Code of Conduct</h1>
          <p className="text-gray-200">Standards we uphold</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-4xl space-y-6">
        {/* Verified Student Rules from Prospectus */}
        <div className="bg-white p-6 rounded-lg shadow border-t-4 border-accent">
          <h2 className="text-2xl font-bold text-primary mb-3">College Rules (Students)</h2>
          <p className="text-gray-700 mb-4 italic">
            As said by scholars and achievers that discipline is the key to success. Here in Master Tara Singh Memorial
            College for Women we also feel the same. Following are some rules which each and every student has to adhere:
          </p>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            {collegeRules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
          <p className="text-sm text-gray-500 mt-4">
            These are student rules from the college prospectus. Staff and visitor policies are governed by the
            college&rsquo;s approved policy — contact the college office for current details.
          </p>
        </div>

        {/* Verified Student FAQs with public-facing links */}
        <div className="bg-blue-50 border-l-4 border-primary p-6 rounded">
          <h2 className="text-2xl font-bold text-primary mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-primary">Which university is the college affiliated with?</h3>
              <p className="text-gray-700 leading-relaxed">Panjab University, Chandigarh.</p>
            </div>

            <div>
              <h3 className="font-bold text-primary">What attendance is required for exams?</h3>
              <p className="text-gray-700 leading-relaxed">
                At least 75% of theory and practical lectures, according to the college prospectus.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-primary">How can I apply for admission?</h3>
              <p className="text-gray-700 leading-relaxed">
                Visit the{' '}
                <a
                  href="https://admission.punjab.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline font-semibold"
                >
                  official Punjab Admission Portal
                </a>{' '}
                for current instructions or contact the college office. View the{' '}
                <Link to="/admissions" className="text-primary underline font-semibold">
                  Admissions page
                </Link>{' '}
                for the complete document checklist.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-primary">Where can I check university results?</h3>
              <p className="text-gray-700 leading-relaxed">
                Use the{' '}
                <a
                  href="https://results.puexam.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline font-semibold"
                >
                  Panjab University examination results portal
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}