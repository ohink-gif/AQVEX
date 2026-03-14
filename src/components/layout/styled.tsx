import styled from "styled-components";

export const LayoutWrapper = styled.div(() => ({
  minHeight: "100vh",
  backgroundColor: "#ffffff",
  paddingTop: 112,
  width: "100%",
  display: "flex",
  flexDirection: "column",

  "@media (max-width: 768px)": {
    paddingTop: 88,
  },
}));

export const MainContent = styled.main(() => ({
  flex: 1,
  margin: "0 auto",
  width: "100%",
  maxWidth: "1450px",
  padding: "0 20px",
  boxSizing: "border-box",
  marginBottom: "20px",

  "@media (max-width: 1500px)": {
    maxWidth: "1120px",
  },

  "@media (max-width: 1200px)": {
    padding: "0 16px",
  },

  "@media (max-width: 768px)": {
    padding: "0 12px",
  },
}));