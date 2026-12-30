import { useEffect, useState } from 'react';
import api from '../services/api';
import { FaImage } from 'react-icons/fa';

export default function CampusLife() {
  const [gallery, setGallery] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [galleryRes, activitiesRes] = await Promise.all([
          api.get('/gallery').catch(() => ({ data: {} })),
          api.get('/activities').catch(() => ({ data: {} })),
        ]);
        setGallery(galleryRes.data.gallery || galleryRes.data || []);
        setActivities(activitiesRes.data.activities || []);
      } catch (err) {
        console.error('Failed to load campus life data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const resolveImage = (url) => {
    if (!url) return null;
    if (url.startsWith('http') || url.startsWith('blob:') || url.startsWith('data:')) return url;
    const base = import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
    return `${base}${url}`;
  };

  // ✅ Verified concise facility descriptions (from audit table, Prospectus pp. 8–10, 12)
  const verifiedFacilities = [
    {
      title: 'Classrooms and Computer Labs',
      desc: '62 furnished classrooms, including air-conditioned rooms for MBACIT and computer science students. Four computer labs with 90 computers, internet access and projectors, as listed in the prospectus.',
    },
    {
      title: 'Library & Reading Room',
      desc: 'Air-conditioned, computerized central library with more than 40,000 books, journals and magazines, and a book bank for eligible students.',
    },
    {
      title: 'Seminar Hall / Smart Classrooms',
      desc: 'Air-conditioned 300-seat seminar hall with audiovisual aids and projector facilities. Smart classrooms support interactive learning.',
    },
    {
      title: 'Fashion Design & Home Science',
      desc: 'Three fashion labs: garment construction, pattern making and dyeing/printing. Three Home Science labs: cooking, home management, and laundry/textiles, each with capacity for 30 students.',
    },
    {
      title: 'Other Departmental Labs',
      desc: 'Psychology, Fine Arts, Office Management (two labs), and Early Childhood Care & Education labs support practical learning.',
    },
    {
      title: 'Student Amenities',
      desc: 'Cafeteria, medical inspection room, gym, reading room, recreation room, divinity room and photocopy facility.',
    },
  ];

  // ✅ Verified co-curricular / institutional activities
  const skillAndCoCurricular = [
    {
      title: 'National Cadet Corps (NCC)',
      desc: 'The college runs two NCC units under Punjab Girls Bn NCC, Ludhiana. Cadets participate in social, cultural and Defence Ministry camps, Independence Day and Republic Day parades, and awareness campaigns.',
    },
    {
      title: 'National Service Scheme (NSS)',
      desc: 'Active since 1973, the NSS unit organises community service, national integration camps, awareness rallies, and training in Civil Defence, First Aid and Traffic Rules.',
    },
    {
      title: 'Youth Club',
      desc: 'Organises hiking and trekking expeditions, debates, declamation contests, and celebrates Punjabi cultural festivals like Teej, Diwali, Lohri and Basant.',
    },
    {
      title: 'Sports and Games',
      desc: 'Facilities for athletics, basketball, badminton, weight-lifting, table-tennis, judo, kho-kho, pistol and rifle shooting, and yoga. Students have won medals at District, Zonal, State and National levels.',
    },
    {
      title: 'Co-curricular Activities',
      desc: 'Literary and debating societies, Shudh Gurbani recitation, performing arts, and clubs like Commerce, Home Science, Health, Drama, Art & Craft, and Sports Council. Saturday workshops for MBACIT students.',
    },
    {
      title: 'Central Students Association',
      desc: 'Meritorious students and class representatives help maintain discipline and organise college functions and co-curricular activities.',
    },
    {
      title: 'Career Guidance & Coaching Cell',
      desc: 'Experienced faculty provide guidance and counselling for professional options and competitive exam coaching.',
    },
  ];

  return (
    <div>
      {/* Banner */}
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Campus Life & Facilities</h1>
          <p className="text-gray-200">Beyond academics - labs, infrastructure, clubs, culture, and community</p>
        </div>
      </section>

      <div className="container-custom py-12 space-y-16">
        {/* Dynamic Activities from Backend */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">Activities & Clubs</h2>
          {loading ? (
            <p className="text-center text-gray-500">Loading activities...</p>
          ) : activities.length === 0 ? (
            <p className="text-center text-gray-500">No activities added yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((a) => (
                <div
                  key={a.id}
                  className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition border-l-4 border-accent"
                >
                  <h3 className="text-xl font-bold text-primary mb-2">{a.name}</h3>
                  <p className="text-sm text-gray-700">{a.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Verified Facilities */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">Campus Infrastructure & Facilities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {verifiedFacilities.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Enhancement & Co-curricular */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">Co-Curricular & Institutional Activities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skillAndCoCurricular.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow border-t-4 border-accent">
                <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Event Gallery */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 text-center">Event Gallery</h2>
          {loading ? (
            <p className="text-center text-gray-500">Loading gallery...</p>
          ) : gallery.length === 0 ? (
            <p className="text-center text-gray-500">No photos yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.map((g) => {
                const img = resolveImage(g.image_url);
                return (
                  <div
                    key={g.id}
                    className="relative group overflow-hidden rounded-lg shadow-md aspect-square bg-gray-100"
                  >
                    {img ? (
                      <img
                        src={img}
                        alt={g.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/300?text=Image+Error';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FaImage className="text-4xl text-gray-300" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                      <p className="text-white text-sm font-semibold truncate">{g.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}