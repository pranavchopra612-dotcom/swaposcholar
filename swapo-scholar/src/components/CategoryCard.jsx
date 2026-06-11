import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  const params = new URLSearchParams();
  if (category.examType) params.set('exam', category.examType);
  if (category.class) params.set('class', category.class);
  if (category.subject) params.set('subject', category.subject);

  return (
    <Link
      to={`/shop?${params.toString()}`}
      className="card p-6 flex flex-col items-center text-center group hover:-translate-y-1"
    >
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
        {category.icon}
      </div>
      <h3 className="font-display font-semibold text-lg mb-1">{category.name}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{category.description}</p>
      <span className="text-xs font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full">
        {category.count} books
      </span>
    </Link>
  );
}
