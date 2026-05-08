"use client";

import { motion } from "framer-motion";
import Slider, { type Settings } from "react-slick";
import type { Product } from "@/lib/mock-data";
import { ProductCard } from "@/components/sections/product-card";

type ProductSliderProps = {
  products: Product[];
};

export function ProductSlider({ products }: ProductSliderProps) {
  const settings: Settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 450,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3200,
    responsive: [
      { breakpoint: 1100, settings: { slidesToShow: 2 } },
      { breakpoint: 720, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className="product-slick-slider"
    >
      <Slider {...settings}>
        {products.map((product) => (
          <div key={product.id} className="px-2 py-1">
            <ProductCard product={product} noShadow />
          </div>
        ))}
      </Slider>
    </motion.div>
  );
}
