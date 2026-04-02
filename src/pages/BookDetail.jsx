import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth, formatApiErrorDetail } from '../contexts/AuthContext';
import { BookOpen, User, Calendar, Heart, Send, Download, Mail } from 'lucide-react';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Button } from '../components/ui/button';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BookDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestMessage, setRequestMessage] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [showRequestDialog, setShowRequestDialog] = useState(false);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const { data } = await axios.get(`${API}/books/${id}`);
      setBook(data);
    } catch (error) {
      console.error('Error fetching book:', error);
      toast.error('Book not found');
      navigate('/browse');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWishlist = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await axios.post(`${API}/wishlist/${id}`, {}, { withCredentials: true });
      toast.success('Added to wishlist');
    } catch (error) {
      toast.error(formatApiErrorDetail(error.response?.data?.detail) || 'Failed to add to wishlist');
    }
  };

  const handleRequestBook = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await axios.post(
        `${API}/books/${id}/request`,
        { message: requestMessage },
        { withCredentials: true }
      );
      toast.success('Request sent successfully');
      setShowRequestDialog(false);
      setRequestMessage('');
    } catch (error) {
      toast.error(formatApiErrorDetail(error.response?.data?.detail) || 'Failed to send request');
    }
  };

  const handleContactOwner = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await axios.post(
        `${API}/books/${id}/contact`,
        { message: contactMessage },
        { withCredentials: true }
      );
      toast.success('Message sent successfully');
      setShowContactDialog(false);
      setContactMessage('');
    } catch (error) {
      toast.error(formatApiErrorDetail(error.response?.data?.detail) || 'Failed to send message');
    }
  };

  const handleDownload = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await axios.get(`${API}/books/${id}/download`, {
        withCredentials: true,
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', book.original_filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Download started');
    } catch (error) {
      toast.error('Failed to download book');
    }
  };

  if (loading) {
    return (
      <div className="page-container py-20">
        <div className="content-container text-center">
          <p className="font-sans text-base text-[#737573]">Loading...</p>
        </div>
      </div>
    );
  }

  if (!book) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const isOwner = user && user.id === book.uploaded_by_user_id;

  return (
    <div className="page-container py-12">
      <div className="content-container">
        <div className="bg-[#FFFFFF] border border-[#DCD9D1] p-8 md:p-12 shadow-sm" data-testid="book-detail-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8">
              <div className="flex items-start gap-4 mb-6">
                <BookOpen className="w-12 h-12 text-[#C84B31] flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1A1A1A] mb-2" data-testid="book-detail-title">
                    {book.title}
                  </h1>
                  <p className="font-sans text-sm text-[#737573] uppercase tracking-[0.2em]" data-testid="book-detail-author">
                    By {book.author}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#DCD9D1] pt-6 mb-6">
                <h2 className="font-serif text-xl font-medium text-[#1A1A1A] mb-3">Description</h2>
                <p className="font-sans text-base text-[#4A4D4A] leading-relaxed" data-testid="book-detail-description">
                  {book.description}
                </p>
              </div>

              <div className="border-t border-[#DCD9D1] pt-6">
                <h2 className="font-serif text-xl font-medium text-[#1A1A1A] mb-4">Book Details</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-[#737573]" strokeWidth={1.5} />
                    <span className="font-sans text-sm text-[#737573]">
                      Uploaded by <span className="font-medium text-[#1A1A1A]" data-testid="book-detail-uploader">{book.uploaded_by_name}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-[#737573]" strokeWidth={1.5} />
                    <span className="font-sans text-sm text-[#737573]" data-testid="book-detail-date">
                      {formatDate(book.created_at)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="bg-[#FAF9F6] border border-[#DCD9D1] p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[#1A1A1A] mb-4">Actions</h3>
                <div className="space-y-3">
                  {!isOwner && user && (
                    <>
                      <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
                        <DialogTrigger asChild>
                          <Button
                            className="w-full bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-colors flex items-center justify-center gap-2 rounded-none"
                            data-testid="book-detail-request-button"
                          >
                            <Send className="w-4 h-4" strokeWidth={1.5} />
                            Request Book
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-[#FFFFFF] border border-[#DCD9D1] rounded-none" data-testid="book-detail-request-dialog">
                          <DialogHeader>
                            <DialogTitle className="font-serif text-2xl font-medium text-[#1A1A1A]">
                              Request Book
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <label className="auth-label">Message to Owner</label>
                              <textarea
                                value={requestMessage}
                                onChange={(e) => setRequestMessage(e.target.value)}
                                className="w-full bg-transparent border border-[#DCD9D1] p-3 font-sans text-base focus:outline-none focus:ring-2 focus:ring-[#2C302E] min-h-32 rounded-none"
                                placeholder="Let the owner know why you'd like to read this book..."
                                data-testid="book-detail-request-message-input"
                              />
                            </div>
                            <Button
                              onClick={handleRequestBook}
                              className="w-full bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-colors rounded-none"
                              data-testid="book-detail-request-submit-button"
                            >
                              Send Request
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <button
                        onClick={handleAddToWishlist}
                        className="w-full bg-transparent border border-[#2C302E] text-[#2C302E] hover:bg-[#EBE8E0] px-6 py-3 font-sans font-medium transition-colors flex items-center justify-center gap-2"
                        data-testid="book-detail-wishlist-button"
                      >
                        <Heart className="w-4 h-4" strokeWidth={1.5} />
                        Add to Wishlist
                      </button>

                      <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
                        <DialogTrigger asChild>
                          <Button
                            className="w-full bg-transparent border border-[#2C302E] text-[#2C302E] hover:bg-[#EBE8E0] px-6 py-3 font-sans font-medium transition-colors flex items-center justify-center gap-2 rounded-none"
                            data-testid="book-detail-contact-button"
                          >
                            <Mail className="w-4 h-4" strokeWidth={1.5} />
                            Contact Owner
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-[#FFFFFF] border border-[#DCD9D1] rounded-none" data-testid="book-detail-contact-dialog">
                          <DialogHeader>
                            <DialogTitle className="font-serif text-2xl font-medium text-[#1A1A1A]">
                              Contact Owner
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <label className="auth-label">Your Message</label>
                              <textarea
                                value={contactMessage}
                                onChange={(e) => setContactMessage(e.target.value)}
                                className="w-full bg-transparent border border-[#DCD9D1] p-3 font-sans text-base focus:outline-none focus:ring-2 focus:ring-[#2C302E] min-h-32 rounded-none"
                                placeholder="Send a message to the book owner..."
                                data-testid="book-detail-contact-message-input"
                              />
                            </div>
                            <Button
                              onClick={handleContactOwner}
                              className="w-full bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-colors rounded-none"
                              data-testid="book-detail-contact-submit-button"
                            >
                              Send Message
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </>
                  )}

                  {isOwner && (
                    <button
                      onClick={handleDownload}
                      className="w-full bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-colors flex items-center justify-center gap-2"
                      data-testid="book-detail-download-button"
                    >
                      <Download className="w-4 h-4" strokeWidth={1.5} />
                      Download
                    </button>
                  )}

                  {!user && (
                    <div className="text-center py-4">
                      <p className="font-sans text-sm text-[#737573] mb-3">
                        Please log in to request this book
                      </p>
                      <Button
                        onClick={() => navigate('/login')}
                        className="w-full bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-colors rounded-none"
                        data-testid="book-detail-login-button"
                      >
                        Log In
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;