import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center gradient-bg-soft overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-soft" />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Trusted by 10,000+ students</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 animate-slide-up">
              Don't Let Great Books{' '}
              <span className="gradient-text">Gather Dust.</span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Sell your old books. Help a junior. <span className="font-semibold text-primary-600 dark:text-primary-400">Save money.</span> Learn together.
            </p>

            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto lg:mx-0 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔍</span>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for books..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-gray-800 shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-lg border-2 border-transparent focus:border-primary-500 transition-all"
                />
              </div>
              <button type="submit" className="btn-primary text-lg px-8 py-4 whitespace-nowrap">
                Find Books
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/shop" className="btn-primary text-lg px-8 py-4">
                Browse Books
              </Link>
              <Link to="/sell" className="btn-secondary text-lg px-8 py-4">
                Sell Your Books
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 border-2 border-white dark:border-gray-900" />
                ))}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                <span className="font-bold text-gray-800 dark:text-white">10K+</span> students already trading
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center relative animate-float">
            <div className="relative w-[400px] h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-3xl" />
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">📚</div>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 max-w-xs mx-auto">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold">₹</div>
                      <div>
                        <p className="text-sm font-semibold">Average Savings</p>
                        <p className="text-2xl font-bold gradient-text">₹350</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span>✅</span> Fair prices for sellers
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span>✅</span> Discounted for buyers
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span>✅</span> No middleman
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
