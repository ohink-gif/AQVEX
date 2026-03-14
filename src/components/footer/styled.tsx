import { Box, Typography } from "@mui/material";
import styled from "styled-components";

export const Wrapper = styled.footer(() => ({
  backgroundColor: "#ffffff",
  padding: "20px 0",
}));

export const Content = styled(Box)(() => ({
  minHeight: "40px",
  width: "100%",
  maxWidth: "1450px",
  margin: "0 auto",
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "12px",
  
  "@media (max-width: 1500px)": {
    maxWidth: "1120px",
  },

  "@media (max-width: 1200px)": {
    padding: "0 16px",
  },

  "@media (max-width: 768px)": {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "10px",
    padding: "0 12px",
  },
}));

export const Title = styled(Typography)(() => ({
  "&&": {
    fontSize: "14px",
    color: "#8090A4",
  },
}));

export const MadeInUkraineWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "12px",
  backgroundColor: "#F1F2F4",
  height: '40px',
  width: '58px',
}));
