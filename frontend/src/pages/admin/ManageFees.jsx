import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import api from '../../services/api';

const EMPTY = {
  programme: '',
  category: 'Undergraduate',
  instalment1: '',
  instalment2: '',
  instalment3: '',
  total: '',
  note: '',
};

export default function ManageFees() {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get('/fees');
      setFees(data.fees || data || []);
    } catch {
      toast.error('Failed to load fee structure');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setForm(EMPTY);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (f) => {
    setForm({
      programme: f.programme || '',
      category: f.category || 'Undergraduate',
      instalment1: f.instalment1 ?? '',
      instalment2: f.instalment2 ?? '',
      instalment3: f.instalment3 ?? '',
      total: f.total ?? '',
      note: f.note || '',
    });
    setEditingId(f.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.programme.trim()) {
      toast.error('Programme name is required');
      return;
    }
    const payload = {
      ...form,
      instalment1: Number(form.instalment1) || 0,
      instalment2: Number(form.instalment2) || 0,
      instalment3: Number(form.instalment3) || 0,
      total: Number(form.total) || 0,
    };
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/fees/${editingId}`, payload);
        toast.success('Fee updated');
      } else {
        await api.post('/fees', payload);
        toast.success('Fee added');
      }
      closeForm();
      load();
    } catch {
      toast.error(editingId ? 'Failed to update fee' : 'Failed to add fee');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this fee record?')) return;
    try {
      await api.delete(`/fees/${id}`);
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
          <h1 className="text-3xl font-bold text-primary">Manage Fees</h1>
          <p className="text-gray-600 mt-1">Programme-wise fee structure and instalments</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2"
        >
          <FaPlus /> Add Fee
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-6 border-l-4 border-accent">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-primary">
              {editingId ? 'Edit Fee' : 'Add Fee'}
            </h2>
            <button onClick={closeForm} className="text-gray-500 hover:text-red-600">
              <FaTimes />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Programme *
              </label>
              <input
                name="programme"
                value={form.programme}
                onChange={handleChange}
                placeholder="e.g. B.A."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>Undergraduate</option>
                <option>Postgraduate</option>
                <option>Diploma</option>
              </select>
            </div>

            {['instalment1', 'instalment2', 'instalment3', 'total'].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                  {field === 'total' ? 'Total' : field.replace('instalment', 'Instalment ')}
                </label>
                <input
                  type="number"
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  min="0"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            ))}

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Note (optional)
              </label>
              <input
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="e.g. Applies to M.A. English, Punjabi, Hindi and Music (Vocal)"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-semibold disabled:opacity-60"
              >
                {saving ? 'Saving...' : editingId ? 'Update Fee' : 'Add Fee'}
              </button>
              <button
                type="button"
                onClick={closeForm}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2.5 rounded-lg font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-md overflow-x-auto">
        {loading ? (
          <p className="p-6 text-gray-500">Loading...</p>
        ) : fees.length === 0 ? (
          <p className="p-6 text-gray-500 text-center">No fee records yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-600">
              <tr>
                <th className="p-4">Programme</th>
                <th className="p-4">Category</th>
                <th className="p-4 text-right">Inst. 1</th>
                <th className="p-4 text-right">Inst. 2</th>
                <th className="p-4 text-right">Inst. 3</th>
                <th className="p-4 text-right">Total</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((f) => (
                <tr key={f.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-800">
                    {f.programme}
                    {f.note && (
                      <p className="text-xs text-gray-500 mt-0.5">{f.note}</p>
                    )}
                  </td>
                  <td className="p-4 text-gray-600">{f.category}</td>
                  <td className="p-4 text-right">₹{Number(f.instalment1).toLocaleString('en-IN')}</td>
                  <td className="p-4 text-right">₹{Number(f.instalment2).toLocaleString('en-IN')}</td>
                  <td className="p-4 text-right">₹{Number(f.instalment3).toLocaleString('en-IN')}</td>
                  <td className="p-4 text-right font-bold text-primary">
                    ₹{Number(f.total).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => openEdit(f)}
                        className="text-blue-600 hover:bg-blue-50 p-2 rounded"
                        title="Edit"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(f.id)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded"
                        title="Delete"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}