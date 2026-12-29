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

  const collegeRules = [
    'Any student found guilty of ragging would be suspended from the college.',
    'As the college authorities issue identity card at the commencement of the session, every student is required to carry her respective identity card during her stay in college campus.',
    'Leave for absence from the college should be applied personally by a student on the prescribed form available in the college office. In case of illness the application should be supported by medical certificate. Absentees shall be reported daily.',
    'Students can change their subject within 15 days from the commencement of classes on the Prescribed performa available from the office.',
    'A student who loses, defaces or damages college library books shall have to pay the full cost.',
    'Every student must attend 75% of lectures delivered both in theory and practicals. Otherwise she will be detained from appearing in the university examinations.',
    'No student will be allowed to leave the college before the 7th period without the permission of Principal/Tutor.',
    'In case of change Address/Tel. No., students should inform the college office immediately.',
    'Use of mobile phones are strictly prohibited in college campus and shall be confiscated from students.',
    'Students are not allowed to bring any valuable article to the college campus.',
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

        {/* College Rules from Prospectus */}
        <div className="bg-white p-6 rounded-lg shadow border-t-4 border-accent">
          <h2 className="text-2xl font-bold text-primary mb-3">College Rules</h2>
          <p className="text-gray-700 mb-4 italic">
            As said by scholars and achievers that discipline is the key to success. Here in Master Tara Singh Memorial
            College for Women we also feel the same. Following are some rules which each and every student has to adhere:
          </p>
          <ul className="space-y-2 text-gray-700 list-disc list-inside">
            {collegeRules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}