import styled, { keyframes } from "styled-components";

const scroll = keyframes`
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
`;

const Wrapper = styled.section`
  background: #ffffff;
  padding: 1.5rem 0 1.2rem;
  overflow: hidden;
  border-top: 1px solid #ebebeb;
  border-bottom: 1px solid #ebebeb;
`;

const Label = styled.p`
  text-align: center;
  font-size: 0.65rem;
  font-weight: 700;
  color: #bbb;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin: 0 0 1.1rem 0;
`;

const Outer = styled.div`
  overflow: hidden;
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 8%,
    black 92%,
    transparent 100%
  );
`;

const Track = styled.div`
  display: flex;
  align-items: center;
  width: max-content;
  gap: 2rem;
  padding: 0.25rem 1rem;
  animation: ${scroll} 22s linear infinite;
  will-change: transform;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
`;

const Badge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  padding: 0 1.4rem;
  border-radius: 12px;
  background: ${(p) => p.bg};
  color: ${(p) => p.color || "#fff"};
  font-weight: 900;
  font-size: ${(p) => p.fs || "1rem"};
  letter-spacing: ${(p) => p.ls || "-0.03em"};
  white-space: nowrap;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.07);
  transition: opacity 0.2s ease;
  cursor: default;
  user-select: none;

  &:hover {
    opacity: 0.85;
  }
`;

const ImgBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  padding: 0 1.2rem;
  border-radius: 12px;
  background: ${(p) => p.bg || "#fff"};
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.07);
  transition: opacity 0.2s ease;
  cursor: default;

  &:hover {
    opacity: 0.85;
  }

  img {
    height: 28px;
    width: auto;
    object-fit: contain;
  }
`;

const Divider = styled.div`
  width: 1px;
  height: 28px;
  background: #e0e0e0;
  flex-shrink: 0;
`;

const payments = [
  {
    type: "img",
    label: "Visa",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779920782/Visa_Inc._logo__1992_1999.svg_cgcil4.png",
    bg: "#1A1F71",
  },
  {
    type: "img",
    label: "Mastercard",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779920933/png-transparent-mastercard-mastercard-logo-cdr-text-orange-thumbnail_qmueaq.png",
    bg: "#fff",
  },
  {
    type: "img",
    label: "Addi",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779921121/Adelante-Soluciones-Financieras-Addi_howesl.png",
    text: "addi",
    bg: "linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",
    color: "#fff",
    fs: "1.15rem",
    ls: "0.02em",
  },
  {
    type: "divider",
  },
  {
    type: "img",
    label: "Sistecredito",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779921141/logo-sistecredito-transparente_gjyjnz.png",
    bg: "linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",
    color: "#fff",
    fs: "0.7rem",
    ls: "0.05em",
  },
  {
    type: "img",
    label: "Bancolombia",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779921389/Logo_Bancolombia.svg_gokur1.png",
    bg: "linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",
    color: "#002B63",
    fs: "0.72rem",
    ls: "0.04em",
  },
  {
    type: "divider",
  },
  {
    type: "img",
    label: "Nequi",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779921389/png-transparent-nequi-hd-logo_d6p0st.png",
    bg: "linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",
    color: "#fff",
    fs: "1.05rem",
    ls: "0",
  },
  {
    type: "img",
    label: "Daviplata",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779921388/daviplata-logo-brandlogos.net-bqleu_j9bo8m.png",
    bg: "linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",
    color: "#fff",
    fs: "0.82rem",
    ls: "0",
  },
  {
    type: "divider",
  },
  {
    type: "img",
    label: "PSE",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779921387/PSE_taxam2.png",
    bg: "linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",
    color: "#fff",
    fs: "1rem",
    ls: "0.12em",
  },
  {
    type: "img",
    label: "Bold",
    src: "https://res.cloudinary.com/dppqkypts/image/upload/v1779921388/bold-logo_jc1gry.png",
    bg: "linear-gradient(135deg, #ffffff 0%, #ffffff 100%)",
    color: "#fff",
    fs: "1.1rem",
    ls: "0.02em",
  },
  {
    type: "divider",
  },
  {
    type: "badge",
    label: "Efectivo",
    text: "💵 Efectivo",
    bg: "#f5f5f5",
    color: "#333",
    fs: "0.82rem",
    ls: "0",
  },
  {
    type: "badge",
    label: "Transferencia",
    text: "🏦 Transferencia",
    bg: "#f0f4ff",
    color: "#1A1F71",
    fs: "0.78rem",
    ls: "0",
  },
];

export const BrandsLine = () => {
  const items = [...payments, ...payments];

  return (
    <Wrapper>
      <Label>Medios de pago disponibles</Label>
      <Outer>
        <Track>
          {items.map((p, i) => {
            if (p.type === "divider") return <Divider key={i} />;
            if (p.type === "img")
              return (
                <ImgBadge key={i} bg={p.bg}>
                  <img src={p.src} alt={p.label} />
                </ImgBadge>
              );
            return (
              <Badge key={i} bg={p.bg} color={p.color} fs={p.fs} ls={p.ls}>
                {p.text}
              </Badge>
            );
          })}
        </Track>
      </Outer>
    </Wrapper>
  );
};
