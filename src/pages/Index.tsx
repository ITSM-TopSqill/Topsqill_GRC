import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, FileCheck, Search, Lock, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
          <div className="container mx-auto px-6 py-20 md:py-32 md:flex md:items-center md:justify-between">
            <div className="md:w-3/5 space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Governance, Risk & Compliance Excellence
              </h1>
              <p className="text-lg md:text-xl opacity-90 max-w-2xl">
                Secure your digital assets with our comprehensive GRC services. We provide expert consulting in audit, vulnerability assessment, penetration testing, and cybersecurity solutions.
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link to="/contact">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  <Link to="/services">Explore Services</Link>
                </Button>
              </div>
            </div>
            <div className="hidden md:block md:w-2/5">
              <div className="relative w-full h-80">
                <div className="absolute inset-0 bg-blue-500 opacity-20 rounded-lg transform rotate-3"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-xl flex items-center justify-center">
                  <div className="text-white text-center px-6">
                    <div className="flex justify-center mb-4">
                      <Shield className="w-16 h-16" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Comprehensive Protection</h3>
                    <p className="text-sm opacity-90">Our integrated approach ensures your organization stays secure, compliant, and resilient against evolving threats.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our GRC Services</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              We provide end-to-end GRC solutions tailored to your organization's needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* GRC Consulting */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-blue-700" />
              </div>
              <h3 className="text-xl font-semibold mb-2">GRC Consulting</h3>
              <p className="text-gray-600 mb-4">Strategic governance frameworks, risk management, and compliance solutions to align with business objectives.</p>
              <Link to="/services/grc-consulting" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                Learn more <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* Audit Services */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <FileCheck className="h-6 w-6 text-green-700" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Audit Services</h3>
              <p className="text-gray-600 mb-4">Comprehensive internal and external audit services to identify risks and ensure regulatory compliance.</p>
              <Link to="/services/audit" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                Learn more <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* VAPT */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-orange-700" />
              </div>
              <h3 className="text-xl font-semibold mb-2">VAPT</h3>
              <p className="text-gray-600 mb-4">Vulnerability Assessment and Penetration Testing to identify, analyze and address security vulnerabilities.</p>
              <Link to="/services/vapt" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                Learn more <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* Cybersecurity */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-purple-700" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cybersecurity</h3>
              <p className="text-gray-600 mb-4">Advanced security strategies, incident response, and managed security services to protect your assets.</p>
              <Link to="/services/cybersecurity" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
                Learn more <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GRC Tools Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">GRC Tools & Technologies</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              We leverage industry-leading tools to deliver exceptional GRC services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Risk Management Tools</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="bg-blue-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span>RSA Archer</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-blue-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span>MetricStream</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-blue-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span>LogicManager</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-blue-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span>ServiceNow GRC</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Audit & Compliance Tools</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span>AuditBoard</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span>Workiva</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span>TeamMate+</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-green-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span>Resolver</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Security Assessment Tools</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="bg-orange-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span>Nessus</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-orange-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span>Metasploit</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-orange-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span>Burp Suite</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-orange-100 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span>Qualys</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
              <Link to="/tools">View All GRC Tools</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 to-blue-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to strengthen your security posture?</h2>
              <p className="text-lg opacity-90 mb-6 md:mb-0">
                Contact us today for a comprehensive assessment and tailored GRC strategy for your organization.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                <Link to="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}