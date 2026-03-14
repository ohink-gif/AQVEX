import React from "react";
import {
  SortWrapper,
  StyledSelect,
  DropdownIcon,
  StyledMenuItem,
  SortImg,
} from "./styled";

import sort from "../../assets/icons/sort.svg";
import caretDown from "../../assets/icons/caret-down.svg";

const SORT_OPTIONS = [
  { value: "popularity", label: "По популярности" },
  { value: "price_asc", label: "По цене: сначала дешевые" },
  { value: "price_desc", label: "По цене: сначала дорогие" },
  { value: "rating", label: "По рейтингу" },
];

interface SortSelectProps {
  value: string;
  onChange: (
    value: "price_asc" | "price_desc" | "rating" | "popularity",
  ) => void;
}

const SortSelect: React.FC<SortSelectProps> = ({ value, onChange }) => {
  return (
    <SortWrapper>
      <StyledSelect
        value={value}
        onChange={(e) =>
          onChange(
            e.target.value as
              | "price_asc"
              | "price_desc"
              | "rating"
              | "popularity",
          )
        }
        IconComponent={() => <DropdownIcon src={caretDown} alt="arrow" />}
        renderValue={() => {
          const current = SORT_OPTIONS.find((x) => x.value === value);
          return (
            <>
              <SortImg src={sort} alt="sort" />
              {current?.label}
            </>
          );
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              borderRadius: 3,
              mt: 1,
            },
          },
        }}
      >
        {SORT_OPTIONS.map((option) => (
          <StyledMenuItem key={option.value} value={option.value}>
            {option.label}
          </StyledMenuItem>
        ))}
      </StyledSelect>
    </SortWrapper>
  );
};

export default SortSelect;
