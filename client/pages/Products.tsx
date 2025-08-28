import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Apple, 
  Carrot, 
  Wheat, 
  Grape,
  CheckCircle,
  ArrowRight,
  Filter,
  Search,
  Star,
  Globe,
  Truck,
  Shield,
  Award,
  Leaf,
  Package
} from "lucide-react";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const productCategories = [
    { id: "all", name: "All Products", count: "50+" },
    { id: "fruits", name: "Fresh Fruits", count: "12" },
    { id: "vegetables", name: "Vegetables", count: "15" },
    { id: "pulses", name: "Pulses", count: "10" },
    { id: "grains", name: "Grains", count: "8" },
    { id: "dry-fruits", name: "Dry Fruits", count: "5" }
  ];

  const products = [
    {
      category: "fruits",
      name: "Fresh Fruits",
      icon: <Apple className="h-12 w-12" />,
      description: "Naturally ripened, hand-picked, and rich in taste and nutrition. Our fruits are sourced directly from certified farms.",
      items: [
        { name: "Mangoes", varieties: "Alphonso, Kesar, Totapuri", season: "Mar-Jul" },
        { name: "Pomegranates", varieties: "Arakta, Bhagwa", season: "Oct-Feb" },
        { name: "Grapes", varieties: "Thompson, Red Globe", season: "Dec-Apr" },
        { name: "Bananas", varieties: "Cavendish, Robusta", season: "Year Round" },
        { name: "Seasonal Fruits", varieties: "Watermelon, Papaya, Orange", season: "Varies" }
      ],
      features: ["Export Quality", "Cold Chain Storage", "Organic Options", "Direct Farm Sourcing"],
      gradient: "from-red-100 to-orange-100",
      borderColor: "border-red-200"
    },
    {
      category: "vegetables",
      name: "Fresh Vegetables",
      icon: <Carrot className="h-12 w-12" />,
      description: "Fresh from the farm, full of flavour and essential nutrients. Harvested at peak freshness for maximum quality.",
      items: [
        { name: "Onions", varieties: "Red, White, Yellow", season: "Nov-Apr" },
        { name: "Potatoes", varieties: "Processing, Table", season: "Dec-May" },
        { name: "Tomatoes", varieties: "Hybrid, Cherry", season: "Oct-Mar" },
        { name: "Green Chilies", varieties: "G4, Bullet", season: "Year Round" },
        { name: "Carrots", varieties: "Red Core, Orange", season: "Nov-Mar" }
      ],
      features: ["Farm Fresh", "Pesticide Tested", "Grade A Quality", "Bulk Supply"],
      gradient: "from-green-100 to-emerald-100",
      borderColor: "border-green-200"
    },
    {
      category: "pulses",
      name: "Pulses & Lentils",
      icon: <div className="h-12 w-12 bg-amber-500 rounded-full flex items-center justify-center">
        <div className="w-6 h-6 bg-white rounded-full"></div>
      </div>,
      description: "Protein-rich and naturally harvested from trusted farms. High-quality pulses meeting international standards.",
      items: [
        { name: "Chickpeas", varieties: "Kabuli, Desi", season: "Mar-May" },
        { name: "Moong Dal", varieties: "Green, Yellow", season: "Apr-Jun" },
        { name: "Toor Dal", varieties: "Organic, Conventional", season: "Dec-Mar" },
        { name: "Black Gram", varieties: "Split, Whole", season: "Nov-Feb" },
        { name: "Lentils", varieties: "Red, Green, Black", season: "Feb-May" }
      ],
      features: ["High Protein", "Export Grade", "Sortex Cleaned", "Moisture Controlled"],
      gradient: "from-amber-100 to-yellow-100",
      borderColor: "border-amber-200"
    },
    {
      category: "grains",
      name: "Premium Grains",
      icon: <Wheat className="h-12 w-12" />,
      description: "High-quality staples for every kitchen around the world. Premium grains sourced from the best growing regions.",
      items: [
        { name: "Basmati Rice", varieties: "1121, Pusa, Traditional", season: "Oct-Dec" },
        { name: "Non-Basmati Rice", varieties: "IR64, Sona Masuri", season: "Nov-Jan" },
        { name: "Wheat", varieties: "Durum, Sharbati", season: "Mar-May" },
        { name: "Corn (Maize)", varieties: "Yellow, White", season: "May-Jul" },
        { name: "Millet", varieties: "Pearl, Finger", season: "Oct-Dec" }
      ],
      features: ["Premium Quality", "Long Grain", "Aged Properly", "Export Standard"],
      gradient: "from-yellow-100 to-amber-100",
      borderColor: "border-yellow-200"
    },
    {
      category: "dry-fruits",
      name: "Dry Fruits & Nuts",
      icon: <Grape className="h-12 w-12" />,
      description: "Premium quality nuts and dried fruits. Carefully selected and processed to retain maximum nutrition and flavor.",
      items: [
        { name: "Cashews", varieties: "W240, W320, W450", season: "Year Round" },
        { name: "Almonds", varieties: "California, Mamra", season: "Year Round" },
        { name: "Raisins", varieties: "Golden, Black", season: "Year Round" },
        { name: "Dates", varieties: "Medjool, Zahidi", season: "Year Round" },
        { name: "Pistachios", varieties: "Roasted, Raw", season: "Year Round" }
      ],
      features: ["Premium Grade", "Vacuum Packed", "Extended Shelf Life", "Export Quality"],
      gradient: "from-purple-100 to-pink-100",
      borderColor: "border-purple-200"
    }
  ];

  const qualityFeatures = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Quality Assurance",
      description: "Tested and certified for export and consumption"
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Sustainable Sourcing",
      description: "From partner farms and our own cultivation units"
    },
    {
      icon: <Package className="h-6 w-6" />,
      title: "Modern Processing",
      description: "State-of-the-art cleaning, grading, and packing"
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Efficient Logistics",
      description: "Seamless domestic and global transportation"
    }
  ];

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6">
              <Package className="h-4 w-4 mr-2" />
              Premium Agricultural Products
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-primary">Product Range</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
              We specialize in the bulk trade of premium agricultural commodities. Each product undergoes 
              strict quality checks to meet international standards and customer expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="#contact">
                  Request Quote <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="lg">
                <Search className="mr-2 h-5 w-5" />
                Search Products
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {productCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {filteredProducts.map((product, index) => (
              <Card key={index} className={`group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 bg-gradient-to-br ${product.gradient}`}>
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                      {product.icon}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
                      <Badge variant="outline" className="mt-1">
                        <Star className="h-3 w-3 mr-1" />
                        Export Quality
                      </Badge>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {product.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Product Items */}
                  <div className="space-y-3 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3">Available Products:</h3>
                    {product.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="bg-white/50 rounded-lg p-3 border border-white/60">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">{item.name}</h4>
                            <p className="text-sm text-gray-600">Varieties: {item.varieties}</p>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {item.season}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full" asChild>
                    <a href="#contact">
                      Get Quote for {product.name} <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Quality Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every product goes through our rigorous 4-step quality assurance process
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityFeatures.map((feature, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors">
                    <div className="text-primary">{feature.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                  <div className="mt-3 text-center">
                    <Badge variant="outline" className="text-xs">
                      Step {index + 1}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Standards & Certifications */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              International Standards
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              All our products meet standard food-grade certifications and international quality requirements
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-primary-foreground/10 rounded-lg p-6">
              <Award className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">ISO Certified</h3>
              <p className="opacity-90">Quality management systems</p>
            </div>
            <div className="bg-primary-foreground/10 rounded-lg p-6">
              <Globe className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Export Standards</h3>
              <p className="opacity-90">Meeting international requirements</p>
            </div>
            <div className="bg-primary-foreground/10 rounded-lg p-6">
              <Shield className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Food Safety</h3>
              <p className="opacity-90">HACCP and food safety protocols</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Source Premium Products?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us for bulk orders, custom specifications, or to discuss your specific requirements. 
            Our team is ready to provide you with the best agricultural products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
              <a href="#contact">
                Request Quote <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent border-white text-white hover:bg-white hover:text-green-600">
              <Link to="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
