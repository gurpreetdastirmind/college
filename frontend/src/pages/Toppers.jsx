import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Toppers() {
  const [toppers, setToppers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/toppers')
      .then(({ data }) => setToppers(data.toppers || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const resolveImg = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    const base = import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
    return `${base}${url}`;
  };

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">University Toppers</h1>
          <p className="text-gray-200">Our proud achievers and merit position holders</p>
        </div>
      </section>

      <div className="container-custom py-12">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : toppers.length === 0 ? (
          <p className="text-center text-gray-500">No toppers added yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {toppers.map((t) => (
              <div key={t.id} className="bg-white rounded-xl shadow-md overflow-hidden text-center hover:shadow-xl transition">
                {t.photo && (
                  <div className="w-full aspect-[3/4] bg-gray-100">
                    <img
                      src={resolveImg(t.photo)}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-bold text-primary text-lg">{t.name}</h3>
                  <p className="text-accent font-semibold text-sm mt-1">{t.position}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    {t.course} {t.semester && `— ${t.semester}`}
                  </p>
                  {t.exam_date && <p className="text-xs text-gray-500 mt-0.5">{t.exam_date}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}