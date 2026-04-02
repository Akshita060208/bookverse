import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { BookOpen, Heart, Send, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const { user } = useAuth();

  const [myBooks, setMyBooks] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('books');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const booksData = [
        {
          id: 1,
          title: "Atomic Habits",
          author: "James Clear",
          description: "A book about building good habits.",
          uploaded_by_user_id: 1,
        },
        {
          id: 2,
          title: "Ikigai",
          author: "Héctor García",
          description: "Japanese secret to long life.",
          uploaded_by_user_id: 1,
        },
      ];

      const wishlistData = [
        {
          id: 1,
          book_id: 3,
          book_title: "Rich Dad Poor Dad",
          book_author: "Robert Kiyosaki",
        },
      ];

      const receivedData = [
        {
          id: 1,
          book_title: "Atomic Habits",
          requester_name: "Rahul",
          message: "Can I borrow this?",
          status: "pending",
        },
      ];

      const sentData = [
        {
          id: 1,
          book_id: 2,
          book_title: "Ikigai",
          message: "I really want to read this!",
          status: "approved",
        },
      ];

      setMyBooks(booksData.filter((b) => b.uploaded_by_user_id === (user?.id || 1)));
      setWishlist(wishlistData);
      setReceivedRequests(receivedData);
      setSentRequests(sentData);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveRequest = (id) => {
    setReceivedRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status: "approved" } : r)
    );
  };

  const handleRejectRequest = (id) => {
    setReceivedRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status: "rejected" } : r)
    );
  };

  const handleRemoveFromWishlist = (bookId) => {
    setWishlist(prev => prev.filter(item => item.book_id !== bookId));
  };

  const getStatusBadge = (status) => {
    const map = {
      pending: { icon: Clock, color: "text-yellow-500" },
      approved: { icon: CheckCircle, color: "text-green-500" },
      rejected: { icon: XCircle, color: "text-red-500" },
    };

    const Icon = map[status]?.icon || Clock;

    return (
      <span className={`flex items-center gap-1 text-sm ${map[status]?.color}`}>
        <Icon size={14} />
        {status}
      </span>
    );
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-8 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold mb-2">My Dashboard</h1>
      <p className="mb-6">Welcome back, {user?.name || "User"}</p>

      {/* Tabs */}
      <div className="flex gap-6 border-b mb-6">
        {["books", "wishlist", "received", "sent"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 ${
              activeTab === tab ? "border-b-2 border-black font-bold" : ""
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* BOOKS */}
      {activeTab === "books" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myBooks.map(book => (
            <div key={book.id} className="border p-4 rounded">
              <h3 className="font-bold">{book.title}</h3>
              <p>{book.author}</p>
              <p className="text-sm">{book.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* WISHLIST */}
      {activeTab === "wishlist" && (
        <div>
          {wishlist.map(item => (
            <div key={item.id} className="flex justify-between border p-4 mb-2">
              <div>
                <h3>{item.book_title}</h3>
                <p>{item.book_author}</p>
              </div>
              <Button onClick={() => handleRemoveFromWishlist(item.book_id)}>
                Remove
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* RECEIVED */}
      {activeTab === "received" && (
        <div>
          {receivedRequests.map(r => (
            <div key={r.id} className="border p-4 mb-2">
              <h3>{r.book_title}</h3>
              <p>By: {r.requester_name}</p>
              <p>{r.message}</p>
              {getStatusBadge(r.status)}

              {r.status === "pending" && (
                <div className="flex gap-2 mt-2">
                  <Button onClick={() => handleApproveRequest(r.id)}>Approve</Button>
                  <Button onClick={() => handleRejectRequest(r.id)}>Reject</Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SENT */}
      {activeTab === "sent" && (
        <div>
          {sentRequests.map(r => (
            <div key={r.id} className="border p-4 mb-2">
              <h3>{r.book_title}</h3>
              <p>{r.message}</p>
              {getStatusBadge(r.status)}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Dashboard;
   