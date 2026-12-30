import { Link } from 'react-router-dom';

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

  // Clean eligibility: remove "Overview: ..." if present and trim
  const cleanEligibility = (() => {
    let text = course.eligibility || 'As per prospectus';
    // Cut off if Overview text got merged
    const idx = text.toLowerCase().indexOf('overview:');
    if (idx !== -1) text = text.slice(0, idx).trim();
    return text;
  })();

  const displayFees = course.fees
    ? typeof course.fees === 'string' && course.fees.includes('₹')
      ? course.fees
      : `₹${course.fees}`
    : 'Contact office';

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-dark p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-white leading-tight">
            {course.name}
          </h3>
          <span className="bg-accent text-white text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap mt-1">
            {category}
          </span>
        </div>
        <p className="text-accent text-sm mt-1 font-medium">{course.stream}</p>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="space-y-2.5 text-sm text-gray-700">
          <div className="flex justify-between gap-2">
            <span className="text-gray-500">Duration</span>
            <span className="font-semibold">{durationText}</span>
          </div>

          <div className="flex justify-between gap-2">
            <span className="text-gray-500">Seats</span>
            <span className="font-semibold text-right">{seatsText}</span>
          </div>

          <div>
            <div className="flex justify-between gap-2">
              <span className="text-gray-500">Eligibility</span>
            </div>
            <p
              className="text-xs text-gray-600 mt-1 line-clamp-3"
              title={cleanEligibility}
            >
              {cleanEligibility}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4">
          <div className="flex justify-between border-t border-gray-100 pt-3">
            <span className="text-gray-500 text-sm">Fees</span>
            <span className="font-bold text-accent text-sm">{displayFees}</span>
          </div>

          <Link
            to={`/courses/${course.id}`}
            className="mt-4 bg-accent hover:bg-accent-dark text-white text-center px-5 py-2.5 rounded-lg font-semibold transition block"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}