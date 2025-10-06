import axios from "axios";
import { Post } from "../types/post";


const axiosInstance = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
    
});

class PostService { 
    async getPost(): Promise<Post[]> {
        try {
            const response = await axiosInstance.get<Post[]>('/posts');
            return response.data;
        } catch (error) {
            console.error('loi khi lay danh sach')
            throw error;
        }
    }

    async createPost(post: Post): Promise<Post> {
        try {
            const response = await axiosInstance.post<Post>('/posts', post);
            return response.data;
        } catch (error) {
            console.error('loi khi tao bai viet')
            throw error;
        }
    }

    async updatePost(post: Post): Promise<Post> {
        try {
            const response = await axiosInstance.put<Post>(`/posts/${post.id}`, post);
            return response.data;
        } catch (error) {
            console.error('loi khi cap nhat bai viet')
            throw error;
        }
    }

    async deletePost(id: number): Promise<void> {
        try {
            await axiosInstance.delete(`/posts/${id}`);
        } catch (error) {
            console.error('loi khi xoa bai viet')
            throw error;
        }
    }
}

export const postService = new PostService();