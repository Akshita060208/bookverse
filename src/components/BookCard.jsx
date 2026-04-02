import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, User } from 'lucide-react';

const BookCard = ({ book }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <Link
      to={`/books/${book.id}`}
      className="book-card block"
      data-testid={`book-card-${book.id}`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-serif text-xl md:text-2xl font-medium text-[#1A1A1A] mb-1" data-testid="book-card-title">
              {book.title}
            </h3>
            <p className="font-sans text-sm text-[#737573] uppercase tracking-[0.2em]" data-testid="book-card-author">
              {book.author}
            </p>
          </div>
          <BookOpen className="w-8 h-8 text-[#C84B31]" strokeWidth={1.5} />
        </div>

        <p className="font-sans text-base text-[#4A4D4A] leading-relaxed line-clamp-3" data-testid="book-card-description">
          {book.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-[#DCD9D1]">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#737573]" strokeWidth={1.5} />
            <span className="font-sans text-sm text-[#737573]" data-testid="book-card-uploader">
              {book.uploaded_by_name}
            </span>
          </div>
          <span className="font-sans text-xs text-[#737573]" data-testid="book-card-date">
            {formatDate(book.created_at)}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;