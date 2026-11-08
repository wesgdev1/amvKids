import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Alert, Button, Form, Spinner, Table } from "react-bootstrap";
import Swal from "sweetalert2";
import { usePrestamo } from "../../domain/prestamos/usePrestamos";
import { PrestamoItemsForm } from "./PrestamoItemsForm";
import {
  BackBtn,
  CardStyled,
  CreateBtn,
  DetailWrapper,
  EmptyState,
  InfoBanner,
  ModelThumb,
  PairBadge,
  ProgressTrack,
  SectionHeader,
  StatCard,
  StateBadge,
  StatsRow,
  TableWrapper,
} from "./StyledComponents";
import {
  formatDateTime,
  getErrorMessage,
  getPrimaryImage,
  toItemsPayload,
} from "./utils";

export const PrestamoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    prestamo,
    loading,
    error,
    editPrestamo,
    addItems,
    toggleDevuelto,
    devolverTodos,
    removeItem,
    removePrestamo,
  } = usePrestamo(id);

  const [processingId, setProcessingId] = useState(null);
  const [showAddItems, setShowAddItems] = useState(false);
  const [newItems, setNewItems] = useState([]);
  const [addingItems, setAddingItems] = useState(false);
  const [onlyPending, setOnlyPending] = useState(false);

  const items = prestamo?.items ?? [];
  const { totalPares = 0, devueltos = 0, pendientes = 0 } =
    prestamo?.resumen || {};
  const percent = totalPares ? Math.round((devueltos / totalPares) * 100) : 0;

  const visibleItems = onlyPending ? items.filter((i) => !i.devuelto) : items;

  // Historial de movimientos para auditoría (agregados y devoluciones)
  const historial = useMemo(() => {
    if (!prestamo) return [];
    const eventos = [
      {
        key: "creado",
        fecha: prestamo.createdAt,
        icon: "bi-plus-circle-fill",
        color: "#390688",
        texto: `Préstamo #${prestamo.codigoPrestamo} creado para ${
          prestamo.user?.name || "tienda"
        }`,
      },
    ];
    (prestamo.items ?? []).forEach((item) => {
      // Pares agregados después de crear el préstamo
      if (
        new Date(item.createdAt).getTime() -
          new Date(prestamo.createdAt).getTime() >
        60000
      ) {
        eventos.push({
          key: `add-${item.id}`,
          fecha: item.createdAt,
          icon: "bi-bag-plus-fill",
          color: "#2563eb",
          texto: `Agregado: ${item.modelName} ${item.color || ""} talla ${item.size}`,
        });
      }
      if (item.devuelto && item.fechaDevolucion) {
        eventos.push({
          key: `dev-${item.id}`,
          fecha: item.fechaDevolucion,
          icon: "bi-check-circle-fill",
          color: "#16a34a",
          texto: `Devuelto: ${item.modelName} ${item.color || ""} talla ${item.size}`,
        });
      }
    });
    if (prestamo.state === "Cerrado" && prestamo.fechaCierre) {
      eventos.push({
        key: "cerrado",
        fecha: prestamo.fechaCierre,
        icon: "bi-lock-fill",
        color: "#16a34a",
        texto: "Préstamo cerrado: todos los pares devueltos",
      });
    }
    return eventos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }, [prestamo]);

  const showError = (err, fallback) =>
    Swal.fire({ icon: "error", title: "Error", text: getErrorMessage(err, fallback) });

  const handleToggle = async (item) => {
    setProcessingId(item.id);
    try {
      await toggleDevuelto(item.id, !item.devuelto);
    } catch (err) {
      showError(err, "No se pudo actualizar el par.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleDevolverTodos = async () => {
    const result = await Swal.fire({
      title: "¿Marcar todo como devuelto?",
      text: `Se marcarán ${pendientes} pares pendientes como devueltos y el préstamo quedará cerrado.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si",
      cancelButtonText: "No",
    });
    if (!result.isConfirmed) return;

    setProcessingId("all");
    try {
      await devolverTodos();
      Swal.fire({
        icon: "success",
        title: "Préstamo cerrado",
        text: "Todos los pares fueron marcados como devueltos.",
      });
    } catch (err) {
      showError(err, "No se pudieron devolver los pares.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleRemoveItem = async (item) => {
    const result = await Swal.fire({
      title: "¿Eliminar par?",
      text: `Se eliminará ${item.modelName} talla ${item.size} del préstamo. Úsalo solo si se registró por error.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!result.isConfirmed) return;

    setProcessingId(item.id);
    try {
      await removeItem(item.id);
    } catch (err) {
      showError(err, "No se pudo eliminar el par.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleAddItems = async () => {
    if (newItems.length === 0) return;
    setAddingItems(true);
    try {
      await addItems(toItemsPayload(newItems));
      setNewItems([]);
      setShowAddItems(false);
      Swal.fire({ icon: "success", title: "Pares agregados al préstamo" });
    } catch (err) {
      showError(err, "No se pudieron agregar los pares.");
    } finally {
      setAddingItems(false);
    }
  };

  const handleEditComments = async () => {
    const { value, isConfirmed } = await Swal.fire({
      title: "Observaciones",
      input: "textarea",
      inputValue: prestamo.comments || "",
      inputPlaceholder: "Notas del préstamo",
      showCancelButton: true,
      confirmButtonText: "Guardar",
      cancelButtonText: "Cancelar",
    });
    if (!isConfirmed) return;
    try {
      await editPrestamo({ comments: value });
    } catch (err) {
      showError(err, "No se pudieron guardar las observaciones.");
    }
  };

  const handleDeletePrestamo = async () => {
    const result = await Swal.fire({
      title: "¿Eliminar préstamo?",
      text: `Se eliminará el préstamo #${prestamo.codigoPrestamo} y todo su historial. Esta acción no se puede deshacer.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!result.isConfirmed) return;
    try {
      await removePrestamo();
      Swal.fire({ icon: "success", title: "Préstamo eliminado" });
      navigate("/profile/prestamos");
    } catch (err) {
      showError(err, "No se pudo eliminar el préstamo.");
    }
  };

  if (loading && !prestamo) {
    return (
      <DetailWrapper>
        <div style={{ textAlign: "center", padding: "4rem" }}>
          <Spinner style={{ color: "#390688" }} />
        </div>
      </DetailWrapper>
    );
  }

  if (error || !prestamo) {
    return (
      <DetailWrapper>
        <BackBtn onClick={() => navigate("/profile/prestamos")}>
          <i className="bi bi-arrow-left" /> Volver
        </BackBtn>
        <Alert variant="danger">{error || "Préstamo no encontrado."}</Alert>
      </DetailWrapper>
    );
  }

  return (
    <DetailWrapper>
      <BackBtn onClick={() => navigate("/profile/prestamos")}>
        <i className="bi bi-arrow-left" /> Volver a préstamos
      </BackBtn>

      <InfoBanner>
        <div>
          <div className="prestamo-code">Préstamo #{prestamo.codigoPrestamo}</div>
          <div className="prestamo-meta">
            <span>
              <i className="bi bi-shop" /> {prestamo.user?.name || "—"}
              {prestamo.user?.codigo ? ` (#${prestamo.user.codigo})` : ""}
            </span>
            {prestamo.user?.celular && (
              <span>
                <i className="bi bi-telephone" /> {prestamo.user.celular}
              </span>
            )}
            {prestamo.user?.email && (
              <span>
                <i className="bi bi-envelope" /> {prestamo.user.email}
              </span>
            )}
            <span>
              <i className="bi bi-calendar-event" /> Prestado:{" "}
              {formatDateTime(prestamo.fechaPrestamo)}
            </span>
            <span>
              <i className="bi bi-clock-history" /> Registrado:{" "}
              {formatDateTime(prestamo.createdAt)}
            </span>
            {prestamo.fechaCierre && (
              <span>
                <i className="bi bi-lock" /> Cerrado:{" "}
                {formatDateTime(prestamo.fechaCierre)}
              </span>
            )}
          </div>
        </div>

        <div className="banner-actions">
          <StateBadge
            $state={prestamo.state}
            style={{ fontSize: "0.85rem", padding: "0.4rem 1rem" }}
          >
            {prestamo.state === "Cerrado" ? "● Cerrado" : "● Activo"}
          </StateBadge>
          <Button size="sm" variant="outline-light" onClick={handleDeletePrestamo}>
            <i className="bi bi-trash me-1" /> Eliminar préstamo
          </Button>
        </div>
      </InfoBanner>

      <StatsRow>
        <StatCard>
          <div className="stat-value">{totalPares}</div>
          <div className="stat-label">Pares prestados</div>
        </StatCard>
        <StatCard $variant="closed">
          <div className="stat-value">{devueltos}</div>
          <div className="stat-label">Devueltos</div>
        </StatCard>
        <StatCard $variant="pending">
          <div className="stat-value">{pendientes}</div>
          <div className="stat-label">Pendientes</div>
        </StatCard>
        <StatCard $variant="active">
          <div className="stat-value">{percent}%</div>
          <div className="stat-label">Avance devolución</div>
        </StatCard>
      </StatsRow>

      <CardStyled>
        <div className="card-title" style={{ justifyContent: "space-between" }}>
          <span>
            <i className="bi bi-chat-left-text me-2" />
            Observaciones
          </span>
          <Button size="sm" variant="outline-secondary" onClick={handleEditComments}>
            <i className="bi bi-pencil" /> Editar
          </Button>
        </div>
        <p style={{ margin: 0, color: prestamo.comments ? "#1f2937" : "#9ca3af" }}>
          {prestamo.comments || "Sin observaciones."}
        </p>
      </CardStyled>

      <CardStyled>
        <SectionHeader>
          <h4>
            <i className="bi bi-box-seam" />
            Pares prestados
          </h4>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <Form.Check
              type="switch"
              id="only-pending"
              label="Solo pendientes"
              checked={onlyPending}
              onChange={(e) => setOnlyPending(e.target.checked)}
              style={{ alignSelf: "center", fontSize: "0.85rem" }}
            />
            <Button
              size="sm"
              variant="outline-primary"
              onClick={() => setShowAddItems((v) => !v)}
            >
              <i className="bi bi-bag-plus" /> Agregar pares
            </Button>
            {pendientes > 0 && (
              <Button
                size="sm"
                variant="success"
                onClick={handleDevolverTodos}
                disabled={processingId === "all"}
              >
                {processingId === "all" ? (
                  <Spinner size="sm" />
                ) : (
                  <>
                    <i className="bi bi-check2-all" /> Devolver todos
                  </>
                )}
              </Button>
            )}
          </div>
        </SectionHeader>

        <ProgressTrack $percent={percent} style={{ marginBottom: "1.25rem" }}>
          <div />
        </ProgressTrack>

        {showAddItems && (
          <CardStyled style={{ background: "#faf5ff" }}>
            <div className="card-title">
              <i className="bi bi-bag-plus" />
              Agregar más pares a este préstamo
            </div>
            <PrestamoItemsForm items={newItems} setItems={setNewItems} />
            <div style={{ textAlign: "right", marginTop: "1rem" }}>
              <Button
                variant="outline-secondary"
                className="me-2"
                onClick={() => {
                  setNewItems([]);
                  setShowAddItems(false);
                }}
              >
                Cancelar
              </Button>
              <CreateBtn
                onClick={handleAddItems}
                disabled={addingItems || newItems.length === 0}
              >
                {addingItems ? <Spinner size="sm" /> : "Guardar pares"}
              </CreateBtn>
            </div>
          </CardStyled>
        )}

        {visibleItems.length === 0 ? (
          <EmptyState>
            <div className="empty-icon">👟</div>
            <p>
              {onlyPending
                ? "No hay pares pendientes por devolver."
                : "Este préstamo no tiene pares."}
            </p>
          </EmptyState>
        ) : (
          <TableWrapper>
            <Table hover responsive>
              <thead>
                <tr>
                  <th></th>
                  <th>Modelo</th>
                  <th>Color</th>
                  <th>Talla</th>
                  <th>Prestado</th>
                  <th>Estado</th>
                  <th>Devuelto el</th>
                  <th>Observación</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {visibleItems.map((item) => {
                  const image = getPrimaryImage(item.model);
                  const processing = processingId === item.id;
                  return (
                    <tr key={item.id} className={item.devuelto ? "devuelto" : ""}>
                      <td>
                        {image && <ModelThumb src={image} alt={item.modelName} />}
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{item.modelName}</div>
                        {item.model?.reference && (
                          <small className="text-muted">
                            Ref {item.model.reference}
                          </small>
                        )}
                      </td>
                      <td>{item.color || "—"}</td>
                      <td style={{ fontWeight: 700 }}>{item.size}</td>
                      <td>{formatDateTime(item.createdAt)}</td>
                      <td>
                        <PairBadge $devuelto={item.devuelto}>
                          {item.devuelto ? "✔ Devuelto" : "⏳ Pendiente"}
                        </PairBadge>
                      </td>
                      <td>{formatDateTime(item.fechaDevolucion)}</td>
                      <td>{item.comments || "—"}</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <Button
                          size="sm"
                          variant={item.devuelto ? "outline-warning" : "success"}
                          disabled={processing}
                          onClick={() => handleToggle(item)}
                          className="me-1"
                          title={
                            item.devuelto
                              ? "Marcar como pendiente"
                              : "Marcar como devuelto"
                          }
                        >
                          {processing ? (
                            <Spinner size="sm" />
                          ) : item.devuelto ? (
                            <i className="bi bi-arrow-counterclockwise" />
                          ) : (
                            <>
                              <i className="bi bi-check-lg" /> Devuelto
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          disabled={processing}
                          onClick={() => handleRemoveItem(item)}
                          title="Eliminar par (registro erróneo)"
                        >
                          <i className="bi bi-trash" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </TableWrapper>
        )}
      </CardStyled>

      <CardStyled>
        <div className="card-title">
          <i className="bi bi-clock-history" />
          Historial del préstamo
        </div>
        {historial.map((evento) => (
          <div
            key={evento.key}
            style={{
              display: "flex",
              gap: "0.75rem",
              alignItems: "flex-start",
              padding: "0.5rem 0",
              borderBottom: "1px dashed #e5e7eb",
            }}
          >
            <i className={`bi ${evento.icon}`} style={{ color: evento.color }} />
            <div style={{ flex: 1, fontSize: "0.88rem" }}>{evento.texto}</div>
            <small className="text-muted" style={{ whiteSpace: "nowrap" }}>
              {formatDateTime(evento.fecha)}
            </small>
          </div>
        ))}
      </CardStyled>
    </DetailWrapper>
  );
};
