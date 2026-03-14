import { Box, Button, Card, Typography } from "@mui/material";
import styled from "styled-components";

export const CardWrapper = styled(Card)(() => ({
  "&&": {
    width: "100%",
    maxWidth: 347,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    border: "none",
    boxShadow: "none",
  },
}));

export const ImageWrapper = styled(Box)(() => ({
  width: "100%",
  borderRadius: "16px",
  aspectRatio: "1 / 1",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#F7F8FA",
}));

export const Content = styled(Box)(() => ({
  padding: "20px 0",
  display: "flex",
  flexDirection: "column",
  gap: "32px",
  flex: 1,
}));

export const PriceRow = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  flexWrap: "wrap",
}));

export const OldPrice = styled(Typography)(() => ({
  "&&": {
    color: "#8090A4",
    textDecoration: "line-through",
    textDecorationColor: "#FF2741",
    textDecorationThickness: 2,
    fontSize: "1.375rem",
    fontWeight: 500,
  },
}));

export const CurrentPrice = styled(Typography)(() => ({
  "&&": {
    fontSize: "1.375rem",
    fontWeight: 500,
    background: "linear-gradient(to right, #003181, #2288ED)",
    "-webkit-background-clip": "text",
    backgroundClip: "text",
    color: "transparent",
  },
}));

export const DiscountChip = styled(Box)(() => ({
  background: "#FF2741",
  color: "#ffffff",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "0.875rem",
  height: "18px",
  fontWeight: 700,
  paddingLeft: "2px",
  position: "relative",
  marginLeft: "8px",
  "&::before": {
    content: '""',
    position: "absolute",
    left: "-8px",
    width: "9px",
    height: "18px",
    top: "0",
    backgroundImage: "url('src/assets/icons/vector.svg')",
    backgroundSize: "contain",
    backgroundRepeat: "no-repeat",
  },
  "&::after": {
    content: '""',
    background: "#FF2741",
    position: "absolute",
    width: "3px",
    right: "-3px",
    height: "18px",
    top: 0,
    borderRadius: "0 10px 10px 0",
  },
}));

export const Title = styled(Typography)(() => ({
  "&&": {
    margin: 0,
    fontWeight: 500,
    fontSize: "1.125rem",
    color: "#182A42",
    lineHeight: "140%",
    letterSpacing: "-0.2%",
    overflow: "hidden",
    minHeight: "75px",
    display: "-webkit-box",
    "-webkit-line-clamp": 3,
    "-webkit-box-orient": "vertical",
  },
}));

export const MetaRow = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "16px",
}));

export const Badge = styled(Box)(() => ({
  background: "#00b894",
  color: "white",
  borderRadius: "999px",
  padding: "0.25rem 0.6rem",
  fontSize: "0.8rem",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.25rem",
}));

export const ActionRow = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "0.75rem",
  flexWrap: "wrap",
}));

export const SelectWrapper = styled(Box)(() => ({
  flexShrink: 0,
}));

export const InStock = styled(Typography)(() => ({
  "&&": {
    color: "#182A42",
    fontSize: "0.875rem",
    fontWeight: 400,
    letterSpacing: "-0.2%",
  },
}));

export const Category = styled(Typography)(() => ({
  "&&": {
    color: "#8090A4",
    fontSize: "0.875rem",
    fontWeight: 400,
    letterSpacing: "-0.2%",
  },
}));

export const ToCartButton = styled(Button)(() => ({
  "&&": {
    backgroundColor: "#E8F4FF",
    color: "#182A42",
    fontWeight: 500,
    borderRadius: "15px",
    boxShadow: "none",
    height: "50px",
    minWidth: "150px",
    flex: 1,

    "&:hover": {
      opacity: 0.8
    },
  },
}));