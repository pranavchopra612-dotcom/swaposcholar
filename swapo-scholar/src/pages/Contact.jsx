import { useState } from 'react';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { faqs, contactInfo } from '../data/faq';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { showToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      showToast('Message sent! We will get back to you soon.', 'success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <main className="pt-24 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center mb-12">
          <span className="text-5xl mb-4 block">💬</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold gradient-text">Get in Touch</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="card p-6 md:p-8">
            <h2 className="text-2xl font-display font-bold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-semibold mb-2">Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={`input-field ${errors.name ? 'border-red-500' : ''}`} />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-2">Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className={`input-field ${errors.email ? 'border-red-500' : ''}`} />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-2">Subject *</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="What is this about?" className={`input-field ${errors.subject ? 'border-red-500' : ''}`} />
                {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-2">Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us more..." className={`input-field resize-none ${errors.message ? 'border-red-500' : ''}`} />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full btn-primary text-lg py-4">
                Send Message ✉️
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-2xl font-display font-bold mb-6">Contact Info</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0">
                    <HiMail className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-sm text-gray-500">{contactInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-100 dark:bg-secondary-900/30 flex items-center justify-center shrink-0">
                    <HiPhone className="w-6 h-6 text-secondary-500" />
                  </div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-sm text-gray-500">{contactInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
                    <HiLocationMarker className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-sm text-gray-500">{contactInfo.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold mb-3">Follow Us</h3>
              <div className="flex gap-3">
                {['📸 Instagram', '🐦 Twitter', '▶️ YouTube'].map(social => (
                  <span key={social} className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-sm font-medium cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-2xl md:text-3xl font-display font-bold gradient-text text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map(faq => (
              <div key={faq.id} className="card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-semibold">{faq.question}</span>
                  <span className={`text-xl transition-transform ${openFaq === faq.id ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === faq.id && (
                  <div className="px-5 pb-5 animate-slide-down">
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
