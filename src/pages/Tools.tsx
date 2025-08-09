import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Search, FileCheck, BarChart3, Shield, UsersRound, Bot } from "lucide-react";

export default function ToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-gray-800 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">GRC Tools & Technologies</h1>
            <p className="text-xl opacity-90">
              We leverage industry-leading tools to deliver exceptional Governance, Risk, and Compliance services
            </p>
          </div>
        </div>
      </section>

      {/* Tools Categories Overview */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Comprehensive GRC Toolset</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our experts utilize a comprehensive suite of specialized tools to deliver exceptional GRC services tailored to your organization's needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Risk Management */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Risk Management</h3>
              <p className="text-gray-600 mb-6">
                Tools for identifying, assessing, and managing organizational risks effectively.
              </p>
              <Button asChild variant="outline">
                <Link to="/tools/risk-management" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Compliance Tools */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <FileCheck className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Compliance Tools</h3>
              <p className="text-gray-600 mb-6">
                Solutions to maintain regulatory compliance across various industries and standards.
              </p>
              <Button asChild variant="outline">
                <Link to="/tools/compliance" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Security Assessment */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Search className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Security Assessment</h3>
              <p className="text-gray-600 mb-6">
                Advanced tools for vulnerability assessment and penetration testing.
              </p>
              <Button asChild variant="outline">
                <Link to="/tools/security-assessment" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Governance Platforms */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <UsersRound className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Governance Platforms</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive platforms for IT governance and policy management.
              </p>
              <Button asChild variant="outline">
                <Link to="/tools/governance" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            {/* AI Tools */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Bot className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">AI-Powered Tools</h3>
              <p className="text-gray-600 mb-6">
                Intelligent solutions using artificial intelligence to enhance GRC processes.
              </p>
              <Button asChild variant="outline">
                <Link to="/tools/ai-tools" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured GRC Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our most widely used and trusted tools for effective GRC management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* RSA Archer */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-blue-600">RSA</span>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Risk Management</span>
              </div>
              <h3 className="text-xl font-bold mb-2">RSA Archer</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive GRC platform for managing enterprise risks, regulatory compliance, and corporate policies.
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Customization</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full w-[90%]"></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Enterprise Scale</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full w-[95%]"></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Reporting</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full w-[85%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* MetricStream */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-green-600">MS</span>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Compliance</span>
              </div>
              <h3 className="text-xl font-bold mb-2">MetricStream</h3>
              <p className="text-gray-600 mb-4">
                Integrated GRC platform for managing risk, compliance, audit, and policy management in a unified framework.
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Compliance Management</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-600 h-2.5 rounded-full w-[92%]"></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Integration</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-600 h-2.5 rounded-full w-[88%]"></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Analytics</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-600 h-2.5 rounded-full w-[90%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Nessus */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-orange-600">N</span>
                </div>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">Security Assessment</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Nessus</h3>
              <p className="text-gray-600 mb-4">
                Leading vulnerability scanner for comprehensive security assessments and compliance checks.
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Vulnerability Detection</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-orange-600 h-2.5 rounded-full w-[94%]"></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Ease of Use</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-orange-600 h-2.5 rounded-full w-[85%]"></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Accuracy</span>
                  <div className="w-32 bg-gray-200 rounded-full h-2.5">
                    <div className="bg-orange-600 h-2.5 rounded-full w-[92%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tool Selection Process */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Tool Selection Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We carefully select and implement the right tools based on your organization's specific needs
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="font-bold text-blue-600 text-xl">1</span>
              </div>
              <h3 className="font-bold mb-2">Assessment</h3>
              <p className="text-sm text-gray-600">Evaluate your specific GRC requirements and objectives</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="font-bold text-blue-600 text-xl">2</span>
              </div>
              <h3 className="font-bold mb-2">Selection</h3>
              <p className="text-sm text-gray-600">Choose the most appropriate tools for your needs</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="font-bold text-blue-600 text-xl">3</span>
              </div>
              <h3 className="font-bold mb-2">Implementation</h3>
              <p className="text-sm text-gray-600">Deploy and configure tools efficiently</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="font-bold text-blue-600 text-xl">4</span>
              </div>
              <h3 className="font-bold mb-2">Optimization</h3>
              <p className="text-sm text-gray-600">Continuously improve tool usage and effectiveness</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Benefits of Our GRC Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              How our carefully selected tools provide value to your organization
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Enhanced Efficiency</h3>
              <p className="text-gray-600">
                Streamline GRC processes to reduce manual effort and improve operational efficiency.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Improved Risk Management</h3>
              <p className="text-gray-600">
                Better identify, assess, and mitigate risks with comprehensive visibility and analytics.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <FileCheck className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Simplified Compliance</h3>
              <p className="text-gray-600">
                Reduce complexity and effort required to maintain regulatory compliance across industries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-gray-800 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your GRC Processes?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our GRC tools can help your organization improve governance, manage risks, and ensure compliance.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-gray-100">
                <Link to="/contact">Schedule a Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}