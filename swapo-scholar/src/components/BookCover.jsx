import { useState, useEffect, useRef } from 'react';

const subjectColors = {
  Physics: { from: 'from-blue-600', to: 'to-blue-900', text: 'text-blue-100' },
  Chemistry: { from: 'from-emerald-600', to: 'to-emerald-900', text: 'text-emerald-100' },
  Biology: { from: 'from-teal-600', to: 'to-teal-900', text: 'text-teal-100' },
  Mathematics: { from: 'from-purple-600', to: 'to-purple-900', text: 'text-purple-100' },
  'Organic Chemistry': { from: 'from-green-600', to: 'to-green-900', text: 'text-green-100' },
  'All Subjects': { from: 'from-amber-600', to: 'to-amber-900', text: 'text-amber-100' },
};

const defaultColor = { from: 'from-gray-600', to: 'to-gray-900', text: 'text-gray-100' };

const knownCoverIds = {
  1: null,
  2: 15119600,
  3: 15119600,
  4: null,
  5: null,
  6: null,
  7: null,
  8: 8671329,
  9: 8738319,
  10: 11943941,
  11: 11396271,
  12: 10468634,
  13: 10468634,
  14: null,
  15: null,
  16: null,
  17: null,
  18: null,
  19: null,
};

const knownSearchTerms = {
  1: 'Advanced Problems in Organic Chemistry MS Chouhan',
  2: 'Concepts of Physics HC Verma Part 1',
  3: 'Concepts of Physics HC Verma Part 2',
  4: 'New Simplified Physics SL Arora Class 11',
  5: 'New Simplified Physics SL Arora Class 12',
  6: 'JEE Main Previous Year Chapterwise Topicwise Solved Papers',
  7: 'NEET Previous Year Chapterwise Topicwise Solved Papers',
  8: 'Physics Textbook Part 1 Class 11 NCERT',
  9: 'Physics Textbook Part 1 Class 12 NCERT',
  10: 'Chemistry Textbook Part 1 Class 11 NCERT',
  11: 'Chemistry Textbook Part 1 Class 12 NCERT',
  12: 'Biology Textbook Class 11 NCERT',
  13: 'Biology Textbook Class 12 NCERT',
  14: 'Cengage Physics JEE Advanced',
  15: 'Cengage Chemistry JEE Advanced',
  16: 'Cengage Mathematics JEE Advanced',
  17: 'Errorless Physics JEE',
  18: 'Errorless Chemistry JEE',
  19: 'Errorless Biology NEET',
};

const coverCache = new Map();
const pendingFetches = new Map();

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

function GradientFallback({ book }) {
  const color = getSubjectColor(book.subject);
  const initials = getInitials(book.title);

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${color.from} ${color.to} p-4 text-center`}>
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

async function resolveCover(book) {
  const cacheKey = `book_${book.id}`;
  if (coverCache.has(cacheKey)) return coverCache.get(cacheKey);

  if (pendingFetches.has(cacheKey)) return pendingFetches.get(cacheKey);

  const promise = (async () => {
    const knownId = knownCoverIds[book.id];
    if (knownId) {
      const url = `https://covers.openlibrary.org/b/id/${knownId}-L.jpg`;
      coverCache.set(cacheKey, url);
      return url;
    }

    if (book.isbn) {
      try {
        const res = await fetch(`https://openlibrary.org/isbn/${book.isbn}.json`);
        if (res.ok) {
          const data = await res.json();
          if (data.covers && data.covers.length > 0) {
            const url = `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`;
            coverCache.set(cacheKey, url);
            return url;
          }
        }
      } catch {}
    }

    const searchTerm = knownSearchTerms[book.id] || `${book.title} ${book.author}`;
    try {
      const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&limit=3`);
      if (res.ok) {
        const data = await res.json();
        const doc = data.docs && data.docs.find(d => d.cover_i);
        if (doc && doc.cover_i) {
          const url = `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`;
          coverCache.set(cacheKey, url);
          return url;
        }
      }
    } catch {}

    coverCache.set(cacheKey, null);
    return null;
  })();

  pendingFetches.set(cacheKey, promise);
  const result = await promise;
  pendingFetches.delete(cacheKey);
  return result;
}

export default function BookCover({ book }) {
  const [coverUrl, setCoverUrl] = useState(null);
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const cacheKey = `book_${book.id}`;

    if (coverCache.has(cacheKey)) {
      const cached = coverCache.get(cacheKey);
      if (mountedRef.current) {
        setCoverUrl(cached);
        if (!cached) setImgLoaded(true);
      }
      return;
    }

    setCoverUrl(null);
    setImgError(false);
    setImgLoaded(false);

    resolveCover(book).then(url => {
      if (mountedRef.current) {
        setCoverUrl(url);
        if (!url) setImgLoaded(true);
      }
    });

    return () => { mountedRef.current = false; };
  }, [book.id, book.isbn, book.title, book.author]);

  if (!imgLoaded && !coverUrl) {
    return <GradientFallback book={book} />;
  }

  if (imgError || !coverUrl) {
    return <GradientFallback book={book} />;
  }

  return (
    <>
      {!imgLoaded && <GradientFallback book={book} />}
      <img
        src={coverUrl}
        alt={book.title}
        className={`w-full h-full object-cover ${!imgLoaded ? 'hidden' : ''}`}
        loading="lazy"
        onLoad={() => setImgLoaded(true)}
        onError={() => { setImgError(true); setImgLoaded(true); }}
      />
    </>
  );
}
