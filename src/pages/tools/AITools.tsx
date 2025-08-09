import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AIRiskAnalyzer from "@/components/ai/AIRiskAnalyzer";
import AIComplianceChecker from "@/components/ai/AIComplianceChecker";
import AIPolicyGenerator from "@/components/ai/AIPolicyGenerator";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Bot, ShieldCheck, FileCheck, FileText } from "lucide-react";

export default function AIToolsPage() {
  const [activeTab, setActiveTab] = useState("risk-analyzer");
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-900 to-purple-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block bg-white/20 p-3 rounded-full mb-4">
              <Bot className="h-8 w-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">AI-Powered GRC Tools</h1>
            <p className="text-xl opacity-90">
              Transform your governance, risk, and compliance processes with advanced AI technology
            </p>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center">
            <Button asChild variant="ghost" size="sm">
              <Link to="/tools" className="flex items-center text-sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Tools
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* AI Tools Section */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
              <div className="flex justify-center">
                <TabsList className="grid grid-cols-3 w-full max-w-2xl">
                  <TabsTrigger value="risk-analyzer" className="flex flex-col md:flex-row md:items-center gap-2">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Risk Analyzer</span>
                  </TabsTrigger>
                  <TabsTrigger value="compliance-checker" className="flex flex-col md:flex-row md:items-center gap-2">
                    <FileCheck className="h-4 w-4" />
                    <span>Compliance Checker</span>
                  </TabsTrigger>
                  <TabsTrigger value="policy-generator" className="flex flex-col md:flex-row md:items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span>Policy Generator</span>
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="risk-analyzer">
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold">AI Risk Analyzer</h2>
                    <p className="text-gray-600">
                      Analyze security and compliance risks using our AI-powered risk assessment engine
                    </p>
                  </div>
                  <AIRiskAnalyzer />
                </div>
              </TabsContent>

              <TabsContent value="compliance-checker">
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold">AI Compliance Checker</h2>
                    <p className="text-gray-600">
                      Automatically assess your compliance with major regulatory frameworks
                    </p>
                  </div>
                  <AIComplianceChecker />
                </div>
              </TabsContent>

              <TabsContent value="policy-generator">
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold">AI Policy Generator</h2>
                    <p className="text-gray-600">
                      Create customized policies aligned with industry standards and regulatory requirements
                    </p>
                  </div>
                  <AIPolicyGenerator />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Benefits of AI-Powered GRC</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Leveraging artificial intelligence to enhance your governance, risk, and compliance processes offers numerous advantages
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Enhanced Efficiency</h3>
              <p className="text-gray-600">
                Automate time-consuming GRC processes, reducing manual effort and allowing your team to focus on strategic initiatives.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Proactive Risk Management</h3>
              <p className="text-gray-600">
                Identify potential risks before they become issues with advanced predictive analytics and continuous monitoring.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Consistency & Standardization</h3>
              <p className="text-gray-600">
                Ensure consistent application of policies and controls across your organization with standardized AI-driven processes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-red-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Data-Driven Insights</h3>
              <p className="text-gray-600">
                Transform complex GRC data into actionable insights with AI-powered analytics and visualizations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-yellow-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Rapid Regulatory Adaptation</h3>
              <p className="text-gray-600">
                Stay ahead of changing regulations with AI systems that continuously monitor and adapt to evolving compliance requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-indigo-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Enhanced Visibility</h3>
              <p className="text-gray-600">
                Gain comprehensive visibility into your GRC landscape with real-time monitoring and integrated dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-900 to-purple-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your GRC Approach with AI?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our AI-powered GRC solutions can help your organization enhance efficiency, reduce risk, and maintain compliance.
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