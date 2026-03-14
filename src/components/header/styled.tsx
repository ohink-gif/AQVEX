import { AppBar as MuiAppBar, Toolbar as MuiToolbar } from "@mui/material";
import styled from "styled-components";

export const AppBar = styled(MuiAppBar)(() => ({
  "&&": {
    height: 112,
    backgroundColor: "#ffffff",
    boxShadow: "none",
    border: "none",
    display: "flex",
    alignItems: "center",

    "@media (max-width: 768px)": {
      height: 88,
    },
  },
}));

export const Toolbar = styled(MuiToolbar)(() => ({
  "&&": {
    width: "100%",
    maxWidth: 1450,
    margin: "0 auto",
    backgroundColor: "#ffffff",
    height: "100%",
    display: "flex",
    alignItems: "center",
    boxShadow: "none",
    border: "none",
    padding: "0 20px",
    boxSizing: "border-box",

    "@media (max-width: 1500px)": {
      maxWidth: "1120px",
    },

    "@media (max-width: 1200px)": {
      padding: "0 16px",
    },

    "@media (max-width: 768px)": {
      padding: "0 12px",
    },
  },
}));
