import React, { useState, useEffect } from 'react';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import { Post } from './types/post';
import { postService } from './apis/postService';
import './App.css';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await postService.getPost();
      setPosts(data);
      setError(null);
    } catch (error) {
      setError('Không thể tải danh sách bài viết');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePostCreated = async (newPost: Post) => {
    try {
      const createdPost = await postService.createPost(newPost);
      setPosts([...posts, createdPost]);
    } catch (error) {
      setError('Không thể tạo bài viết mới');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await postService.deletePost(id);
      setPosts(posts.filter(post => post.id !== id));
    } catch (error) {
      setError('Không thể xóa bài viết');
    }
  };

  if (loading) return <div>Đang tải...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="App">
      <header className="App-header">
        <h1>Quản lý bài viết</h1>
      </header>
      <main style={{ padding: '20px' }}>
        <PostForm onPostCreated={handlePostCreated} />
        <PostList posts={posts} onDelete={handleDelete} />
      </main>
    </div>
  );
};

export default App;