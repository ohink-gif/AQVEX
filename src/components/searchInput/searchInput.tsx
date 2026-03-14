import React from "react";
import { SearchWrapper, SearchIconImg, SearchField } from "./styled";
import searchIcon from "../../assets/icons/search.svg";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = "Пoшук",
}) => {
  return (
    <SearchWrapper>
      <SearchIconImg src={searchIcon} alt="search icon" />
      <SearchField
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </SearchWrapper>
  );
};

export default SearchInput;