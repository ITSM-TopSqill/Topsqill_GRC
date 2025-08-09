import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, FileCheck, Search, Lock, Shield } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl opacity-90">
              Comprehensive GRC solutions tailored to your organization's specific needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Comprehensive GRC Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide end-to-end Governance, Risk, and Compliance services to help your organization stay secure and compliant in an increasingly complex regulatory landscape.
            </p>
          </div>

          {/* GRC Consulting */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-bold mb-4">GRC Consulting</h3>
              <p className="text-gray-600 mb-6">
                Our GRC consulting services help organizations establish effective governance structures, manage risks strategically, and maintain compliance with relevant regulations. We develop tailored frameworks that align with your business objectives.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Governance Framework Development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Risk Assessment & Management</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Policy & Procedure Development</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Compliance Program Implementation</span>
                </li>
              </ul>
              <Button asChild>
                <Link to="/services/grc-consulting" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 bg-gradient-to-r from-blue-50 to-indigo-50 p-10 rounded-lg">
              <div className="bg-white rounded-lg shadow-lg p-6 flex justify-center items-center h-60">
                <div className="text-center">
                  <div className="bg-blue-100 p-4 rounded-full mx-auto w-20 h-20 flex items-center justify-center mb-4">
                    <BarChart3 className="h-10 w-10 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-xl">GRC Excellence</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Audit Services */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-10 rounded-lg">
              <div className="bg-white rounded-lg shadow-lg p-6 flex justify-center items-center h-60">
                <div className="text-center">
                  <div className="bg-green-100 p-4 rounded-full mx-auto w-20 h-20 flex items-center justify-center mb-4">
                    <FileCheck className="h-10 w-10 text-green-600" />
                  </div>
                  <h4 className="font-bold text-xl">Comprehensive Audits</h4>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Audit Services</h3>
              <p className="text-gray-600 mb-6">
                Our experienced auditors conduct thorough assessments of your security controls, compliance posture, and risk management practices. We identify gaps and provide actionable recommendations for improvement.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Internal Security Audits</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Compliance Readiness Assessments</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Third-party Vendor Audits</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Certification Support (ISO, SOC, PCI)</span>
                </li>
              </ul>
              <Button asChild>
                <Link to="/services/audit" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* VAPT */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-bold mb-4">Vulnerability Assessment & Penetration Testing</h3>
              <p className="text-gray-600 mb-6">
                Our VAPT services identify security vulnerabilities in your systems, networks, and applications. We use industry-leading tools and methodologies to simulate real-world attacks and provide actionable remediation guidance.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Network Vulnerability Assessment</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Web Application Penetration Testing</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Mobile Application Security Testing</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-orange-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Social Engineering Assessments</span>
                </li>
              </ul>
              <Button asChild>
                <Link to="/services/vapt" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 bg-gradient-to-r from-orange-50 to-amber-50 p-10 rounded-lg">
              <div className="bg-white rounded-lg shadow-lg p-6 flex justify-center items-center h-60">
                <div className="text-center">
                  <div className="bg-orange-100 p-4 rounded-full mx-auto w-20 h-20 flex items-center justify-center mb-4">
                    <Search className="h-10 w-10 text-orange-600" />
                  </div>
                  <h4 className="font-bold text-xl">Proactive Security Testing</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Cybersecurity */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-10 rounded-lg">
              <div className="bg-white rounded-lg shadow-lg p-6 flex justify-center items-center h-60">
                <div className="text-center">
                  <div className="bg-purple-100 p-4 rounded-full mx-auto w-20 h-20 flex items-center justify-center mb-4">
                    <Shield className="h-10 w-10 text-purple-600" />
                  </div>
                  <h4 className="font-bold text-xl">Advanced Protection</h4>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Cybersecurity Services</h3>
              <p className="text-gray-600 mb-6">
                Our comprehensive cybersecurity services protect your organization from evolving threats. We develop robust security strategies, implement advanced solutions, and provide ongoing management and monitoring.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Security Strategy & Architecture</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Incident Response Planning</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Security Operations Center (SOC)</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-purple-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">Security Awareness Training</span>
                </li>
              </ul>
              <Button asChild>
                <Link to="/services/cybersecurity" className="inline-flex items-center">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-900 to-indigo-900 rounded-xl overflow-hidden shadow-xl">
            <div className="md:flex">
              <div className="md:w-2/3 p-10 text-white">
                <h2 className="text-2xl font-bold mb-4">Ready to Enhance Your Security Posture?</h2>
                <p className="opacity-90 mb-6">
                  Contact our team today for a consultation and discover how our GRC services can help your organization stay secure and compliant.
                </p>
                <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
                  <Link to="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
              <div className="md:w-1/3 bg-blue-800 flex items-center justify-center p-10">
                <Lock className="h-20 w-20 text-white opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}