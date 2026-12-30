import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function FAQ() {
  const faqs = [
    {
      q: 'Is the college affiliated with a university?',
      a: 'Affiliated to Panjab University, Chandigarh.',
    },
    {
      q: 'How can SC/ST students apply for Punjab Post-Matric Scholarship?',
      a: (
        <>
          Eligible students can apply via the Dr. Ambedkar Punjab Scholarship portal (
          <a
            href="https://scholarships.punjab.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline font-semibold"
          >
            scholarships.punjab.gov.in
          </a>
          ) after locking their admission.
        </>
      ),
    },
    {
      q: 'What is the minimum attendance required for exams?',
      a: 'At least 75% of theory and practical lectures, according to the college prospectus.',
    },
    {
      q: 'How can I apply for admission?',
      a: (
        <>
          Visit the official Punjab Admission Portal (
          <a
            href="https://admission.punjab.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline font-semibold"
          >
            admission.punjab.gov.in
          </a>
          ), or contact the college office.
        </>
      ),
    },
    {
      q: 'Where can I check university results?',
      a: (
        <>
          Visit the{' '}
          <a
            href="https://results.puexam.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline font-semibold"
          >
            Panjab University results portal
          </a>
          .
        </>
      ),
    },
    {
      q: 'Where can I see fees?',
      a: (
        <>
          View the{' '}
          <Link to="/fees" className="text-primary underline font-semibold">
            Fee Structure page
          </Link>{' '}
          for the 2026–27 published amounts.
        </>
      ),
    },
    {
      q: 'What documents are required for admission?',
      a: '10th/12th marksheet, Punjab Residence Certificate, Caste Certificate (if applicable), Migration Certificate, and passport-size photos. Carry all original documents for verification.',
    },
  ];

  const [open, setOpen] = useState(null);

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">FAQ</h1>
          <p className="text-gray-200">Frequently asked questions</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="bg-white rounded-lg shadow overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex justify-between items-center p-5 text-left hover:bg-gray-50"
            >
              <span className="font-semibold text-primary pr-4">{f.q}</span>
              <FaChevronDown className={`transition ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && (
              <div className="p-5 pt-0 text-gray-700 border-t">{f.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}