import styled from "@emotion/styled";
import { Button } from "react-bootstrap";

export const PrestamosPageWrapper = styled.div`
  padding: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
`;

export const PageHeaderStyled = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;

  h2 {
    font-size: 1.8rem;
    font-weight: 800;
    color: #390688;
    margin-bottom: 0.25rem;
    display: flex;
    align-items: center;
    gap: 0.625rem;
    font-family: "Anton", sans-serif;
    letter-spacing: 0.5px;
  }

  p {
    color: #6c757d;
    font-size: 0.9rem;
    margin: 0;
  }
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

export const StatCard = styled.div`
  background: ${({ $variant }) => {
    if ($variant === "active")
      return "linear-gradient(135deg, #d97706 0%, #f59e0b 100%)";
    if ($variant === "closed")
      return "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)";
    if ($variant === "pending")
      return "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)";
    return "linear-gradient(135deg, #390688 0%, #5e0fb8 100%)";
  }};
  color: white;
  padding: 1.25rem 1rem;
  border-radius: 14px;
  text-align: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-3px);
  }

  .stat-value {
    font-size: 2.1rem;
    font-weight: 800;
    line-height: 1;
    margin-bottom: 0.35rem;
  }

  .stat-label {
    font-size: 0.72rem;
    opacity: 0.85;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }
`;

export const CardStyled = styled.div`
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow:
    0 2px 8px rgba(57, 6, 136, 0.06),
    0 8px 24px rgba(57, 6, 136, 0.06);
  border: 1px solid rgba(57, 6, 136, 0.1);
  margin-bottom: 2rem;

  .card-title {
    font-size: 1.05rem;
    font-weight: 700;
    color: #390688;
    margin-bottom: 1.25rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(57, 6, 136, 0.08);
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.25rem;

  h4 {
    font-size: 1.1rem;
    font-weight: 700;
    color: #390688;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .count-badge {
    font-size: 0.78rem;
    color: #6c757d;
    background: #f3f4f6;
    padding: 0.25rem 0.75rem;
    border-radius: 99px;
    font-weight: 600;
    border: 1px solid #e5e7eb;
  }
`;

export const FilterRow = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;

  .form-select {
    max-width: 260px;
  }
`;

export const TableWrapper = styled.div`
  overflow-x: auto;

  table {
    margin: 0;
    vertical-align: middle;
  }

  th {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    color: #6c757d;
    font-weight: 700;
    white-space: nowrap;
  }

  td {
    font-size: 0.88rem;
  }

  tbody tr.clickable {
    cursor: pointer;
  }

  tbody tr.devuelto td {
    background: #f0fdf4;
  }
`;

export const StateBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.25rem 0.7rem;
  border-radius: 99px;
  color: white;
  background: ${({ $state }) =>
    $state === "Cerrado"
      ? "linear-gradient(135deg, #16a34a, #22c55e)"
      : "linear-gradient(135deg, #d97706, #f59e0b)"};
`;

export const PairBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.2rem 0.6rem;
  border-radius: 99px;
  color: ${({ $devuelto }) => ($devuelto ? "#166534" : "#92400e")};
  background: ${({ $devuelto }) => ($devuelto ? "#dcfce7" : "#fef3c7")};
`;

export const ProgressTrack = styled.div`
  height: 6px;
  background: #e5e7eb;
  border-radius: 99px;
  overflow: hidden;
  min-width: 90px;

  div {
    height: 100%;
    width: ${({ $percent }) => $percent}%;
    background: linear-gradient(90deg, #16a34a, #22c55e);
    transition: width 0.3s ease;
  }
`;

export const ModelThumb = styled.img`
  width: 42px;
  height: 42px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 3.5rem 1rem;
  color: #9ca3af;

  .empty-icon {
    font-size: 3.5rem;
    margin-bottom: 0.75rem;
  }

  p {
    font-size: 0.95rem;
    margin: 0;
  }
`;

export const CreateBtn = styled(Button)(({ theme }) => ({
  backgroundColor: theme?.colors?.buttonColor || "#90ff69",
  color: theme?.colors?.mainColor || "#390688",
  border: "none",
  fontWeight: 700,
  padding: "0.6rem 1.5rem",
  borderRadius: "8px",
  whiteSpace: "nowrap",
  "&:hover, &:focus": {
    backgroundColor: theme?.colors?.secondaryColor || "#73ccfd",
    color: "white",
  },
  "&:disabled": {
    opacity: 0.6,
    cursor: "not-allowed",
  },
}));

export const LabelStyled = styled.label`
  font-weight: 600;
  font-size: 0.85rem;
  color: #4b5563;
  margin-bottom: 0.4rem;
  display: block;
`;

export const ItemsFormGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 0.7fr 1.3fr auto;
  gap: 0.75rem;
  align-items: end;

  @media (max-width: 992px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

/* ─── Detail page ─────────────────────────────────────────── */

export const DetailWrapper = styled.div`
  padding: 1.5rem;
  max-width: 1100px;
  margin: 0 auto;
`;

export const BackBtn = styled(Button)`
  font-size: 0.85rem;
  font-weight: 600;
  color: #390688 !important;
  background: transparent !important;
  border: 1px solid rgba(57, 6, 136, 0.25) !important;
  border-radius: 8px;
  padding: 0.4rem 1rem;
  margin-bottom: 1.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;

  &:hover {
    background: rgba(57, 6, 136, 0.06) !important;
    border-color: #390688 !important;
  }
`;

export const InfoBanner = styled.div`
  background: linear-gradient(135deg, #390688 0%, #6d28d9 100%);
  color: white;
  border-radius: 16px;
  padding: 1.75rem;
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1.25rem;

  .prestamo-code {
    font-size: 1.6rem;
    font-weight: 800;
    font-family: "Anton", sans-serif;
    letter-spacing: 0.5px;
    margin-bottom: 0.4rem;
  }

  .prestamo-meta {
    font-size: 0.85rem;
    opacity: 0.85;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;

    span {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
  }

  .banner-actions {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.6rem;
  }
`;
