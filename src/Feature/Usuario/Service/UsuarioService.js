import axiosInstance from '../../../Shared/Api/axiosInstance';

export const getUsuarios = async () => {
  const response = await axiosInstance.get('/users');
  return response.data;
};