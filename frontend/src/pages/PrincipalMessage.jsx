import { FaQuoteLeft, FaGraduationCap, FaEnvelope, FaPhone } from 'react-icons/fa';
import principalImg from '../image/primsg.png';

export default function PrincipalMessage() {
  return (
    <div>
      {/* Banner */}
      <section className="bg-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-2">Principal's Message</h1>
          <p className="text-gray-200">A word from our Principal</p>
        </div>
      </section>

      <div className="container-custom py-12 max-w-5xl">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-3 gap-0">
            {/* Left: Principal photo + info */}
            <div className="bg-gradient-to-br from-primary to-blue-900 text-white p-8 flex flex-col items-center justify-start">
              {/* Photo */}
              <div className="w-40 h-40 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center mb-4 overflow-hidden">
                <img
                  src={principalImg}
                  alt="Dr. (Mrs.) Kirandeep Kaur — Principal"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to icon if the image fails to load
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center">
                  <FaGraduationCap className="text-7xl text-white/80" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-center">
                Dr. (Mrs.) Kirandeep Kaur
              </h3>
              <p className="text-accent text-sm font-semibold mt-1">Principal</p>
              {/* <p className="text-xs text-gray-200 mt-1 text-center">
                M.Ed, Ph.D. (Education)
              </p> */}

              <div className="mt-6 space-y-2 text-xs w-full">
                <p className="flex items-center gap-2">
                  <FaEnvelope className="text-accent" />
                  <span className="truncate">mtsmcldh@gmail.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <FaPhone className="text-accent" />
                  <span>0161-2740380</span>
                </p>
              </div>
            </div>

            {/* Right: Message */}
            <div className="md:col-span-2 p-8 md:p-10">
              <FaQuoteLeft className="text-4xl text-accent mb-4" />

              <h2 className="text-2xl font-bold text-primary mb-6">
                Welcome to Master Tara Singh Memorial College for Women
              </h2>

              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Education is at the heart of every society. It enables us to
                  learn, develop our abilities, build character and become
                  self-sufficient. Master Tara Singh Memorial College for Women
                  has been imparting quality education, enriched with hands-on
                  experience, in the streams of Arts, Commerce and Information
                  Technology.
                </p>

                <p>
                  Youth is a time of discovery and dreams. Our college provides a
                  space for students to express their creativity and pursue a
                  variety of traditional, innovative and add-on courses. The
                  efforts of our management committee and teaching staff have
                  created a conducive learning environment, and we remain
                  committed to excellence in girls&rsquo; education.
                </p>

                <p>
                  On behalf of the entire MTSM fraternity, I welcome you to this
                  institution of learning. I encourage you to be disciplined,
                  work hard towards your goals and contribute positively to the
                  academic atmosphere. Together, let us continue to provide a
                  platform for holistic education and help young learners make
                  meaningful contributions to nation building.
                </p>

                <p className="font-semibold text-primary pt-2">
                  With best wishes,
                </p>
                <p className="font-bold text-primary">
                  Dr. (Mrs.) Kirandeep Kaur<br />
                  <span className="text-sm font-normal text-gray-600">
                    Principal, Master Tara Singh Memorial College for Women, Ludhiana
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights / quick facts */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <div className="bg-blue-50 border-l-4 border-primary p-5 rounded">
            <h4 className="font-bold text-primary mb-1">Our Vision</h4>
            <p className="text-sm text-gray-700">
              Empowering women through excellence in education and character building.
            </p>
          </div>
          <div className="bg-yellow-50 border-l-4 border-accent p-5 rounded">
            <h4 className="font-bold text-primary mb-1">Our Mission</h4>
            <p className="text-sm text-gray-700">
              Affordable quality education, research, and moral values for all.
            </p>
          </div>
          <div className="bg-green-50 border-l-4 border-green-600 p-5 rounded">
            <h4 className="font-bold text-primary mb-1">Our Promise</h4>
            <p className="text-sm text-gray-700">
              A safe, inclusive, and inspiring campus for every student.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}