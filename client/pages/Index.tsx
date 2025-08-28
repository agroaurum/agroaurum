import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Globe, 
  Users, 
  ShieldCheck, 
  Truck, 
  Award,
  ArrowRight,
  CheckCircle,
  Wheat,
  Apple,
  Grape,
  Carrot
} from "lucide-react";

export default function Index() {
  const products = [
    {
      category: "Fruits",
      icon: <Apple className="h-8 w-8" />,
      description: "Naturally ripened, hand-picked, and rich in taste and nutrition",
      items: ["Mangoes", "Pomegranates", "Grapes", "Bananas", "Seasonal Fruits"]
    },
    {
      category: "Vegetables", 
      icon: <Carrot className="h-8 w-8" />,
      description: "Fresh from the farm, full of flavour and essential nutrients",
      items: ["Tomatoes", "Onions", "Potatoes", "Green Chilies", "Carrots"]
    },
    {
      category: "Pulses",
      icon: <div className="h-8 w-8 bg-amber-500 rounded-full flex items-center justify-center">
        <div className="w-3 h-3 bg-white rounded-full"></div>
      </div>,
      description: "Protein-rich and naturally harvested from trusted farms",
      items: ["Chickpeas", "Moong Dal", "Toor Dal", "Black Gram", "Lentils"]
    },
    {
      category: "Grains",
      icon: <Wheat className="h-8 w-8" />,
      description: "High-quality staples for every kitchen around the world",
      items: ["Basmati Rice", "Non-Basmati Rice", "Wheat", "Corn (Maize)", "Millet"]
    },
    {
      category: "Dry Fruits",
      icon: <Grape className="h-8 w-8" />,
      description: "Premium quality nuts and dried fruits",
      items: ["Cashew", "Almonds", "Raisins", "Dates", "Pistachios"]
    }
  ];

  const features = [
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Sustainable Sourcing",
      description: "From partner farms and our own cultivation units"
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Quality Assurance", 
      description: "Tested and certified for export and consumption"
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Efficient Logistics",
      description: "Seamless domestic and global transportation"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "State-of-the-Art Processing",
      description: "Modern cleaning, grading, and packing facilities"
    }
  ];

  const stats = [
    { number: "500+", label: "Trusted Farmers" },
    { number: "25+", label: "Countries Served" },
    { number: "10K+", label: "Tons Traded Monthly" },
    { number: "99%", label: "Quality Rating" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                  🌾 Trusted B2B Agricultural Trading
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  <span className="text-primary">Rooted in Trade,</span><br />
                  <span className="text-secondary-foreground">Growing with Trust</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  AgroAurum Global Venture LLP connects farmers, suppliers and buyers across domestic and international markets 
                  with integrity, transparency, and consistent quality at the core of everything we do.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="text-lg px-8 py-6">
                  <Link to="/products">
                    Explore Our Range <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="text-lg px-8 py-6">
                  <a href="#contact">Get Quote</a>
                </Button>
              </div>

              <div className="flex items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Trusted by Farmers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  <span>Serving Global Markets</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <Card className="p-6 bg-gradient-to-br from-green-100 to-emerald-100 border-green-200">
                    <CardContent className="p-0 text-center">
                      <Apple className="h-12 w-12 text-green-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-green-800">Fresh Fruits</h3>
                    </CardContent>
                  </Card>
                  <Card className="p-6 bg-gradient-to-br from-amber-100 to-orange-100 border-amber-200">
                    <CardContent className="p-0 text-center">
                      <Wheat className="h-12 w-12 text-amber-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-amber-800">Premium Grains</h3>
                    </CardContent>
                  </Card>
                </div>
                <div className="space-y-4 pt-8">
                  <Card className="p-6 bg-gradient-to-br from-red-100 to-rose-100 border-red-200">
                    <CardContent className="p-0 text-center">
                      <Carrot className="h-12 w-12 text-red-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-red-800">Fresh Vegetables</h3>
                    </CardContent>
                  </Card>
                  <Card className="p-6 bg-gradient-to-br from-purple-100 to-violet-100 border-purple-200">
                    <CardContent className="p-0 text-center">
                      <Grape className="h-12 w-12 text-purple-600 mx-auto mb-2" />
                      <h3 className="font-semibold text-purple-800">Dry Fruits</h3>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Who We Are
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  AgroAurum Global Venture LLP is an integrated agriculture company dedicated to the production, 
                  sourcing, and export of high-quality fruits, vegetables, pulses, and grains. 
                  Established with a vision to bridge the gap between farmers and markets.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Vision</h3>
                  <p className="text-gray-600">
                    To be a trusted global leader in agricultural trading by empowering farmers, 
                    ensuring fair prices, and fostering sustainable growth in the agri-value chain.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h3>
                  <p className="text-gray-600">
                    To revolutionize the agricultural trading ecosystem by connecting farmers with 
                    fair and transparent markets, delivering best-in-class pricing.
                  </p>
                </div>
              </div>

              <Button asChild>
                <Link to="/about">
                  Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="text-primary mb-3">{feature.icon}</div>
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Products
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We specialize in the bulk trade of premium agricultural commodities, 
              each product undergoing strict quality checks to meet international standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                      {product.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{product.category}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  
                  <div className="space-y-2">
                    {product.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link to="/products">
                View All Products <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Sustainability & Impact
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              At AgroAurum Global Venture LLP, we care about the planet. Our sustainability model focuses on building a greener, healthier future.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Leaf className="h-8 w-8" />, title: "Organic Farming", desc: "Supporting organic farming initiatives" },
              { icon: <ShieldCheck className="h-8 w-8" />, title: "Waste Reduction", desc: "Reducing post-harvest waste" },
              { icon: <Users className="h-8 w-8" />, title: "Fair Trade", desc: "Supporting local farmers through fair trade" },
              { icon: <Globe className="h-8 w-8" />, title: "Conservation", desc: "Promoting water and soil conservation" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary-foreground/10 rounded-lg w-fit">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm opacity-90">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Partner with Us?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Whether you're looking to source premium agricultural products or want to sell your produce 
            to global markets, we're here to help you grow your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
              <a href="#contact">
                Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent border-white text-white hover:bg-white hover:text-green-600">
              <Link to="/products">View Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
