import React from 'react';
import { Testimonial } from './types';
import { StarRating } from './StarRating';

interface TestimonialCardProps {
  testimonial: Testimonial;
  isFeatured?: boolean;
}

const FeaturedBadge: React.FC = () => (
  <div className="testimonial-card__featured-badge">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  </div>
);

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  isFeatured = false,
}) => {
  const { rating, text, name, title, profileUrl, avatarUrl } = testimonial;

  return (
    <div className="testimonial-card">
      <div className="testimonial-card__content">
        <StarRating rating={rating} />
        <p className="testimonial-card__text">{text}</p>
      </div>
      <a
        href={profileUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="testimonial-card__client-link"
      >
        <div className="testimonial-card__client">
          <div className="testimonial-card__avatar-wrapper">
            {isFeatured && <FeaturedBadge />}
            <img
              src={avatarUrl}
              alt={`${name}'s profile`}
              className="testimonial-card__avatar"
              loading="lazy"
            />
          </div>
          <div className="testimonial-card__client-info">
            <p className="testimonial-card__name">
              <strong>{name}</strong>
            </p>
            <p className="testimonial-card__title">{title}</p>
          </div>
        </div>
      </a>
    </div>
  );
};

export default TestimonialCard;
