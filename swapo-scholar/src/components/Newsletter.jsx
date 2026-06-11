import { useState } from 'react';
import { HiMail } from 'react-icons/hi';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <div className="card p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-400/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary-400/20 rounded-full blur-3xl" />
          <HiMail className="w-12 h-12 text-primary-500 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold gradient-text mb-2">Stay in the Loop</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Get notified about new book listings, study tips, and exclusive deals.</p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="input-field flex-1"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              {subscribed ? '✅ Subscribed!' : 'Subscribe'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
