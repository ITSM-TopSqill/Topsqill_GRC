import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Code, Bug, LockKeyhole, Shield, Globe } from "lucide-react";

export default function VAPTPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-900 to-amber-800 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Vulnerability Assessment & Penetration Testing</h1>
            <p className="text-xl opacity-90">
              Proactive security testing to identify vulnerabilities before attackers exploit them
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Comprehensive Security Testing</h2>
              <p className="text-gray-600 mb-6">
                Our VAPT services identify security vulnerabilities in your systems, networks, and applications. We use industry-leading tools and methodologies to simulate real-world attacks and provide actionable remediation guidance.
              </p>
              <p className="text-gray-600 mb-6">
                With our expert security testers, we help you strengthen your security posture by identifying weaknesses before malicious actors can exploit them, protecting your valuable data and systems.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Network Testing</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Web Applications</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Mobile Apps</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Social Engineering</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Request VAPT Assessment <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Search className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Find Vulnerabilities</h3>
                    <p className="text-sm text-gray-600">Discover security weaknesses before attackers</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Bug className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Exploit Verification</h3>
                    <p className="text-sm text-gray-600">Validate real-world attack scenarios</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Shield className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Remediation Guidance</h3>
                    <p className="text-sm text-gray-600">Clear steps to address security issues</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <LockKeyhole className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Enhanced Security</h3>
                    <p className="text-sm text-gray-600">Strengthen your overall defense</p>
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
            <h2 className="text-3xl font-bold mb-4">Our VAPT Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive security testing solutions to identify and address vulnerabilities across your infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Network className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Network Vulnerability Assessment</h3>
              <p className="text-gray-600 mb-6">
                Thorough scanning and assessment of your network infrastructure to identify security vulnerabilities and misconfigurations.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Comprehensive network scanning</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Firewall and router assessment</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Network device configuration review</span>
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Web Application Penetration Testing</h3>
              <p className="text-gray-600 mb-6">
                In-depth security assessment of web applications to identify vulnerabilities that could be exploited by attackers.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">OWASP Top 10 vulnerability testing</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Authentication and session management</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Business logic flaw identification</span>
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Smartphone className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Mobile Application Security Testing</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive security assessment of iOS and Android applications to identify vulnerabilities and security weaknesses.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Client-side vulnerabilities</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Data storage and protection</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">API security assessment</span>
                </li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Code className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">API Security Assessment</h3>
              <p className="text-gray-600 mb-6">
                Thorough evaluation of your API security to identify vulnerabilities in authentication, authorization, and data validation.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Authentication mechanism review</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Access control testing</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Input validation and injection testing</span>
                </li>
              </ul>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Bug className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">IoT Security Assessment</h3>
              <p className="text-gray-600 mb-6">
                Security testing for Internet of Things devices and their associated infrastructure to identify security gaps.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Device firmware analysis</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Communication protocol security</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Cloud interface testing</span>
                </li>
              </ul>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Social Engineering Assessments</h3>
              <p className="text-gray-600 mb-6">
                Simulated social engineering attacks to evaluate your organization's susceptibility to manipulation and deception.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Phishing simulation campaigns</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Vishing (voice phishing) tests</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Physical security assessments</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* VAPT Tools Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">VAPT Tools & Methodologies</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We leverage industry-leading tools and methodologies to deliver comprehensive security assessments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">Nessus</h3>
              <p className="text-sm text-gray-600">Comprehensive vulnerability scanning</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">Metasploit</h3>
              <p className="text-sm text-gray-600">Exploitation framework for penetration testing</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">Burp Suite</h3>
              <p className="text-sm text-gray-600">Web application security testing</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-center">
              <h3 className="font-bold mb-2">Qualys</h3>
              <p className="text-sm text-gray-600">Cloud-based vulnerability management</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline">
              <Link to="/tools">
                Explore All VAPT Tools <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our VAPT Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A systematic approach to identifying, exploiting, and remediating security vulnerabilities
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Process Steps */}
              <div className="hidden md:block absolute left-1/2 h-full w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
              
              {/* Step 1 */}
              <div className="relative md:flex items-center mb-12">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right">
                  <h3 className="text-xl font-bold mb-2 text-orange-600">Scoping & Planning</h3>
                  <p className="text-gray-600">
                    We define the scope of testing, establish goals, and develop a comprehensive testing plan.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">1</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold mr-3">1</div>
                    <h3 className="text-xl font-bold text-orange-600">Scoping & Planning</h3>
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
                    <h3 className="text-xl font-bold text-blue-600">Vulnerability Assessment</h3>
                  </div>
                  <h3 className="hidden md:block text-xl font-bold mb-2 text-blue-600">Vulnerability Assessment</h3>
                  <p className="text-gray-600">
                    We conduct comprehensive scanning and analysis to identify potential security vulnerabilities.
                  </p>
                </div>
              </div>
              
              {/* Step 3 */}
              <div className="relative md:flex items-center mb-12">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right">
                  <h3 className="text-xl font-bold mb-2 text-red-600">Penetration Testing</h3>
                  <p className="text-gray-600">
                    We attempt to exploit discovered vulnerabilities to determine their real-world impact.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">3</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold mr-3">3</div>
                    <h3 className="text-xl font-bold text-red-600">Penetration Testing</h3>
                  </div>
                </div>
              </div>
              
              {/* Step 4 */}
              <div className="relative md:flex items-center mb-12">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right order-1 md:order-none">
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">4</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold mr-3">4</div>
                    <h3 className="text-xl font-bold text-green-600">Analysis & Reporting</h3>
                  </div>
                  <h3 className="hidden md:block text-xl font-bold mb-2 text-green-600">Analysis & Reporting</h3>
                  <p className="text-gray-600">
                    We analyze findings, document vulnerabilities, and provide detailed remediation recommendations.
                  </p>
                </div>
              </div>
              
              {/* Step 5 */}
              <div className="relative md:flex items-center">
                <div className="md:w-1/2 mb-6 md:mb-0 md:pr-10 md:text-right">
                  <h3 className="text-xl font-bold mb-2 text-purple-600">Remediation Support</h3>
                  <p className="text-gray-600">
                    We assist with addressing identified vulnerabilities and verify fixes through retesting.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">5</div>
                </div>
                <div className="md:w-1/2 md:pl-10">
                  <div className="md:hidden flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold mr-3">5</div>
                    <h3 className="text-xl font-bold text-purple-600">Remediation Support</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-900 to-amber-800 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Identify Vulnerabilities Before Attackers Do?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to schedule a comprehensive VAPT assessment for your organization.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-orange-900 hover:bg-gray-100">
                <Link to="/contact">Schedule VAPT Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Import missing icons
function Network(props) {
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
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
    </svg>
  );
}

function Smartphone(props) {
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
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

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