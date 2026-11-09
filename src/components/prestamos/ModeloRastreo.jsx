import { useMemo } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { Table } from "react-bootstrap";
import { CardStyled, PairBadge, TableWrapper } from "./StyledComponents";
import { formatDateTime } from "./utils";

// Muestra quién tiene en su poder un modelo y quién lo tuvo (ya devuelto).
// Recibe todos los préstamos (activos y cerrados) para no perder historial.
export const ModeloRastreo = ({ prestamos, modelId }) => {
  const navigate = useNavigate();

  const filas = useMemo(() => {
    const rows = [];
    prestamos.forEach((prestamo) => {
      (prestamo.items || [])
        .filter((item) => item.modelId === modelId)
        .forEach((item) => rows.push({ ...item, prestamo }));
    });
    return rows;
  }, [prestamos, modelId]);

  const enPoder = filas
    .filter((fila) => !fila.devuelto)
    .sort(
      (a, b) => new Date(b.prestamo.fechaPrestamo) - new Date(a.prestamo.fechaPrestamo)
    );
  const devueltos = filas
    .filter((fila) => fila.devuelto)
    .sort((a, b) => new Date(b.fechaDevolucion) - new Date(a.fechaDevolucion));

  const nombreModelo = filas[0]
    ? `${filas[0].modelName}${filas[0].color ? ` - ${filas[0].color}` : ""}`
    : "";

  const renderTabla = (rows, devuelto) => (
    <TableWrapper>
      <Table hover size="sm">
        <thead>
          <tr>
            <th>Tienda</th>
            <th>Préstamo</th>
            <th>Talla</th>
            <th>Prestado</th>
            {devuelto && <th>Devuelto</th>}
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((fila) => (
            <tr
              key={fila.id}
              className="clickable"
              onClick={() => navigate(`/profile/prestamos/${fila.prestamo.id}`)}
            >
              <td style={{ fontWeight: 600 }}>{fila.prestamo.user?.name || "—"}</td>
              <td style={{ color: "#390688", fontWeight: 700 }}>
                #{fila.prestamo.codigoPrestamo}
              </td>
              <td style={{ fontWeight: 700 }}>{fila.size}</td>
              <td>{formatDateTime(fila.prestamo.fechaPrestamo)}</td>
              {devuelto && <td>{formatDateTime(fila.fechaDevolucion)}</td>}
              <td>
                <PairBadge $devuelto={fila.devuelto}>
                  {fila.devuelto ? "✔ Devuelto" : "⏳ En su poder"}
                </PairBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </TableWrapper>
  );

  return (
    <CardStyled style={{ background: "#faf5ff" }}>
      <div className="card-title">
        <i className="bi bi-search" />
        Rastreo del modelo: {nombreModelo}
      </div>

      <h6 style={{ fontWeight: 700, color: "#92400e" }}>
        <i className="bi bi-hourglass-split me-1" />
        Lo tienen ahora ({enPoder.length} par{enPoder.length !== 1 ? "es" : ""})
      </h6>
      {enPoder.length === 0 ? (
        <p className="text-muted" style={{ fontSize: "0.88rem" }}>
          Ninguna tienda tiene este modelo en su poder.
        </p>
      ) : (
        renderTabla(enPoder, false)
      )}

      <h6 style={{ fontWeight: 700, color: "#166534", marginTop: "1.25rem" }}>
        <i className="bi bi-check-circle me-1" />
        Lo tuvieron ({devueltos.length} par{devueltos.length !== 1 ? "es" : ""})
      </h6>
      {devueltos.length === 0 ? (
        <p className="text-muted" style={{ fontSize: "0.88rem", margin: 0 }}>
          Aún no hay devoluciones de este modelo.
        </p>
      ) : (
        renderTabla(devueltos, true)
      )}
    </CardStyled>
  );
};

ModeloRastreo.propTypes = {
  prestamos: PropTypes.array.isRequired,
  modelId: PropTypes.string.isRequired,
};
