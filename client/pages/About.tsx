import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Target, 
  Eye, 
  Users, 
  Globe, 
  Award, 
  Handshake,
  TrendingUp,
  Shield,
  Leaf,
  ArrowRight,
  Calendar,
  MapPin,
  Building
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Integrity",
      description: "Transparent and honest business practices in every transaction"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Quality",
      description: "Uncompromising commitment to delivering the finest agricultural products"
    },
    {
      icon: <Handshake className="h-8 w-8" />,
      title: "Partnership",
      description: "Building long-term relationships with farmers, suppliers, and buyers"
    },
    {
      icon: <Leaf className="h-8 w-8" />,
      title: "Sustainability",
      description: "Promoting eco-friendly practices and responsible sourcing"
    }
  ];

  const achievements = [
    { number: "2025", label: "Year Established" },
    { number: "500+", label: "Partner Farmers" },
    { number: "25+", label: "Export Countries" },
    { number: "10K+", label: "Tons Traded Monthly" }
  ];

  const whyChooseUs = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Trusted B2B Supplier",
      description: "Reliable partner for wholesalers, processors, and institutional buyers"
    },
    {
      icon: <Handshake className="h-6 w-6" />,
      title: "Direct Farmer Sourcing",
      description: "Direct relationships with farmers and producers ensuring freshness"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Transparent Pricing",
      description: "Fair and consistent pricing with complete market transparency"
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Sustainable Practices",
      description: "Committed to ethical sourcing and environmental responsibility"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              <Building className="h-4 w-4 mr-2" />
              Established 2025 • Bangalore, India
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-primary">AgroAurum Global Venture LLP</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We are an integrated agriculture company dedicated to the production, sourcing, and export 
              of high-quality fruits, vegetables, pulses, and grains. Established with a vision to bridge 
              the gap between farmers and markets.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((stat, index) => (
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

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="group hover:shadow-lg transition-shadow border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Eye className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  To be a trusted global leader in agricultural trading by empowering farmers, ensuring 
                  fair prices, and fostering sustainable growth in the agri-value chain.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  At AgroAurum Global Venture LLP, our vision is to bridge the gap between farmers and markets, 
                  uplifting rural livelihoods through innovation, transparency, and partnership-driven trade.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  To revolutionize the agricultural trading ecosystem by connecting farmers with fair and 
                  transparent markets, delivering best-in-class pricing, and providing access to quality 
                  inputs, technology, and support systems.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  AgroAurum Global Venture LLP is committed to building a resilient, inclusive, and sustainable 
                  agricultural future that enhances productivity and profitability for all stakeholders.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide every decision and interaction in our agricultural trading business
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-6">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-colors">
                    <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose AgroAurum Global Venture LLP?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We operate with transparency, sustainability, and customer satisfaction at our core, 
              delivering excellence from the farm gate to the trading floor.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {whyChooseUs.map((reason, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <div className="text-primary">{reason.icon}</div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{reason.title}</h3>
                    <p className="text-gray-600">{reason.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Founded in 2025
              </h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">
                Headquartered in Bangalore, AgroAurum Global Venture LLP is an agri-product trading company 
                focused on sourcing and supplying premium-quality pulses, grains, sugar, fruits, 
                and vegetables across India and global markets.
              </p>
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-5 w-5" />
                <span>Bangalore, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <Globe className="h-5 w-5" />
                <span>Serving Domestic & International Markets</span>
              </div>
              <Button variant="secondary" size="lg" asChild>
                <a href="#contact">
                  Partner With Us <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>

            <div className="bg-primary-foreground/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Our Commitment</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary-foreground rounded-full mt-2 flex-shrink-0"></div>
                  <p className="opacity-90">Empowering producers and connecting them to growing markets</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary-foreground rounded-full mt-2 flex-shrink-0"></div>
                  <p className="opacity-90">Providing superior-quality agricultural products through integrity-driven trade</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary-foreground rounded-full mt-2 flex-shrink-0"></div>
                  <p className="opacity-90">Fostering long-term relationships by exceeding expectations in service and reliability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Grow Together?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join our network of trusted partners and experience the AgroAurum Global Venture LLP difference. 
            Let's build a sustainable agricultural future together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
              <a href="#contact">
                Get In Touch <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent border-white text-white hover:bg-white hover:text-green-600">
              <Link to="/products">View Our Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
