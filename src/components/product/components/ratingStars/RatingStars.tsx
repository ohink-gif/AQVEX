import React from "react";
import starUrl from "../../../../assets/icons/star.svg";
import {
  StarsWrapper,
  StarsRow,
  StarImage,
  EmptyStar,
  HalfStarWrapper,
  ReviewsCount,
} from "./styled";

interface RatingStarsProps {
  rating: number;
  reviews: number;
}

const RatingStars: React.FC<RatingStarsProps> = ({ rating, reviews }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <StarsWrapper>
      <StarsRow>
        {Array.from({ length: fullStars }).map((_, idx) => (
          <StarImage key={`full-${idx}`} src={starUrl} alt="star" />
        ))}

        {hasHalf && (
          <HalfStarWrapper>
            <StarImage
              src={starUrl}
              alt="half-star"
              style={{
                clipPath: `inset(0 ${(1 - (rating % 1)) * 100}% 0 0)`,
              }}
            />
          </HalfStarWrapper>
        )}

        {Array.from({ length: emptyStars }).map((_, idx) => (
          <EmptyStar key={`empty-${idx}`} src={starUrl} alt="empty-star" />
        ))}
      </StarsRow>

      <ReviewsCount>{reviews}</ReviewsCount>
    </StarsWrapper>
  );
};

export default RatingStars;