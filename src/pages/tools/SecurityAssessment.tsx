import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Search, ShieldAlert, Bug, Lock } from "lucide-react";

export default function SecurityAssessmentToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-900 to-red-800 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Security Assessment Tools</h1>
            <p className="text-xl opacity-90">
              Advanced tools and technologies for vulnerability assessment and penetration testing
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-6">Comprehensive Security Assessment</h2>
              <p className="text-gray-600 mb-6">
                Our security assessment tools help organizations identify vulnerabilities, test security controls, and validate defenses against potential threats. These solutions enable you to take a proactive approach to security.
              </p>
              <p className="text-gray-600 mb-6">
                We leverage industry-leading tools and technologies to provide thorough assessments of your security posture, helping you identify weaknesses before attackers can exploit them.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Vulnerability Scanning</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Penetration Testing</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Web Application Security</span>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Network Security</span>
              </div>
              <Button asChild>
                <Link to="/contact" className="inline-flex items-center">
                  Discuss Your Security Assessment Needs <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-lg">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Search className="h-6 w-6 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Vulnerability Discovery</h3>
                    <p className="text-sm text-gray-600">Identify security weaknesses proactively</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Bug className="h-6 w-6 text-red-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Exploit Testing</h3>
                    <p className="text-sm text-gray-600">Validate real-world risk scenarios</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <ShieldAlert className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Defense Validation</h3>
                    <p className="text-sm text-gray-600">Test effectiveness of security controls</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                      <Lock className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Remediation Guidance</h3>
                    <p className="text-sm text-gray-600">Clear steps to address vulnerabilities</p>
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
            <h2 className="text-3xl font-bold mb-4">Featured Security Assessment Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Industry-leading solutions we use to identify vulnerabilities and test your security defenses
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Tool 1 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-orange-600">NS</span>
                </div>
                <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">Vulnerability Scanner</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Nessus</h3>
              <p className="text-gray-600 mb-6">
                A comprehensive vulnerability scanner that identifies security vulnerabilities, configuration issues, and malware in your systems.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Comprehensive vulnerability database</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Configuration auditing</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Compliance checking</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Detailed reporting</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 2 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-blue-600">BS</span>
                </div>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Web Security</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Burp Suite</h3>
              <p className="text-gray-600 mb-6">
                An integrated platform for performing security testing of web applications, with various tools for different testing requirements.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Web application scanning</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Intercepting proxy</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Advanced manual testing tools</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Extensibility through plugins</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 3 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-red-600">MS</span>
                </div>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Penetration Testing</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Metasploit</h3>
              <p className="text-gray-600 mb-6">
                An advanced penetration testing platform that helps identify security issues, verify vulnerability mitigations, and manage security assessments.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Extensive exploit database</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Post-exploitation capabilities</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Advanced payload options</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Extensibility and automation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 4 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-purple-600">QL</span>
                </div>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">Vulnerability Management</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Qualys</h3>
              <p className="text-gray-600 mb-6">
                A cloud-based security and compliance solution that provides vulnerability management, web application scanning, and compliance monitoring.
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
                      <span className="text-gray-700 text-sm">Asset discovery and inventory</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Integrated compliance reporting</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Cloud-based architecture</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 5 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-green-600">OW</span>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Web Application Security</span>
              </div>
              <h3 className="text-xl font-bold mb-4">OWASP ZAP</h3>
              <p className="text-gray-600 mb-6">
                An open-source web application security scanner that helps find vulnerabilities in web applications during development and testing.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Automated scanner</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Intercepting proxy</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Active and passive scanning</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">REST API for integration</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tool 6 */}
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="font-bold text-indigo-600">KL</span>
                </div>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">Security Testing</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Kali Linux</h3>
              <p className="text-gray-600 mb-6">
                A security-focused Linux distribution with hundreds of penetration testing and security assessment tools pre-installed.
              </p>
              <div className="space-y-3 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-1">Key Features:</h4>
                  <ul className="space-y-1">
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Comprehensive toolset</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Regular updates</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Multi-platform support</span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-indigo-100 p-1 rounded-full mr-3 mt-1">
                        <div className="w-1 h-1 bg-indigo-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700 text-sm">Community-driven development</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Types Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Security Assessment Types</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a variety of security assessment services using our specialized tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Vulnerability Assessments</h3>
              <p className="text-gray-600 mb-4">
                Systematic reviews of security weaknesses in systems and applications.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Automated vulnerability scanning</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Configuration reviews</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Detailed reporting and remediation guidance</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Bug className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Penetration Testing</h3>
              <p className="text-gray-600 mb-4">
                Simulated attacks to identify exploitable vulnerabilities.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">External/internal network testing</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Web application penetration testing</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Social engineering exercises</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Web Application Security</h3>
              <p className="text-gray-600 mb-4">
                Specialized assessments for web-based applications and APIs.
              </p>
              <ul className="space-y-2">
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
                  <span className="text-gray-700 text-sm">API security assessments</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700 text-sm">Authentication and authorization testing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-900 to-red-800 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Assess Your Security Posture?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our security assessment tools can help your organization identify vulnerabilities and strengthen defenses.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-orange-900 hover:bg-gray-100">
                <Link to="/contact">Schedule an Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}