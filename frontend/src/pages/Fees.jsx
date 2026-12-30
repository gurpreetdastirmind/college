import { useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Fees() {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/fees')
      .then(({ data }) => setFees(data.fees || data || []))
      .catch(() => toast.error('Failed to load fee structure'))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['Undergraduate', 'Postgraduate', 'Diploma'];

  const format = (n) =>
    typeof n === 'number' ? `₹${n.toLocaleString('en-IN')}` : n;

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Fee Structure</h1>
          <p className="text-gray-200">Programme-wise fees payable in three instalments</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-5xl space-y-10">
        {loading ? (
          <p className="text-gray-500">Loading fee structure...</p>
        ) : (
          categories.map((cat) => {
            const rows = fees.filter((f) => f.category === cat);
            if (!rows.length) return null;
            return (
              <div key={cat} className="bg-white rounded-lg shadow overflow-x-auto">
                <h2 className="text-2xl font-bold text-primary p-6 pb-3">{cat}</h2>
                <table className="w-full text-sm text-left">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th className="px-4 py-3">Programme</th>
                      <th className="px-4 py-3 text-right">Instalment 1</th>
                      <th className="px-4 py-3 text-right">Instalment 2</th>
                      <th className="px-4 py-3 text-right">Instalment 3</th>
                      <th className="px-4 py-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.id} className="border-b last:border-b-0">
                        <td className="px-4 py-3 font-medium text-gray-800">
                          {r.programme}
                          {r.note && (
                            <p className="text-xs text-gray-500 mt-0.5">{r.note}</p>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">{format(r.instalment1)}</td>
                        <td className="px-4 py-3 text-right">{format(r.instalment2)}</td>
                        <td className="px-4 py-3 text-right">{format(r.instalment3)}</td>
                        <td className="px-4 py-3 text-right font-bold text-primary">
                          {format(r.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })
        )}

        <div className="bg-yellow-50 border-l-4 border-accent p-5 rounded text-sm text-gray-700">
          <strong>Note:</strong> Fees are payable in three instalments as shown. Contact the
          college office for the current fee schedule and any applicable concessions.
        </div>
      </div>
    </div>
  );
}