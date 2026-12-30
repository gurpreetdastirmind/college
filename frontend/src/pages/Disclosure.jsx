import { FaFilePdf, FaExternalLinkAlt } from 'react-icons/fa';

export default function Disclosure() {
  const docs = [
    {
      name: 'Affiliated to Panjab University, Chandigarh',
      type: 'info',
    },
    {
      name: 'UGC Listed under Sections 2(f) & 12(B) — Register dated 30 April 2022',
      url: 'https://www.ugc.gov.in/colleges/university',
      type: 'link',
    },
    {
      name: 'College Prospectus 2026–27',
      url: '/academics/prospectus',
      type: 'internal',
    },
    {
      name: 'Published Fee Structure / Fee Details',
      url: '/fees',
      type: 'internal',
    },
  ];

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Mandatory Public Disclosure</h1>
          <p className="text-gray-200">Published college documents and information</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-primary text-white">
              <tr>
                <th className="p-4 text-left">Sr. No.</th>
                <th className="p-4 text-left">Document / Information</th>
                <th className="p-4 text-center">Resource</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-4">{i + 1}</td>
                  <td className="p-4">{d.name}</td>
                  <td className="p-4 text-center">
                    {d.type === 'link' && (
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-accent font-semibold"
                      >
                        <FaExternalLinkAlt /> View Listing
                      </a>
                    )}
                    {d.type === 'internal' && (
                      <a
                        href={d.url}
                        className="inline-flex items-center gap-2 text-red-600 hover:text-red-800 font-semibold"
                      >
                        <FaFilePdf /> View
                      </a>
                    )}
                    {d.type === 'info' && (
                      <span className="text-xs text-gray-500">Verified affiliation</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-500 mt-4">
          Additional approval, accreditation, staff, land, or safety documents will be
          published once authentic current documents are provided by the college.
        </p>
      </div>
    </div>
  );
}