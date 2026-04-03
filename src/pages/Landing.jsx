import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, RefreshCw, Heart, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useEffect } from "react";
import { getUserLocation, getCityFromCoords } from "../utils/location";

const Landing = () => {
  const[city, setCity] = useState("");

  useEffect(() => {
    const fetchCity = async () => {
      try {
        const { lat, lng } = await getUserLocation();
        const cityName = await getCityFromCoords(lat, lng);
        setCity(cityName);
      } catch (error) {
        console.error("Failed to get user location:", error);
      }
    };
    fetchCity();
  }, []);




  const { user } = useAuth();

  return (
    <div className="page-container">
      <div className="text-2xl font-sans text-[#4A4D4A] pt-4 pl-5 w-full bg-[#ebe8b6] rounded-xl px-4 py-4 flex items-center">
        <span>⟟ City : {city}  
          <span className='text-sm text-center pl-6'>Chandigarh</span>
        </span>
      </div>
      <section className="py-5 md:py-32">
        <div className="content-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6">
              <h1 className="text-5xl md:text-6xl font-serif font-medium tracking-tight leading-none text-[#1A1A1A] mb-6" data-testid="landing-hero-title">
                Share Books,
                <br />
                Expand Horizons
              </h1>
              <p className="text-base font-sans text-[#4A4D4A] leading-relaxed mb-8 max-w-lg" data-testid="landing-hero-description">
                Bookverse is a community-driven platform where readers exchange books, discover new titles, and connect with fellow book lovers. Upload your collection, request books from others, and keep your reading journey alive.
              </p>
              <div className="flex gap-4">
                {user ? (
                  <Link
                    to="/browse"
                    className="bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-transform active:scale-95 inline-flex items-center gap-2"
                    data-testid="landing-browse-button"
                  >
                    Browse Books
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/register"
                      className="bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-transform active:scale-95"
                      data-testid="landing-get-started-button"
                    >
                      Get Started
                    </Link>
                    <Link
                      to="/browse"
                      className="bg-transparent border border-[#2C302E] text-[#2C302E] hover:bg-[#EBE8E0] px-6 py-3 font-sans font-medium transition-colors"
                      data-testid="landing-explore-button"
                    >
                      Explore Books
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="md:col-span-6">
              <img
                src="https://static.prod-images.emergentagent.com/jobs/b3c33842-5c02-4b26-9e5e-38ebbd78af4d/images/c99718b0080564cbcea006980827253802041bf731e64d7547eee3f0facc514e.png"
                alt="Stack of books"
                className="w-full h-auto shadow-2xl"
                data-testid="landing-hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FAF9F6]">
        <div className="content-container">
          <h2 className="text-3xl md:text-4xl font-serif font-medium tracking-tight text-[#1A1A1A] mb-12 text-center" data-testid="landing-features-title">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FFFFFF] border border-[#DCD9D1] p-8 shadow-sm" data-testid="landing-feature-upload">
              <div className="w-12 h-12 bg-[#C84B31] flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-medium text-[#1A1A1A] mb-3">
                Upload Your Books
              </h3>
              <p className="font-sans text-base text-[#4A4D4A] leading-relaxed">
                Share your personal library by uploading books in any format. Help others discover great reads while making your collection accessible.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#DCD9D1] p-8 shadow-sm" data-testid="landing-feature-request">
              <div className="w-12 h-12 bg-[#8BA888] flex items-center justify-center mb-4">
                <RefreshCw className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-medium text-[#1A1A1A] mb-3">
                Request & Exchange
              </h3>
              <p className="font-sans text-base text-[#4A4D4A] leading-relaxed">
                Found a book you'd like to read? Send a request to the owner. Once approved, download and enjoy your new read.
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#DCD9D1] p-8 shadow-sm" data-testid="landing-feature-wishlist">
              <div className="w-12 h-12 bg-[#2C302E] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-medium text-[#1A1A1A] mb-3">
                Build Your Wishlist
              </h3>
              <p className="font-sans text-base text-[#4A4D4A] leading-relaxed">
                Save books to your wishlist for later. Keep track of titles you want to read and never lose sight of your next great book.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="content-container text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-medium tracking-tight text-[#1A1A1A] mb-6" data-testid="landing-cta-title">
            Join Our Reading Community
          </h2>
          <p className="text-base font-sans text-[#4A4D4A] leading-relaxed mb-8 max-w-2xl mx-auto">
            Thousands of readers are already sharing their favorite books. Start your journey today.
          </p>
          {!user && (
            <Link
              to="/register"
              className="bg-[#C84B31] text-[#FFFFFF] hover:bg-[#A63A23] px-8 py-4 font-sans font-medium transition-colors inline-block"
              data-testid="landing-cta-button"
            >
              Sign Up Free
            </Link>
          )}
        </div>
      </section>
      <section className="py-12 bg-[#dcd88f]">
        <div className="content-container text-center">
          <p className="font-sans text-[#000000] mb-1 text-2xl" data-testid="landing-disclaimer-title">
            DISCLAIMER
          </p>
          <p className="text-sm font-sans text-[#4A4D4A] mb-2">
            No Copyright is violated in this project; all books are uploaded by users and are not stored on our server. We do not host copyrighted material and we encourage users to only upload books they own or have permission to share.
          </p>
          <p className="text-sm font-sans text-[#4A4D4A]">
            &copy; {new Date().getFullYear()} Bookverse. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Landing;