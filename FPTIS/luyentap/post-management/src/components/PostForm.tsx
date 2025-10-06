import React, { useState } from 'react';
import { Post } from '../types/post';
import { postService } from '../apis/postService';

interface PostFormProps {
  onPostCreated: (post: Post) => void;
}

const PostForm: React.FC<PostFormProps> = ({ onPostCreated }) => {
  // State cho form
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newPost: Post = {
          title,
          body,
          userId: 1 // Tạm thời hardcode userId
          ,
          id: 0
      };
      // Gọi service để tạo bài viết mới
      const createdPost = await postService.createPost(newPost);
      onPostCreated(createdPost);
      // Reset form
      setTitle('');
      setBody('');
      setError(null);
    } catch (error) {
      setError('Không thể tạo bài viết');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <div style={{ marginBottom: '10px' }}>
        <label>Tiêu đề:</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ marginLeft: '10px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Nội dung:</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          style={{ marginLeft: '10px' }}
        />
      </div>
      <button type="submit">Tạo bài viết</button>
    </form>
  );
};

export default PostForm;