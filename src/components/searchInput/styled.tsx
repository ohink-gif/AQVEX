import { styled, Box, InputBase } from "@mui/material";

export const SearchWrapper = styled(Box)(() => ({
  width: "100%",
  maxWidth: "450px",
  height: "44px",
  display: "flex",
  alignItems: "center",
  backgroundColor: "#F5F7FA",
  borderRadius: 12,
  padding: "10px 14px",
  gap: "10px",
  boxSizing: "border-box",
}));

export const SearchIconImg = styled("img")(() => ({
  width: 20,
  height: 20,
  opacity: 0.7,
}));

export const SearchField = styled(InputBase)(() => ({
  fontSize: 18,
  color: "#182A42",
  width: "100%",
  borderRadius: 12,
  fontWeight: 400,

  "&::placeholder": {
    color: "#182A42",
    opacity: 1,
  },
}));