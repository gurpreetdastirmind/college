import { useEffect, useState } from 'react';
import api from '../services/api';
import NoticeCard from '../components/NoticeCard';

export default function News() {
  const [filter, setFilter] = useState('All');
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/notifications').catch(() => ({ data: {} })),
      api.get('/events').catch(() => ({ data: {} })),
    ])
      .then(([nRes, eRes]) => {
        setNotices(nRes.data.notifications || nRes.data || []);
        setEvents(eRes.data.events || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const combined = [
    ...notices.map((n) => ({
      id: `n-${n.id}`,
      date: n.publish_date
        ? new Date(n.publish_date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : '',
      title: n.title,
      category:
        n.category === 'exam'
          ? 'Academic'
          : n.category === 'event'
          ? 'Events'
          : 'Academic',
      description: n.description || '',
      pdf_url: n.pdf_url || undefined,
    })),
    ...events.map((e) => ({
      id: `e-${e.id}`,
      date: e.event_date
        ? new Date(e.event_date).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : '',
      title: e.title,
      category: 'Events',
      description: e.description || '',
    })),
  ];

  const cats = ['All', 'Academic', 'Events', 'Press'];
  const filtered =
    filter === 'All' ? combined : combined.filter((n) => n.category === filter);

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">News & Events</h1>
          <p className="text-gray-200">Official college notices and events</p>
        </div>
      </section>

      <div className="container-custom py-12">
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                filter === c
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-500">No notices or events published yet.</p>
        ) : (
          <div className="space-y-4 max-w-4xl mx-auto">
            {filtered.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}