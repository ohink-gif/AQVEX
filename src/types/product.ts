export type VolumeOption = {
  id: string;
  label: string;
  in_stock: boolean;
};

export type ApiProduct = {
  id: string;
  title: string;
  imageUrl: string;
  oldPrice: number;
  price: number;
  discountPercent?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  category: string;
  volumeOptions: VolumeOption[];
};