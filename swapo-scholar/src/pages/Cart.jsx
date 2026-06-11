import { Link } from 'react-router-dom';
import { HiTrash, HiMinus, HiPlus, HiShoppingCart, HiArrowLeft } from 'react-icons/hi';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount, clearCart } = useApp();

  const deliveryFee = cartTotal > 0 ? (cartTotal >= 500 ? 0 : 49) : 0;
  const finalTotal = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
    <main className="py-24 md:py-32 min-h-screen">
        <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-24 text-center py-20">
          <HiShoppingCart className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-6" />
          <h1 className="text-3xl font-display font-bold mb-3">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-6">Looks like you haven't added any books yet.</p>
          <Link to="/shop" className="btn-primary text-lg px-8 py-4">
            Browse Books
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-24 md:pb-32 min-h-screen">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold gradient-text">Your Cart</h1>
            <p className="text-gray-500 mt-1">{cartCount} items in your cart</p>
          </div>
          <button onClick={clearCart} className="btn-secondary text-sm px-4 py-2.5 text-red-500 border-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
            <HiTrash className="w-4 h-4 inline mr-1" /> Clear All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="card p-8 flex gap-6 animate-fade-in">
                <Link to={`/book/${item.id}`} className="w-20 h-24 md:w-24 md:h-32 rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/book/${item.id}`} className="font-semibold text-sm md:text-base hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-1">
                        {item.title}
                      </Link>
                      <p className="text-xs text-gray-500 mt-0.5">{item.author}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-all">
                      <HiTrash className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-end justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1} className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-all disabled:opacity-50">
                        <HiMinus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} disabled={item.quantity >= item.stock} className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 transition-all disabled:opacity-50">
                        <HiPlus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">₹{item.price * item.quantity}</p>
                      {item.quantity > 1 && <p className="text-xs text-gray-400">₹{item.price}/each</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="card p-8 sticky top-24">
              <h2 className="font-display font-bold text-xl mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Delivery</span>
                  <span className="font-medium">{deliveryFee === 0 ? <span className="text-green-600">FREE</span> : `₹${deliveryFee}`}</span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-gray-400">Add items worth ₹{500 - cartTotal} more for free delivery</p>
                )}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <div className="flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-xl gradient-text">₹{finalTotal}</span>
                  </div>
                </div>
              </div>
              <button className="w-full btn-primary text-lg py-4 mb-3">
                Proceed to Checkout
              </button>
              <Link to="/shop" className="block text-center text-sm text-primary-600 dark:text-primary-400 hover:underline">
                <HiArrowLeft className="w-4 h-4 inline mr-1" /> Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
