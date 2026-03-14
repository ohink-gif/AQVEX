import { Button } from "@mui/material";
import styled from "styled-components";

export const PaginationRoot = styled.div(() => ({
  display: "flex",
  gap: "12px",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "24px",
  flexWrap: "wrap",
}));

export const PageButton = styled(Button)<{ active?: boolean }>((props) => ({
  "&&": {
    minWidth: "46px",
    height: "46px",
    cursor: "pointer",
    fontWeight: 700,
    padding: "0 12px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "none",
    border: props.active ? "1.5px solid #43A0FD" : "none",
    color: "#182A42",
    borderRadius: "15px",

    "&:hover": {
      border: "1.5px solid #43A0FD",
    },

    ":disabled": {
      cursor: "not-allowed",
      opacity: 0.45,
    },
  },
}));

export const ArrowButton = styled(Button)<{ active?: boolean }>(() => ({
  "&&": {
    minWidth: "36px",
    height: "36px",
    cursor: "pointer",
    outline: "none",
    padding: "0 12px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    background: "none",

    ":disabled": {
      cursor: "not-allowed",
      opacity: 0.45,
    },
  },
}));

export const Ellipsis = styled.span(() => ({
  fontWeight: 700,
  color: "#0f1f3b",
  minWidth: "18px",
  textAlign: "center",
}));
