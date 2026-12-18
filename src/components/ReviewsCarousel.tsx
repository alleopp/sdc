"use client";

import { useCallback, useEffect, useState } from "react";
import Stars from "./Stars";

type Review = {
  name: string;
  rating: number;
  date?: string;
  text: string;
};

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (next: number) => setIndex((next + reviews.length) % reviews.length),
    [reviews.length]
  );

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  if (reviews.length === 0) return null;
  const review = reviews[index];

  return (
    <div className="relative max-w-3xl mx-auto text-center">
      {/* Opening quotation mark */}
      <span className="font-serif text-6xl leading-none text-accent/25 select-none" aria-hidden="true">
        &ldquo;
      </span>

      {/* Review — keyed so it re-animates on change */}
      <div key={index} className="animate-fade-in">
        <blockquote className="font-serif text-xl md:text-2xl font-light leading-relaxed text-charcoal text-balance mt-2">
          {review.text}
        </blockquote>
        <Stars rating={review.rating} className="justify-center mt-8" />
        <p className="mt-4 font-medium text-charcoal">{review.name}</p>
        {review.date && <p className="text-sm text-charcoal/50 mt-0.5">{review.date}</p>}
      </div>

      {reviews.length > 1 && (
        <>
          {/* Prev / Next */}
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous review"
            className="absolute left-0 top-1/3 hidden -translate-y-1/2 rounded-full p-2 text-charcoal/40 transition-colors hover:text-accent md:inline-flex"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next review"
            className="absolute right-0 top-1/3 hidden -translate-y-1/2 rounded-full p-2 text-charcoal/40 transition-colors hover:text-accent md:inline-flex"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2.5 mt-10">
            {reviews.map((review, i) => (
              <button
                key={review.name + i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-accent" : "w-2.5 bg-accent/30 hover:bg-accent/60"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
