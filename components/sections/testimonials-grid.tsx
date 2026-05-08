"use client";

import { useEffect, useState } from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials as fallbackTestimonials, type Testimonial } from "@/lib/mock-data";
import { buildApiUrl } from "@/lib/api-client";
import { TestimonialCard } from "@/components/sections/testimonial-card";

type ArrowProps = {
  onClick?: () => void;
};

function PrevArrow({ onClick }: ArrowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="testimonial-arrow testimonial-arrow-prev"
      aria-label="Previous testimonial"
    >
      <ChevronLeft className="size-4" />
    </button>
  );
}

function NextArrow({ onClick }: ArrowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="testimonial-arrow testimonial-arrow-next"
      aria-label="Next testimonial"
    >
      <ChevronRight className="size-4" />
    </button>
  );
}

export function TestimonialsGrid() {
  const [items, setItems] = useState<Testimonial[]>(fallbackTestimonials);

  useEffect(() => {
    let mounted = true;
    async function loadTestimonials() {
      try {
        const response = await fetch(buildApiUrl("/api/testimonials"), { cache: "no-store" });
        if (!response.ok) return;
        const data = (await response.json()) as Array<Testimonial & { _id?: string }>;
        if (mounted && data.length > 0) {
          setItems(
            data.map((item) => ({
              id: item._id ?? item.id,
              name: item.name,
              role: item.role,
              quote: item.quote,
              rating: item.rating,
              avatar: item.avatar,
            })),
          );
        }
      } catch {
        // fallback already loaded
      }
    }
    void loadTestimonials();
    return () => {
      mounted = false;
    };
  }, []);

  const carouselItems =
    items.length >= 3
      ? items
      : Array.from({ length: Math.max(6, items.length * 3) }, (_, index) => ({
          ...items[index % items.length],
          id: `${items[index % items.length].id}-${index}`,
        }));

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3200,
    arrows: true,
    centerMode: true,
    centerPadding: "0px",
    pauseOnHover: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, centerMode: false },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, centerMode: false },
      },
    ],
  };

  return (
    <Slider {...settings} className="testimonial-slider">
      {carouselItems.map((item) => (
        <div key={item.id} className="px-2 pb-2">
          <TestimonialCard item={item} noShadow />
        </div>
      ))}
    </Slider>
  );
}
