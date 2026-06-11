import { Link } from 'react-router-dom';
import { HiHeart, HiShoppingCart, HiStar, HiCheck } from 'react-icons/hi';
import { useApp } from '../context/AppContext';

const conditionColors = {
  Excellent: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400',
  Good: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400',
  Fair: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400',
  Used: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};

export default function BookCard({ book }) {
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useApp();
  const discount = Math.round(((book.mrp - book.price) / book.mrp) * 100);

  return (
    <div className="card group overflow-hidden animate-fade-in">
      <Link to={`/book/${book.id}`} className="block relative overflow-hidden aspect-[4/5]">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${conditionColors[book.condition]}`}>
            {book.condition}
          </span>
          {discount > 15 && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500 text-white">
              -{discount}%
            </span>
          )}
        </div>
        {book.stock <= 3 && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500 text-white">
              Only {book.stock} left
            </span>
          </div>
        )}
      </Link>

      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span className="text-xs font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-2 py-0.5 rounded-full">
            {book.examType}
          </span>
          <button
            onClick={() => toggleWishlist(book)}
            className={`p-1.5 rounded-full transition-all duration-300 ${
              isInWishlist(book.id)
                ? 'text-red-500 bg-red-50 dark:bg-red-900/30 scale-110'
                : 'text-gray-400 hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
            }`}
          >
            <HiHeart className={`w-4 h-4 ${isInWishlist(book.id) ? 'fill-current' : ''}`} />
          </button>
        </div>

        <Link to={`/book/${book.id}`}>
          <h3 className="font-semibold text-sm leading-tight mb-1 hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-2">
            {book.title}
          </h3>
        </Link>

        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{book.author}</p>

        <div className="flex items-center gap-1 mb-2">
          <HiStar className="w-3.5 h-3.5 text-yellow-400 fill-current" />
          <span className="text-xs font-medium">{book.sellerRating}</span>
          <span className="text-xs text-gray-400">({book.wishlistCount} saved)</span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900 dark:text-white">₹{book.price}</span>
          <span className="text-sm text-gray-400 line-through">₹{book.mrp}</span>
          <span className="text-xs font-semibold text-green-600 dark:text-green-400">Save ₹{book.mrp - book.price}</span>
        </div>

        <div className="flex gap-2">
          {isInCart(book.id) ? (
            <Link to="/cart" className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-all">
              <HiCheck className="w-4 h-4" /> In Cart
            </Link>
          ) : (
            <button
              onClick={() => addToCart(book)}
              disabled={book.stock === 0}
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-all active:scale-95 disabled:opacity-50"
            >
              <HiShoppingCart className="w-4 h-4" /> Add to Cart
            </button>
          )}
          <Link
            to={`/book/${book.id}`}
            className="px-4 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-600 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
