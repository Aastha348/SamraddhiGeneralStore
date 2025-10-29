import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ShoppingBag,
  Award,
  Users,
  Heart,
  ArrowRight,
} from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import banglesImage from "@/assets/bangles.jpg";
import cosmeticsImage from "@/assets/cosmetics.jpg";
import payalImage from "@/assets/payal.jpg";

const Home = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: "Wholesale & Retail",
      description:
        "Flexible options for bulk orders and exclusive individual purchases.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "Handcrafted jewelry and beauty products that define elegance.",
    },
    {
      icon: Users,
      title: "Trusted Locally",
      description:
        "Serving Atra with unmatched style, grace, and trust for years.",
    },
    {
      icon: Heart,
      title: "Customer First",
      description:
        "Because your beauty and satisfaction are the gems we value most.",
    },
  ];

  const products = [
    {
      image: banglesImage,
      title: "Golden Bangles",
      description: "Intricate designs that radiate grace and timeless beauty.",
    },
    {
      image: cosmeticsImage,
      title: "Luxury Cosmetics",
      description: "Premium products to highlight your natural elegance.",
    },
    {
      image: payalImage,
      title: "Traditional Jewelry",
      description: "Beautiful anklets and ornaments handcrafted with love.",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      text: "Every piece from Samraddhi General'Store feels royal! The golden tones are stunning.",
    },
    {
      name: "Ritika Verma",
      text: "This store perfectly blends tradition and modern elegance. A must-visit!",
    },
    {
      name: "Neha Gupta",
      text: "I always find something unique — the jewelry collection is breathtaking!",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0502] via-[#1b0f0a] to-[#2c1b11] text-[#f6e3b4]">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <img
          src={heroImage}
          alt="Luxury Jewelry Display"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#1a0f0a]/70 to-[#2a1a12]/90" />
        <div className="relative container mx-auto px-6 h-full flex items-center">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-8 w-8 text-[#d4a24c]" />
              <span className="text-lg font-medium text-[#f1c27d] tracking-wide">
                Where Luxury Meets Legacy
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#f1c27d] to-[#d4a24c] drop-shadow-lg">
              Discover Your Golden Glow
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-300 leading-relaxed">
              Step into the world of exquisite jewelry and premium cosmetics —
              crafted for those who embrace timeless beauty.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#d4a24c] to-[#b88a44] text-black font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
                >
                  Explore Products <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#d4a24c] text-[#f1c27d] hover:bg-[#d4a24c]/10 rounded-full px-6 py-3 hover:scale-105 transition-transform"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#120a07]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4 text-[#f1c27d]">
            Why Choose Samraddhi General'Store
          </h2>
          <p className="text-gray-400 mb-12">
            Because elegance is not just worn — it’s experienced.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-[#1a0e08] to-[#2b1b11] border border-[#f1c27d]/20 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 rounded-2xl"
              >
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#f1c27d]/30 to-[#b88a44]/50 mb-4 shadow-inner">
                    <feature.icon className="h-8 w-8 text-[#f6e3b4]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-[#f6e3b4]">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-[#1a0f0a] to-[#2a1b11]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4 text-[#f1c27d]">
            Featured Jewelry
          </h2>
          <p className="text-gray-400 mb-12">
            Handpicked treasures designed to complement your inner glow.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-gradient-to-b from-[#1f130c] to-[#29190f] border border-[#f1c27d]/20 rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover opacity-90 hover:opacity-100 group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-[#f6e3b4]">
                    {product.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{product.description}</p>
                  <Button
                    variant="outline"
                    className="w-full border-[#f1c27d] text-[#f1c27d] hover:bg-[#f1c27d]/10 hover:scale-105 transition-transform"
                  >
                    View Collection
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#0d0704]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4 text-[#f1c27d]">
            What Our Customers Say
          </h2>
          <p className="text-gray-400 mb-12">
            Stories of satisfaction, elegance, and trust.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-[#1b0f0a] to-[#2a1b11] border border-[#f1c27d]/20 rounded-2xl shadow-md hover:shadow-lg transition-all"
              >
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Sparkles
                        key={i}
                        className="h-4 w-4 text-[#d4a24c] fill-[#d4a24c]"
                      />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <p className="font-semibold text-[#f1c27d]">
                    — {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#2a1b11] to-[#3a2418] text-[#f6e3b4]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Ready to Shine with Samraddhi General'Store?
          </h2>
          <p className="text-lg mb-10 text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Visit our store in <span className="text-[#f1c27d]">Atra</span> or
            place your order on{" "}
            <span className="font-semibold text-[#25D366]">WhatsApp</span> now!
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/products">
              <Button
                size="lg"
                className="shadow-lg bg-[#f1c27d] text-black font-semibold hover:bg-[#f6e3b4] rounded-full px-6 py-3 transition-transform transform hover:scale-105"
              >
                Browse Products
              </Button>
            </Link>

            <a
              href="https://wa.me/916267639192"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 rounded-full px-6 py-3 transition-transform transform hover:scale-105"
              >
                Order on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
