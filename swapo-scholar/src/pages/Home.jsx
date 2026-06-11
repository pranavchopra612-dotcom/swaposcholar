import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import BookCard from '../components/BookCard';
import CategoryCard from '../components/CategoryCard';
import TestimonialCard from '../components/TestimonialCard';
import Newsletter from '../components/Newsletter';
import { books } from '../data/books';
import { categories } from '../data/categories';
import { testimonials } from '../data/testimonials';

export default function Home() {
  const trendingBooks = books.filter(b => b.trending).slice(0, 4);
  const recentBooks = books.filter(b => b.recentlyAdded).slice(0, 4);
  const mostWishlisted = [...books].sort((a, b) => b.wishlistCount - a.wishlistCount).slice(0, 4);

  return (
    <main>
      <HeroSection />

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle">Find exactly what you need for your exams</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 gradient-bg-soft">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="section-title">🔥 Trending Now</h2>
              <p className="section-subtitle">Most popular books among students</p>
            </div>
            <Link to="/shop?sort=trending" className="btn-secondary text-sm px-5 py-2.5 hidden sm:inline-flex">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12">
            {trendingBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="section-title">🆕 Recently Added</h2>
              <p className="section-subtitle">Fresh listings from seniors</p>
            </div>
            <Link to="/shop?sort=newest" className="btn-secondary text-sm px-5 py-2.5 hidden sm:inline-flex">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12">
            {recentBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 gradient-bg-soft">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="section-title">⭐ Most Wishlisted</h2>
              <p className="section-subtitle">Books everyone wants to grab</p>
            </div>
            <Link to="/shop?sort=wishlist" className="btn-secondary text-sm px-5 py-2.5 hidden sm:inline-flex">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12">
            {mostWishlisted.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="section-title">💬 What Students Say</h2>
            <p className="section-subtitle">Join thousands of happy students</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 gradient-bg-soft">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="card p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-secondary-400/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-primary-400/20 rounded-full blur-3xl" />
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
                  Ready to Start?
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">
                  Whether you want to sell your old books or find great deals on study materials, Swapo Scholar is here for you.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/shop" className="btn-primary text-lg px-8 py-4">
                    🛒 Start Shopping
                  </Link>
                  <Link to="/sell" className="btn-secondary text-lg px-8 py-4">
                    📤 Sell Books
                  </Link>
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <div className="text-center">
                  <div className="text-7xl mb-4">🎓</div>
                  <p className="text-lg font-semibold gradient-text">Learn Together, Grow Together</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
