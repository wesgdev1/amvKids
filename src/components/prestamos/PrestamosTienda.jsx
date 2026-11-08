import { useState } from "react";
import { Alert, Form, Spinner } from "react-bootstrap";
import Swal from "sweetalert2";
import {
  usePrestamos,
  useTiendasAliadas,
} from "../../domain/prestamos/usePrestamos";
import { PrestamoForm } from "./PrestamoForm";
import { PrestamosTable } from "./PrestamosTable";
import {
  CardStyled,
  CreateBtn,
  EmptyState,
  FilterRow,
  PageHeaderStyled,
  PrestamosPageWrapper,
  SectionHeader,
  StatCard,
  StatsRow,
} from "./StyledComponents";

export const PrestamosTienda = () => {
  const [stateFilter, setStateFilter] = useState("");
  const [tiendaFilter, setTiendaFilter] = useState("");
  const [showForm, setShowForm] = useState(false);

  const { prestamos, loading, error, addPrestamo } = usePrestamos({
    state: stateFilter,
    userId: tiendaFilter,
  });
  const { tiendas } = useTiendasAliadas();

  const activos = prestamos.filter((p) => p.state !== "Cerrado").length;
  const cerrados = prestamos.filter((p) => p.state === "Cerrado").length;
  const paresPendientes = prestamos.reduce(
    (acc, p) => acc + (p.resumen?.pendientes ?? 0),
    0
  );

  const handleCreate = async (payload) => {
    const response = await addPrestamo(payload);
    Swal.fire({
      icon: "success",
      title: "Préstamo creado",
      text: `Préstamo #${response.data?.codigoPrestamo ?? ""} registrado con ${
        response.data?.resumen?.totalPares ?? 0
      } pares.`,
    });
  };

  return (
    <PrestamosPageWrapper>
      <PageHeaderStyled>
        <div>
          <h2>📦 Préstamos a tiendas</h2>
          <p>Registro y auditoría del calzado prestado a tiendas aliadas</p>
        </div>
        <CreateBtn onClick={() => setShowForm(true)}>
          <i className="bi bi-plus-circle me-2" />
          Crear préstamo
        </CreateBtn>
      </PageHeaderStyled>

      <StatsRow>
        <StatCard>
          <div className="stat-value">{prestamos.length}</div>
          <div className="stat-label">Préstamos</div>
        </StatCard>
        <StatCard $variant="active">
          <div className="stat-value">{activos}</div>
          <div className="stat-label">Activos</div>
        </StatCard>
        <StatCard $variant="closed">
          <div className="stat-value">{cerrados}</div>
          <div className="stat-label">Cerrados</div>
        </StatCard>
        <StatCard $variant="pending">
          <div className="stat-value">{paresPendientes}</div>
          <div className="stat-label">Pares por devolver</div>
        </StatCard>
      </StatsRow>

      <CardStyled>
        <SectionHeader>
          <h4>
            <i className="bi bi-journal-text" />
            Historial de préstamos
          </h4>
          {prestamos.length > 0 && (
            <span className="count-badge">
              {prestamos.length} préstamo{prestamos.length !== 1 ? "s" : ""}
            </span>
          )}
        </SectionHeader>

        <FilterRow>
          <Form.Select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="Activo">Activos</option>
            <option value="Cerrado">Cerrados</option>
          </Form.Select>
          <Form.Select
            value={tiendaFilter}
            onChange={(e) => setTiendaFilter(e.target.value)}
          >
            <option value="">Todas las tiendas</option>
            {tiendas.map((tienda) => (
              <option key={tienda.id} value={tienda.id}>
                {tienda.name}
              </option>
            ))}
          </Form.Select>
        </FilterRow>

        {loading && (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <Spinner style={{ color: "#390688" }} />
          </div>
        )}

        {error && !loading && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && prestamos.length === 0 && (
          <EmptyState>
            <div className="empty-icon">📦</div>
            <p>No hay préstamos registrados.</p>
          </EmptyState>
        )}

        {!loading && prestamos.length > 0 && (
          <PrestamosTable prestamos={prestamos} />
        )}
      </CardStyled>

      <PrestamoForm
        show={showForm}
        onHide={() => setShowForm(false)}
        onSubmit={handleCreate}
      />
    </PrestamosPageWrapper>
  );
};
