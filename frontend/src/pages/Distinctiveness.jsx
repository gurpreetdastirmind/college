export default function Distinctiveness() {
  const points = [
    {
      title: "Women's Empowerment",
      desc: 'Quality education and value-based nurturing support women’s confidence, academic development and economic independence.',
    },
    {
      title: 'Student Support',
      desc: 'Scholarship guidance, book bank assistance, remedial classes, counselling and career guidance.',
    },
    {
      title: 'Practical Learning',
      desc: 'Computer, fashion design, home science and other departmental labs support practical learning.',
    },
    {
      title: 'Community Engagement',
      desc: 'NCC and NSS support community service and awareness activities.',
    },
    {
      title: 'Placement Assistance',
      desc: 'Career counselling, placement assistance and self-employment guidance.',
    },
  ];

  return (
    <div>
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Institutional Distinctiveness</h1>
          <p className="text-gray-200">Verified institutional highlights</p>
        </div>
      </section>

      <div className="container-custom py-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {points.map((p, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow border-t-4 border-accent">
            <h3 className="font-bold text-primary mb-2">{p.title}</h3>
            <p className="text-sm text-gray-700">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}