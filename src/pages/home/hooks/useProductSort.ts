import { useMemo, useState } from "react";
import { ApiProduct } from "../../../types";

export const useProductSort = (products: ApiProduct[]) => {
  const [sort, setSort] = useState<"price_asc" | "price_desc" | "rating" | "popularity">(
    "popularity"
  );

  const sortedProducts = useMemo(() => {
    const list = [...products];

    switch (sort) {
      case "price_asc":
        return list.sort((a, b) => a.price - b.price);
      case "price_desc":
        return list.sort((a, b) => b.price - a.price);
      case "rating":
        return list.sort((a, b) => b.rating - a.rating);
      case "popularity":
        return list.sort((a, b) => b.reviews - a.reviews);
    }
  }, [sort, products]);

  return { sort, setSort, sortedProducts };
};