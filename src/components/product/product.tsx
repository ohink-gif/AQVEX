import React, { useState } from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import checkIconUrl from "../../assets/icons/check-icon.svg";
import categoryIconUrl from "../../assets/icons/category-icon.svg";

import ShopIcon from '../../assets/images/shop.png';

import {
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import {
  CardWrapper,
  ImageWrapper,
  Content,
  PriceRow,
  OldPrice,
  CurrentPrice,
  DiscountChip,
  Title,
  MetaRow,
  ActionRow,
  SelectWrapper,
  InStock,
  Category,
  ToCartButton,
} from "./styled";
import { RatingStars } from "./components/ratingStars";

type volumeOption = {
  id: string;
  label: string;
  in_stock: boolean;
}

export interface ProductProps {
  title: string;
  imageUrl: string;
  oldPrice?: number;
  price: number;
  discountPercent?: number;
  rating: number;
  reviews: number;
  inStock?: boolean;
  category?: string;
  volumeOptions: volumeOption[];
  onAddToCart?: () => void;
}

const getActiveVolume = (options: volumeOption[]) => {
  const activeOption = options.find((option) => option.in_stock);
  return activeOption ? activeOption.label : options[0]?.label || '';
}

const Product: React.FC<ProductProps> = ({
  title,
  imageUrl,
  oldPrice,
  price,
  discountPercent,
  rating,
  reviews,
  inStock = true,
  category,
  volumeOptions,
  onAddToCart,
}) => {
  const [volume, setVolume] = useState(getActiveVolume(volumeOptions));

  const handleVolumeChange = (event: SelectChangeEvent<string>) => {
    setVolume(event.target.value as string);
  };

  return (
    <CardWrapper>
      <ImageWrapper>
        <img
          src={imageUrl}
          alt={title}
          style={{ maxWidth: "100%", maxHeight: "100%" }}
        />
      </ImageWrapper>

      <Content>
        <PriceRow>
          {oldPrice ? <OldPrice>{oldPrice} грн</OldPrice> : null}
          <CurrentPrice>{price} грн</CurrentPrice>
          {discountPercent ? (
            <DiscountChip>-{discountPercent}%</DiscountChip>
          ) : null}
        </PriceRow>
        <Box display="flex" flexDirection="column" gap="8px">
          <Title variant="h3">{title}</Title>
          <RatingStars rating={rating} reviews={reviews} />
        </Box>

        <MetaRow>
          <Box display="flex" alignItems="center" gap="8px">
            <img src={checkIconUrl} alt="check" width={16} height={16} />
            <InStock>{inStock ? "В наличии" : "Нет в наличии"}</InStock>
          </Box>
          <img src={categoryIconUrl} alt="category" width={16} height={16} />
          <Box display="flex" alignItems="center" gap="8px">
            {category ? <Category>{category}</Category> : null}
          </Box>
        </MetaRow>

        <ActionRow>
          {!!volumeOptions.length && <SelectWrapper>
            <Select
             disabled={!inStock}
              value={volume}
              onChange={handleVolumeChange}
              size="small"
              sx={{ borderRadius: "12px", width: "120px", height: "50px" }}
            >
              {volumeOptions.map((option) => (
                <MenuItem key={option.id} value={option.label} disabled={!option.in_stock}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </SelectWrapper>}

          <ToCartButton
            variant="contained"
            color="primary"
            startIcon={ShopIcon ? <img src={ShopIcon} alt="shop" width={16} height={16} /> : <ShoppingCartIcon />}
            onClick={onAddToCart}
            disabled={!inStock}
          >
            В корзину
          </ToCartButton>
        </ActionRow>
      </Content>
    </CardWrapper>
  );
};

export default Product;
