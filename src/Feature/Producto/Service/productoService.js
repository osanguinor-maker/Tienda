import axiosInstance from '../../../Shared/Api/axiosInstance';

export const getProductos = async () => {
  const response = await axiosInstance.get('/products');
  return response.data;
};

export const getProductoPorId = async (id) => {
  const response = await axiosInstance.get(`/products/${id}`);
  return response.data;
};