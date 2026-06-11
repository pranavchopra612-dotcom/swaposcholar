import { useState } from 'react';
import { Link } from 'react-router-dom';
import { seniorStories, studyResources } from '../data/seniorStories';
import { books } from '../data/books';
import BookCard from '../components/BookCard';

const categories = [
  { id: 'all', label: 'All Stories' },
  { id: 'jee', label: 'JEE' },
  { id: 'neet', label: 'NEET' },
  { id: 'cbse-12', label: 'Class 12' },
  { id: 'cbse-10', label: 'Class 10' },
];

export default function SeniorGuidance() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedStory, setExpandedStory] = useState(null);

  const filtered = activeCategory === 'all'
    ? seniorStories
    : seniorStories.filter(s => s.category === activeCategory);

  return (
    <main className="pt-24 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center mb-16">
          <span className="text-5xl mb-4 block">🎓</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold gradient-text">Senior Guidance</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
            "Learn from those who already walked the path."
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-6 mb-16">
          {filtered.map((story) => (
            <div key={story.id} className="card overflow-hidden">
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <img src={story.avatar} alt={story.name} className="w-16 h-16 rounded-2xl object-cover" loading="lazy" />
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-bold">{story.name}</h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium text-sm">{story.title}</p>
                  </div>
                  <button
                    onClick={() => setExpandedStory(expandedStory === story.id ? null : story.id)}
                    className="btn-secondary text-sm px-4 py-2 whitespace-nowrap"
                  >
                    {expandedStory === story.id ? 'Show Less' : 'Read More'}
                  </button>
                </div>

                <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-700 dark:to-gray-700 rounded-2xl p-4 md:p-6 mb-4">
                  <p className="text-lg font-display font-semibold italic gradient-text">"{story.quote}"</p>
                </div>

                {expandedStory === story.id && (
                  <div className="animate-slide-up space-y-6">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{story.story}</p>

                    <div>
                      <h4 className="font-semibold mb-3">📌 Key Tips</h4>
                      <ul className="space-y-2">
                        {story.tips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                            <span className="text-primary-500 mt-0.5">✦</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {story.bookRecommendations && (
                      <div>
                        <h4 className="font-semibold mb-3">📚 Recommended Books</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                          {story.bookRecommendations.map(id => {
                            const book = books.find(b => b.id === id);
                            return book ? <BookCard key={book.id} book={book} /> : null;
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="gradient-bg-soft rounded-3xl p-8 md:p-12 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold gradient-text mb-2">📚 Study Resources</h2>
            <p className="text-gray-600 dark:text-gray-400">Free resources shared by seniors</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studyResources.map(resource => (
              <div key={resource.id} className="card p-5 flex items-center gap-4 hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white font-bold text-sm">
                  PDF
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm truncate">{resource.title}</h4>
                  <p className="text-xs text-gray-500">{resource.category} • {resource.downloads.toLocaleString()} downloads</p>
                </div>
                <button className="btn-primary text-xs px-4 py-2 whitespace-nowrap">Download</button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <span className="text-4xl mb-4 block">💪</span>
          <h2 className="text-3xl font-display font-bold gradient-text mb-4">You've Got This! 🌟</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            Every senior was once a junior. Every topper started from zero. Believe in yourself, stay consistent, and don't forget to help the next generation when you succeed.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/shop" className="btn-primary">Find Your Books</Link>
            <Link to="/sell" className="btn-secondary">Sell Your Books</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
