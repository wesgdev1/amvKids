import { instance as http } from "../http";

export const getAllPrestamos = async (params = {}) => {
  try {
    const { data: response } = await http.get(`/prestamos`, { params });
    return { data: response.data };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getTiendasAliadas = async () => {
  try {
    const { data: response } = await http.get(`/prestamos/tiendas-aliadas`);
    return { data: response.data };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const createPrestamo = async (payload) => {
  try {
    const { data: response } = await http.post(`/prestamos`, payload);
    return { data: response.data, message: response.message };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getPrestamoById = async (id) => {
  try {
    const { data: response } = await http.get(`/prestamos/${id}`);
    return { data: response.data };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const updatePrestamo = async (id, payload) => {
  try {
    const { data: response } = await http.patch(`/prestamos/${id}`, payload);
    return { data: response.data };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const deletePrestamo = async (id) => {
  try {
    const { data: response } = await http.delete(`/prestamos/${id}`);
    return { data: response?.data };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const addItemsPrestamo = async (id, payload) => {
  try {
    const { data: response } = await http.post(`/prestamos/${id}/items`, payload);
    return { data: response.data, message: response.message };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const devolverItemPrestamo = async (id, itemId, payload = {}) => {
  try {
    const { data: response } = await http.patch(
      `/prestamos/${id}/items/${itemId}/devolver`,
      payload
    );
    return { data: response.data, message: response.message };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const devolverTodosPrestamo = async (id, payload = {}) => {
  try {
    const { data: response } = await http.patch(
      `/prestamos/${id}/devolver-todos`,
      payload
    );
    return { data: response.data, message: response.message };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const removeItemPrestamo = async (id, itemId) => {
  try {
    const { data: response } = await http.delete(
      `/prestamos/${id}/items/${itemId}`
    );
    return { data: response.data };
  } catch (error) {
    return Promise.reject(error);
  }
};
