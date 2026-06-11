import { useParams, Link } from 'react-router-dom';
import { HiHeart, HiShoppingCart, HiCheck, HiStar, HiUser, HiShieldCheck, HiClock, HiBookOpen } from 'react-icons/hi';
import { useApp } from '../context/AppContext';
import { books } from '../data/books';
import BookCard from '../components/BookCard';

const conditionColors = {
  Excellent: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400 border-green-300',
  Good: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400 border-blue-300',
  Fair: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400 border-yellow-300',
  Used: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 border-gray-300',
};

export default function BookDetails() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useApp();
  const book = books.find(b => b.id === Number(id));

  if (!book) {
    return (
    <main className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center py-20">
          <span className="text-6xl mb-4 block">😕</span>
          <h1 className="text-3xl font-display font-bold mb-4">Book Not Found</h1>
          <p className="text-gray-500 mb-6">The book you're looking for doesn't exist.</p>
          <Link to="/shop" className="btn-primary">Browse Books</Link>
        </div>
      </main>
    );
  }

  const discount = Math.round(((book.mrp - book.price) / book.mrp) * 100);
  const relatedBooks = books.filter(b => b.id !== book.id && (b.subject === book.subject || b.examType === book.examType)).slice(0, 4);

  return (
    <main className="pt-24 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-primary-500">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary-500">Shop</Link>
          <span>/</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium truncate">{book.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
            </div>
            <button
              onClick={() => toggleWishlist(book)}
              className={`absolute top-4 right-4 p-3 rounded-2xl bg-white dark:bg-gray-800 shadow-lg transition-all ${
                isInWishlist(book.id) ? 'text-red-500 scale-110' : 'text-gray-400 hover:text-red-400'
              }`}
            >
              <HiHeart className={`w-6 h-6 ${isInWishlist(book.id) ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                {book.examType}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                Class {book.class}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                {book.subject}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">{book.title}</h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-4">by {book.author}</p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <HiStar className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="font-semibold">{book.sellerRating}</span>
                <span className="text-gray-400 text-sm">({book.wishlistCount} ratings)</span>
              </div>
              <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border-2 ${conditionColors[book.condition]}`}>
                {book.condition}
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">₹{book.price}</span>
              <span className="text-xl text-gray-400 line-through">₹{book.mrp}</span>
              <span className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 text-sm font-semibold">
                Save ₹{book.mrp - book.price} ({discount}% off)
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">inclusive of all taxes</p>

            <div className="flex items-center gap-2 mb-6">
              <span className={`w-3 h-3 rounded-full ${book.stock > 0 ? 'bg-green-500' : 'bg-red-500'} animate-pulse-soft`} />
              <span className="text-sm font-medium">
                {book.stock > 0 ? `${book.stock} copies in stock` : 'Out of stock'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              {isInCart(book.id) ? (
                <Link to="/cart" className="flex-1 flex items-center justify-center gap-2 btn-primary text-lg py-4 bg-green-500 hover:bg-green-600">
                  <HiCheck className="w-5 h-5" /> Go to Cart
                </Link>
              ) : (
                <button onClick={() => addToCart(book)} disabled={book.stock === 0} className="flex-1 btn-primary text-lg py-4">
                  <HiShoppingCart className="w-5 h-5 inline mr-2" /> Add to Cart
                </button>
              )}
              <button onClick={() => toggleWishlist(book)} className={`btn-secondary text-lg py-4 ${isInWishlist(book.id) ? 'text-red-500 border-red-500' : ''}`}>
                <HiHeart className={`w-5 h-5 inline mr-2 ${isInWishlist(book.id) ? 'fill-current' : ''}`} /> Wishlist
              </button>
            </div>

            <div className="card p-8 space-y-6">
              <h3 className="font-semibold text-lg">Seller Information</h3>
              <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white font-bold text-lg">
                  {book.sellerName.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{book.sellerName}</p>
                  <p className="text-sm text-gray-500">{book.sellerCollege}</p>
                </div>
                <div className="ml-auto flex items-center gap-1">
                  <HiStar className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-semibold text-sm">{book.sellerRating}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <HiShieldCheck className="w-5 h-5 text-green-500" />
                  Verified seller
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <HiClock className="w-5 h-5 text-primary-500" />
                  Listed on {new Date(book.listedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="card p-8">
              <h2 className="text-xl font-display font-bold mb-6">About the Book</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{book.description}</p>
            </div>

            {book.seniorNotes && (
              <div className="card p-8 mt-8 border-l-4 border-primary-500">
                <div className="flex items-center gap-2 mb-3">
                  <HiBookOpen className="w-5 h-5 text-primary-500" />
                  <h2 className="text-xl font-display font-bold">Senior's Notes</h2>
                </div>
                <p className="text-gray-600 dark:text-gray-300 italic leading-relaxed">"{book.seniorNotes}"</p>
                <p className="text-sm text-gray-500 mt-3">— {book.sellerName}</p>
              </div>
            )}
          </div>

          <div className="card p-8">
            <h2 className="text-xl font-display font-bold mb-6">Book Details</h2>
            <dl className="space-y-3">
              {[
                ['Title', book.title],
                ['Author', book.author],
                ['Subject', book.subject],
                ['Exam Type', book.examType],
                ['Class', `Class ${book.class}`],
                ['Condition', book.condition],
                ['MRP', `₹${book.mrp}`],
                ['Price', `₹${book.price}`],
                ['Savings', `₹${book.mrp - book.price} (${discount}% off)`],
                ['Stock', `${book.stock} copies`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-sm py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {relatedBooks.length > 0 && (
          <section>
            <h2 className="text-2xl font-display font-bold gradient-text mb-6">Related Books</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12">
              {relatedBooks.map(b => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
