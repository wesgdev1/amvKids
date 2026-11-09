import PropTypes from "prop-types";
import { Typeahead } from "react-bootstrap-typeahead";
import "react-bootstrap-typeahead/css/Typeahead.css";

const tiendaLabel = (tienda) =>
  `${tienda.name}${tienda.codigo ? ` (#${tienda.codigo})` : ""}`;

// Selector de tienda aliada con búsqueda mientras se escribe.
// `value` es el id de la tienda ("" = ninguna) y `onChange` recibe el id.
export const TiendaSelect = ({
  id,
  tiendas,
  value,
  onChange,
  placeholder = "Buscar tienda aliada...",
  loading = false,
  disabled = false,
  isInvalid = false,
}) => {
  const selected = tiendas.filter((tienda) => tienda.id === value);

  return (
    <Typeahead
      id={id}
      labelKey={tiendaLabel}
      options={tiendas}
      selected={selected}
      onChange={(items) => onChange(items[0]?.id || "")}
      placeholder={loading ? "Cargando tiendas..." : placeholder}
      disabled={disabled || loading}
      emptyLabel="No se encontraron tiendas"
      clearButton
      isInvalid={isInvalid}
      renderMenuItemChildren={(tienda) => (
        <div>
          <div style={{ fontWeight: 600 }}>{tiendaLabel(tienda)}</div>
          {(tienda.celular || tienda.email) && (
            <small className="text-muted">
              {[tienda.celular, tienda.email].filter(Boolean).join(" · ")}
            </small>
          )}
        </div>
      )}
    />
  );
};

TiendaSelect.propTypes = {
  id: PropTypes.string.isRequired,
  tiendas: PropTypes.array.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  isInvalid: PropTypes.bool,
};
