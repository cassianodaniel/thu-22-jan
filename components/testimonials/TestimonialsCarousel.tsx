import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CarouselArrowButton } from './CarouselArrowButton';
import { TestimonialCard } from './TestimonialCard';
import { Testimonial } from './types';

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
  visibleCards?: number;
  featuredIndex?: number;
  autoplayInterval?: number;
}

export const TestimonialsCarousel: React.FC<TestimonialsCarouselProps> = ({
  testimonials,
  visibleCards = 3,
  featuredIndex = 0,
  autoplayInterval = 4000,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const autoplayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [responsiveVisibleCards, setResponsiveVisibleCards] = useState(visibleCards);

  // Calculate the maximum valid index for looping
  const maxIndex = Math.max(0, testimonials.length - responsiveVisibleCards);

  // Update visible cards based on screen size
  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setResponsiveVisibleCards(1);
      } else if (width < 1024) {
        setResponsiveVisibleCards(2);
      } else {
        setResponsiveVisibleCards(visibleCards);
      }
    };

    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, [visibleCards]);

  // Navigate to previous slide with looping
  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => {
      // If at the beginning, loop to the end
      if (prev <= 0) {
        return maxIndex;
      }
      return prev - 1;
    });
  }, [maxIndex]);

  // Navigate to next slide with looping
  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => {
      // If at the end, loop to the beginning
      if (prev >= maxIndex) {
        return 0;
      }
      return prev + 1;
    });
  }, [maxIndex]);

  // Reset and restart autoplay timer
  const resetAutoplay = useCallback(() => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    autoplayTimerRef.current = setInterval(() => {
      handleNext();
    }, autoplayInterval);
  }, [handleNext, autoplayInterval]);

  // Autoplay effect - starts automatically on mount
  useEffect(() => {
    // Start autoplay immediately
    autoplayTimerRef.current = setInterval(() => {
      handleNext();
    }, autoplayInterval);

    // Cleanup on unmount
    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    };
  }, [handleNext, autoplayInterval]);

  // Handle manual navigation with autoplay reset
  const handleManualPrev = useCallback(() => {
    handlePrev();
    resetAutoplay();
  }, [handlePrev, resetAutoplay]);

  const handleManualNext = useCallback(() => {
    handleNext();
    resetAutoplay();
  }, [handleNext, resetAutoplay]);

  // Touch/drag handlers for mobile swipe
  const handleDragStart = useCallback((clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    setTranslateX(0);
  }, []);

  const handleDragMove = useCallback(
    (clientX: number) => {
      if (!isDragging) return;
      const diff = clientX - startX;
      setTranslateX(diff);
    },
    [isDragging, startX]
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);

    const threshold = 50;
    if (translateX > threshold) {
      handleManualPrev();
    } else if (translateX < -threshold) {
      handleManualNext();
    }
    setTranslateX(0);
  }, [isDragging, translateX, handleManualPrev, handleManualNext]);

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleDragEnd();
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleDragEnd();
    }
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handleManualPrev();
      } else if (e.key === 'ArrowRight') {
        handleManualNext();
      }
    },
    [handleManualPrev, handleManualNext]
  );

  const cardWidthPercent = 100 / responsiveVisibleCards;
  const baseTransform = -currentIndex * cardWidthPercent;
  const dragOffset = isDragging ? (translateX / (carouselRef.current?.offsetWidth || 1)) * 100 : 0;

  return (
    <div
      className="testimonials-carousel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Testimonials carousel"
      aria-live="polite"
    >
      <div className="testimonials-carousel__viewport">
        <div
          ref={carouselRef}
          className={`testimonials-carousel__track ${isDragging ? 'is-dragging' : ''}`}
          style={{
            transform: `translateX(${baseTransform + dragOffset}%)`,
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="testimonials-carousel__slide"
              style={{ width: `${cardWidthPercent}%` }}
            >
              <TestimonialCard
                testimonial={testimonial}
                isFeatured={index === featuredIndex}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="testimonials-carousel__navigation">
        <CarouselArrowButton
          direction="left"
          onClick={handleManualPrev}
          ariaLabel="View previous testimonials"
        />
        <CarouselArrowButton
          direction="right"
          onClick={handleManualNext}
          ariaLabel="View next testimonials"
        />
      </div>
    </div>
  );
};

export default TestimonialsCarousel;
