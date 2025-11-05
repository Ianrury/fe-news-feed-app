import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { postAPI } from '../services/api';
import { formatDistanceToNow } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import type { Post } from '../types';

const Home: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedLoading, setFeedLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const charCount = content.length;
  const maxChars = 200;

  useEffect(() => {
    loadFeed();
  }, [page]);

  const loadFeed = async () => {
    try {
      setFeedLoading(true);
      const response = await postAPI.getFeed(page, 10);
      const newPosts = response.data.posts;
      
      if (page === 1) {
        setPosts(newPosts);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
      }
      
      setHasMore(newPosts.length === 10);
    } catch (err: any) {
      console.error('Error loading feed:', err);
    } finally {
      setFeedLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!content.trim()) {
      setError('Konten tidak boleh kosong');
      return;
    }

    if (content.length > maxChars) {
      setError(`Konten tidak boleh lebih dari ${maxChars} karakter`);
      return;
    }

    setLoading(true);

    try {
      const response = await postAPI.createPost(content);
      setPosts([response.data, ...posts]);
      setContent('');
    } catch (err: any) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError('Gagal membuat post. Silakan coba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { 
        addSuffix: true,
        locale: idLocale 
      });
    } catch {
      return 'baru saja';
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Create Post Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {user?.username.charAt(0).toUpperCase()}
            </div>
          </div>
          <div className="flex-1">
            <form onSubmit={handleSubmit}>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Apa yang sedang Anda pikirkan?"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition"
                rows={3}
                disabled={loading}
                maxLength={maxChars}
              />
              
              <div className="flex items-center justify-between mt-3">
                <span className={`text-sm font-medium ${
                  charCount > maxChars ? 'text-red-500' : 
                  charCount > maxChars * 0.9 ? 'text-orange-500' : 
                  'text-gray-500'
                }`}>
                  {charCount}/{maxChars}
                </span>
                
                <button
                  type="submit"
                  disabled={loading || !content.trim() || charCount > maxChars}
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  {loading ? 'Posting...' : 'Post'}
                </button>
              </div>

              {error && (
                <div className="mt-3 p-3 bg-red-50 border-l-4 border-red-500 rounded">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Feed Title */}
      <h2 className="text-2xl font-bold text-white mb-4 px-2">Feed Anda</h2>

      {/* Posts Feed */}
      <div className="space-y-4">
        {feedLoading && page === 1 ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Memuat feed...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Belum ada postingan
            </h3>
            <p className="text-gray-600">
              Follow pengguna lain untuk melihat postingan mereka di sini
            </p>
          </div>
        ) : (
          <>
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {post.username.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {post.username}
                      </h3>
                      <span className="text-gray-500 text-sm">•</span>
                      <span className="text-gray-500 text-sm">
                        {formatDate(post.createdat)}
                      </span>
                    </div>
                    <p className="text-gray-800 text-base leading-relaxed">
                      {post.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {hasMore && (
              <div className="text-center py-4">
                <button
                  onClick={() => setPage(p => p + 1)}
                  disabled={feedLoading}
                  className="px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-50 transition duration-200 disabled:opacity-50 shadow-md"
                >
                  {feedLoading ? 'Memuat...' : 'Muat Lebih Banyak'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;