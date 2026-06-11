import { Link } from 'react-router-dom';
import { HiHeart } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">📚</span>
              <span className="font-display text-xl font-bold text-white">Swapo Scholar</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              India's first student-to-student book marketplace. Don't let great books gather dust.
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                ['Shop Books', '/shop'],
                ['Sell Books', '/sell'],
                ['Senior Guidance', '/guidance'],
                ['About Us', '/about'],
                ['Contact', '/contact'],
              ].map(([name, path]) => (
                <Link key={path} to={path} className="block text-sm text-gray-400 hover:text-primary-400 transition-colors">
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-4">For Students</h3>
            <div className="space-y-2">
              {[
                ['JEE Books', '/shop?exam=JEE'],
                ['NEET Books', '/shop?exam=NEET'],
                ['CBSE Books', '/shop?exam=CBSE'],
                ['NCERT Books', '/shop?search=NCERT'],
                ['Study Tips', '/guidance'],
              ].map(([name, path]) => (
                <Link key={path} to={path} className="block text-sm text-gray-400 hover:text-primary-400 transition-colors">
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white mb-4">Connect With Us</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📧 hello@swaposcholar.in</p>
              <p>📱 +91 98765 43210</p>
              <p>📸 @swaposcholar</p>
              <p>🐦 @swaposcholar</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2024 Swapo Scholar. Made with <HiHeart className="inline w-4 h-4 text-red-500" /> for students.
          </p>
          <p className="text-sm text-gray-500">
            🌱 Every book reused = one less tree cut down
          </p>
        </div>
      </div>
    </footer>
  );
}
