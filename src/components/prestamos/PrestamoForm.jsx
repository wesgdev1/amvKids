import { useState } from "react";
import PropTypes from "prop-types";
import { Alert, Button, Form, Modal, Spinner } from "react-bootstrap";
import { useTiendasAliadas } from "../../domain/prestamos/usePrestamos";
import { PrestamoItemsForm } from "./PrestamoItemsForm";
import { CardStyled, CreateBtn, LabelStyled } from "./StyledComponents";
import { getErrorMessage, toDateTimeLocal, toItemsPayload } from "./utils";

export const PrestamoForm = ({ show, onHide, onSubmit }) => {
  const { tiendas, loading: loadingTiendas, error: errorTiendas } =
    useTiendasAliadas();

  const [userId, setUserId] = useState("");
  const [fechaPrestamo, setFechaPrestamo] = useState(toDateTimeLocal());
  const [comments, setComments] = useState("");
  const [items, setItems] = useState([]);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const resetForm = () => {
    setUserId("");
    setFechaPrestamo(toDateTimeLocal());
    setComments("");
    setItems([]);
    setFormError("");
  };

  const handleClose = () => {
    if (formLoading) return;
    resetForm();
    onHide();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!userId) return setFormError("Selecciona la tienda aliada.");
    if (items.length === 0)
      return setFormError("Agrega al menos un modelo al préstamo.");

    setFormLoading(true);
    try {
      await onSubmit({
        userId,
        fechaPrestamo: fechaPrestamo
          ? new Date(fechaPrestamo).toISOString()
          : undefined,
        comments: comments.trim() || undefined,
        items: toItemsPayload(items),
      });
      resetForm();
      onHide();
    } catch (err) {
      setFormError(getErrorMessage(err, "Error al crear el préstamo."));
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="xl" centered backdrop="static">
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title style={{ color: "#390688", fontWeight: 700 }}>
            <i className="bi bi-box-arrow-up-right me-2" />
            Nuevo préstamo
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {formError && (
            <Alert variant="danger" onClose={() => setFormError("")} dismissible>
              {formError}
            </Alert>
          )}
          {errorTiendas && <Alert variant="danger">{errorTiendas}</Alert>}

          <CardStyled style={{ marginBottom: "1.25rem" }}>
            <div className="card-title">
              <i className="bi bi-shop" />
              Datos del préstamo
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1rem",
              }}
            >
              <Form.Group>
                <LabelStyled>Tienda aliada *</LabelStyled>
                <Form.Select
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  disabled={loadingTiendas}
                  required
                >
                  <option value="">
                    {loadingTiendas ? "Cargando..." : "Selecciona una tienda"}
                  </option>
                  {tiendas.map((tienda) => (
                    <option key={tienda.id} value={tienda.id}>
                      {tienda.name}
                      {tienda.codigo ? ` (#${tienda.codigo})` : ""}
                    </option>
                  ))}
                </Form.Select>
                {!loadingTiendas && tiendas.length === 0 && (
                  <Form.Text muted>No hay tiendas aliadas activas.</Form.Text>
                )}
              </Form.Group>

              <Form.Group>
                <LabelStyled>Fecha y hora del préstamo</LabelStyled>
                <Form.Control
                  type="datetime-local"
                  value={fechaPrestamo}
                  onChange={(e) => setFechaPrestamo(e.target.value)}
                />
              </Form.Group>
            </div>

            <Form.Group style={{ marginTop: "1rem" }}>
              <LabelStyled>Observaciones</LabelStyled>
              <Form.Control
                as="textarea"
                rows={2}
                placeholder="Notas para auditoría (opcional)"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
              />
            </Form.Group>
          </CardStyled>

          <CardStyled style={{ marginBottom: 0 }}>
            <div className="card-title">
              <i className="bi bi-bag-plus" />
              Modelos a prestar
            </div>
            <PrestamoItemsForm items={items} setItems={setItems} />
          </CardStyled>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="outline-secondary" onClick={handleClose} disabled={formLoading}>
            Cancelar
          </Button>
          <CreateBtn type="submit" disabled={formLoading}>
            {formLoading ? (
              <>
                <Spinner size="sm" className="me-2" />
                Guardando...
              </>
            ) : (
              "Crear préstamo"
            )}
          </CreateBtn>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

PrestamoForm.propTypes = {
  show: PropTypes.bool.isRequired,
  onHide: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};
