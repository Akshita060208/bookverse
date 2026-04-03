import React, { useState, useEffect } from "react";
import axios from "axios";
import { ArrowUpDown } from "lucide-react";
import BookCard from "../components/BookCard"; // ⚠️ fix this if needed

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Browse = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("date_desc");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`${API}/books?sort=${sortBy}`);
        setBooks(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching books:", error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [sortBy]);

  return (
    <div className="page-container py-12">
      <div className="content-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1A1A1A] mb-2" data-testid="browse-title">
              Browse Books
            </h1>
            <p className="font-sans text-base text-[#4A4D4A]">
              {books.length} {books.length === 1 ? 'book' : 'books'} available
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <div className="flex items-center gap-3">
              <ArrowUpDown className="w-4 h-4 text-[#737573]" strokeWidth={1.5} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FFFFFF] border border-[#DCD9D1] px-4 py-2 font-sans text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#2C302E]"
                data-testid="browse-sort-select"
              >
                <option value="date_desc">Recently added</option>
                <option value="title_asc">Title (A-Z)</option>
                <option value="title_desc">Title (Z-A)</option>
                <option value="author_asc">Author (A-Z)</option>
                <option value="author_desc">Author (Z-A)</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <p className="font-sans text-base text-[#737573]" data-testid="browse-loading">Loading books...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-20" data-testid="browse-no-books">
            <p className="font-sans text-base text-[#737573]">No books available yet. Be the first to upload!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="browse-books-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


export default Browse;