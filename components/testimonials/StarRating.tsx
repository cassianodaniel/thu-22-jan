import React from 'react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

const StarIcon: React.FC<{ filled: boolean; index: number }> = ({ filled, index }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="17"
    viewBox="0 0 18 17"
    fill="none"
  >
    <path
      d="M9 0.5L11.5392 6.00505L17.5595 6.71885L13.1086 10.835L14.2901 16.7812L9 13.82L3.70993 16.7812L4.89144 10.835L0.440492 6.71885L6.46077 6.00505L9 0.5Z"
      fill={filled ? `url(#star-gradient-${index})` : '#e0e0e0'}
    />
    {filled && (
      <defs>
        <linearGradient
          id={`star-gradient-${index}`}
          x1="0"
          y1="0.5"
          x2="21.1605"
          y2="5.74191"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#01387E" />
          <stop offset="1" stopColor="#0073C5" />
        </linearGradient>
      </defs>
    )}
  </svg>
);

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
}) => {
  return (
    <div className="star-rating">
      {Array.from({ length: maxRating }, (_, index) => (
        <StarIcon key={index} index={index} filled={index < rating} />
      ))}
    </div>
  );
};

export default StarRating;
