import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, Users, Heart } from "lucide-react";
import storeInterior from "@/assets/store-interior.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-64 md:h-96 overflow-hidden">
        <img
          src={storeInterior}
          alt="Store interior"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
        <div className="relative container mx-auto px-4 h-full flex items-end">
          <div className="text-white pb-8">
            <h1 className="text-3xl md:text-5xl font-bold">About Samraddhi General'Store</h1>
            <p className="mt-2 text-sm md:text-lg max-w-2xl">
              Handpicked cosmetics and traditional jewelry — serving the Atra community
              with love, quality, and care.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Our story</h2>
            <p className="text-muted-foreground mb-4">
              Started as a small local shop, Samraddhi General'Store grew from a passion
              for honest, high-quality beauty products and a love for traditional
              craftsmanship. We carefully curate cosmetics and jewelry that celebrate
              individual style while respecting cultural roots.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <Card className="shadow-soft">
                <CardContent>
                  <h3 className="text-lg font-semibold mb-1">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    Provide accessible, trustworthy beauty and jewelry for every
                    occasion.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-soft">
                <CardContent>
                  <h3 className="text-lg font-semibold mb-1">Our Promise</h3>
                  <p className="text-sm text-muted-foreground">
                    Ethical sourcing, honest pricing, and friendly service you can
                    rely on.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h3 className="text-xl font-bold mb-3">Values</h3>
            <ul className="list-disc list-inside text-muted-foreground mb-6">
              <li>Quality over quantity</li>
              <li>Respect for tradition</li>
              <li>Community-first customer care</li>
            </ul>

            <div className="bg-muted p-4 rounded-md">
              <h4 className="font-semibold mb-2">Visit us</h4>
              <p className="text-sm text-muted-foreground">Main Market, Atra — 10:00 AM to 8:00 PM (Mon–Sat)</p>
            </div>
          </div>

          <aside>
            <div className="sticky top-24 space-y-4">
              <Card className="text-center">
                <CardContent>
                  <h4 className="text-lg font-semibold mb-2">Why customers love us</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <Users className="mx-auto h-6 w-6 text-primary mb-1" />
                      <p className="text-xs">Trusted</p>
                    </div>
                    <div>
                      <Heart className="mx-auto h-6 w-6 text-primary mb-1" />
                      <p className="text-xs">Curated</p>
                    </div>
                    <div>
                      <Sparkles className="mx-auto h-6 w-6 text-primary mb-1" />
                      <p className="text-xs">Helpful</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="text-center">
                  <h4 className="font-semibold mb-2">Get in touch</h4>
                  <Link to="/contact">
                    <Button size="sm">Contact us</Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default About;
