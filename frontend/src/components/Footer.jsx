import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import logoImg from '../image/mtsm.png';

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src={logoImg}
                alt="Master Tara Singh Memorial College Logo"
                className="h-14 w-14 object-contain bg-white rounded-full p-1"
              />
              <h3 className="text-base font-bold text-accent leading-tight">
                Master Tara Singh<br />Memorial College for Women
              </h3>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-5">
              Affiliated to Panjab University, Chandigarh. Committed to quality
              education and holistic development of students in Punjab.
            </p>
            <div className="flex gap-4 text-xl">
              <a
                href="https://www.facebook.com/MASTERTARASINGHCOLLEGEFORWOMEN/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-accent transition"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.instagram.com/mastertarasinghmemorialcollege/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-accent transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/919988233666"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="hover:text-accent transition"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/admissions" className="hover:text-accent transition">Admissions</Link></li>
              <li><Link to="/courses" className="hover:text-accent transition">Courses</Link></li>
              <li><Link to="/scholarships" className="hover:text-accent transition">Scholarships</Link></li>
              <li><Link to="/disclosure" className="hover:text-accent transition">Mandatory Disclosure</Link></li>
              <li><Link to="/downloads" className="hover:text-accent transition">Downloads</Link></li>
              <li><Link to="/faq" className="hover:text-accent transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Punjab / University Portals */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Punjab &amp; University Portals</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <a href="https://admission.punjab.gov.in" target="_blank" rel="noreferrer" className="hover:text-accent transition">
                  Punjab Admission Portal
                </a>
              </li>
              <li>
                <a href="https://scholarships.punjab.gov.in" target="_blank" rel="noreferrer" className="hover:text-accent transition">
                  Dr. Ambedkar Scholarship
                </a>
              </li>
              <li>
                <a href="https://results.puexam.in/" target="_blank" rel="noreferrer" className="hover:text-accent transition">
                  PU Examinations
                </a>
              </li>
              <li>
                <a href="https://puchd.ac.in" target="_blank" rel="noreferrer" className="hover:text-accent transition">
                  Panjab University, Chandigarh
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex gap-3">
                <FaMapMarkerAlt className="mt-1 text-accent flex-shrink-0" />
                <span>Old Sabzi Mandi, Ludhiana, Punjab - 141008</span>
              </li>
              <li className="flex gap-3">
                <FaPhone className="mt-1 text-accent flex-shrink-0" />
                <a href="tel:+919988233666" className="hover:text-accent transition">+91 99882 33666</a>
              </li>
              <li className="flex gap-3">
                <FaEnvelope className="mt-1 text-accent flex-shrink-0" />
                <a href="mailto:mtsmcldh@gmail.com" className="hover:text-accent transition">mtsmcldh@gmail.com</a>
              </li>
              <li className="flex gap-3">
                <FaWhatsapp className="mt-1 text-accent flex-shrink-0" />
                <a href="https://wa.me/919988233666" target="_blank" rel="noreferrer" className="hover:text-accent transition">
                  WhatsApp: +91 99882 33666
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-blue-800 py-6">
        <div className="container-custom flex flex-col md:flex-row justify-between items-center text-sm text-gray-300 gap-3">
          <p className="text-center md:text-left">
            © 2026 Master Tara Singh Memorial College for Women, Ludhiana. All rights reserved.
            <span className="mx-2 hidden md:inline">|</span>
            <br className="md:hidden" />
            Designed &amp; Developed by{' '}
            <a
              href="https://astirmind.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-white font-semibold underline underline-offset-2 transition"
            >
              Astirmind Software Solutions
            </a>
          </p>

          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-accent transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition">Terms</Link>
            <Link to="/facilities" className="hover:text-accent transition">Campus Life</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}