import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, FileCheck, CheckSquare, ListChecks, Globe } from "lucide-react";

export default function ComplianceToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-900 to-teal-800 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Compliance Tools</h1>
            <p className="text-xl opacity-90">
              Solutions to maintain regulatory compliance across various industries and standards
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Comprehensive Compliance Management</h2>
              <p className="text-gray-600 mb-6">
                Our compliance tools help organizations navigate the complex landscape of regulatory requirements and industry standards. These solutions streamline compliance processes, reduce manual effort, and improve visibility into your compliance posture.
              </p>
              <p className="text-gray-600 mb-6">
                We help you implement and optimize compliance tools that align with your specific regulatory requirements, industry standards, and organizational needs.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Compliance Monitoring</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Policy Management</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Regulatory Tracking</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Audit Management</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Discuss Your Compliance Needs <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-green-50 to-teal-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <FileCheck className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Regulatory Tracking</h3>
                    <p className="text-sm text-gray-600">Stay updated with changing regulations</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <CheckSquare className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Control Assessment</h3>
                    <p className="text-sm text-gray-600">Evaluate control effectiveness</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <ListChecks className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Policy Management</h3>
                    <p className="text-sm text-gray-600">Streamline policy lifecycle</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Globe className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Global Compliance</h3>
                    <p className="text-sm text-gray-600">Support for multiple jurisdictions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Compliance Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Industry-leading solutions we implement to help organizations streamline compliance processes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Tool 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-green-600">AB</span>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">AuditBoard</h3>
              <p className="text-gray-600 mb-6">
                A comprehensive compliance management platform that streamlines SOX, operational audits, and compliance workflows.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Control testing automation</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk assessment frameworks</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Evidence management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Real-time dashboards</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-blue-600">WK</span>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Workiva</h3>
              <p className="text-gray-600 mb-6">
                A cloud platform for connected reporting and compliance that simplifies complex regulatory processes.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Integrated document management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Collaborative reporting</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Data linking and validation</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Audit trail and version control</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-purple-600">TM</span>
                </div>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">TeamMate+</h3>
              <p className="text-gray-600 mb-6">
                An audit management system that helps organizations streamline their internal audit processes and compliance workflows.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk-based audit planning</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Audit documentation</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Issue tracking and remediation</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Time and resource management</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-orange-600">RV</span>
                </div>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Resolver</h3>
              <p className="text-gray-600 mb-6">
                A risk-based compliance and audit platform that helps organizations manage their compliance processes more effectively.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Compliance assessments</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Policy management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Incident management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Enterprise risk integration</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-red-600">NV</span>
                </div>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Specialized</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Navex Global</h3>
              <p className="text-gray-600 mb-6">
                A suite of compliance management solutions that help organizations manage ethics, compliance, and risk.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Policy and procedure management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Ethics hotline and case management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Third-party risk management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Training and awareness programs</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-indigo-600">CM</span>
                </div>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">Specialized</span>
              </div>
              <h3 className="text-xl font-bold mb-4">ComplianceManager</h3>
              <p className="text-gray-600 mb-6">
                A compliance management solution designed to help organizations track, manage, and report on regulatory compliance.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Regulatory change management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Compliance assessment workflows</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Obligation management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Compliance calendars</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Areas Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Key Compliance Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our compliance tools support a wide range of regulatory requirements and standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="font-bold text-green-600">F</span>
              </div>
              <h3 className="font-bold text-xl mb-3">Financial Compliance</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">SOX</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">IFRS</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">GAAP</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="font-bold text-blue-600">P</span>
              </div>
              <h3 className="font-bold text-xl mb-3">Privacy Compliance</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">GDPR</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">CCPA</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">HIPAA</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="font-bold text-purple-600">S</span>
              </div>
              <h3 className="font-bold text-xl mb-3">Security Compliance</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">ISO 27001</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">NIST CSF</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">PCI DSS</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <span className="font-bold text-orange-600">I</span>
              </div>
              <h3 className="font-bold text-xl mb-3">Industry-Specific</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">BASEL III</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">FDA 21 CFR Part 11</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">NERC CIP</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-900 to-teal-800 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Streamline Your Compliance Processes?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our compliance tools can help your organization maintain regulatory compliance more efficiently.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-green-900 hover:bg-gray-100">
                <Link to="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}