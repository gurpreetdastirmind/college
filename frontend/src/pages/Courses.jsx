import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [filter, setFilter] = useState('All');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/courses');
        const list = data.courses || data || [];

        // Hide M.Ed / B.Ed and any unverified Education course
        const filteredList = list.filter((c) => {
          const n = (c.name || '').toUpperCase();
          const stream = (c.stream || '').toUpperCase();
          const isEducation =
            n.includes('M.ED') ||
            n.includes('B.ED') ||
            stream.includes('EDUCATION');
          return !isEducation;
        });

        setCourses(filteredList);
      } catch (err) {
        toast.error('Failed to load courses');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Build stream list dynamically, excluding empty "Education"
  const streams = [
    'All',
    ...new Set(
      courses
        .map((c) => c.stream)
        .filter((s) => s && s.toUpperCase() !== 'EDUCATION')
    ),
  ];

  // Category detection
  const getCategory = (course) => {
    const dt = (course.degree_type || '').toUpperCase();
    const name = (course.name || '').toUpperCase();
    if (dt.includes('DIPLOMA') || name.includes('PGDCA') || name.includes('P.G.D.C.A')) {
      return 'Diploma';
    }
    if (
      dt.includes('POST') ||
      dt.includes('PG') ||
      name.startsWith('M.') ||
      name.includes('MASTER') ||
      name.includes('MBA')
    ) {
      return 'PG';
    }
    return 'UG';
  };

  const categories = ['All', 'UG', 'PG', 'Diploma'];

  const filtered = courses.filter((c) => {
    const matchStream = filter === 'All' || c.stream === filter;
    const matchCategory = category === 'All' || getCategory(c) === category;
    return matchStream && matchCategory;
  });

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Our Courses</h1>
          <p className="text-gray-200">
            Verified programmes offered at Master Tara Singh Memorial College
          </p>
        </div>
      </section>

      <div className="container-custom py-12">
        {/* Category filter */}
        <div className="flex flex-wrap gap-3 mb-4 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                category === cat
                  ? 'bg-accent text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stream filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {streams.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                filter === s
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Loading / Empty / Grid */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading courses...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No courses found</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}