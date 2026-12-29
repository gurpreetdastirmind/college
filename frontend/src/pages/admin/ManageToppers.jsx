import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import api from '../../services/api';

export default function ManageToppers() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const { register, handleSubmit, reset } = useForm();

  const load = async () => {
    try {
      const { data } = await api.get('/toppers');
      setItems(data.toppers || []);
    } catch {
      toast.error('Failed to load toppers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onSubmit = async (formData) => {
    try {
      const fd = new FormData();

      // Append all text fields except photo
      Object.keys(formData).forEach((key) => {
        if (key === 'photo') return;
        if (formData[key] !== undefined && formData[key] !== null) {
          fd.append(key, formData[key]);
        }
      });

      // ✅ ONLY append photo if a new file was selected
      if (formData.photo && formData.photo[0]) {
        fd.append('photo', formData.photo[0]);
      }

      if (editing) {
        await api.put(`/toppers/${editing.id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('Updated');
      } else {
        await api.post('/toppers', fd, {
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
    if (!window.confirm('Delete this topper?')) return;
    try {
      await api.delete(`/toppers/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Failed');
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">University Toppers</h1>
          <p className="text-gray-600 mt-1">Manage toppers & merit position photos</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setEditing(null); reset(); }}
          className="bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2"
        >
          {showForm ? <FaTimes /> : <FaPlus />}
          {showForm ? 'Cancel' : 'Add Topper'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow-md mb-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input {...register('name', { required: true })} placeholder="Student Name" className="border rounded-lg px-4 py-2" />
            <input {...register('position')} placeholder="Position (e.g., 1st Position 88%)" className="border rounded-lg px-4 py-2" />
            <input {...register('course')} placeholder="Course (BCA, MFDM, MBACIT)" className="border rounded-lg px-4 py-2" />
            <input {...register('semester')} placeholder="Semester (e.g., 4th Semester)" className="border rounded-lg px-4 py-2" />
            <input {...register('exam_date')} placeholder="Date (e.g., May 2025)" className="border rounded-lg px-4 py-2" />
            <input {...register('display_order')} type="number" placeholder="Display Order" className="border rounded-lg px-4 py-2" />
            <input {...register('photo')} type="file" accept="image/*" className="border rounded-lg px-4 py-2 md:col-span-2" />

            {/* ✅ Current Photo Preview when editing */}
            {editing?.photo && (
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500 mb-1">Current Photo (leave blank to keep):</p>
                <img
                  src={editing.photo.startsWith('http') ? editing.photo : `http://localhost:5000${editing.photo}`}
                  alt={editing.name}
                  className="w-32 h-40 object-cover rounded-lg border"
                />
              </div>
            )}
          </div>
          <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold">
            {editing ? 'Update' : 'Save'}
          </button>
        </form>
      )}

      {loading ? <p>Loading...</p> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((t) => (
            <div key={t.id} className="bg-white p-4 rounded-xl shadow-md text-center">
              {t.photo && (
                <img
                  src={t.photo.startsWith('http') ? t.photo : `http://localhost:5000${t.photo}`}
                  alt={t.name}
                  className="w-full h-56 object-cover rounded-lg mb-3"
                />
              )}
              <h3 className="font-bold text-primary">{t.name}</h3>
              <p className="text-sm text-accent">{t.position}</p>
              <p className="text-xs text-gray-600">{t.course} {t.semester}</p>
              <p className="text-xs text-gray-500">{t.exam_date}</p>
              <div className="flex gap-2 mt-3 pt-3 border-t justify-center">
                <button
                  onClick={() => {
                    setEditing(t);
                    reset({
                      name: t.name,
                      position: t.position,
                      course: t.course,
                      semester: t.semester,
                      exam_date: t.exam_date,
                      display_order: t.display_order,
                      // ✅ Do NOT pass photo here
                    });
                    setShowForm(true);
                  }}
                  className="text-blue-600 text-sm flex items-center gap-1"
                >
                  <FaEdit /> Edit
                </button>
                <button onClick={() => handleDelete(t.id)} className="text-red-600 text-sm flex items-center gap-1">
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-gray-500 col-span-4 text-center">No toppers added yet.</p>}
        </div>
      )}
    </div>
  );
}