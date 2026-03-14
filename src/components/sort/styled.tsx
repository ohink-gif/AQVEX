import { styled, Select, Box, MenuItem } from "@mui/material";

export const SortWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
}));

export const StyledSelect = styled(Select)(() => ({
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
  "&&": {
    "& .MuiSelect-select": {
      padding: 0,
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: 400,
      fontSize: 16,
      color: "#182A42",
      paddingRight: "16px",
    },
  },
}));

export const SortImg = styled("img")(() => ({
  width: 12,
  height: 12,
}));

export const DropdownIcon = styled("img")(() => ({
  width: 14,
  height: 14,
  opacity: 0.6,
}));

export const StyledMenuItem = styled(MenuItem)(() => ({
  fontSize: 16,
  padding: "10px 16px",
}));
