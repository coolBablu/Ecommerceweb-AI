export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  emoji: string;
  color: string;
  image: string;
};

export type Product = {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  gradient: string;
  tag: string;
  image: string;
  images: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  readTime: string;
  content: string[];
};

export type OfferItem = {
  id: string;
  title: string;
  description: string;
  discountLabel: string;
  image: string;
  href: string;
};

export type TrustedBrand = {
  name: string;
  logo: string;
};

export const categories: Category[] = [
  {
    id: "toys",
    name: "Kids Toys",
    slug: "kids-toys",
    description: "Creative toys to spark imagination and play.",
    emoji: "🧸",
    color: "from-emerald-100 to-green-50",
    image:
      "https://images.pexels.com/photos/3933025/pexels-photo-3933025.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "fashion",
    name: "Kids Fashion",
    slug: "kids-fashion",
    description: "Comfort-first clothing for every little trendsetter.",
    emoji: "👕",
    color: "from-yellow-100 to-orange-50",
    image:
      "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "school",
    name: "School Accessories",
    slug: "school-accessories",
    description: "Daily school essentials with joyful aesthetics.",
    emoji: "🎒",
    color: "from-lime-100 to-green-50",
    image:
      "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "learning",
    name: "Learning Products",
    slug: "learning-products",
    description: "Skill-building tools made playful and fun.",
    emoji: "📘",
    color: "from-amber-100 to-yellow-50",
    image:
      "https://images.pexels.com/photos/8471970/pexels-photo-8471970.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "baby-care",
    name: "Baby Care",
    slug: "baby-care",
    description: "Gentle, safe, and parent-approved baby essentials.",
    emoji: "🍼",
    color: "from-emerald-100 to-teal-50",
    image:
      "https://images.pexels.com/photos/4473878/pexels-photo-4473878.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "footwear",
    name: "Footwear",
    slug: "footwear",
    description: "Durable and adorable shoes for active kids.",
    emoji: "👟",
    color: "from-green-100 to-emerald-50",
    image:
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "bags",
    name: "Bags",
    slug: "bags",
    description: "Trendy backpacks and travel buddies for kids.",
    emoji: "👜",
    color: "from-yellow-100 to-amber-50",
    image:
      "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "stationery",
    name: "Stationery",
    slug: "stationery",
    description: "Colorful stationery that makes study joyful.",
    emoji: "✏️",
    color: "from-lime-100 to-emerald-50",
    image:
      "https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "activity-kits",
    name: "Activity Kits",
    slug: "activity-kits",
    description: "DIY and craft kits for hands-on learning.",
    emoji: "🎨",
    color: "from-orange-100 to-yellow-50",
    image:
      "https://images.pexels.com/photos/8363116/pexels-photo-8363116.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "gaming",
    name: "Gaming Toys",
    slug: "gaming-toys",
    description: "Safe and exciting gaming gear for all ages.",
    emoji: "🎮",
    color: "from-emerald-100 to-lime-50",
    image:
      "https://images.pexels.com/photos/704748/pexels-photo-704748.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: "gifts",
    name: "Birthday Gifts",
    slug: "birthday-gifts",
    description: "Ready-to-gift bundles for magical celebrations.",
    emoji: "🎁",
    color: "from-yellow-100 to-orange-50",
    image:
      "https://images.pexels.com/photos/1656066/pexels-photo-1656066.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export const products: Product[] = [
  {
    id: "wooden-space-rocket-kit",
    title: "Wooden Space Rocket Activity Set",
    category: "toys",
    description:
      "A Montessori-inspired wooden rocket playset with magnetic pieces, mini astronaut figures, and storytelling cards for imagination-rich play.",
    price: 69,
    originalPrice: 89,
    rating: 4.9,
    reviews: 286,
    gradient: "from-indigo-500 via-sky-500 to-cyan-400",
    tag: "Best Seller",
    image:
      "https://images.pexels.com/photos/3933025/pexels-photo-3933025.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/3933025/pexels-photo-3933025.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/4473629/pexels-photo-4473629.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/4473870/pexels-photo-4473870.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3933244/pexels-photo-3933244.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8612920/pexels-photo-8612920.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "phonics-learning-cards-pro",
    title: "Phonics Learning Cards Pro Kit",
    category: "learning",
    description:
      "52 premium laminated phonics cards with activity prompts and reusable tracing sheets to build reading confidence at home.",
    price: 42,
    originalPrice: 55,
    rating: 4.8,
    reviews: 233,
    gradient: "from-yellow-400 via-amber-400 to-orange-300",
    tag: "Learning Pick",
    image:
      "https://images.pexels.com/photos/8471970/pexels-photo-8471970.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/8471970/pexels-photo-8471970.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8617547/pexels-photo-8617547.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "adventure-school-backpack",
    title: "Adventure School Backpack 18L",
    category: "bags",
    description:
      "Water-resistant lightweight school backpack with padded straps, laptop sleeve, and bottle pockets for daily comfort.",
    price: 48,
    originalPrice: 64,
    rating: 4.9,
    reviews: 319,
    gradient: "from-green-600 via-emerald-500 to-teal-400",
    tag: "Trending",
    image:
      "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/5417645/pexels-photo-5417645.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3932870/pexels-photo-3932870.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/18525588/pexels-photo-18525588.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "active-runner-sneakers-kids",
    title: "Active Runner Sneakers Kids",
    category: "footwear",
    description:
      "Breathable knit sneakers with anti-slip sole, soft ankle support, and easy velcro closure for playground-ready movement.",
    price: 61,
    originalPrice: 79,
    rating: 4.7,
    reviews: 172,
    gradient: "from-lime-500 via-green-500 to-emerald-400",
    tag: "Hot Deal",
    image:
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/267301/pexels-photo-267301.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/6311613/pexels-photo-6311613.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "creative-art-studio-box",
    title: "Creative Art Studio Box",
    category: "activity-kits",
    description:
      "125-piece art and craft box including safe paints, pencils, origami sheets, glitter foam, and guided project cards.",
    price: 54,
    originalPrice: 72,
    rating: 4.8,
    reviews: 248,
    gradient: "from-amber-500 via-yellow-400 to-orange-300",
    tag: "New Arrival",
    image:
      "https://images.pexels.com/photos/8363116/pexels-photo-8363116.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/8363116/pexels-photo-8363116.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8363152/pexels-photo-8363152.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "organic-cotton-lounge-set",
    title: "Organic Cotton Lounge Set",
    category: "fashion",
    description:
      "Two-piece breathable lounge set in organic cotton with stretch waist and fade-resistant colors for everyday wear.",
    price: 49,
    originalPrice: 64,
    rating: 4.6,
    reviews: 141,
    gradient: "from-emerald-700 via-green-600 to-lime-500",
    tag: "Editor Choice",
    image:
      "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/5693908/pexels-photo-5693908.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/845434/pexels-photo-845434.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/6311613/pexels-photo-6311613.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "birthday-party-gift-bundle",
    title: "Birthday Party Gift Bundle",
    category: "gifts",
    description:
      "Gift-ready birthday bundle with toy set, greeting card, wrapping accessories, and themed party stickers.",
    price: 76,
    originalPrice: 99,
    rating: 4.9,
    reviews: 361,
    gradient: "from-yellow-500 via-amber-500 to-orange-400",
    tag: "Limited",
    image:
      "https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/1656066/pexels-photo-1656066.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/4473860/pexels-photo-4473860.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3933173/pexels-photo-3933173.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "lcd-writing-tablet-pro",
    title: "LCD Writing Tablet Pro",
    category: "stationery",
    description:
      "Eye-safe reusable writing tablet with pressure-sensitive display, lock button, and lightweight stylus for study and doodling.",
    price: 38,
    originalPrice: 49,
    rating: 4.5,
    reviews: 126,
    gradient: "from-green-500 via-emerald-400 to-teal-300",
    tag: "Popular",
    image:
      "https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/8471835/pexels-photo-8471835.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8617547/pexels-photo-8617547.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8471970/pexels-photo-8471970.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "baby-care-essentials-hamper",
    title: "Baby Care Essentials Hamper",
    category: "baby-care",
    description:
      "Curated hamper with baby-safe lotion, wash, soft towel set, and comfort bibs designed for delicate skin.",
    price: 59,
    originalPrice: 78,
    rating: 4.7,
    reviews: 184,
    gradient: "from-teal-400 via-emerald-400 to-lime-300",
    tag: "Parent Favorite",
    image:
      "https://images.pexels.com/photos/4473878/pexels-photo-4473878.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/4473878/pexels-photo-4473878.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/6849381/pexels-photo-6849381.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3933270/pexels-photo-3933270.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3933244/pexels-photo-3933244.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
  {
    id: "magnetic-building-blocks-120",
    title: "Magnetic Building Blocks (120 pcs)",
    category: "toys",
    description:
      "Colorful magnetic construction set with 120 pieces and idea guide to boost STEM learning, creativity, and teamwork.",
    price: 67,
    originalPrice: 88,
    rating: 4.8,
    reviews: 257,
    gradient: "from-fuchsia-400 via-purple-400 to-indigo-400",
    tag: "STEM Pick",
    image:
      "https://images.pexels.com/photos/4473629/pexels-photo-4473629.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/4473629/pexels-photo-4473629.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3933025/pexels-photo-3933025.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/3933244/pexels-photo-3933244.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8612920/pexels-photo-8612920.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/4473870/pexels-photo-4473870.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Aisha Mehra",
    role: "Mother of two",
    quote:
      "KiddyNest feels like a premium kids boutique online. Delivery, quality, and packaging were all exceptional.",
    rating: 5,
    avatar:
      "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=320",
  },
  {
    id: "2",
    name: "Rohit Kapoor",
    role: "Parent & Educator",
    quote:
      "Their learning kits are thoughtfully curated. My daughter is genuinely excited to learn every day.",
    rating: 5,
    avatar:
      "https://images.pexels.com/photos/4473870/pexels-photo-4473870.jpeg?auto=compress&cs=tinysrgb&w=320",
  },
  {
    id: "3",
    name: "Sneha Jain",
    role: "Lifestyle Blogger",
    quote:
      "I love the product curation and premium aesthetic. This is exactly what modern parents need.",
    rating: 5,
    avatar:
      "https://images.pexels.com/photos/3933244/pexels-photo-3933244.jpeg?auto=compress&cs=tinysrgb&w=320",
  },
];

export const heroImages = {
  main:
    "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg?auto=compress&cs=tinysrgb&w=1600",
  secondary:
    "https://images.pexels.com/photos/8612920/pexels-photo-8612920.jpeg?auto=compress&cs=tinysrgb&w=1200",
  banner:
    "https://images.pexels.com/photos/3933270/pexels-photo-3933270.jpeg?auto=compress&cs=tinysrgb&w=1600",
};

export const faqs = [
  {
    question: "How quickly are orders delivered?",
    answer:
      "Most orders are delivered in 2-5 business days. Express shipping options are available at checkout.",
  },
  {
    question: "Are your products safety certified?",
    answer:
      "Yes. We source from trusted vendors and prioritize globally accepted child-safety standards.",
  },
  {
    question: "Can I return products if size or fit is not right?",
    answer:
      "Absolutely. You can request an easy return within 7 days of delivery for eligible products.",
  },
  {
    question: "Do you provide gift packaging?",
    answer:
      "Yes, gift wrap and handwritten note options are available for select product categories.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "smart-toy-buying-guide",
    title: "How to Pick Toys That Build Real Skills",
    excerpt: "A practical parent guide to buying toys that combine fun with cognitive growth.",
    date: "May 02, 2026",
    image:
      "https://images.pexels.com/photos/3933025/pexels-photo-3933025.jpeg?auto=compress&cs=tinysrgb&w=1200",
    readTime: "6 min read",
    content: [
      "Choosing the right toy is less about trends and more about developmental fit. Start by matching toy complexity to your child’s age and skill level.",
      "Look for toys that invite open-ended play. Blocks, pretend kits, puzzle games, and building sets boost problem solving and confidence.",
      "Prioritize quality and safety: rounded edges, non-toxic materials, and trusted certifications should always be non-negotiable.",
      "A premium toy should do three things: hold attention, encourage imagination, and remain useful over time.",
    ],
  },
  {
    slug: "kids-wardrobe-checklist",
    title: "Kids Wardrobe Checklist for Every Season",
    excerpt: "Build a minimal but stylish closet for your child with comfort-first essentials.",
    date: "Apr 18, 2026",
    image:
      "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200",
    readTime: "5 min read",
    content: [
      "Start with breathable daily basics: cotton tees, stretch joggers, and lightweight layering pieces.",
      "For school routines, keep 5 to 7 rotation-ready outfits that balance comfort, washability, and style.",
      "Invest in one premium statement piece each season such as a jacket or occasion set that elevates the whole wardrobe.",
      "Organize by occasion: playwear, schoolwear, and outing outfits to reduce morning decision fatigue.",
    ],
  },
  {
    slug: "activity-kits-benefits",
    title: "Why Activity Kits Are Better Than Screen Time",
    excerpt: "See how craft and activity kits support focus, creativity, and confidence.",
    date: "Apr 07, 2026",
    image:
      "https://images.pexels.com/photos/8363116/pexels-photo-8363116.jpeg?auto=compress&cs=tinysrgb&w=1200",
    readTime: "7 min read",
    content: [
      "Activity kits provide tactile engagement that screens cannot replicate. Hands-on creation improves memory and coordination.",
      "Children naturally build patience when following instructions, fixing mistakes, and finishing projects.",
      "Parent-child collaborative play with kits improves communication and creates quality bonding routines.",
      "Use kits as structured alternatives during weekends, travel, or post-school downtime to reduce passive screen dependence.",
    ],
  },
];

export const offers: OfferItem[] = [
  {
    id: "offer-1",
    title: "Weekend Mega Sale",
    description: "Save on toys, learning kits, and premium essentials.",
    discountLabel: "Up to 40% OFF",
    image:
      "https://images.pexels.com/photos/3933025/pexels-photo-3933025.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?sort=price-desc",
  },
  {
    id: "offer-2",
    title: "Back to School Combo",
    description: "Bags, stationery, and smart writing boards in one bundle.",
    discountLabel: "Buy 2 Get 1",
    image:
      "https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?category=school",
  },
  {
    id: "offer-3",
    title: "Fashion Flash",
    description: "Comfort-first kids outfits for daily wear.",
    discountLabel: "Flat 30% OFF",
    image:
      "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?category=fashion",
  },
  {
    id: "offer-4",
    title: "Birthday Gift Week",
    description: "Curated gift bundles with gift-wrap included.",
    discountLabel: "Save $20",
    image:
      "https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?category=gifts",
  },
  {
    id: "offer-5",
    title: "Creative Craft Picks",
    description: "DIY and activity kits to boost imagination.",
    discountLabel: "From $19",
    image:
      "https://images.pexels.com/photos/8363116/pexels-photo-8363116.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?category=activity-kits",
  },
  {
    id: "offer-6",
    title: "Early Learning Boost",
    description: "Educational products with parent-approved quality.",
    discountLabel: "Extra 15% OFF",
    image:
      "https://images.pexels.com/photos/8471970/pexels-photo-8471970.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?category=learning",
  },
  {
    id: "offer-7",
    title: "Footwear Fest",
    description: "Durable, breathable shoes for active kids.",
    discountLabel: "Min 25% OFF",
    image:
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?category=footwear",
  },
  {
    id: "offer-8",
    title: "Gaming Toy Specials",
    description: "Safe and exciting gaming favorites.",
    discountLabel: "Today Only",
    image:
      "https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg?auto=compress&cs=tinysrgb&w=1200",
    href: "/shop?category=gaming",
  },
];

export const trustedBrands: TrustedBrand[] = [
  { name: "Toy Shop", logo: "/brand-logos/brand-1.png" },
  { name: "Kids Toy Shop", logo: "/brand-logos/brand-2.png" },
  { name: "Kids Cloth", logo: "/brand-logos/brand-3.png" },
  { name: "Kids Wear", logo: "/brand-logos/brand-4.png" },
  { name: "Ofertas Kids", logo: "/brand-logos/brand-5.png" },
  { name: "Star Kids", logo: "/brand-logos/brand-6.png" },
  { name: "Kids Logo", logo: "/brand-logos/brand-7.png" },
  { name: "Baby", logo: "/brand-logos/brand-8.png" },
  { name: "Cool Kids Fashion", logo: "/brand-logos/brand-9.png" },
  { name: "Rock Paper Scissors", logo: "/brand-logos/brand-10.png" },
];
