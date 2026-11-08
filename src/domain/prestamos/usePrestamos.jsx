import { useEffect, useState } from "react";
import {
  getAllPrestamos,
  getTiendasAliadas,
  createPrestamo,
  getPrestamoById,
  updatePrestamo,
  deletePrestamo,
  addItemsPrestamo,
  devolverItemPrestamo,
  devolverTodosPrestamo,
  removeItemPrestamo,
} from "../../api/prestamos/prestamos";

// Listado de préstamos + creación
export const usePrestamos = (filters = {}) => {
  const [prestamos, setPrestamos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPrestamos = async () => {
    setLoading(true);
    setError("");
    try {
      const params = {
        ...(filters.state && { state: filters.state }),
        ...(filters.userId && { userId: filters.userId }),
      };
      const response = await getAllPrestamos(params);
      setPrestamos(response.data || []);
    } catch {
      setError("No se pudieron cargar los préstamos.");
    } finally {
      setLoading(false);
    }
  };

  const addPrestamo = async (payload) => {
    const response = await createPrestamo(payload);
    await fetchPrestamos();
    return response;
  };

  useEffect(() => {
    fetchPrestamos();
  }, [filters.state, filters.userId]);

  return { prestamos, loading, error, fetchPrestamos, addPrestamo };
};

// Tiendas aliadas para el formulario
export const useTiendasAliadas = () => {
  const [tiendas, setTiendas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTiendas = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getTiendasAliadas();
      setTiendas(response.data || []);
    } catch {
      setError("No se pudieron cargar las tiendas aliadas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTiendas();
  }, []);

  return { tiendas, loading, error, fetchTiendas };
};

// Detalle de un préstamo + acciones sobre sus pares
export const usePrestamo = (id) => {
  const [prestamo, setPrestamo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPrestamo = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getPrestamoById(id);
      setPrestamo(response.data);
    } catch {
      setError("No se pudo cargar el préstamo.");
    } finally {
      setLoading(false);
    }
  };

  // Las acciones devuelven el préstamo actualizado, así evitamos otra petición
  const editPrestamo = async (payload) => {
    const response = await updatePrestamo(id, payload);
    setPrestamo(response.data);
    return response;
  };

  const addItems = async (items) => {
    const response = await addItemsPrestamo(id, { items });
    setPrestamo(response.data);
    return response;
  };

  const toggleDevuelto = async (itemId, devuelto) => {
    const response = await devolverItemPrestamo(id, itemId, { devuelto });
    setPrestamo(response.data);
    return response;
  };

  const devolverTodos = async () => {
    const response = await devolverTodosPrestamo(id);
    setPrestamo(response.data);
    return response;
  };

  const removeItem = async (itemId) => {
    const response = await removeItemPrestamo(id, itemId);
    setPrestamo(response.data);
    return response;
  };

  const removePrestamo = async () => {
    return deletePrestamo(id);
  };

  useEffect(() => {
    if (id) fetchPrestamo();
  }, [id]);

  return {
    prestamo,
    loading,
    error,
    fetchPrestamo,
    editPrestamo,
    addItems,
    toggleDevuelto,
    devolverTodos,
    removeItem,
    removePrestamo,
  };
};
