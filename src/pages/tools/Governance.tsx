import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, UsersRound, Layout, FileText, Settings } from "lucide-react";

export default function GovernanceToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-900 to-purple-800 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Governance Tools</h1>
            <p className="text-xl opacity-90">
              Comprehensive platforms for IT governance, policy management, and organizational alignment
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Effective IT Governance</h2>
              <p className="text-gray-600 mb-6">
                Our governance tools provide organizations with the capabilities they need to establish and maintain effective IT governance frameworks. These solutions enable alignment between IT initiatives and business objectives.
              </p>
              <p className="text-gray-600 mb-6">
                We help you implement and optimize governance tools that ensure proper oversight, decision-making processes, and accountability throughout your organization.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">Policy Management</span>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">IT Oversight</span>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">Decision Support</span>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">Resource Allocation</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Discuss Your Governance Needs <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <UsersRound className="h-6 w-6 text-indigo-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Stakeholder Alignment</h3>
                    <p className="text-sm text-gray-600">Ensure business and IT objectives align</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <FileText className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Policy Management</h3>
                    <p className="text-sm text-gray-600">Streamline policy lifecycle</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Settings className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Process Optimization</h3>
                    <p className="text-sm text-gray-600">Improve operational efficiency</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Layout className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Organizational Structure</h3>
                    <p className="text-sm text-gray-600">Define clear roles and responsibilities</p>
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
            <h2 className="text-3xl font-bold mb-4">Featured Governance Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Industry-leading solutions we implement to help organizations establish effective governance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Tool 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-indigo-600">SN</span>
                </div>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">ServiceNow GRC</h3>
              <p className="text-gray-600 mb-6">
                A comprehensive platform for managing governance, risk, and compliance activities with IT service management integration.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Policy and compliance management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Integrated risk management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">IT governance framework</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">ITSM integration</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-purple-600">EG</span>
                </div>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Eramba GRC</h3>
              <p className="text-gray-600 mb-6">
                An open-source governance, risk, and compliance management platform designed to help organizations manage their GRC processes.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Governance management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Policy lifecycle management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Control management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Compliance frameworks</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-blue-600">MS</span>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Microsoft Power Platform</h3>
              <p className="text-gray-600 mb-6">
                A suite of tools that enables organizations to create custom governance applications, automate processes, and analyze data.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Custom governance applications</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Process automation</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Data analysis and visualization</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Integration with Microsoft ecosystem</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-green-600">NV</span>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Specialized</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Navex Policy & Procedure Management</h3>
              <p className="text-gray-600 mb-6">
                A specialized solution for managing policies and procedures throughout their lifecycle, from creation to retirement.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Policy authoring and collaboration</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Workflow management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Version control and archiving</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Attestation tracking</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-red-600">IM</span>
                </div>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Specialized</span>
              </div>
              <h3 className="text-xl font-bold mb-4">iManage Work</h3>
              <p className="text-gray-600 mb-6">
                A document and email management system designed to help organizations manage their governance documents securely.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Document management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Email integration</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Security and compliance</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Knowledge management</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-orange-600">CA</span>
                </div>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Clarity PPM</h3>
              <p className="text-gray-600 mb-6">
                A project and portfolio management solution that helps organizations govern their IT investments and initiatives.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">IT portfolio management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Resource management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Financial management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Demand management</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance Areas Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Key Governance Areas</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our governance tools support critical areas of organizational governance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Policy Management</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Policy creation and review</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Distribution and attestation</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Version control</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <UsersRound className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">IT Oversight</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">IT decision-making frameworks</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Project governance</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">IT portfolio management</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Layout className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Organizational Structure</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Roles and responsibilities</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Authority delegation</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Committee structures</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Settings className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Process Governance</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Process standardization</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Process optimization</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Performance monitoring</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 to-purple-800 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Improve Your Governance Framework?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our governance tools can help your organization establish effective oversight and decision-making processes.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-indigo-900 hover:bg-gray-100">
                <Link to="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}