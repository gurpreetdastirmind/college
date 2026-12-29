import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import api from '../../services/api';

export default function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    try {
      const { data } = await api.get('/events');
      setEvents(data.events || []);
    } catch {
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (formData) => {
    const fd = new FormData();
    Object.keys(formData).forEach((k) => {
      if (k === 'image' && formData.image?.[0]) {
        fd.append('image', formData.image[0]);
      } else {
        fd.append(k, formData[k]);
      }
    });

    try {
      if (editing) {
        await api.put(`/events/${editing.id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Event updated');
      } else {
        await api.post('/events', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Event added');
      }
      reset();
      setShowForm(false);
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await api.delete(`/events/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Events</h1>
          <p className="text-gray-600 mt-1">Manage upcoming events</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); reset(); }}
          className="bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2"
        >
          {showForm ? <FaTimes /> : <FaPlus />}
          {showForm ? 'Cancel' : 'Add Event'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow-md mb-6 space-y-4">
          <input
            {...register('title', { required: true })}
            placeholder="Event Title"
            className="w-full border rounded-lg px-4 py-2"
          />
          <textarea
            {...register('description')}
            rows="3"
            placeholder="Description"
            className="w-full border rounded-lg px-4 py-2"
          />
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="date"
              {...register('event_date', { required: true })}
              className="border rounded-lg px-4 py-2"
            />
            <input
              {...register('venue')}
              placeholder="Venue (e.g. Main Auditorium)"
              className="border rounded-lg px-4 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Image (Optional)</label>
            <input type="file" accept="image/*" {...register('image')} className="w-full" />
          </div>
          <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold">
            {editing ? 'Update' : 'Save'}
          </button>
        </form>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="space-y-3">
          {events.map((e) => (
            <div key={e.id} className="bg-white p-5 rounded-xl shadow-md flex justify-between items-center gap-4">
              <div className="flex-1">
                <div className="flex gap-2 items-center mb-1">
                  <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">
                    {e.event_date}
                  </span>
                  {e.venue && (
                    <span className="text-xs text-gray-500">📍 {e.venue}</span>
                  )}
                </div>
                <h3 className="font-bold text-primary">{e.title}</h3>
                {e.description && (
                  <p className="text-sm text-gray-600 line-clamp-1">{e.description}</p>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEditing(e); reset(e); setShowForm(true); }}
                  className="text-blue-600 p-2"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => handleDelete(e.id)}
                  className="text-red-600 p-2"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
          {events.length === 0 && (
            <p className="text-center text-gray-500 py-6">No events yet</p>
          )}
        </div>
      )}
    </div>
  );
}