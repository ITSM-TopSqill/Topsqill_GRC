import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Building, Shield, CheckCircle } from "lucide-react";

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h1>
            <p className="text-xl opacity-90">
              Real-world examples of how we've helped organizations strengthen their governance, risk management, and compliance
            </p>
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-md text-sm font-medium mb-4">Featured Case Study</span>
              <h2 className="text-3xl font-bold mb-6">Financial Services Firm Achieves Regulatory Compliance</h2>
              <p className="text-gray-600 mb-6">
                A leading financial services company faced challenges meeting new regulatory requirements while maintaining operational efficiency. Our team implemented a comprehensive GRC solution that streamlined compliance processes.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">60% Reduction in Compliance Overhead</h3>
                    <p className="text-gray-600 text-sm">Automated processes reduced manual compliance work</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">100% Regulatory Compliance</h3>
                    <p className="text-gray-600 text-sm">Successfully met all regulatory requirements</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Enhanced Risk Visibility</h3>
                    <p className="text-gray-600 text-sm">Improved risk monitoring and reporting capabilities</p>
                  </div>
                </div>
              </div>
              <Button asChild>
                <Link to="/case-studies/financial-services" className="inline-flex items-center">
                  Read Full Case Study <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg">
                <div className="aspect-video rounded-md bg-white shadow-md flex items-center justify-center">
                  <div className="text-center">
                    <Building className="h-16 w-16 mx-auto text-blue-400 mb-4" />
                    <span className="text-gray-500 text-sm">Financial Services Case Study</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore how we've helped organizations across various industries solve their most challenging GRC problems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Case Study 1 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-blue-100 flex items-center justify-center">
                <Shield className="h-16 w-16 text-blue-500" />
              </div>
              <div className="p-6">
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium mb-2">Healthcare</span>
                <h3 className="text-xl font-bold mb-2">Healthcare Provider Strengthens Data Security</h3>
                <p className="text-gray-600 mb-4">
                  A major healthcare provider enhanced their security posture while maintaining HIPAA compliance.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/case-studies/healthcare">
                    Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-green-100 flex items-center justify-center">
                <Building className="h-16 w-16 text-green-500" />
              </div>
              <div className="p-6">
                <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium mb-2">Manufacturing</span>
                <h3 className="text-xl font-bold mb-2">Manufacturing Company Optimizes Risk Management</h3>
                <p className="text-gray-600 mb-4">
                  A global manufacturer implemented an enterprise risk management framework to improve decision-making.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/case-studies/manufacturing">
                    Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Case Study 3 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-purple-100 flex items-center justify-center">
                <Cloud className="h-16 w-16 text-purple-500" />
              </div>
              <div className="p-6">
                <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium mb-2">Technology</span>
                <h3 className="text-xl font-bold mb-2">Tech Company Achieves Multiple Certifications</h3>
                <p className="text-gray-600 mb-4">
                  A SaaS provider streamlined their certification process for ISO 27001, SOC 2, and GDPR compliance.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/case-studies/technology">
                    Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Case Study 4 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-orange-100 flex items-center justify-center">
                <Bank className="h-16 w-16 text-orange-500" />
              </div>
              <div className="p-6">
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium mb-2">Banking</span>
                <h3 className="text-xl font-bold mb-2">Bank Strengthens Third-Party Risk Management</h3>
                <p className="text-gray-600 mb-4">
                  A regional bank implemented a comprehensive third-party risk management program to address vendor risks.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/case-studies/banking">
                    Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Case Study 5 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-red-100 flex items-center justify-center">
                <ShoppingCart className="h-16 w-16 text-red-500" />
              </div>
              <div className="p-6">
                <span className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium mb-2">Retail</span>
                <h3 className="text-xl font-bold mb-2">Retailer Enhances PCI DSS Compliance</h3>
                <p className="text-gray-600 mb-4">
                  A major retailer streamlined their PCI DSS compliance efforts while strengthening their security posture.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/case-studies/retail">
                    Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Case Study 6 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-indigo-100 flex items-center justify-center">
                <GraduationCap className="h-16 w-16 text-indigo-500" />
              </div>
              <div className="p-6">
                <span className="inline-block bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium mb-2">Education</span>
                <h3 className="text-xl font-bold mb-2">University Improves Cybersecurity Posture</h3>
                <p className="text-gray-600 mb-4">
                  A large university enhanced their cybersecurity program to protect sensitive research and student data.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/case-studies/education">
                    Read Case Study <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We have experience working with organizations across a wide range of industries
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Building className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold">Financial Services</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-green-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold">Healthcare</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-purple-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Cloud className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-bold">Technology</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-orange-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Factory className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-bold">Manufacturing</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-red-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="font-bold">Retail</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-indigo-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="font-bold">Education</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-yellow-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Plug className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="font-bold">Energy</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-teal-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="font-bold">Government</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Become Our Next Success Story?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to discuss how we can help your organization achieve its GRC objectives.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-gray-100">
                <Link to="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Import missing icons
function Cloud(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function Bank(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="6" rx="2" />
      <path d="M6 12h.01M12 12h.01M18 12h.01" />
      <path d="M2 10h20" />
    </svg>
  );
}

function ShoppingCart(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  );
}

function GraduationCap(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  );
}

function Stethoscope(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}

function Factory(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M17 18h1" />
      <path d="M12 18h1" />
      <path d="M7 18h1" />
    </svg>
  );
}

function Plug(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22v-5" />
      <path d="M9 7V2" />
      <path d="M15 7V2" />
      <path d="M6 13V8h12v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4Z" />
    </svg>
  );
}

function Globe(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}