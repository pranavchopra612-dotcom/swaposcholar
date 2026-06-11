import { Link } from 'react-router-dom';
import { HiHeart, HiShoppingCart, HiTrash, HiCheck } from 'react-icons/hi';
import { useApp } from '../context/AppContext';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart, isInCart } = useApp();

  if (wishlist.length === 0) {
    return (
    <main className="py-24 md:py-32 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-24 text-center py-20">
          <HiHeart className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-6" />
          <h1 className="text-3xl font-display font-bold mb-3">Your Wishlist is Empty</h1>
          <p className="text-gray-500 mb-6">Save books you love and grab them before they sell out!</p>
          <Link to="/shop" className="btn-primary text-lg px-8 py-4">
            Discover Books
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-24 md:pb-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold gradient-text">Your Wishlist</h1>
          <p className="text-gray-500 mt-1">{wishlist.length} saved books</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-12">
          {wishlist.map(book => (
            <div key={book.id} className="card group overflow-hidden animate-fade-in">
              <Link to={`/book/${book.id}`} className="block relative overflow-hidden aspect-[4/5]">
                <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute top-3 left-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    book.condition === 'Excellent' ? 'bg-green-100 text-green-800' :
                    book.condition === 'Good' ? 'bg-blue-100 text-blue-800' :
                    book.condition === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>{book.condition}</span>
                </div>
              </Link>

              <div className="p-8">
                <Link to={`/book/${book.id}`} className="font-semibold text-sm line-clamp-2 hover:text-primary-600 transition-colors mb-2 block">
                  {book.title}
                </Link>
                <p className="text-xs text-gray-500 mb-3">{book.author}</p>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold">₹{book.price}</span>
                  <span className="text-sm text-gray-400 line-through">₹{book.mrp}</span>
                </div>

                <div className="flex gap-2">
                  {isInCart(book.id) ? (
                    <Link to="/cart" className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-all">
                      <HiCheck className="w-4 h-4" /> In Cart
                    </Link>
                  ) : (
                    <button onClick={() => addToCart(book)} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-all active:scale-95">
                      <HiShoppingCart className="w-4 h-4" /> Add
                    </button>
                  )}
                  <button onClick={() => toggleWishlist(book)} className="p-2.5 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 transition-all">
                    <HiTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
