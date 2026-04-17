import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, searchPosts } from '../api/posts';
import type { IPost, IPostQueryParams } from '../types';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const PostList = () => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  
  const postsPerPage = 10;

  useEffect(() => {
    fetchPosts();
  }, [currentPage]);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params: IPostQueryParams = {
        _page: currentPage,
        _limit: postsPerPage,
      };
      
      const data = await getPosts(params);
      setPosts(data);
      setTotalPosts(100); // JSONPlaceholder имеет 100 постов
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchPosts();
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await searchPosts(searchTerm);
      setPosts(data);
      setTotalPosts(data.length);
      setCurrentPage(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(totalPosts / postsPerPage);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={fetchPosts} />;

  return (
    <div className="container">
      {/* Поиск */}
      <section className="search-filter-section">
        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search posts by title or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="search-button" onClick={handleSearch}>
            Search
          </button>
        </div>
      </section>

      {/* Результаты */}
      <div className="controls-bar">
        <div className="results-count">
          Showing {posts.length} of {totalPosts} results
        </div>
      </div>

      {/* Список постов */}
      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3 className="empty-state-title">No posts found</h3>
          <p className="empty-state-text">Try adjusting your search query</p>
        </div>
      ) : (
        <>
          <div className="cards-grid">
            {posts.map((post) => (
              <Link to={`/post/${post.id}`} key={post.id} className="card">
                <div className="card-image-wrapper">
                  <div 
                    className="card-image" 
                    style={{
                      background: `linear-gradient(135deg, #${Math.floor(Math.random()*16777215).toString(16)} 0%, #${Math.floor(Math.random()*16777215).toString(16)} 100%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '48px'
                    }}
                  >
                    📄
                  </div>
                  <span className="badge">Post #{post.id}</span>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{post.title}</h3>
                  <p className="card-description">
                    {post.body.substring(0, 120)}...
                  </p>
                  <div className="card-tags">
                    <span className="tag">User ID: {post.userId}</span>
                    <span className="tag success">Published</span>
                  </div>
                  <div className="card-footer">
                    <div className="card-stats">
                      <span className="stat-item">
                        <span>💬</span>
                        <span>Comments</span>
                      </span>
                      <span className="stat-item">
                        <span>👁️</span>
                        <span>Read more →</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Пагинация */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
              >
                ← Previous
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    className={`pagination-button ${currentPage === pageNum ? 'active' : ''}`}
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                className="pagination-button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PostList;