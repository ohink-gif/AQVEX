import { styled, Box } from "@mui/material";

export const StarsWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
}));

export const StarsRow = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "2px",
}));

export const StarImage = styled("img")(() => ({
  width: 20,
  height: 20,
}));

export const EmptyStar = styled("img")(() => ({
  width: 20,
  height: 20,
  opacity: 0.2,
}));

export const HalfStarWrapper = styled(Box)(() => ({
  width: 20,
  height: 20,
  overflow: "hidden",
  position: "relative",
}));

export const ReviewsCount = styled(Box)(() => ({
  "&&": {
    fontSize: "0.875rem",
    fontWeight: 400,
    color: "#182A42",
  },
}));
