export const formatDateTime = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Valor para <input type="datetime-local"> en hora local
export const toDateTimeLocal = (date = new Date()) => {
  const d = new Date(date);
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 16);
};

export const getPrimaryImage = (model) =>
  model?.images?.find((img) => img.isPrimary)?.url || model?.images?.[0]?.url;

export const getErrorMessage = (err, fallback) =>
  err?.response?.data?.message || err?.message || fallback;

// Convierte los items del formulario al formato que espera el backend
export const toItemsPayload = (items) =>
  items.map(({ modelId, modelName, color, size, quantity, comments }) => ({
    modelId,
    modelName,
    color: color || undefined,
    size,
    quantity,
    comments: comments || undefined,
  }));
