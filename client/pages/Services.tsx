import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  ShoppingCart, 
  Search, 
  Shield, 
  Truck,
  Globe,
  Users,
  Package,
  FileCheck,
  Clock,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Target,
  Award,
  Handshake,
  BarChart3,
  MapPin
} from "lucide-react";

export default function Services() {
  const mainServices = [
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: "B2B Commodity Trading",
      description: "Supplying agri-products in bulk to wholesalers, processors, exporters, and institutional buyers worldwide.",
      features: [
        "Bulk supply to wholesalers",
        "Processing industry supply",
        "Export facilitation",
        "Institutional buyers support",
        "Custom quantity orders"
      ],
      benefits: [
        "Competitive pricing",
        "Reliable supply chain",
        "Quality assurance",
        "Timely delivery"
      ]
    },
    {
      icon: <Search className="h-8 w-8" />,
      title: "Sourcing & Procurement",
      description: "Direct sourcing from trusted farmers and producers with rigorous quality checks and certified sourcing partners.",
      features: [
        "Direct farmer partnerships",
        "Quality grade assessment",
        "Market price analysis",
        "Seasonal planning",
        "Supply chain optimization"
      ],
      benefits: [
        "Best market prices",
        "Fresh produce guarantee",
        "Traceability support",
        "Consistent supply"
      ]
    }
  ];

  const supportServices = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Quality Assurance",
      description: "Comprehensive testing and certification processes"
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Logistics Management",
      description: "End-to-end transportation and delivery solutions"
    },
    {
      icon: <FileCheck className="h-6 w-6" />,
      title: "Documentation Support",
      description: "Complete export-import documentation assistance"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "International Trade",
      description: "Global market access and trade facilitation"
    },
    {
      icon: <Package className="h-6 w-6" />,
      title: "Custom Packaging",
      description: "Tailored packaging solutions for different markets"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Market Intelligence",
      description: "Real-time market insights and price analysis"
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Inquiry & Requirements",
      description: "Share your product requirements, quantities, and specifications",
      icon: <Target className="h-6 w-6" />
    },
    {
      number: "02", 
      title: "Sourcing & Quality Check",
      description: "We source the best quality products and conduct thorough inspections",
      icon: <Search className="h-6 w-6" />
    },
    {
      number: "03",
      title: "Quotation & Agreement",
      description: "Receive competitive quotes and finalize trading agreements",
      icon: <FileCheck className="h-6 w-6" />
    },
    {
      number: "04",
      title: "Processing & Packaging",
      description: "Products are processed, packaged, and prepared for shipment",
      icon: <Package className="h-6 w-6" />
    },
    {
      number: "05",
      title: "Logistics & Delivery",
      description: "Efficient transportation and on-time delivery to your location",
      icon: <Truck className="h-6 w-6" />
    }
  ];

  const industryFocus = [
    {
      title: "Food Processing Industry",
      description: "Raw materials for food manufacturers and processors",
      icon: <Package className="h-8 w-8" />,
      clients: ["Snack Manufacturers", "Flour Mills", "Oil Processors", "Spice Companies"]
    },
    {
      title: "Export Companies",
      description: "Bulk supply for international trade and export",
      icon: <Globe className="h-8 w-8" />,
      clients: ["Trading Houses", "Export Firms", "International Distributors", "Overseas Buyers"]
    },
    {
      title: "Retail & Distribution",
      description: "Supply chain solutions for retail and wholesale distribution",
      icon: <Users className="h-8 w-8" />,
      clients: ["Supermarket Chains", "Wholesale Markets", "Distribution Centers", "Retail Chains"]
    },
    {
      title: "Institutional Buyers",
      description: "Large-scale supply for institutions and government",
      icon: <Award className="h-8 w-8" />,
      clients: ["Government Agencies", "Educational Institutions", "Healthcare Systems", "Corporate Canteens"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6">
              <Handshake className="h-4 w-4 mr-2" />
              Professional B2B Services
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
              Comprehensive agricultural trading services designed to connect producers with global markets. 
              From sourcing to delivery, we handle every aspect of your agricultural commodity needs.
            </p>
            <Button size="lg" asChild>
              <a href="#contact">
                Discuss Your Requirements <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our primary services focus on B2B agricultural commodity trading and sourcing solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <div className="text-primary">{service.icon}</div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Service Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-primary" />
                            <span className="text-sm text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Button className="w-full" asChild>
                    <a href="#contact">
                      Get Started with {service.title} <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Supporting Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Additional services that ensure smooth operations and complete satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportServices.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 transition-colors">
                    <div className="text-primary">{service.icon}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A streamlined 5-step process ensuring efficiency and quality at every stage
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                    {step.number}
                  </div>
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                    <div className="text-primary">{step.icon}</div>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gray-200 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Focus */}
      {/* <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Specialized solutions for diverse industries and business requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {industryFocus.map((industry, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <div className="text-primary">{industry.icon}</div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{industry.title}</h3>
                      <p className="text-gray-600">{industry.description}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Typical Clients:</h4>
                    <div className="flex flex-wrap gap-2">
                      {industry.clients.map((client, clientIndex) => (
                        <Badge key={clientIndex} variant="outline" className="text-xs">
                          {client}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Value Proposition */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              We bring expertise, reliability, and value to every agricultural trading partnership
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Clock className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Fast Turnaround</h3>
              <p className="opacity-90">Quick response times and efficient processing</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quality Guarantee</h3>
              <p className="opacity-90">Rigorous quality checks at every step</p>
            </div>
            <div className="text-center">
              <Globe className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Global Reach</h3>
              <p className="opacity-90">Serving markets across 25+ countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Start Trading?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Partner with AgroAurum Global Venture LLPfor reliable, efficient, and quality-focused agricultural 
            commodity trading services. Let's discuss your requirements today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
              <a href="#contact">
                Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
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
