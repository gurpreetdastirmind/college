// pages/Scholarships.jsx
export default function Scholarships() {
  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Scholarships</h1>
          <p className="text-gray-200">Financial support for deserving students</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-4xl space-y-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-3">1. SC/ST/BC Students</h2>
          <p className="text-gray-700 leading-relaxed">
            The SC/ST students whose parents/guardians have annual income not exceeding Rs 2.5 Lakh shall be eligible for
            Post Matric Scholarship Schemes to Scheduled Caste Students, Studies in India Non Plan Centrally Sponsored
            Scheme. The BC students whose parents/guardians have annual income not exceeding Rs 1 Lakh shall be eligible
            for Post Metric Scholarship Schemes to Backward Classes Students, Studies in India Non Plan Centrally Sponsored
            Scheme.
          </p>
        </div>

        <div className="bg-yellow-50 border-l-4 border-accent p-6 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold text-primary mb-3">Important Note</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700">
            <li>
              The affidavit regarding income submitted by student's father or guardian must be in original and attested by
              executive magistrate.
            </li>
            <li>A student already getting a scholarship under any other scheme can not avail scholarship under this scheme.</li>
            <li>
              The application for scholarship must be accompanied by Photostat copies of the last examination passed and the
              Caste Certificate. Scholarship is given only once for a class.
            </li>
            <li>
              Students should mention name of the Bank, IFC Code, Online Bank Account Number and Aadhaar Card Number in the
              Scholarship form.
            </li>
          </ol>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-3">2. Dean College Development Council Scheme, P.U., Chd.</h2>
          <p className="text-gray-700 mb-3">
            The list of scholarship which are being awarded to the students of affiliated college by office of Dean College
            Development Council in the following Categories:
          </p>
          <div className="flex flex-wrap gap-3">
            {['Means Cum Merit', 'Sports', 'Single Girl Child', 'Physically Disabled'].map((cat) => (
              <span key={cat} className="bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full text-sm">
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-3">3. Minority Scheme</h2>
          <p className="text-gray-700">
            The college provides facility of scholarship to the students belonging to minority communities like Sikh, Jain,
            Muslim, Christian etc. under the schemes run by Central Government.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-3">4. Other</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Nehru Sidhant Kender Trust</li>
            <li>Senior Citizen Conclave Scholarship scheme</li>
            <li>
              Never Give Up Welfare Society{' '}
              <span className="text-sm text-gray-500">
                (printed as &ldquo;Naver Give Up&rdquo; in the prospectus)
              </span>
            </li>
          </ul>
        </div>

        {/* Guidance / disclaimer */}
        <div className="bg-blue-50 border-l-4 border-primary p-6 rounded">
          <h2 className="text-xl font-bold text-primary mb-3">Eligibility &amp; How to Apply</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            For eligibility, current income criteria, dates and instructions, consult the official{' '}
            <a
              href="https://scholarships.punjab.gov.in/sp/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold underline"
            >
              Dr. Ambedkar Scholarship Portal
            </a>{' '}
            and the college office. Scholarship assistance is subject to the scheme&rsquo;s prevailing rules and approval.
          </p>
          <p className="text-sm text-gray-600">
            Note: The income limits quoted above are as printed in the college prospectus; always confirm the current
            criteria on the official portal.
          </p>
        </div>

        {/* Student Welfare */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-3">Student Welfare</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The college provides book bank assistance, scholarships and financial assistance for eligible students,
            placement assistance, guidance for competitive examinations, remedial classes for slow learners, support for
            advanced learners and counselling. The Grievance Redressal Cell supports students facing concerns.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded p-4">
            <h3 className="font-bold text-primary mb-2">
              Stipends and Scholarships In-charges (2026–27)
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Dr. Sumedha Gupta</li>
              <li>Dr. Manjeet Kaur</li>
              <li>Mr. Karun Madan</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}