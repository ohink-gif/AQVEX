import { useState, useEffect } from "react";
import { useDebounce } from "../../../hooks/useDebounce";
import { ApiProduct } from "../../../types";

export const useProductSearch = (allProducts: ApiProduct[]) => {
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearch = useDebounce(searchValue, 300);
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  useEffect(() => {
    if (!debouncedSearch) {
      setFilteredProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter((product) =>
      product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    setFilteredProducts(filtered);
  }, [debouncedSearch, allProducts]);

  return { searchValue, debouncedSearch, setSearchValue, filteredProducts };
};
