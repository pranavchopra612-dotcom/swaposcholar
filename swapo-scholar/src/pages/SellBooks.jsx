import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { conditions, examTypes, classes, subjects } from '../data/books';

export default function SellBooks() {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    title: '', author: '', mrp: '', price: '', condition: '',
    description: '', class: '', subject: '', examType: '', sellerName: '',
    sellerCollege: '', sellerPhone: '', sellerEmail: '',
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('Image size should be less than 5MB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Book title is required';
    if (!form.author.trim()) errs.author = 'Author name is required';
    if (!form.mrp || Number(form.mrp) <= 0) errs.mrp = 'Valid MRP is required';
    if (!form.price || Number(form.price) <= 0) errs.price = 'Valid price is required';
    if (Number(form.price) >= Number(form.mrp)) errs.price = 'Price must be less than MRP';
    if (!form.condition) errs.condition = 'Select condition';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.class) errs.class = 'Select class';
    if (!form.subject) errs.subject = 'Select subject';
    if (!form.examType) errs.examType = 'Select exam type';
    if (!form.sellerName.trim()) errs.sellerName = 'Your name is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      showToast('Your book listing has been submitted! We will review and publish it soon.', 'success');
      setForm({ title: '', author: '', mrp: '', price: '', condition: '', description: '', class: '', subject: '', examType: '', sellerName: '', sellerCollege: '', sellerPhone: '', sellerEmail: '' });
      setImagePreview(null);
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <main className="pt-24 pb-24 md:pb-32">
      <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center mb-10">
          <span className="text-5xl mb-4 block">📤</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold gradient-text">Sell Your Books</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
            Turn your old books into money and help a junior succeed!
          </p>
        </div>

        {submitted ? (
          <div className="card p-12 text-center animate-bounce-in">
            <span className="text-6xl mb-6 block">🎉</span>
            <h2 className="text-2xl font-display font-bold gradient-text mb-3">Listing Submitted!</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              We'll review your book and publish it shortly. You'll get a notification once it's live.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-primary">
              List Another Book
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-6">
            <div>
              <label className="block font-semibold mb-2">Book Image</label>
              <div className="flex items-center gap-4">
                <label className="w-32 h-40 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center cursor-pointer hover:border-primary-500 transition-colors overflow-hidden">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <span className="text-3xl mb-1">📸</span>
                      <span className="text-xs text-gray-500">Upload Photo</span>
                    </>
                  )}
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
                <p className="text-sm text-gray-500">Upload a clear photo of your book (max 5MB)</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-2">Book Title *</label>
                <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="e.g. HC Verma Physics Vol 1" className={`input-field ${errors.title ? 'border-red-500' : ''}`} />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-2">Author *</label>
                <input type="text" name="author" value={form.author} onChange={handleChange} placeholder="e.g. HC Verma" className={`input-field ${errors.author ? 'border-red-500' : ''}`} />
                {errors.author && <p className="text-red-500 text-sm mt-1">{errors.author}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-2">Original MRP (₹) *</label>
                <input type="number" name="mrp" value={form.mrp} onChange={handleChange} placeholder="e.g. 795" min="1" className={`input-field ${errors.mrp ? 'border-red-500' : ''}`} />
                {errors.mrp && <p className="text-red-500 text-sm mt-1">{errors.mrp}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-2">Your Price (₹) *</label>
                <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="e.g. 499" min="1" className={`input-field ${errors.price ? 'border-red-500' : ''}`} />
                {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold mb-2">Condition *</label>
                <select name="condition" value={form.condition} onChange={handleChange} className={`input-field ${errors.condition ? 'border-red-500' : ''}`}>
                  <option value="">Select condition</option>
                  {conditions.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.condition && <p className="text-red-500 text-sm mt-1">{errors.condition}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-2">Class *</label>
                <select name="class" value={form.class} onChange={handleChange} className={`input-field ${errors.class ? 'border-red-500' : ''}`}>
                  <option value="">Select class</option>
                  {classes.map(c => <option key={c} value={c}>Class {c}</option>)}
                </select>
                {errors.class && <p className="text-red-500 text-sm mt-1">{errors.class}</p>}
              </div>
              <div>
                <label className="block font-semibold mb-2">Subject *</label>
                <select name="subject" value={form.subject} onChange={handleChange} className={`input-field ${errors.subject ? 'border-red-500' : ''}`}>
                  <option value="">Select subject</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject}</p>}
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">Exam Type *</label>
              <div className="flex gap-3">
                {examTypes.map(t => (
                  <label key={t} className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    form.examType === t
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                  }`}>
                    <input type="radio" name="examType" value={t} checked={form.examType === t} onChange={handleChange} className="hidden" />
                    {t}
                  </label>
                ))}
              </div>
              {errors.examType && <p className="text-red-500 text-sm mt-1">{errors.examType}</p>}
            </div>

            <div>
              <label className="block font-semibold mb-2">Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Describe the book condition, any markings, highlights, or notes inside..." className={`input-field resize-none ${errors.description ? 'border-red-500' : ''}`} />
              {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="font-semibold text-lg mb-4">Your Details</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-2">Your Name *</label>
                  <input type="text" name="sellerName" value={form.sellerName} onChange={handleChange} placeholder="Full name" className={`input-field ${errors.sellerName ? 'border-red-500' : ''}`} />
                  {errors.sellerName && <p className="text-red-500 text-sm mt-1">{errors.sellerName}</p>}
                </div>
                <div>
                  <label className="block font-semibold mb-2">College/School</label>
                  <input type="text" name="sellerCollege" value={form.sellerCollege} onChange={handleChange} placeholder="e.g. IIT Delhi" className="input-field" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block font-semibold mb-2">Phone Number</label>
                  <input type="tel" name="sellerPhone" value={form.sellerPhone} onChange={handleChange} placeholder="10-digit number" className="input-field" />
                </div>
                <div>
                  <label className="block font-semibold mb-2">Email</label>
                  <input type="email" name="sellerEmail" value={form.sellerEmail} onChange={handleChange} placeholder="your@email.com" className="input-field" />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full btn-primary text-lg py-4">
              📤 Submit Listing
            </button>

            <p className="text-center text-sm text-gray-500">
              By submitting, you agree to our Terms of Service. Our team will review your listing before publishing.
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
