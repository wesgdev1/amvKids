import { useEffect, useMemo, useState } from "react";
import { Alert, Form, Spinner } from "react-bootstrap";
import Swal from "sweetalert2";
import {
  usePrestamos,
  useTiendasAliadas,
} from "../../domain/prestamos/usePrestamos";
import { PrestamoForm } from "./PrestamoForm";
import { PrestamosTable } from "./PrestamosTable";
import { TiendaSelect } from "./TiendaSelect";
import { ModeloPrestadoSelect } from "./ModeloPrestadoSelect";
import { ModeloRastreo } from "./ModeloRastreo";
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
  // Por defecto solo se muestran los préstamos activos
  const [stateFilter, setStateFilter] = useState("Activo");
  const [tiendaFilter, setTiendaFilter] = useState("");
  const [modelFilter, setModelFilter] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Se traen todos los estados para que las estadísticas y el rastreo de
  // modelos incluyan también los cerrados; el estado se filtra aquí
  const { prestamos, loading, error, addPrestamo } = usePrestamos({
    userId: tiendaFilter,
  });
  const { tiendas, loading: loadingTiendas } = useTiendasAliadas();

  // Si al cambiar de tienda el modelo elegido ya no aparece, se limpia el filtro
  useEffect(() => {
    if (loading || !modelFilter) return;
    const existe = prestamos.some((p) =>
      (p.items || []).some((item) => item.modelId === modelFilter)
    );
    if (!existe) setModelFilter("");
  }, [prestamos, loading, modelFilter]);

  const prestamosFiltrados = useMemo(
    () =>
      prestamos.filter(
        (p) =>
          (!stateFilter || p.state === stateFilter) &&
          (!modelFilter ||
            (p.items || []).some((item) => item.modelId === modelFilter))
      ),
    [prestamos, stateFilter, modelFilter]
  );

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
          {prestamosFiltrados.length > 0 && (
            <span className="count-badge">
              {prestamosFiltrados.length} préstamo
              {prestamosFiltrados.length !== 1 ? "s" : ""}
            </span>
          )}
        </SectionHeader>

        <FilterRow>
          <Form.Select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="Activo">Activos</option>
            <option value="Cerrado">Cerrados</option>
            <option value="">Todos los estados</option>
          </Form.Select>
          <div style={{ width: "100%", maxWidth: "320px" }}>
            <TiendaSelect
              id="filtro-tienda-typeahead"
              tiendas={tiendas}
              value={tiendaFilter}
              onChange={setTiendaFilter}
              loading={loadingTiendas}
              placeholder="Todas las tiendas (escribe para buscar)"
            />
          </div>
          <div style={{ width: "100%", maxWidth: "360px" }}>
            <ModeloPrestadoSelect
              id="filtro-modelo-typeahead"
              prestamos={prestamos}
              value={modelFilter}
              onChange={setModelFilter}
              loading={loading}
            />
          </div>
        </FilterRow>

        {/* Quién tiene / quién tuvo el modelo, sin importar el filtro de estado */}
        {!loading && modelFilter && (
          <ModeloRastreo prestamos={prestamos} modelId={modelFilter} />
        )}

        {loading && (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <Spinner style={{ color: "#390688" }} />
          </div>
        )}

        {error && !loading && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && prestamosFiltrados.length === 0 && (
          <EmptyState>
            <div className="empty-icon">📦</div>
            <p>
              {stateFilter === "Activo"
                ? "No hay préstamos activos con estos filtros."
                : "No hay préstamos con estos filtros."}
            </p>
          </EmptyState>
        )}

        {!loading && prestamosFiltrados.length > 0 && (
          <PrestamosTable prestamos={prestamosFiltrados} />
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
