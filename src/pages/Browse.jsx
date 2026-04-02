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
        <h1>Browse Books</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div>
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