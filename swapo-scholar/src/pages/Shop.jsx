import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { books, conditions, examTypes, classes, subjects } from '../data/books';

const ITEMS_PER_PAGE = 8;

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    class: searchParams.get('class') || '',
    subject: searchParams.get('subject') || '',
    examType: searchParams.get('exam') || '',
    condition: searchParams.get('condition') || '',
    priceRange: searchParams.get('price') || '',
    sort: searchParams.get('sort') || '',
  });
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val) params.set(key, val);
    });
    setSearchParams(params, { replace: true });
    setPage(1);
  }, [filters, setSearchParams]);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.subject.toLowerCase().includes(q)
      );
    }
    if (filters.class) result = result.filter(b => b.class === filters.class);
    if (filters.subject) result = result.filter(b => b.subject === filters.subject);
    if (filters.examType) result = result.filter(b => b.examType === filters.examType);
    if (filters.condition) result = result.filter(b => b.condition === filters.condition);
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      result = result.filter(b => b.price >= min && (max ? b.price <= max : true));
    }

    switch (filters.sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'newest': result.sort((a, b) => new Date(b.listedDate) - new Date(a.listedDate)); break;
      case 'trending': result.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0)); break;
      case 'wishlist': result.sort((a, b) => b.wishlistCount - a.wishlistCount); break;
      case 'discount': result.sort((a, b) => (b.mrp - b.price) - (a.mrp - a.price)); break;
      default: break;
    }

    return result;
  }, [filters]);

  const totalPages = Math.ceil(filteredBooks.length / ITEMS_PER_PAGE);
  const paginatedBooks = filteredBooks.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ search: '', class: '', subject: '', examType: '', condition: '', priceRange: '', sort: '' });
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== '');

  const priceRanges = [
    { label: 'Under ₹200', value: '0-200' },
    { label: '₹200 - ₹500', value: '200-500' },
    { label: '₹500 - ₹1000', value: '500-1000' },
    { label: 'Above ₹1000', value: '1000-9999' },
  ];

  return (
    <main className="pt-24 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold gradient-text">Shop Books</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {filteredBooks.length} books found
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary text-sm px-4 py-2.5 lg:hidden"
            >
              {showFilters ? 'Hide Filters' : 'Show Filters'} 🔽
            </button>
            <select
              value={filters.sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="input-field text-sm py-2.5 w-40"
            >
              <option value="">Sort: Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="trending">Trending</option>
              <option value="wishlist">Most Wishlisted</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 shrink-0`}>
            <div className="card p-6 space-y-6 sticky top-24">
              <div>
                <h3 className="font-semibold mb-3">Search</h3>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  placeholder="Search books..."
                  className="input-field text-sm"
                />
              </div>

              <div>
                <h3 className="font-semibold mb-3">Exam Type</h3>
                <div className="space-y-2">
                  {examTypes.map(t => (
                    <label key={t} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="exam"
                        checked={filters.examType === t}
                        onChange={() => updateFilter('examType', t === filters.examType ? '' : t)}
                        className="accent-primary-500"
                      />
                      <span className="text-sm">{t}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Class</h3>
                <div className="space-y-2">
                  {classes.map(c => (
                    <label key={c} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="class"
                        checked={filters.class === c}
                        onChange={() => updateFilter('class', c === filters.class ? '' : c)}
                        className="accent-primary-500"
                      />
                      <span className="text-sm">Class {c}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Subject</h3>
                <div className="space-y-2">
                  {subjects.map(s => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="subject"
                        checked={filters.subject === s}
                        onChange={() => updateFilter('subject', s === filters.subject ? '' : s)}
                        className="accent-primary-500"
                      />
                      <span className="text-sm">{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Condition</h3>
                <div className="space-y-2">
                  {conditions.map(c => (
                    <label key={c} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="condition"
                        checked={filters.condition === c}
                        onChange={() => updateFilter('condition', c === filters.condition ? '' : c)}
                        className="accent-primary-500"
                      />
                      <span className="text-sm">{c}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map(r => (
                    <label key={r.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        checked={filters.priceRange === r.value}
                        onChange={() => updateFilter('priceRange', r.value === filters.priceRange ? '' : r.value)}
                        className="accent-primary-500"
                      />
                      <span className="text-sm">{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {hasActiveFilters && (
                <button onClick={clearFilters} className="w-full btn-secondary text-sm py-2.5">
                  Clear All Filters
                </button>
              )}
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {paginatedBooks.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12">
                  {paginatedBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="btn-secondary text-sm px-4 py-2 disabled:opacity-50"
                    >
                      ← Prev
                    </button>
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
                          page === i + 1
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className="btn-secondary text-sm px-4 py-2 disabled:opacity-50"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <span className="text-6xl mb-4 block">🔍</span>
                <h3 className="text-2xl font-display font-bold mb-2">No Books Found</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Try adjusting your filters or search terms</p>
                <button onClick={clearFilters} className="btn-primary">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
