import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostById, getCommentsByPostId, getUserById } from '../api/posts';
import type { IPost, IComment, IUser, IPostWithDetails } from '../types';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<IPostWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchPostDetails();
    }
  }, [id]);

  const fetchPostDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const postId = parseInt(id!);
      
      // Параллельные запросы для оптимизации
      const [postData, commentsData, userData] = await Promise.all([
        getPostById(postId),
        getCommentsByPostId(postId),
        getUserById(postId).catch(() => null) // Пользователь может не существовать
      ]);
      
      setPost({
        ...postData,
        comments: commentsData,
        user: userData || undefined
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch post details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={fetchPostDetails} />;
  if (!post) return <ErrorMessage message="Post not found" />;

  return (
    <div className="container">
      <Link to="/" className="back-button">
        <span className="back-icon">←</span>
        Back to List
      </Link>

      <div className="detail-page">
        <div className="detail-container">
          {/* Левая часть - информация */}
          <div className="detail-image-section">
            <div 
              className="detail-main-image"
              style={{
                background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '120px',
                color: 'white'
              }}
            >
              📝
            </div>
            
            {post.user && (
              <div className="detail-section" style={{ borderBottom: 'none' }}>
                <h2 className="section-title">Author Information</h2>
                <table className="info-table">
                  <tbody>
                    <tr>
                      <th>Name</th>
                      <td>{post.user.name}</td>
                    </tr>
                    <tr>
                      <th>Username</th>
                      <td>@{post.user.username}</td>
                    </tr>
                    <tr>
                      <th>Email</th>
                      <td>{post.user.email}</td>
                    </tr>
                    <tr>
                      <th>Phone</th>
                      <td>{post.user.phone}</td>
                    </tr>
                    <tr>
                      <th>Website</th>
                      <td>{post.user.website}</td>
                    </tr>
                    <tr>
                      <th>Company</th>
                      <td>{post.user.company.name}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Правая часть - контент */}
          <div className="detail-content-section">
            <div className="detail-header">
              <h1 className="detail-title">{post.title}</h1>
              <div className="detail-meta">
                <div className="detail-stats">
                  <span className="stat-item">
                    <span>📅</span>
                    <span>Post #{post.id}</span>
                  </span>
                  <span className="stat-item">
                    <span>👤</span>
                    <span>User ID: {post.userId}</span>
                  </span>
                  <span className="stat-item">
                    <span>💬</span>
                    <span>{post.comments?.length || 0} comments</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h2 className="section-title">Content</h2>
              <div className="detail-description">
                <p>{post.body}</p>
              </div>
            </div>

            <div className="detail-section">
              <h2 className="section-title">Tags</h2>
              <div className="detail-tags">
                <span className="tag">Post</span>
                <span className="tag secondary">Blog</span>
                <span className="tag success">Published</span>
                <span className="tag">Article</span>
              </div>
            </div>

            {/* Комментарии */}
            <div className="detail-section" style={{ borderBottom: 'none' }}>
              <h2 className="section-title">
                Comments ({post.comments?.length || 0})
              </h2>
              {post.comments && post.comments.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {post.comments.map((comment: IComment) => (
                    <div
                      key={comment.id}
                      style={{
                        padding: '16px',
                        backgroundColor: '#f9fafb',
                        borderRadius: '8px',
                        border: '1px solid #e5e7eb'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <div style={{ fontWeight: '600', color: '#111827' }}>{comment.name}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>{comment.email}</div>
                      </div>
                      <p style={{ fontSize: '14px', color: '#4b5563', lineHeight: '1.6' }}>
                        {comment.body}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#6b7280' }}>No comments yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;