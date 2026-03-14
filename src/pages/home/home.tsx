import React from "react";
import Box from "@mui/material/Box";

import { Wrapper, HeaderRow, HeaderTitle, ProductsGrid, Counter } from "./styled";

// Components
import { SearchInput, Pagination, Product, Sort } from "../../components";

// Hooks
import { useProducts } from "./hooks/useProducts";
import { useProductSearch } from "./hooks/useProductSearch";
import { useProductSort } from "./hooks/useProductSort";
import { usePagination } from "./hooks/usePagination";

// Types
import { ApiProduct } from "../../types";

const Home: React.FC = () => {
  // 1. Loading products from API + normalization
  const { allProducts, loading, error } = useProducts();

  // 2. Search + debounce + filtering
  const {
    searchValue,
    setSearchValue,
    filteredProducts,
  } = useProductSearch(allProducts);

  // 3. Sorting
  const { sort, setSort, sortedProducts } = useProductSort(filteredProducts);

  // 4. Pagination logic
  const {
    currentPage,
    totalPages,
    pagedItems,
    setPage
  } = usePagination<ApiProduct>(sortedProducts, 12);

  // Loading state
  if (loading) {
    return (
      <Wrapper>
        <HeaderTitle>Завантаження товарів...</HeaderTitle>
      </Wrapper>
    );
  }

  // Error state
  if (error) {
    return (
      <Wrapper>
        <HeaderTitle>Помилка: {error}</HeaderTitle>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Box
        display="flex"
        justifyContent="end"
        mb={2}
        width="100%"
      >
        <SearchInput value={searchValue} onChange={setSearchValue} />
      </Box>

      <HeaderRow>
        <Counter>{sortedProducts.length} товарів</Counter>

        <Sort value={sort} onChange={setSort} />
      </HeaderRow>

      <ProductsGrid>
        {pagedItems.map((product) => (
          <Product
            key={product.id}
            title={product.title}
            imageUrl={product.imageUrl}
            oldPrice={product.oldPrice}
            price={product.price}
            discountPercent={product.discountPercent}
            rating={product.rating}
            reviews={product.reviews}
            inStock={product.inStock}
            category={product.category}
            volumeOptions={product.volumeOptions}
            onAddToCart={() => {
              // TODO: Add to cart logic
            }}
          />
        ))}
      </ProductsGrid>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(p) => {
          setPage(p);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </Wrapper>
  );
};

export default Home;