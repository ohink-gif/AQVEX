import { useEffect, useState } from "react";
import { ApiProduct } from "../../../types";

const API_URL =
  "https://ip-194-99-21-145-139178.vps.hosted-by-mvps.net/api/v1/products";

const PRODUCT_IMAGES = import.meta.glob("../../../assets/images/product-*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const resolveProductImage = (imageName?: string) => {
  if (!imageName) {
    return "https://via.placeholder.com/300";
  }

  const matchedEntry = Object.entries(PRODUCT_IMAGES).find(([path]) =>
    path.endsWith(`/${imageName}`),
  );

  return matchedEntry?.[1] || "https://via.placeholder.com/300";
};

type ApiVolumeOption = {
  id?: string | number;
  label?: string;
  in_stock?: boolean;
};

type ApiProductResponseItem = {
  id?: string | number;
  name?: string;
  image?: string;
  old_price?: number | string;
  price?: number | string;
  discount_percent?: number | string;
  rating?: number | string;
  reviews_count?: number | string;
  in_stock?: boolean;
  category?: string;
  volumes?: ApiVolumeOption[];
};

type ApiResponse =
  | ApiProductResponseItem[]
  | {
      data?: {
        products?: ApiProductResponseItem[];
      };
    };

export const useProducts = () => {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [allProducts, setAllProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Помилка завантаження");

      const json = (await response.json()) as ApiResponse;
      const payload = Array.isArray(json) ? json : (json.data?.products ?? []);

      const normalized = payload.map((item): ApiProduct => ({
        id: String(item.id ?? ""),
        title: item.name || "Без назви",
        imageUrl: resolveProductImage(item.image),
        oldPrice: Number(item.old_price),
        price: Number(item.price),
        discountPercent: Number(item.discount_percent),
        rating: Number(item.rating ?? 0),
        reviews: Number(item.reviews_count ?? 0),
        inStock: Boolean(item.in_stock),
        category: item.category || "",
        volumeOptions: (item.volumes || []).map((volume) => ({
          id: String(volume.id ?? volume.label ?? ""),
          label: volume.label || "",
          in_stock: Boolean(volume.in_stock),
        })),
      }));

      setProducts(normalized);
      setAllProducts(normalized);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Невідома помилка");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, allProducts, loading, error, refetch: fetchProducts };
};