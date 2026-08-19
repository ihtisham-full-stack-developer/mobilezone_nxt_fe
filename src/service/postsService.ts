import axiosInstance from './axiosInstance';

export const fetchPosts = async () => {
  const response = await axiosInstance.get('/posts');
  return response.data;
}; 