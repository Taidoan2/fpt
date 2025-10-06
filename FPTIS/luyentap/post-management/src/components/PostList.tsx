import { Post } from "../types/post"

interface PostListProps {
    posts: Post[];
    onDelete: (id: number) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDelete }) => {
    return (
        <div>
            <h1>Danh sách bai viet</h1>
            {posts.map(post => (
                <div key={post.id} style={{
                    border: '1px solid #ccc',
                    padding: '10px',
                    margin: '10px 0'
                }}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                    <button onClick={() => onDelete(post.id)}>Xoa</button>
                </div>
            ))}
        </div>
    )
}

export default PostList