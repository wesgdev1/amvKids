import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { Button, Table } from "react-bootstrap";
import { ProgressTrack, StateBadge, TableWrapper } from "./StyledComponents";
import { formatDateTime } from "./utils";

export const PrestamosTable = ({ prestamos }) => {
  const navigate = useNavigate();

  const goToDetail = (id) => navigate(`/profile/prestamos/${id}`);

  return (
    <TableWrapper>
      <Table hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Tienda aliada</th>
            <th>Fecha préstamo</th>
            <th>Pares</th>
            <th>Devueltos</th>
            <th>Estado</th>
            <th>Cierre</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {prestamos.map((prestamo) => {
            const { totalPares = 0, devueltos = 0, pendientes = 0 } =
              prestamo.resumen || {};
            const percent = totalPares ? Math.round((devueltos / totalPares) * 100) : 0;

            return (
              <tr
                key={prestamo.id}
                className="clickable"
                onClick={() => goToDetail(prestamo.id)}
              >
                <td style={{ fontWeight: 700, color: "#390688" }}>
                  {prestamo.codigoPrestamo}
                </td>
                <td>
                  <div style={{ fontWeight: 600 }}>{prestamo.user?.name || "—"}</div>
                  {prestamo.user?.celular && (
                    <small className="text-muted">{prestamo.user.celular}</small>
                  )}
                </td>
                <td>{formatDateTime(prestamo.fechaPrestamo)}</td>
                <td>{totalPares}</td>
                <td>
                  <div style={{ fontSize: "0.78rem", marginBottom: "0.25rem" }}>
                    {devueltos}/{totalPares}
                    {pendientes > 0 && (
                      <span className="text-danger"> · {pendientes} pend.</span>
                    )}
                  </div>
                  <ProgressTrack $percent={percent}>
                    <div />
                  </ProgressTrack>
                </td>
                <td>
                  <StateBadge $state={prestamo.state}>
                    {prestamo.state === "Cerrado" ? "● Cerrado" : "● Activo"}
                  </StateBadge>
                </td>
                <td>{formatDateTime(prestamo.fechaCierre)}</td>
                <td>
                  <Button
                    size="sm"
                    style={{
                      background: "linear-gradient(135deg, #390688, #6d28d9)",
                      border: "none",
                      fontWeight: 600,
                      fontSize: "0.78rem",
                      borderRadius: "8px",
                      whiteSpace: "nowrap",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      goToDetail(prestamo.id);
                    }}
                  >
                    Ver detalle →
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </TableWrapper>
  );
};

PrestamosTable.propTypes = {
  prestamos: PropTypes.array.isRequired,
};
