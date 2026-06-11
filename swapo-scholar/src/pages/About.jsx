import { Link } from 'react-router-dom';
import { HiHeart, HiBookOpen, HiCash, HiGlobe } from 'react-icons/hi';

const stats = [
  { label: 'Students Helped', value: '10,000+', icon: HiHeart, color: 'text-red-500' },
  { label: 'Books Traded', value: '25,000+', icon: HiBookOpen, color: 'text-blue-500' },
  { label: 'Money Saved by Students', value: '₹85L+', icon: HiCash, color: 'text-green-500' },
  { label: 'Trees Saved', value: '500+', icon: HiGlobe, color: 'text-emerald-500' },
];

const benefits = [
  {
    icon: '💰',
    title: 'Fair Prices for Seniors',
    desc: 'Get better prices than traditional bookstores. Seniors set their own fair prices and negotiate directly with buyers.',
  },
  {
    icon: '📚',
    title: 'Affordable Books for Juniors',
    desc: 'Buy quality books at 40-60% below MRP. Save thousands on your educational expenses.',
  },
  {
    icon: '🎯',
    title: 'Valuable Guidance',
    desc: 'Every book comes with tips and advice from seniors who have already cleared the exams you are preparing for.',
  },
  {
    icon: '🌱',
    title: 'Environmental Impact',
    desc: 'Every reused book means one less tree cut down. Together, we are building a sustainable student community.',
  },
  {
    icon: '🤝',
    title: 'Community Building',
    desc: 'Connect with seniors and juniors. Build relationships that go beyond just buying and selling books.',
  },
  {
    icon: '🛡️',
    title: 'No Middleman',
    desc: 'Direct student-to-student transaction. No commission, no hidden fees, no exploitation.',
  },
];

export default function About() {
  return (
    <main className="pt-24 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center mb-16">
          <span className="text-5xl mb-4 block">📖</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold gradient-text">About Swapo Scholar</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg max-w-2xl mx-auto">
            India's first student-to-student book marketplace, built by students, for students.
          </p>
        </div>

        <section className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <div>
            <h2 className="text-2xl font-display font-bold mb-4 gradient-text">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              Swapo Scholar was created to solve a simple problem — every year, students spend thousands of rupees on new textbooks they use for just one year, while seniors' books gather dust on shelves.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              We connect seniors who have completed their exams with juniors who need affordable books. No middlemen, no exploitation, just students helping students succeed.
            </p>
          </div>
          <div className="card p-8 text-center">
            <span className="text-7xl mb-4 block">🎯</span>
            <h3 className="text-2xl font-display font-bold gradient-text mb-2">The Problem</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Traditional bookstores buy second-hand books for ₹50-100 and sell them for ₹300-500. Students lose money on both ends — selling too cheap and buying too expensive.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map(s => (
            <div key={s.label} className="card p-6 text-center">
              <s.icon className={`w-8 h-8 ${s.color} mx-auto mb-3`} />
              <p className="text-2xl md:text-3xl font-display font-bold gradient-text">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </section>

        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-display font-bold gradient-text text-center mb-10">Why Swapo Scholar?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map(b => (
              <div key={b.title} className="card p-6 hover:-translate-y-1 transition-transform">
                <span className="text-3xl mb-3 block">{b.icon}</span>
                <h3 className="font-display font-semibold text-lg mb-2">{b.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="gradient-bg-soft rounded-3xl p-8 md:p-12 text-center mb-16">
          <span className="text-5xl mb-4 block">🌱</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold gradient-text mb-4">Environmental Impact</h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-6">
            Did you know it takes one full-grown tree to produce just 40 textbooks? By reusing books, we are saving trees, reducing waste, and building a sustainable future. Every book traded on Swapo Scholar is a step towards a greener planet.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/shop" className="btn-primary">Start Trading</Link>
            <Link to="/sell" className="btn-secondary">Sell Your Books</Link>
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-2xl font-display font-bold gradient-text mb-4">Built by Students 🚀</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We are a team of college students who experienced this problem ourselves. Swapo Scholar is our contribution to making education more accessible and affordable for everyone.
          </p>
        </section>
      </div>
    </main>
  );
}
