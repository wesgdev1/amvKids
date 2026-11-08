import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Alert, Button, Form, Table } from "react-bootstrap";
import { Typeahead } from "react-bootstrap-typeahead";
import "react-bootstrap-typeahead/css/Typeahead.css";
import { useModelsFilter } from "../../domain/models/useModels";
import {
  ItemsFormGrid,
  LabelStyled,
  ModelThumb,
  TableWrapper,
} from "./StyledComponents";
import { getPrimaryImage } from "./utils";

const modelLabel = (model) =>
  `${model.name}${model.color ? ` - ${model.color}` : ""}${
    model.reference ? ` (Ref ${model.reference})` : ""
  }`;

// Formulario para armar la lista de pares a prestar.
// `items` y `setItems` los controla el componente padre.
export const PrestamoItemsForm = ({ items, setItems }) => {
  const { data: models, loading: loadingModels } = useModelsFilter();

  const [selectedModel, setSelectedModel] = useState([]);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState("");
  const [itemError, setItemError] = useState("");

  const model = selectedModel[0];

  // Tallas disponibles según el stock del modelo seleccionado
  const sizes = useMemo(() => {
    if (!model?.stocks?.length) return [];
    return [...new Set(model.stocks.map((s) => s.size))].sort((a, b) => a - b);
  }, [model]);

  const stockBySize = (s) =>
    model?.stocks
      ?.filter((stock) => stock.size === Number(s))
      .reduce((acc, stock) => acc + stock.quantity, 0) ?? 0;

  const totalPares = items.reduce((acc, item) => acc + Number(item.quantity), 0);

  const handleModelChange = (selected) => {
    setSelectedModel(selected);
    setColor(selected[0]?.color || "");
    setSize("");
    setItemError("");
  };

  const handleAddItem = () => {
    setItemError("");
    if (!model) return setItemError("Selecciona un modelo.");
    if (!size) return setItemError("Selecciona la talla.");
    if (!quantity || Number(quantity) <= 0)
      return setItemError("La cantidad debe ser mayor a 0.");

    setItems((prev) => {
      // Si ya existe el mismo modelo/color/talla, se suma la cantidad
      const index = prev.findIndex(
        (item) =>
          item.modelId === model.id &&
          Number(item.size) === Number(size) &&
          (item.color || "") === (color || "") &&
          (item.comments || "") === (comments || "")
      );
      if (index >= 0) {
        const copy = [...prev];
        copy[index] = {
          ...copy[index],
          quantity: Number(copy[index].quantity) + Number(quantity),
        };
        return copy;
      }
      return [
        ...prev,
        {
          key: `${model.id}-${size}-${Date.now()}`,
          modelId: model.id,
          modelName: model.name,
          color: color.trim() || model.color || "",
          size: Number(size),
          quantity: Number(quantity),
          comments: comments.trim(),
          image: getPrimaryImage(model),
        },
      ];
    });

    setSize("");
    setQuantity(1);
    setComments("");
  };

  const handleRemoveItem = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  return (
    <div>
      {itemError && (
        <Alert variant="warning" onClose={() => setItemError("")} dismissible>
          {itemError}
        </Alert>
      )}

      <ItemsFormGrid>
        <Form.Group>
          <LabelStyled>Modelo *</LabelStyled>
          <Typeahead
            id="prestamo-model-typeahead"
            labelKey={modelLabel}
            options={models || []}
            selected={selectedModel}
            onChange={handleModelChange}
            placeholder={loadingModels ? "Cargando modelos..." : "Buscar modelo..."}
            disabled={loadingModels}
            emptyLabel="No se encontraron modelos"
            renderMenuItemChildren={(option) => (
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {getPrimaryImage(option) && (
                  <ModelThumb
                    src={getPrimaryImage(option)}
                    alt={option.name}
                    style={{ width: 30, height: 30 }}
                  />
                )}
                <span>{modelLabel(option)}</span>
              </div>
            )}
          />
        </Form.Group>

        <Form.Group>
          <LabelStyled>Color</LabelStyled>
          <Form.Control
            type="text"
            placeholder="Color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </Form.Group>

        <Form.Group>
          <LabelStyled>Talla *</LabelStyled>
          {sizes.length > 0 ? (
            <Form.Select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Talla</option>
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s} (stock {stockBySize(s)})
                </option>
              ))}
            </Form.Select>
          ) : (
            <Form.Control
              type="number"
              placeholder="Ej: 28"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            />
          )}
        </Form.Group>

        <Form.Group>
          <LabelStyled>Cant.</LabelStyled>
          <Form.Control
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </Form.Group>

        <Form.Group>
          <LabelStyled>Observación</LabelStyled>
          <Form.Control
            type="text"
            placeholder="Opcional"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
          />
        </Form.Group>

        <Button
          variant="outline-primary"
          onClick={handleAddItem}
          style={{ fontWeight: 600, borderRadius: "8px", whiteSpace: "nowrap" }}
        >
          <i className="bi bi-plus-lg" /> Agregar
        </Button>
      </ItemsFormGrid>

      {items.length > 0 && (
        <TableWrapper style={{ marginTop: "1.25rem" }}>
          <Table hover size="sm">
            <thead>
              <tr>
                <th></th>
                <th>Modelo</th>
                <th>Color</th>
                <th>Talla</th>
                <th>Cantidad</th>
                <th>Observación</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.key}>
                  <td>
                    {item.image && <ModelThumb src={item.image} alt={item.modelName} />}
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.modelName}</td>
                  <td>{item.color || "—"}</td>
                  <td>{item.size}</td>
                  <td>{item.quantity}</td>
                  <td>{item.comments || "—"}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => handleRemoveItem(item.key)}
                    >
                      <i className="bi bi-trash" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div style={{ textAlign: "right", fontWeight: 700, color: "#390688" }}>
            Total: {totalPares} par{totalPares !== 1 ? "es" : ""}
          </div>
        </TableWrapper>
      )}
    </div>
  );
};

PrestamoItemsForm.propTypes = {
  items: PropTypes.array.isRequired,
  setItems: PropTypes.func.isRequired,
};

