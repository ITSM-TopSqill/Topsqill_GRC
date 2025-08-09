import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, CheckCircle2, XCircle, AlertCircle, FileCheck } from "lucide-react";

interface ComplianceFramework {
  id: string;
  name: string;
  description: string;
}

interface ComplianceCheckResult {
  frameworkId: string;
  compliantControls: number;
  totalControls: number;
  percentage: number;
  findings: {
    compliant: {
      count: number;
      items: Array<{id: string; name: string}>;
    };
    nonCompliant: {
      count: number;
      items: Array<{id: string; name: string; gap: string}>;
    };
    partial: {
      count: number;
      items: Array<{id: string; name: string; note: string}>;
    };
  };
  recommendations: string[];
}

export default function AIComplianceChecker() {
  const [selectedFramework, setSelectedFramework] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<ComplianceCheckResult | null>(null);
  
  // Example compliance frameworks
  const frameworks: ComplianceFramework[] = [
    { 
      id: "gdpr", 
      name: "GDPR", 
      description: "General Data Protection Regulation (EU)" 
    },
    { 
      id: "hipaa", 
      name: "HIPAA", 
      description: "Health Insurance Portability and Accountability Act" 
    },
    { 
      id: "pci", 
      name: "PCI DSS", 
      description: "Payment Card Industry Data Security Standard" 
    },
    { 
      id: "iso27001", 
      name: "ISO 27001", 
      description: "Information Security Management" 
    },
    { 
      id: "nist", 
      name: "NIST CSF", 
      description: "National Institute of Standards and Technology Cybersecurity Framework" 
    }
  ];
  
  // This would connect to an actual AI service in production
  const checkCompliance = async () => {
    setIsChecking(true);
    
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mock response - in real implementation, this would come from the AI service
    const mockResult: ComplianceCheckResult = {
      frameworkId: selectedFramework,
      compliantControls: 64,
      totalControls: 87,
      percentage: 73.6,
      findings: {
        compliant: {
          count: 64,
          items: [
            { id: "DSP-01", name: "Data Protection Policy" },
            { id: "DSP-02", name: "Record of Processing Activities" },
            { id: "DSP-03", name: "Data Protection Impact Assessment" },
            // In a real implementation, there would be more items
          ]
        },
        nonCompliant: {
          count: 15,
          items: [
            { 
              id: "DSP-07", 
              name: "Data Subject Rights Procedures", 
              gap: "No formal procedure exists for handling data subject access requests" 
            },
            { 
              id: "DSP-12", 
              name: "Third-party Data Processing Agreements", 
              gap: "Several vendor contracts lack GDPR-compliant data processing terms" 
            },
            { 
              id: "DSP-15", 
              name: "Cross-border Data Transfer Controls", 
              gap: "Inadequate safeguards for transfers outside the EEA" 
            },
            // In a real implementation, there would be more items
          ]
        },
        partial: {
          count: 8,
          items: [
            { 
              id: "DSP-04", 
              name: "Consent Management", 
              note: "Consent tracking system implemented but lacks withdrawal mechanism" 
            },
            { 
              id: "DSP-08", 
              name: "Data Breach Notification Process", 
              note: "Process exists but lacks 72-hour notification procedures" 
            },
            // In a real implementation, there would be more items
          ]
        }
      },
      recommendations: [
        "Implement a formal data subject rights handling procedure with response templates",
        "Update vendor contracts to include GDPR-compliant data processing terms",
        "Establish Standard Contractual Clauses for all data transfers outside the EEA",
        "Enhance consent management system to support consent withdrawal and recording",
        "Revise data breach notification process to ensure compliance with 72-hour requirements"
      ]
    };
    
    setResult(mockResult);
    setIsChecking(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file.name);
    }
  };
  
  const handleFrameworkChange = (value: string) => {
    setSelectedFramework(value);
    // Reset results when framework changes
    setResult(null);
  };

  const getFrameworkName = (id: string): string => {
    return frameworks.find(f => f.id === id)?.name || id;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">AI Compliance Assessment</CardTitle>
        <CardDescription>
          Check compliance with major regulatory frameworks using our AI-powered compliance engine.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!result ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Compliance Framework
              </label>
              <Select value={selectedFramework} onValueChange={handleFrameworkChange}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select framework" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Regulatory Frameworks</SelectLabel>
                    {frameworks.map((framework) => (
                      <SelectItem key={framework.id} value={framework.id}>
                        {framework.name} - {framework.description}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Documentation
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <FileCheck className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="mb-2 text-sm text-gray-600">
                  Upload your policies, procedures, or controls documentation
                </p>
                <p className="text-xs text-gray-500 mb-4">
                  PDF, DOCX, or TXT files up to 10MB
                </p>
                <Input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".pdf,.docx,.txt"
                />
                <Button asChild variant="outline" className="mb-2">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    Select File
                  </label>
                </Button>
                {uploadedFile && (
                  <p className="text-sm text-gray-600 mt-2">
                    {uploadedFile}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-blue-800">
                    For a comprehensive assessment, upload relevant documentation such as security 
                    policies, procedures, and evidence of controls implementation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col items-center justify-center text-center mb-6">
              <div className="text-5xl font-bold mb-2">
                <span className={result.percentage >= 80 ? "text-green-600" : result.percentage >= 60 ? "text-yellow-600" : "text-red-600"}>
                  {result.percentage}%
                </span>
              </div>
              <div className="text-gray-500">
                Compliant with {getFrameworkName(result.frameworkId)}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {result.compliantControls} of {result.totalControls} controls implemented
              </div>
            </div>
            
            <Tabs defaultValue="issues">
              <TabsList className="grid grid-cols-3 mb-2">
                <TabsTrigger value="issues">Issues</TabsTrigger>
                <TabsTrigger value="compliant">Compliant</TabsTrigger>
                <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="issues" className="space-y-4">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Non-Compliant Controls ({result.findings.nonCompliant.count})</h3>
                  {result.findings.nonCompliant.items.map((item, index) => (
                    <div key={index} className="bg-red-50 p-4 rounded-lg border border-red-100">
                      <div className="flex items-start">
                        <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="flex items-center">
                            <span className="font-medium">{item.id}: {item.name}</span>
                          </div>
                          <p className="text-sm text-red-800 mt-1">Gap: {item.gap}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <h3 className="text-lg font-semibold mt-6">Partially Compliant Controls ({result.findings.partial.count})</h3>
                  {result.findings.partial.items.map((item, index) => (
                    <div key={index} className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                      <div className="flex items-start">
                        <AlertCircle className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="flex items-center">
                            <span className="font-medium">{item.id}: {item.name}</span>
                          </div>
                          <p className="text-sm text-yellow-800 mt-1">Note: {item.note}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="compliant">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Compliant Controls ({result.findings.compliant.count})</h3>
                  <div className="space-y-2">
                    {result.findings.compliant.items.map((item, index) => (
                      <div key={index} className="bg-green-50 p-3 rounded-lg border border-green-100">
                        <div className="flex items-center">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                          <span>{item.id}: {item.name}</span>
                        </div>
                      </div>
                    ))}
                    <div className="text-gray-500 text-sm italic pt-2 text-center">
                      Showing 3 of {result.findings.compliant.count} compliant controls
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="recommendations">
                <div>
                  <h3 className="text-lg font-semibold mb-3">AI-Generated Recommendations</h3>
                  <ul className="space-y-3">
                    {result.recommendations.map((recommendation, index) => (
                      <li key={index} className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                        <div className="flex items-start">
                          <div className="bg-blue-100 rounded-full h-6 w-6 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                            <span className="text-blue-800 text-sm font-medium">{index + 1}</span>
                          </div>
                          <span>{recommendation}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-end">
        {!result ? (
          <Button 
            onClick={checkCompliance} 
            disabled={isChecking || !selectedFramework || !uploadedFile}
          >
            {isChecking ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Check Compliance"
            )}
          </Button>
        ) : (
          <div className="flex space-x-3">
            <Button variant="outline" onClick={() => setResult(null)}>
              Start New Assessment
            </Button>
            <Button>
              Download Report
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}