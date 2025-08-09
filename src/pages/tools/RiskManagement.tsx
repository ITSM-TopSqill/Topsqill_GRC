import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Shield, Settings, AlertCircle } from "lucide-react";

export default function RiskManagementToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-cyan-800 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Risk Management Tools</h1>
            <p className="text-xl opacity-90">
              Powerful solutions for identifying, assessing, and managing organizational risks effectively
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Comprehensive Risk Management</h2>
              <p className="text-gray-600 mb-6">
                Our risk management tools provide organizations with the capabilities they need to identify, assess, and mitigate risks effectively. These solutions enable a structured approach to managing risks across the enterprise.
              </p>
              <p className="text-gray-600 mb-6">
                We help you implement and optimize risk management tools that align with your organization's specific needs, risk appetite, and industry requirements.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Risk Assessment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Risk Treatment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Risk Monitoring</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Risk Reporting</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Discuss Your Risk Management Needs <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Risk Identification</h3>
                    <p className="text-sm text-gray-600">Proactively identify potential risks across your organization</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <AlertCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Risk Assessment</h3>
                    <p className="text-sm text-gray-600">Evaluate impact and likelihood of risks</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Shield className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Risk Treatment</h3>
                    <p className="text-sm text-gray-600">Implement strategies to manage risks</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Settings className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Risk Monitoring</h3>
                    <p className="text-sm text-gray-600">Track and review risk status</p>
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
            <h2 className="text-3xl font-bold mb-4">Featured Risk Management Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Industry-leading solutions we implement to help organizations manage risks effectively
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Tool 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-blue-600">RSA</span>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">RSA Archer</h3>
              <p className="text-gray-600 mb-6">
                A comprehensive GRC platform that provides a flexible framework for managing risks across the enterprise. Offers integrated solutions for risk management, compliance, and audit.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Enterprise risk register</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk assessment workflows</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Advanced risk analytics</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Customizable dashboards</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-green-600">MS</span>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">MetricStream</h3>
              <p className="text-gray-600 mb-6">
                An integrated GRC platform that provides a comprehensive approach to managing enterprise risks, ensuring compliance, and strengthening governance.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk identification and assessment</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Key risk indicators (KRIs)</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk treatment and monitoring</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Integrated risk intelligence</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-orange-600">LM</span>
                </div>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">LogicManager</h3>
              <p className="text-gray-600 mb-6">
                A risk management platform designed to connect risks across the enterprise, providing a holistic view and enabling better decision-making.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Enterprise risk assessments</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk taxonomy mapping</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Mitigation tracking</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk reporting and dashboards</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-purple-600">SN</span>
                </div>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">Enterprise</span>
              </div>
              <h3 className="text-xl font-bold mb-4">ServiceNow GRC</h3>
              <p className="text-gray-600 mb-6">
                A cloud-based platform that helps organizations manage risk and compliance in real-time, integrated with IT service management.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Continuous monitoring</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">IT risk management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Vendor risk management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Integration with ITSM</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-red-600">GR</span>
                </div>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Specialized</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Galvanize</h3>
              <p className="text-gray-600 mb-6">
                A cloud-based GRC software that enables organizations to automate their risk management processes and strengthen compliance efforts.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk control self-assessment</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Control monitoring</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Risk analytics</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Workflow automation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-indigo-600">ON</span>
                </div>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">Specialized</span>
              </div>
              <h3 className="text-xl font-bold mb-4">OneTrust</h3>
              <p className="text-gray-600 mb-6">
                A privacy and security management platform that helps organizations implement risk management practices focused on data protection.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Privacy risk assessments</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Third-party risk management</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Data mapping and inventory</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Compliance management</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Implementation Approach</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We follow a structured methodology to implement risk management tools that align with your organization's needs
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Process Steps */}
              <div className="hidden md:block absolute left-1/2 h-full w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
              
              {/* Step 1 */}
              <div className="relative md:flex items-center mb-12">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right">
                  <h3 className="text-xl font-bold mb-2 text-blue-600">Assessment</h3>
                  <p className="text-gray-600">
                    We evaluate your risk management needs, processes, and objectives to determine the right tools and approach.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">1</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mr-3">1</div>
                    <h3 className="text-xl font-bold text-blue-600">Assessment</h3>
                  </div>
                </div>
              </div>
              
              {/* Step 2 */}
              <div className="relative md:flex items-center mb-12">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right order-1 md:order-none">
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">2</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mr-3">2</div>
                    <h3 className="text-xl font-bold text-blue-600">Tool Selection</h3>
                  </div>
                  <h3 className="hidden md:block text-xl font-bold mb-2 text-blue-600">Tool Selection</h3>
                  <p className="text-gray-600">
                    We recommend the most appropriate risk management tools based on your requirements and industry context.
                  </p>
                </div>
              </div>
              
              {/* Step 3 */}
              <div className="relative md:flex items-center mb-12">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right">
                  <h3 className="text-xl font-bold mb-2 text-blue-600">Implementation</h3>
                  <p className="text-gray-600">
                    We deploy and configure the selected tools, ensuring proper integration with your existing systems.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">3</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mr-3">3</div>
                    <h3 className="text-xl font-bold text-blue-600">Implementation</h3>
                  </div>
                </div>
              </div>
              
              {/* Step 4 */}
              <div className="relative md:flex items-center">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right order-1 md:order-none">
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">4</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold mr-3">4</div>
                    <h3 className="text-xl font-bold text-blue-600">Training & Ongoing Support</h3>
                  </div>
                  <h3 className="hidden md:block text-xl font-bold mb-2 text-blue-600">Training & Ongoing Support</h3>
                  <p className="text-gray-600">
                    We provide comprehensive training and ongoing support to ensure effective use of the risk management tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-cyan-800 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Enhance Your Risk Management Capabilities?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our risk management tools can help your organization identify, assess, and manage risks more effectively.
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