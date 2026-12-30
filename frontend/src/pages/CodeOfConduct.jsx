// pages/CodeOfConduct.jsx
export default function CodeOfConduct() {
  const sections = [
    {
      title: 'For Students',
      rules: [
        'Attend classes regularly (minimum 75% attendance mandatory).',
        'Wear the prescribed uniform / carry ID card at all times on campus.',
        'Maintain discipline and respect faculty and fellow students.',
        'Use of mobile phones is prohibited during lectures.',
        'Ragging in any form is strictly prohibited and punishable.',
        'Keep the campus clean and green.',
      ],
    },
    {
      title: 'For Faculty & Staff',
      rules: [
        'Maintain punctuality and regular attendance.',
        'Prepare and deliver lessons as per the prescribed syllabus.',
        'Treat all students with dignity and fairness.',
        'Participate in college activities and committees.',
        'Maintain confidentiality of student records.',
      ],
    },
    {
      title: 'For Visitors',
      rules: [
        'Report to the reception / security desk on arrival.',
        'Carry a valid photo ID for verification.',
        'Respect campus timings and instructions.',
      ],
    },
  ];

  // Verified student rules from the prospectus — kept separate from staff rules.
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

  const faqs = [
    {
      q: 'Which university is the college affiliated with?',
      a: 'Panjab University, Chandigarh.',
    },
    {
      q: 'What attendance is required for exams?',
      a: 'At least 75% of theory and practical lectures, according to the college prospectus.',
    },
    {
      q: 'How can I apply for admission?',
      a: 'Visit the Punjab Admission Portal for current instructions or contact the college office. See Fix 12 for the complete document checklist.',
    },
    {
      q: 'Where can I check university results?',
      a: 'Use the Panjab University examination results portal.',
    },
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
        {sections.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-primary mb-3">{s.title}</h2>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              {s.rules.map((r, j) => (
                <li key={j}>{r}</li>
              ))}
            </ul>
          </div>
        ))}

        {/* Student Rules from Prospectus */}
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
            These are student rules from the college prospectus. Staff rules are separate and are governed by the
            college&rsquo;s approved policy — contact the college office for the current staff code.
          </p>
        </div>

        {/* Verified FAQs */}
        <div className="bg-blue-50 border-l-4 border-primary p-6 rounded">
          <h2 className="text-2xl font-bold text-primary mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i}>
                <h3 className="font-bold text-primary">{f.q}</h3>
                <p className="text-gray-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}