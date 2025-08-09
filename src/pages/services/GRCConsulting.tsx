import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, BarChart3, FileText, UsersRound, Briefcase } from "lucide-react";

export default function GRCConsultingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">GRC Consulting Services</h1>
            <p className="text-xl opacity-90">
              Strategic governance frameworks, risk management, and compliance solutions aligned with your business objectives
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Comprehensive GRC Solutions</h2>
              <p className="text-gray-600 mb-6">
                Our GRC consulting services help organizations establish effective governance structures, manage risks strategically, and maintain compliance with relevant regulations. We develop tailored frameworks that align with your business objectives.
              </p>
              <p className="text-gray-600 mb-6">
                Our expert consultants work closely with your team to understand your unique challenges and requirements, delivering solutions that enhance your organization's resilience and compliance posture.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Governance</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Risk Management</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Compliance</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Policy Development</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Request a Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Shield className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Enhanced Protection</h3>
                    <p className="text-sm text-gray-600">Comprehensive safeguards for your organization's assets</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <BarChart3 className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Risk Reduction</h3>
                    <p className="text-sm text-gray-600">Identify and mitigate potential risks effectively</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <FileText className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Compliance Assurance</h3>
                    <p className="text-sm text-gray-600">Stay compliant with industry regulations</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Briefcase className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Business Alignment</h3>
                    <p className="text-sm text-gray-600">GRC strategies that support your objectives</p>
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
            <h2 className="text-3xl font-bold mb-4">Our GRC Consulting Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tailored solutions to address your organization's specific governance, risk, and compliance needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <UsersRound className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Governance Framework Development</h3>
              <p className="text-gray-600 mb-6">
                We design and implement effective governance frameworks that establish clear roles, responsibilities, and decision-making processes.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Board and executive governance structures</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">IT governance implementation</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Oversight committee formation</span>
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <BarChart3 className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Risk Assessment & Management</h3>
              <p className="text-gray-600 mb-6">
                We help identify, assess, and mitigate risks across your organization, establishing effective risk management processes.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Enterprise risk assessments</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Risk register development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Risk treatment planning</span>
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Policy & Procedure Development</h3>
              <p className="text-gray-600 mb-6">
                We develop comprehensive policies and procedures that establish clear guidelines for organizational behavior and operations.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Security policy development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Standard operating procedures</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Policy implementation support</span>
                </li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Compliance Program Implementation</h3>
              <p className="text-gray-600 mb-6">
                We design and implement compliance programs that ensure adherence to relevant laws, regulations, and standards.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Regulatory compliance frameworks</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Compliance monitoring programs</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Audit preparation support</span>
                </li>
              </ul>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Briefcase className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">GRC Program Assessment</h3>
              <p className="text-gray-600 mb-6">
                We evaluate your existing GRC programs, identifying gaps and opportunities for improvement to enhance effectiveness.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Maturity assessments</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Gap analysis</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Improvement roadmaps</span>
                </li>
              </ul>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <UsersRound className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">GRC Technology Implementation</h3>
              <p className="text-gray-600 mb-6">
                We help select, implement, and optimize GRC technologies to streamline and enhance your GRC processes.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">GRC platform selection</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Implementation support</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Integration with existing systems</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GRC Tools Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">GRC Tools We Leverage</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We utilize industry-leading GRC tools and platforms to enhance the effectiveness of our consulting services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">RSA Archer</h3>
              <p className="text-sm text-gray-600">Comprehensive GRC platform for risk management</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">MetricStream</h3>
              <p className="text-sm text-gray-600">Enterprise GRC solution for integrated risk management</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">ServiceNow GRC</h3>
              <p className="text-sm text-gray-600">Unified platform for risk and compliance management</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">LogicManager</h3>
              <p className="text-sm text-gray-600">Risk management solution for enterprise risk</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline">
              <Link to="/tools">
                Explore All GRC Tools <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your GRC Approach?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our GRC consulting services can help your organization enhance governance, manage risks, and ensure compliance.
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