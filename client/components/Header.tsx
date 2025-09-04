import { useState } from "react";
import { Link } from "react-router-dom";
// import Logo  from "public/Logo_Mono_Gram.png"
import  Logo  from "../components/assests/Logo_Mono_Gram.png";


import { 
  Menu, 
  X, 
  //Leaf, 
  ChevronDown, 
  Phone, 
  Mail, 
  Globe,
  Search,
  ShoppingCart,
  User,
  MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);

  const productCategories = [
    { name: "Fresh Fruits", href: "/products/fruits", items: ["Mangoes", "Pomegranates", "Grapes", "Bananas"] },
    { name: "Vegetables", href: "/products/vegetables", items: ["Onions", "Potatoes", "Tomatoes", "Carrots"] },
    { name: "Pulses & Grains", href: "/products/grains", items: ["Basmati Rice", "Wheat", "Chickpeas", "Lentils"] },
    { name: "Dry Fruits & Spices", href: "/products/dry-fruits", items: ["Cashews", "Almonds", "Cardamom", "Turmeric"] }
  ];

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Products", href: "/products", hasDropdown: true },
    { name: "Services", href: "/services" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 text-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+91 9632462080 , +91 7483691259</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@agroaurum.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Bangalore, India</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-green-700 text-white hover:bg-green-600">
                <Globe className="h-3 w-3 mr-1" />
                Exporting to 25+ Countries
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-primary to-green-300 p-3 rounded-xl shadow-lg">
                {/* <Logo  /> */}
                  <img src={Logo} alt="Logo" className="h-8 w-8 text-white"  />
              </div>
              <div>
                <span className="text-3xl font-bold bg-gradient-to-r from-primary to-green-600 bg-clip-text text-transparent">
                  AgroAurum Global 
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground font-medium">Venture LLP</span>
                  <Badge variant="outline" className="text-xs px-2 py-0">B2B</Badge>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <div key={item.name} className="relative group">
                  {item.hasDropdown ? (
                    <div 
                      className="relative"
                      onMouseEnter={() => setIsProductsDropdownOpen(true)}
                      onMouseLeave={() => setIsProductsDropdownOpen(false)}
                    >
                      <button className="flex items-center px-4 py-2 text-foreground hover:text-primary font-medium transition-colors duration-200 relative group">
                        {item.name}
                        <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                        <span className="absolute -bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 transition-transform duration-200 group-hover:scale-x-100"></span>
                      </button>

                      {/* Products Dropdown */}
                      <div className={cn(
                        "absolute top-full left-0 w-96 bg-white border border-border rounded-lg shadow-xl py-4 transition-all duration-200 transform",
                        isProductsDropdownOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                      )}>
                        <div className="px-4 pb-3 border-b border-border">
                          <h3 className="font-semibold text-gray-900">Product Categories</h3>
                          <p className="text-sm text-muted-foreground">Premium agricultural commodities</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2 p-4">
                          {productCategories.map((category) => (
                            <Link 
                              key={category.name}
                              to={category.href}
                              className="p-3 rounded-lg hover:bg-accent transition-colors group"
                            >
                              <h4 className="font-medium text-sm text-gray-900 group-hover:text-primary">
                                {category.name}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-1">
                                {category.items.slice(0, 2).join(", ")}...
                              </p>
                            </Link>
                          ))}
                        </div>
                        <div className="px-4 pt-2 border-t border-border">
                          <Link 
                            to="/products" 
                            className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80"
                          >
                            View All Products →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className="px-4 py-2 text-foreground hover:text-primary font-medium transition-colors duration-200 relative group"
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 transition-transform duration-200 group-hover:scale-x-100"></span>
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/login">
                    <User className="h-4 w-4 mr-2" />
                    Login
                  </Link>
                </Button>
                <Button asChild>
                  <a href="#contact">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Get Quote
                  </a>
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-foreground hover:text-primary hover:bg-accent"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isMenuOpen ? "max-h-96 pb-4" : "max-h-0"
          )}>
            <nav className="flex flex-col space-y-2 pt-4 border-t border-border">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.href}
                    className="flex items-center justify-between text-foreground hover:text-primary font-medium py-3 px-2 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                    {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                  </Link>
                  {item.hasDropdown && (
                    <div className="pl-4 space-y-2 mb-2">
                      {productCategories.map((category) => (
                        <Link
                          key={category.name}
                          to={category.href}
                          className="block text-sm text-muted-foreground hover:text-primary py-1"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                className="text-foreground hover:text-primary font-medium py-3 px-2 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-border">
                <Button variant="outline" asChild className="w-full">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <User className="h-4 w-4 mr-2" />
                    Login
                  </Link>
                </Button>
                <Button asChild className="w-full">
                  <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Get Quote
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
