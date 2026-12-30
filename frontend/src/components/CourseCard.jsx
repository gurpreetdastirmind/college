import { Link } from 'react-router-dom';

const VERIFIED_SEATS = {
  MBACIT: 80,
};

export default function CourseCard({ course }) {
  const nameUpper = (course.name || '').toUpperCase();

  // Duration: avoid "3 Years Years"
  const durationText = (() => {
    const d = String(course.duration || '').trim();
    if (!d) return '—';
    return d.toUpperCase().includes('YEAR') ? d : `${d} Years`;
  })();

  // Seats: only show verified intake for MBACIT (80), otherwise "As per college office"
  let seatsText = 'As per college office';
  if (nameUpper.includes('MBACIT')) {
    seatsText = '80';
  } else if (
    course.seats !== null &&
    course.seats !== undefined &&
    course.seats !== '' &&
    Number(course.seats) > 0 &&
    course.seatsVerified === true
  ) {
    seatsText = course.seats;
  }

  // Category tag
  const category = (() => {
    const dt = (course.degree_type || '').toUpperCase();
    if (dt.includes('DIPLOMA') || nameUpper.includes('PGDCA') || nameUpper.includes('P.G.D.C.A'))
      return 'Diploma';
    if (
      dt.includes('POST') ||
      dt.includes('PG') ||
      nameUpper.startsWith('M.') ||
      nameUpper.includes('MASTER') ||
      nameUpper.includes('MBA')
    )
      return 'PG';
    return 'UG';
  })();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
      <div className="bg-gradient-to-r from-primary to-primary-dark p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-2xl font-bold text-white">{course.name}</h3>
          <span className="bg-accent text-white text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap">
            {category}
          </span>
        </div>
        <p className="text-accent text-sm mt-1 font-medium">{course.stream}</p>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="space-y-3 text-sm text-gray-700 flex-1">
          <div className="flex justify-between border-b border-dashed border-gray-200 pb-2">
            <span className="text-gray-500">Duration</span>
            <span className="font-semibold">{durationText}</span>
          </div>
          <div className="flex justify-between border-b border-dashed border-gray-200 pb-2">
            <span className="text-gray-500">Seats</span>
            <span className="font-semibold">{seatsText}</span>
          </div>
          <div className="flex justify-between border-b border-dashed border-gray-200 pb-2">
            <span className="text-gray-500">Eligibility</span>
            <span className="font-semibold text-right">
              {course.eligibility || 'As per prospectus'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Fees</span>
            <span className="font-bold text-accent">
              {course.fees
                ? typeof course.fees === 'string' && course.fees.includes('₹')
                  ? course.fees
                  : `₹${course.fees}`
                : 'Contact college office'}
            </span>
          </div>
        </div>

        <Link
          to={`/courses/${course.id}`}
          className="mt-6 bg-accent hover:bg-accent-dark text-white text-center px-5 py-3 rounded-lg font-semibold transition block"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}