import { axiosInstance } from '@/lib/axios/instance';

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export const postsApi = {
  // Get all posts
  getPosts: async (limit?: number): Promise<Post[]> => {
    const params = limit ? { _limit: limit } : {};
    const response = await axiosInstance.get<Post[]>('/posts', { params });
    return response.data;
  },

  // Get single post by ID
  getPost: async (id: number): Promise<Post> => {
    const response = await axiosInstance.get<Post>(`/posts/${id}`);
    return response.data;
  },

  // Create new post
  createPost: async (post: Omit<Post, 'id'>): Promise<Post> => {
    const response = await axiosInstance.post<Post>('/posts', post);
    return response.data;
  },

  // Update post
  updatePost: async (id: number, post: Partial<Post>): Promise<Post> => {
    const response = await axiosInstance.put<Post>(`/posts/${id}`, post);
    return response.data;
  },

  // Delete post
  deletePost: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/posts/${id}`);
  },
};

