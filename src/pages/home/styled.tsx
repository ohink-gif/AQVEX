import { Typography } from "@mui/material";
import styled from "styled-components";

export const Wrapper = styled.div(() => ({
  width: "100%",
}));

export const HeaderRow = styled.div(() => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "1rem",
  marginBottom: "1.5rem",
}));

export const HeaderTitle = styled.div(() => ({
  fontWeight: 700,
  fontSize: "1.125rem",
  color: "#0f1f3b",
}));

export const Counter = styled(Typography)(() => ({
  "&&": {
    fontWeight: 500,
    fontSize: "1rem",
    color: "#182A42",
  },
}));

export const SortSelect = styled.select(() => ({
  borderRadius: "12px",
  border: "1px solid rgba(226, 229, 235, 0.9)",
  padding: "0.5rem 0.75rem",
  background: "white",
  color: "#0f1f3b",
  fontWeight: 600,
  minWidth: "180px",
}));


export const ProductsGrid = styled("div")(() => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "24px",

  "@media (max-width: 1500px)": {
    gridTemplateColumns: "repeat(3, 1fr)",
  },

  "@media (max-width: 1200px)": {
    gridTemplateColumns: "repeat(2, 1fr)",
  },

  "@media (max-width: 768px)": {
    gridTemplateColumns: "repeat(1, 1fr)",
    justifyItems: "center",
  },
}));

