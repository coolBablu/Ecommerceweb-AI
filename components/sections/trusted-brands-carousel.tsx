"use client";

import Image from "next/image";
import Slider from "react-slick";
import type { TrustedBrand } from "@/lib/mock-data";

type TrustedBrandsCarouselProps = {
  brands: TrustedBrand[];
};

export function TrustedBrandsCarousel({ brands }: TrustedBrandsCarouselProps) {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2200,
    speed: 600,
    slidesToShow: 5,
    slidesToScroll: 1,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="p-1 sm:p-2">
      <Slider {...settings} className="trusted-brands-slider">
        {brands.map((brand) => (
          <div key={brand.name} className="px-2 py-1">
            <div
              className="group flex h-24 items-center justify-center rounded-2xl border border-black/10 bg-gradient-to-b from-white to-slate-50/80 px-3 transition hover:-translate-y-0.5 hover:shadow-md"
              title={brand.name}
            >
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={150}
                height={70}
                className="max-h-14 w-full object-contain opacity-90 transition group-hover:opacity-100"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
