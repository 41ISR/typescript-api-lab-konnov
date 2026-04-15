import { apiClient } from './ApiClient';
import type { IPost, IComment, IUser, IPostQueryParams } from '../types';

// Получить список постов с пагинацией
export const getPosts = async (params?: IPostQueryParams): Promise<IPost[]> => {
  return apiClient.get<IPost[]>('/posts', params);
};

// Получить один пост по ID
export const getPostById = async (id: number): Promise<IPost> => {
  return apiClient.getById<IPost>('/posts', id);
};

// Получить комментарии к посту
export const getCommentsByPostId = async (postId: number): Promise<IComment[]> => {
  return apiClient.get<IComment[]>(`/posts/${postId}/comments`);
};

// Получить пользователя по ID
export const getUserById = async (userId: number): Promise<IUser> => {
  return apiClient.getById<IUser>('/users', userId);
};

// Поиск постов
export const searchPosts = async (query: string): Promise<IPost[]> => {
  return apiClient.get<IPost[]>('/posts', { q: query });
};