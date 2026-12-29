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

  const infrastructureLabs = [
    {
      title: 'Psychology Lab',
      desc: 'The Psychology Lab of this college consists of modern equipment like level of aspiration, judgement of facial expression, zeigarnik effect, to measure intelligence through verbal & tests, Macostra & Crae NEO big five personality inventory Interest inventory, Asthesiometer Maze learning apparatus mirror drawing apparatus, Muller Lyc illusion apparatus, MC Dougal Disc, Retroactive interference TAT Depression Inventory (Back) state trait. Anxiety inventory, self efficiency questionnaire Aggression scale, GSR biofeedback apparatus for the betterment of the students.',
    },
    {
      title: 'Fine Arts Lab',
      desc: 'Fine Arts Lab is fully equipped with the latest equipments viz easels, drawing boards and pedestal lights. Well maintained Fine Arts Lab provides the most favourable environment for the students to develop their hidden talent.',
    },
    {
      title: 'Office Management Lab',
      desc: 'To impart practical knowledge about the latest office procedures, college has two office management labs consisting of latest computers and modern typing machines having seating capacity of 50 students.',
    },
    {
      title: 'Early Childhood Care & Education Lab',
      desc: 'The college has a well-furnished and fully equipped early childhood care & education lab to impart practical knowledge of the subject.',
    },
    {
      title: 'Fashion Designing Labs',
      desc: 'There are 3 Labs viz. Garment Construction Lab, Pattern Making Lab and Dyeing & Printing Lab for the students of fashion designing. The garment construction lab is equipped with the latest automatic and semi automatic sewing machines, treadle machines, fashion makers, button fixing, buttonholing, lock stitch and over lock machines. The pattern making lab consists of three 4x8 and six 6x8 printing tables. The dyeing and printing lab includes block and screen printing material. There are computer systems equipped with the latest versions of designing softwares like Core Draw, Illustrator, Photoshop, CAD/CAM and Fashion Studio.',
    },
    {
      title: 'Home Science Lab',
      desc: 'The college has three well equipped Home Science Labs viz. Cooking Lab, Home Management Lab and Laundry & Textiles Lab. Each lab has working capacity of 30 students at a time. Labs are equipped with modern instruments like microwave oven, cooking range, electrical gadgets, washing machine, sewing and embroidery machines etc.',
    },
  ];

  const campusInfrastructure = [
    {
      title: 'Campus Infrastructure',
      desc: 'The college has four hi-tech Computer Labs equipped with 90 latest computers (core2duo with LCD Monitor) and three broadband internet connections to ensure accessibility for each student. The computer labs are equipped with adequate number of LCD Projectors and other peripherals.',
    },
    {
      title: 'Library & Reading Room',
      desc: 'The Library is the soul of every educational institute and plays a significant role. College has a fully air-conditioned and computerized central library stocked with more than 40,000 latest text and reference books related to all disciplines of management, Arts, Computer, Commerce, Literature and many more. Library has an excellent collection of various National Level journals and magazines relating to different disciplines. There is a book bank facility available for needy students.',
    },
    {
      title: 'Seminar Hall',
      desc: 'A spacious and air conditioned seminar hall accommodating 300 students with audio-visual aids and LCD projector facilities is available for the conduct of regular orientation programmes like extension lectures, guest lectures, workshops and personality development programmes.',
    },
    {
      title: 'Smart Class Room',
      desc: 'Keeping with changing education scenario the college has established smart classes which is a major step towards meeting the modern infrastructure requirements. The smart classes induce motivation and enthusiasm to learn amongst students quickly. Owning to their hi-tech quality and interesting mode of dispensing information these classes leads to enhancement of memory skills.',
    },
    {
      title: 'Medical Inspection Room',
      desc: 'To cater the routine health checkups and minor health related problems a medical inspection room is operational in the college campus.',
    },
    {
      title: 'Cafeteria',
      desc: 'College has spacious and hygienic cafeteria in the campus for the students to refresh themselves. This cafeteria offers well balanced and quality food at reasonable price.',
    },
  ];

  const skillAndCoCurricular = [
    {
      title: 'Skill Enhancement Programmes',
      desc: 'Skill Enhancement Programmes provide an opportunity to the students to develop and strengthen the necessary skills to advance and excel in a chosen area. Through skill training the students can improve their overall performance in the specified area which results in improving the overall quality of life. Skill Enhancement Programme of college provide training in the best practices from the field of education, IT, Fashion Designing, Office Management & Secretarial Practice.',
    },
    {
      title: 'National Cadet Corps (NCC)',
      desc: 'To bring the spirit of Discipline and National Integration in the students, the college is running two NCC units under the supervision of Punjab Girls Bn NCC, Ludhiana. The NCC cadets regularly participate in social, cultural and other related activities and various camps organised by Defence Ministry. Our cadets actively participate in Independence Day and Republic Day parades. The practical training given to the cadets during camps, provides the requisite exposure which helps them to compete with added advantage in all walks of life. Cadets attend 40 parades of 2hrs each during the academic session. College has organised awareness campaigns like drug awareness, Aids Prevention, Traffic Rules etc.',
    },
    {
      title: 'National Service Scheme (NSS)',
      desc: 'The National service scheme which aims at inculcating the spirit of social service, dignity of labour, community development, national integration and fellow-feelings among the students, has been functional in this college since 1973. Our students take part in N.S.S. activities very enthusiastically. Our college also organises National Integration Camps sponsored by Ministry of Youth Affairs and Sports, in which students from all over the Indian States participate. The N.S.S. Unit organises various awareness rallies against social evils and various training programmes like Civil Defence, First Aid, Traffic Rules in college campus.',
    },
    {
      title: 'Activity Based Learning',
      desc: "To widen the horizon of the learners 'Activity based learning' sessions like case study, panel discussion, seminars & extension lectures, group discussion and role plays form a part of the pedagogy. This acts as a platform to develop professional skills among students. These sessions help to bring radical changes in the students' perception, attitude and ability to comprehend complex concepts.",
    },
    {
      title: 'Youth Club',
      desc: 'Our college Youth-club remains active throughout the session. With a view to break the monotony of the classroom teaching, the club organizes hiking and trekking expeditions besides holding debates and declamation contests. To imbibe love for the rich cultural heritage of Punjab, this club celebrates festivals pertaining to Punjabi culture like Teej, Diwali, Lohri and Basant.',
    },
    {
      title: 'Sports And Games',
      desc: 'The sports and games facilities available in the college campus enable students to attain physical growth and sportsman spirit. For the overall development of the students, Special stress is laid on sports. The college has a provision for athletics and other games like Basket-Ball, Badminton, Weight-Lifting, Table-Tennis, Judo, Kho-Kho, Pistol and Rifle Shooting. Since physical exercise is essential for the maintenance of general fitness of the mind and the body, yoga classes are also held in the institution. Our players have brought laurels to the college by winning Gold & Silver medals at District, Zonal, State and National levels. These activities not only develop team spirit among the students but also teach them to celebrate victories and accept defeats.',
    },
    {
      title: 'Co-curricular Activities',
      desc: 'Various Literary and Debating societies are functional in the college to explore the hidden potential of the students. These societies, under the expert supervision of senior staff members encourage students to take part in debates, declamations, quiz-contests, Shudh Gurbani recitation, performing arts etc. Many clubs like commerce club, Home Science Club, Health Club, Drama Club, Art & Craft Club, Sports Council remain operative throughout the session. There are Saturday workshops for MBACIT students. These clubs/workshops contribute tremendously towards the harmonious development of the students.',
    },
    {
      title: 'Central Students Association',
      desc: 'Central Students Association consists of meritorious students and class representatives of all the classes. The student representatives help in maintaining discipline in the college and actively participate and contribute to the best of their abilities in making every function a great success. They help in creating a congenial atmosphere in the college. Moreover, they encourage their fellow students to take part in co-curricular activities.',
    },
    {
      title: 'Career Guidance & Coaching Cell',
      desc: 'We are living in dynamic world and every day students face new challenges. This cell headed by experienced faculty members provides proper guidance and counseling to the students in exploring professional options. The cell establishes close contact with industry and service organization to line out abundant career options for students and also provides coaching to the students for various competitive exams.',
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
        {/* Overview */}
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-primary">
          <p className="text-gray-700 leading-relaxed">
            Infrastructure is the hallmark of a college. A profound infrastructure represents sound philosophy and healthy outlook of the authorities who seek to impart education in the premise. The infrastructure of the college includes sixty two well furnished, spacious and airy classrooms including air conditioned rooms for MBACIT and computer science students. Various updated departmental labs of Home Science, Dress Designing & Office Management. Fully air conditioned computer labs consisting of 90 Core 2 duo computers with internet facility. Air conditioned seminar hall, well maintained staff rooms, centralized announcement system, Medical inspection Room, Gym, Photostat Facility, Recreation Room, Reading Room, Divinity Room also constitute part of healthy Infrastructure.
          </p>
        </div>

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

        {/* Labs Section */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">Departmental Labs</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {infrastructureLabs.map((lab, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-bold text-primary mb-2">{lab.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{lab.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Campus Infrastructure */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">Campus Infrastructure</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {campusInfrastructure.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Enhancement & Co-curricular */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">Skill Enhancement & Co-Curricular</h2>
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