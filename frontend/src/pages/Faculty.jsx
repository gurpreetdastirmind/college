import { useEffect, useState } from 'react';
import FacultyCard from '../components/FacultyCard';
import api from '../services/api';

export default function Faculty() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const { data } = await api.get('/faculty');
        setTeachers(data.faculty || []);
      } catch (err) {
        console.error('Failed to load faculty:', err);
        setError('Failed to load faculty members.');
      } finally {
        setLoading(false);
      }
    };

    fetchFaculty();
  }, []);

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Our Faculty</h1>
          <p className="text-gray-200">Meet our experienced teaching staff</p>
        </div>
      </section>

      <div className="container-custom py-12">
        {loading && (
          <p className="text-center text-gray-500">Loading faculty...</p>
        )}

        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {!loading && !error && teachers.length === 0 && (
          <p className="text-center text-gray-500">No faculty members found.</p>
        )}

        {!loading && !error && teachers.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachers.map((t) => (
              <FacultyCard key={t.id} teacher={t} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}