import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth, formatApiErrorDetail } from '../contexts/AuthContext';
import { Upload as UploadIcon, FileText } from 'lucide-react';


const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Upload = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(
        `${API}/books/upload?title=${encodeURIComponent(title)}&author=${encodeURIComponent(
          author
        )}&description=${encodeURIComponent(description)}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        }
      );

      console.success('Book uploaded successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail) || 'Failed to upload book');
      console.error('Failed to upload book');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page-container py-12">
      <div className="content-container max-w-3xl">
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1A1A1A] mb-2" data-testid="upload-title">
            Upload a Book
          </h1>
          <p className="font-sans text-base text-[#4A4D4A]">
            Share your favorite books with the Bookverse community
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#DCD9D1] p-8 shadow-sm" data-testid="upload-form-container">
          {error && (
            <div className="bg-[#FEE2E2] border border-[#FCA5A5] text-[#DC2626] px-4 py-3 mb-6 font-sans text-sm" data-testid="upload-error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="auth-label" htmlFor="title">
                Book Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="auth-input"
                required
                placeholder="The Great Gatsby"
                data-testid="upload-title-input"
              />
            </div>

            <div className="mb-6">
              <label className="auth-label" htmlFor="author">
                Author
              </label>
              <input
                type="text"
                id="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="auth-input"
                required
                placeholder="F. Scott Fitzgerald"
                data-testid="upload-author-input"
              />
            </div>

             <div className="mb-6">
              <label className="auth-label" htmlFor="author">
                City
              </label>
              <input
                type="text"
                id="author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="auth-input"
                required
                placeholder="Chandigarh"
                data-testid="upload-author-input"
              />
            </div>

            <div className="mb-6">
              <label className="auth-label" htmlFor="description">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-transparent border-b border-[#DCD9D1] px-0 py-2 focus:outline-none focus:border-[#2C302E] transition-colors font-sans text-base min-h-32"
                required
                placeholder="A brief description of the book..."
                data-testid="upload-description-input"
              />
            </div>

            

            <div className="mb-8">
              <label className="auth-label" htmlFor="file">
                Book File (PDF, EPUB, MOBI, DOCX, etc.)
              </label>
              <div className="mt-2 border-2 border-dashed border-[#DCD9D1] p-8 text-center hover:border-[#2C302E] transition-colors" data-testid="upload-file-dropzone">
                {file ? (
                  <div className="flex items-center justify-center gap-3">
                    <FileText className="w-8 h-8 text-[#C84B31]" strokeWidth={1.5} />
                    <div className="text-left">
                      <p className="font-sans text-sm font-medium text-[#1A1A1A]" data-testid="upload-file-name">
                        {file.name}
                      </p>
                      <p className="font-sans text-xs text-[#737573]">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <UploadIcon className="w-12 h-12 text-[#DCD9D1] mx-auto mb-3" strokeWidth={1.5} />
                    <p className="font-sans text-sm text-[#737573] mb-2">
                      Click to select a file or drag and drop
                    </p>
                    <p className="font-sans text-xs text-[#737573]">
                      Any document format supported
                    </p>
                  </div>
                )}
                <input
                  type="file"
                  id="file"
                  onChange={handleFileChange}
                  className="hidden"
                  required
                  data-testid="upload-file-input"
                />
                <label
                  htmlFor="file"
                  className="mt-4 inline-block bg-transparent border border-[#2C302E] text-[#2C302E] hover:bg-[#EBE8E0] px-6 py-2 font-sans font-medium transition-colors cursor-pointer"
                  data-testid="upload-file-label"
                >
                  {file ? 'Change File' : 'Select File'}
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={uploading}
                className="flex-1 bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-3 font-sans font-medium transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="upload-submit-button"
              >
                {uploading ? 'Uploading...' : 'Upload Book'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="bg-transparent border border-[#2C302E] text-[#2C302E] hover:bg-[#EBE8E0] px-6 py-3 font-sans font-medium transition-colors"
                data-testid="upload-cancel-button"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Upload;