import { useState } from 'react';

const subjectColors = {
  Physics: { from: 'from-blue-600', to: 'to-blue-900', text: 'text-blue-100' },
  Chemistry: { from: 'from-emerald-600', to: 'to-emerald-900', text: 'text-emerald-100' },
  Biology: { from: 'from-teal-600', to: 'to-teal-900', text: 'text-teal-100' },
  Mathematics: { from: 'from-purple-600', to: 'to-purple-900', text: 'text-purple-100' },
  'Organic Chemistry': { from: 'from-green-600', to: 'to-green-900', text: 'text-green-100' },
  'All Subjects': { from: 'from-amber-600', to: 'to-amber-900', text: 'text-amber-100' },
};

const defaultColor = { from: 'from-gray-600', to: 'to-gray-900', text: 'text-gray-100' };

function getInitials(title) {
  return title
    .split(' ')
    .filter(w => w.length > 0 && !['for', 'the', 'a', 'an', 'of', '&', 'by'].includes(w.toLowerCase()))
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
}

function getSubjectColor(subject) {
  return subjectColors[subject] || defaultColor;
}

function GradientFallback({ book, className }) {
  const color = getSubjectColor(book.subject);
  const initials = getInitials(book.title);

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${color.from} ${color.to} p-4 text-center ${className || ''}`}>
      <span className={`text-4xl md:text-5xl font-bold ${color.text} opacity-80 mb-2`}>
        {initials}
      </span>
      <span className={`text-xs md:text-sm font-semibold ${color.text} opacity-90 line-clamp-2 leading-tight`}>
        {book.title}
      </span>
      <span className={`text-[10px] md:text-xs ${color.text} opacity-60 mt-1`}>
        {book.author}
      </span>
    </div>
  );
}

export default function BookCover({ book, className = '' }) {
  const [imgError, setImgError] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);

  const coverUrl = book.isbn
    ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`
    : null;

  if (!coverUrl) {
    return <GradientFallback book={book} className={className} />;
  }

  return (
    <>
      {imgLoading && !imgError && (
        <div className={`absolute inset-0 ${className || ''}`}>
          <GradientFallback book={book} />
        </div>
      )}
      <img
        src={coverUrl}
        alt={book.title}
        className={`w-full h-full object-cover ${imgError ? 'hidden' : ''} ${className || ''}`}
        loading="lazy"
        onLoad={() => setImgLoading(false)}
        onError={() => {
          setImgLoading(false);
          setImgError(true);
        }}
      />
      {imgError && (
        <div className={`absolute inset-0 ${className || ''}`}>
          <GradientFallback book={book} />
        </div>
      )}
    </>
  );
}
