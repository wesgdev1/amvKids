import { useMemo } from "react";
import PropTypes from "prop-types";
import { Typeahead } from "react-bootstrap-typeahead";
import "react-bootstrap-typeahead/css/Typeahead.css";
import { ModelThumb } from "./StyledComponents";
import { getPrimaryImage } from "./utils";

const modeloLabel = (modelo) =>
  `${modelo.name}${modelo.color ? ` - ${modelo.color}` : ""}${
    modelo.reference ? ` (Ref ${modelo.reference})` : ""
  }`;

// Lista de modelos que aparecen en algún préstamo (sin repetir)
const getModelosPrestados = (prestamos) => {
  const byId = new Map();
  prestamos.forEach((prestamo) => {
    (prestamo.items || []).forEach((item) => {
      if (!item.modelId || byId.has(item.modelId)) return;
      byId.set(item.modelId, {
        id: item.modelId,
        name: item.model?.name || item.modelName || "Modelo",
        color: item.model?.color || item.color,
        reference: item.model?.reference,
        images: item.model?.images,
      });
    });
  });
  return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name));
};

// Selector de modelo prestado con búsqueda mientras se escribe.
// `value` es el modelId ("" = todos) y `onChange` recibe el modelId.
export const ModeloPrestadoSelect = ({ id, prestamos, value, onChange, loading }) => {
  const modelos = useMemo(() => getModelosPrestados(prestamos), [prestamos]);
  const selected = modelos.filter((modelo) => modelo.id === value);

  return (
    <Typeahead
      id={id}
      labelKey={modeloLabel}
      options={modelos}
      selected={selected}
      onChange={(items) => onChange(items[0]?.id || "")}
      placeholder={
        loading ? "Cargando modelos..." : "Todos los modelos (escribe para buscar)"
      }
      disabled={loading}
      emptyLabel="Ese modelo no aparece en ningún préstamo"
      clearButton
      renderMenuItemChildren={(modelo) => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          {getPrimaryImage(modelo) && (
            <ModelThumb
              src={getPrimaryImage(modelo)}
              alt={modelo.name}
              style={{ width: 30, height: 30 }}
            />
          )}
          <span>{modeloLabel(modelo)}</span>
        </div>
      )}
    />
  );
};

ModeloPrestadoSelect.propTypes = {
  id: PropTypes.string.isRequired,
  prestamos: PropTypes.array.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
