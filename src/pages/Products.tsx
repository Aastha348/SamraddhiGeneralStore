import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import banglesImage from "@/assets/bangles.jpg";
import cosmeticsImage from "@/assets/cosmetics.jpg";
import payalImage from "@/assets/payal.jpg";
import kajalImage from "@/assets/kajal.png";
import NailPolishImage from "@/assets/NailPolish.png";
import bbImage from "@/assets/bb.png";
import perfumeImage from "@/assets/perfume.png";
import ringImage from "@/assets/ring.jpg";
import bangleImage from "@/assets/bangle.jpg";
import bangle1Image from "@/assets/bangle1.jpg";
import necklessImage from "@/assets/neckless.jpg";
import earingImage from "@/assets/earing.jpg";
import silverpayalImage from "@/assets/silverpayal.png";
import clipImage from "@/assets/clip.png";
import moderBichhudiImage from "@/assets/moderbichhudi.png";
import bindiImage from "@/assets/bindi.png"
import bichhudiImage from "@/assets/bindi.png";
const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Cosmetics",
    "Jewelry",
    "Bangles",
    "Payal & Bichudi",
    "Accessories"
  ];

  const products = [
    {
      id: 1,
      name: "Glass Bangles Set",
      category: "Bangles",
      image: banglesImage,
      description: "Colorful glass bangles in vibrant designs"
    },
    {
      id: 2,
      name: "Metal Bangles",
      category: "Bangles",
      image: bangleImage,
      description: "Elegant metal bangles with intricate patterns"
    },
    {
      id: 3,
      name: "Designer Bangles",
      category: "Bangles",
      image: bangle1Image,
      description: "Premium designer bangles for special occasions"
    },
    {
      id: 4,
      name: "Lipstick Collection",
      category: "Cosmetics",
      image: cosmeticsImage,
      description: "Long-lasting lipsticks in various shades"
    },
    {
      id: 5,
      name: "Kajal & Eyeliner",
      category: "Cosmetics",
      image: kajalImage,
      description: "Smudge-proof kajal for perfect eyes"
    },
    {
      id: 6,
      name: "Nail Polish Set",
      category: "Cosmetics",
      image:NailPolishImage,
      description: "Trendy nail colors that last"
    },
    {
      id: 7,
      name: "Foundation & BB Cream",
      category: "Cosmetics",
      image: bbImage,
      description: "Flawless coverage for all skin types"
    },
    {
      id: 8,
      name: "Perfume Collection",
      category: "Cosmetics",
      image: perfumeImage,
      description: "Long-lasting fragrances"
    },
    {
      id: 9,
      name: "Silver Payal",
      category: "Payal & Bichudi",
      image: silverpayalImage,
      description: "Traditional silver anklets"
    },
    {
      id: 10,
      name: "Gold-plated Payal",
      category: "Payal & Bichudi",
      image: payalImage,
      description: "Elegant gold-plated designs"
    },
    {
      id: 11,
      name: "Traditional Bichudi",
      category: "Payal & Bichudi",
      image: bichhudiImage,
      description: "Classic toe rings in various styles"
    },
    {
      id: 12,
      name: "Modern Bichudi",
      category: "Payal & Bichudi",
      image: moderBichhudiImage,
      description: "Contemporary bichudi designs"
    },
    {
      id: 13,
      name: "Earrings",
      category: "Jewelry",
      image: earingImage,
      description: "Stunning earring designs"
    },
    {
      id: 14,
      name: "Necklaces",
      category: "Jewelry",
      image: necklessImage,
      description: "Beautiful necklace collections"
    },
    {
      id: 15,
      name: "Rings",
      category: "Jewelry",
      image: ringImage,
      description: "Elegant rings for every occasion"
    },
    {
      id: 16,
      name: "Bracelets",
      category: "Jewelry",
      image: banglesImage,
      description: "Stylish bracelet designs"
    },
    {
      id: 17,
      name: "Hair Clips",
      category: "Accessories",
      image: clipImage,
      description: "Trendy hair accessories"
    },
    {
      id: 18,
      name: "Bindis",
      category: "Accessories",
      image: bindiImage,
      description: "Traditional and modern bindi designs"
    }
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our wide range of cosmetics, jewelry, and accessories
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="transition-all hover:scale-105"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              className="overflow-hidden group cursor-pointer shadow-soft hover:shadow-elegant transition-all hover:-translate-y-1 animate-scale-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative h-48 overflow-hidden bg-accent">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2">
                  <Sparkles className="h-5 w-5 text-primary fill-primary" />
                </div>
              </div>
              <CardContent className="p-4">
                <div className="text-xs text-primary font-medium mb-1">
                  {product.category}
                </div>
                <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {product.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  asChild
                >
                  <a
                    href="https://wa.me/916267639192"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Inquire on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No products found in this category.
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-pink rounded-lg p-8 shadow-elegant">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Interested in Wholesale Orders?
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get special pricing on bulk orders for your salon or business.
            Contact us for wholesale inquiries!
          </p>
          <Button size="lg" asChild className="shadow-elegant">
            <a href="https://wa.me/916267639192" target="_blank" rel="noopener noreferrer">
              Contact for Wholesale
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Products;
