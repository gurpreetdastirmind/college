import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import api from '../../services/api';

const BACKEND_BASE =
  import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function ManagePlacements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    try {
      const { data } = await api.get('/placements');
      setItems(data.placements || []);
    } catch {
      toast.error('Failed to load placements');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (formData) => {
    const fd = new FormData();
    Object.keys(formData).forEach((k) => {
      if (k === 'photo') {
        if (formData.photo?.[0]) fd.append('photo', formData.photo[0]);
      } else if (formData[k] !== undefined && formData[k] !== null) {
        fd.append(k, formData[k]);
      }
    });

    try {
      if (editing) {
        await api.put(`/placements/${editing.id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Updated');
      } else {
        await api.post('/placements', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Added');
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
    if (!window.confirm('Delete this placement record?')) return;
    try {
      await api.delete(`/placements/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Failed');
    }
  };

  const resolveImg = (url) => {
    if (!url) return null;
    if (url.startsWith('http')) return url;
    return `${BACKEND_BASE}${url}`;
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Placements</h1>
          <p className="text-gray-600 mt-1">Manage placed students and success stories</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); reset(); }}
          className="bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2"
        >
          {showForm ? <FaTimes /> : <FaPlus />}
          {showForm ? 'Cancel' : 'Add Placement'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow-md mb-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input {...register('student_name', { required: true })} placeholder="Student Name *" className="border rounded-lg px-4 py-2" />
            <input {...register('course')} placeholder="Programme (e.g., BCA, B.Com)" className="border rounded-lg px-4 py-2" />
            <input {...register('company')} placeholder="Company / Employer" className="border rounded-lg px-4 py-2" />
            <input {...register('role')} placeholder="Role / Designation" className="border rounded-lg px-4 py-2" />
            <input {...register('package')} placeholder="Package (e.g., ₹3.5 LPA)" className="border rounded-lg px-4 py-2" />
            <input {...register('year')} type="number" placeholder="Passing Year (e.g., 2024)" className="border rounded-lg px-4 py-2" />
            <textarea {...register('quote')} rows="2" placeholder="Short quote (optional)" className="border rounded-lg px-4 py-2 md:col-span-2" />
            <input {...register('photo')} type="file" accept="image/*" className="border rounded-lg px-4 py-2 md:col-span-2" />

            {editing?.photo && (
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500 mb-1">Current Photo (leave blank to keep):</p>
                <img src={resolveImg(editing.photo)} alt={editing.student_name} className="w-32 h-40 object-cover rounded-lg border" />
              </div>
            )}
          </div>
          <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold">
            {editing ? 'Update' : 'Save'}
          </button>
        </form>
      )}

      {loading ? <p>Loading...</p> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded-xl shadow-md flex gap-4">
              {p.photo && (
                <img src={resolveImg(p.photo)} alt={p.student_name} className="w-20 h-24 object-cover rounded-lg" />
              )}
              <div className="flex-1">
                <h3 className="font-bold text-primary">{p.student_name}</h3>
                {p.course && <p className="text-xs text-gray-500">{p.course} {p.year ? `(${p.year})` : ''}</p>}
                {p.company && <p className="text-sm text-gray-700 mt-1">{p.role ? `${p.role}, ` : ''}{p.company}</p>}
                {p.package && <p className="text-xs text-accent font-semibold">{p.package}</p>}
                {p.quote && <p className="text-xs text-gray-500 italic mt-1">"{p.quote}"</p>}
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => { setEditing(p); reset(p); setShowForm(true); }}
                    className="text-blue-600 text-xs flex items-center gap-1"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-600 text-xs flex items-center gap-1"
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-gray-500 col-span-3 text-center">No placements yet</p>}
        </div>
      )}
    </div>
  );
}