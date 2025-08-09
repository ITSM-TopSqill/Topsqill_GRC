import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, FileCheck, ClipboardCheck, CheckCircle, Building, ShieldCheck } from "lucide-react";

export default function AuditPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-900 to-emerald-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Audit Services</h1>
            <p className="text-xl opacity-90">
              Comprehensive assessment and evaluation services to ensure regulatory compliance and risk management
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Expert Audit Solutions</h2>
              <p className="text-gray-600 mb-6">
                Our experienced auditors conduct thorough assessments of your security controls, compliance posture, and risk management practices. We identify gaps and provide actionable recommendations for improvement.
              </p>
              <p className="text-gray-600 mb-6">
                With our methodical approach, we ensure your organization meets industry standards and regulatory requirements while strengthening your security posture and operational efficiency.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Internal Audits</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Compliance Assessments</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Third-party Audits</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Certification Support</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Request an Audit <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <FileCheck className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Thorough Assessment</h3>
                    <p className="text-sm text-gray-600">Comprehensive evaluation of controls and processes</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <CheckCircle className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Gap Identification</h3>
                    <p className="text-sm text-gray-600">Pinpoint areas for improvement</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <ClipboardCheck className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Compliance Assurance</h3>
                    <p className="text-sm text-gray-600">Verify adherence to regulations</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <ShieldCheck className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Risk Reduction</h3>
                    <p className="text-sm text-gray-600">Lower exposure to threats</p>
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
            <h2 className="text-3xl font-bold mb-4">Our Audit Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive audit solutions tailored to meet your organization's specific requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <FileCheck className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Internal Security Audits</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive assessment of your organization's security controls, policies, and procedures to identify weaknesses and recommend improvements.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Control effectiveness evaluation</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Policy compliance verification</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Detailed findings reports</span>
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <ClipboardCheck className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Compliance Readiness Assessments</h3>
              <p className="text-gray-600 mb-6">
                Evaluate your organization's readiness to meet specific regulatory requirements and prepare for formal compliance audits.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Gap analysis against requirements</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Remediation recommendations</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Pre-audit preparation</span>
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Building className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Third-party Vendor Audits</h3>
              <p className="text-gray-600 mb-6">
                Assessment of your vendors' security controls and compliance posture to ensure they meet your organization's requirements.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Vendor security assessments</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Due diligence verification</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Ongoing monitoring frameworks</span>
                </li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <CheckCircle className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Certification Support</h3>
              <p className="text-gray-600 mb-6">
                Guidance and support to help your organization prepare for and achieve industry certifications such as ISO 27001, SOC 2, and PCI DSS.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Pre-certification assessments</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Documentation development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Remediation guidance</span>
                </li>
              </ul>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">IT General Controls Audits</h3>
              <p className="text-gray-600 mb-6">
                Assessment of your IT general controls to ensure they provide adequate security, integrity, and availability for your systems.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Access control reviews</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Change management evaluations</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">System development lifecycle reviews</span>
                </li>
              </ul>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <ClipboardList className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Application Security Audits</h3>
              <p className="text-gray-600 mb-6">
                Detailed assessment of your applications' security controls and configurations to identify vulnerabilities and compliance issues.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Authentication mechanism review</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Authorization control assessment</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Data security evaluation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Tools Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Audit Tools & Methodologies</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We utilize industry-leading audit tools and methodologies to deliver comprehensive assessments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">AuditBoard</h3>
              <p className="text-sm text-gray-600">Streamlined audit management and workflow</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">Workiva</h3>
              <p className="text-sm text-gray-600">Comprehensive compliance reporting solutions</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">TeamMate+</h3>
              <p className="text-sm text-gray-600">Integrated audit management system</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">Resolver</h3>
              <p className="text-sm text-gray-600">Risk-based audit and compliance platform</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline">
              <Link to="/tools">
                Explore All Audit Tools <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-900 to-emerald-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Strengthen Your Compliance Posture?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our audit services can help your organization identify risks and ensure regulatory compliance.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-green-900 hover:bg-gray-100">
                <Link to="/contact">Schedule an Audit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Import missing icon
function ClipboardList(props) {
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
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4" />
      <path d="M12 16h4" />
      <path d="M8 11h.01" />
      <path d="M8 16h.01" />
    </svg>
  );
}