import React from 'react';
import { Testimonial } from './types';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import './TestimonialsSection.css';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  title?: string;
  visibleCards?: number;
  featuredIndex?: number;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials,
  title = 'What They Say About Us',
  visibleCards = 3,
  featuredIndex = 0,
}) => {
  return (
    <section className="testimonials-section">
      <div className="testimonials-section__container">
        <h2 className="testimonials-section__title">{title}</h2>
        <TestimonialsCarousel
          testimonials={testimonials}
          visibleCards={visibleCards}
          featuredIndex={featuredIndex}
        />
      </div>
    </section>
  );
};

export default TestimonialsSection;
