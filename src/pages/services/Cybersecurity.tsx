import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Lock, Bell, FileWarning, ShieldAlert, Computer } from "lucide-react";

export default function CybersecurityPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Cybersecurity Services</h1>
            <p className="text-xl opacity-90">
              Advanced security strategies and solutions to protect your organization's most valuable assets
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Comprehensive Security Solutions</h2>
              <p className="text-gray-600 mb-6">
                Our cybersecurity services protect your organization from evolving threats. We develop robust security strategies, implement advanced solutions, and provide ongoing management and monitoring.
              </p>
              <p className="text-gray-600 mb-6">
                With our expertise, we help you establish a strong security posture, respond effectively to incidents, and maintain resilience against constantly evolving cyber threats.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Security Strategy</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Incident Response</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Security Operations</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Training</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Discuss Your Security Needs <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Shield className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Proactive Protection</h3>
                    <p className="text-sm text-gray-600">Prevent threats before they impact your business</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Bell className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Continuous Monitoring</h3>
                    <p className="text-sm text-gray-600">Real-time threat detection</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <FileWarning className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Incident Response</h3>
                    <p className="text-sm text-gray-600">Rapid and effective breach handling</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Lock className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Regulatory Compliance</h3>
                    <p className="text-sm text-gray-600">Meet security standards</p>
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
            <h2 className="text-3xl font-bold mb-4">Our Cybersecurity Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive security solutions to protect your organization from evolving cyber threats
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <ShieldAlert className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Security Strategy & Architecture</h3>
              <p className="text-gray-600 mb-6">
                We develop comprehensive security strategies and architectures aligned with your business objectives and risk profile.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Security roadmap development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Security architecture design</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Security technology selection</span>
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <FileWarning className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Incident Response Planning</h3>
              <p className="text-gray-600 mb-6">
                We help you prepare for security incidents with comprehensive planning, procedures, and simulated exercises.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Incident response plan development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Tabletop exercises</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Breach containment strategies</span>
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Computer className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Security Operations Center (SOC)</h3>
              <p className="text-gray-600 mb-6">
                We provide SOC services that monitor your environment 24/7 to detect, analyze, and respond to security incidents.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">24/7 security monitoring</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Threat detection and analysis</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Incident response coordination</span>
                </li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Security Awareness Training</h3>
              <p className="text-gray-600 mb-6">
                We help build a security-conscious culture through comprehensive training programs for your employees.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Phishing simulation exercises</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Security awareness workshops</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Role-specific security training</span>
                </li>
              </ul>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <CloudRain className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Cloud Security</h3>
              <p className="text-gray-600 mb-6">
                We help secure your cloud environments with specialized security controls, configurations, and monitoring.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Cloud security architecture</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Configuration security</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Identity and access management</span>
                </li>
              </ul>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Laptop className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Endpoint Protection</h3>
              <p className="text-gray-600 mb-6">
                We implement comprehensive endpoint security solutions to protect your devices from malware and other threats.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Advanced malware protection</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Device management and security</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Data loss prevention</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security Frameworks Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Security Frameworks & Standards</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We align our cybersecurity services with industry-recognized frameworks and standards
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-purple-700 font-bold text-xl">N</span>
              </div>
              <h3 className="font-bold mb-2">NIST Cybersecurity Framework</h3>
              <p className="text-sm text-gray-600">Comprehensive framework for managing and reducing cybersecurity risk</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-700 font-bold text-xl">I</span>
              </div>
              <h3 className="font-bold mb-2">ISO 27001</h3>
              <p className="text-sm text-gray-600">International standard for information security management systems</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-green-700 font-bold text-xl">C</span>
              </div>
              <h3 className="font-bold mb-2">CIS Controls</h3>
              <p className="text-sm text-gray-600">Prioritized set of actions to protect against cyber attacks</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline">
              <Link to="/services">
                Explore All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Security Operations Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Security Operations Approach</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A comprehensive methodology to ensure continuous security for your organization
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Prevent</h3>
              <p className="text-sm text-gray-600">Implement security controls to prevent attacks</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <Bell className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Detect</h3>
              <p className="text-sm text-gray-600">Continuous monitoring to identify threats</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <FileWarning className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">Respond</h3>
              <p className="text-sm text-gray-600">Rapid and effective incident response</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <ArrowClockwise className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Recover</h3>
              <p className="text-sm text-gray-600">Restore operations and strengthen defenses</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-900 to-indigo-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Strengthen Your Security Posture?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our cybersecurity services can help protect your organization from evolving threats.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-purple-900 hover:bg-gray-100">
                <Link to="/contact">Schedule a Security Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Import missing icons
function Users(props) {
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function CloudRain(props) {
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
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="M16 14v6" />
      <path d="M8 14v6" />
      <path d="M12 16v6" />
    </svg>
  );
}

function Laptop(props) {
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
      <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
    </svg>
  );
}

function ArrowClockwise(props) {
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
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  );
}