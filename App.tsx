import React from 'react';
import { TestimonialsSection, testimonials } from './components/testimonials';

/**
 * Demo Application showcasing the Testimonials Carousel Section
 * 
 * This component demonstrates the full testimonials carousel with:
 * - Responsive layout (1 card mobile, 2 cards tablet, 3 cards desktop)
 * - Smooth sliding animations
 * - Touch/swipe support for mobile
 * - Keyboard navigation
 * - Accessible arrow buttons with hover effects
 * - Clickable reviewer profiles
 */
const App: React.FC = () => {
  return (
    <div className="app">
      <TestimonialsSection
        testimonials={testimonials}
        title="What They Say About Us"
        visibleCards={3}
        featuredIndex={-1}
      />
    </div>
  );
};

export default App;
