import { FaBullseye, FaEye } from 'react-icons/fa';

export default function About() {
  return (
    <div>
      {/* Banner */}
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">About Us</h1>
          <p className="text-gray-200">Know more about our institution</p>
        </div>
      </section>

      <div className="container-custom py-12 space-y-12">
        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow">
            <FaEye className="text-4xl text-accent mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-3">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              To emerge as an excellent educational institution committed to
              women&rsquo;s empowerment through quality education and value-based
              nurturing, enabling students to become enlightened and active
              participants in shaping the future of the world.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow">
            <FaBullseye className="text-4xl text-accent mb-4" />
            <h2 className="text-2xl font-bold text-primary mb-3">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              To help every student become economically independent through
              holistic education, academic excellence and professional skills;
              to build self-esteem, confidence and an enlightened personality;
              to cultivate inclusivity across economic and social backgrounds;
              and to develop national spirit, pride and human values.
            </p>
          </div>
        </div>

        {/* History */}
        <div className="bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-4">Our History</h2>
          <p className="text-gray-700 leading-relaxed">
            Established in 1968, Master Tara Singh Memorial College for Women,
            Ludhiana, has grown into a multi-faculty postgraduate institution
            offering a wide range of undergraduate and postgraduate programmes.
            The college has made significant progress in academics, cultural
            activities and sports, establishing a strong presence among
            women&rsquo;s colleges in Ludhiana.
          </p>
        </div>

        {/* Leadership */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 text-center">
            Leadership
          </h2>

          {/* Committee Members */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { name: 'S. Swarn Singh', role: 'President' },
              { name: 'S. Gurbachan Singh Pahwa', role: 'General Secretary' },
              { name: 'S. Jagjit Singh', role: 'Acting President' },
              { name: 'Jathedar Hira Singh Gabria', role: 'Member' },
              { name: 'Baba Ajit Singh', role: 'Member' },
              { name: 'S. Amrik Singh Sachar', role: 'Member' },
            ].map((p, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow text-center">
                <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                  {p.name.split(' ').pop()[0]}
                </div>
                <h3 className="font-bold text-primary">{p.name}</h3>
                <p className="text-accent text-sm">{p.role}</p>
              </div>
            ))}
          </div>

          {/* Principal — listed separately from the six committee members */}
          <div className="bg-white p-6 rounded-lg shadow text-center max-w-sm mx-auto">
            <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
              K
            </div>
            <h3 className="font-bold text-primary">Dr. (Mrs.) Kirandeep Kaur</h3>
            <p className="text-accent text-sm">Principal</p>
          </div>
        </div>

        {/* Accreditation */}
        <div className="bg-blue-50 border-l-4 border-primary p-6 rounded">
          <h2 className="text-xl font-bold text-primary mb-3">
            Accreditations &amp; Affiliations
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Affiliated to Panjab University, Chandigarh</li>
            <li>✅ Recognized by UGC under Section 2(f) &amp; 12(B)</li>
            <li>✅ NCTE Approved (for B.Ed program)</li>
            <li>✅ NAAC Accredited</li>
          </ul>
        </div>
      </div>
    </div>
  );
}