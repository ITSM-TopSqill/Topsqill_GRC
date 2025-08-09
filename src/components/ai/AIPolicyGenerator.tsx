import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, FileText, Download, Copy } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";

interface PolicyType {
  id: string;
  name: string;
  description: string;
}

export default function AIPolicyGenerator() {
  const [prompt, setPrompt] = useState("");
  const [policyType, setPolicyType] = useState<string>("security");
  const [detailLevel, setDetailLevel] = useState<number>(50);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPolicy, setGeneratedPolicy] = useState<string>("");
  
  const policyTypes: PolicyType[] = [
    {
      id: "security",
      name: "Information Security Policy",
      description: "Addresses data protection, access control, and security practices"
    },
    {
      id: "privacy",
      name: "Privacy Policy",
      description: "Details how personal data is collected, processed, and protected"
    },
    {
      id: "acceptable-use",
      name: "Acceptable Use Policy",
      description: "Guidelines for proper use of IT systems and resources"
    },
    {
      id: "incident",
      name: "Incident Response Policy",
      description: "Procedures for handling security incidents and breaches"
    },
    {
      id: "compliance",
      name: "Compliance Policy",
      description: "Framework for adhering to regulatory requirements"
    }
  ];

  // This would connect to an actual AI service in production
  const generatePolicy = async () => {
    setIsGenerating(true);
    
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock generated policy based on the selected policy type
    let mockPolicy = "";
    
    switch (policyType) {
      case "security":
        mockPolicy = `# Information Security Policy
        
## 1. Purpose and Scope
This Information Security Policy establishes guidelines and principles for protecting the confidentiality, integrity, and availability of company information assets. This policy applies to all employees, contractors, consultants, temporary staff, and other workers at [Company Name], including all personnel affiliated with third parties.

## 2. Information Classification
All information assets must be classified according to the following categories:
- Public: Information approved for public disclosure
- Internal: Information restricted to internal use only
- Confidential: Sensitive information requiring protection
- Restricted: Highly sensitive information with strict access controls

## 3. Access Control
3.1 User accounts shall be created following the principle of least privilege.
3.2 Access rights to systems and data shall be reviewed quarterly.
3.3 Multi-factor authentication is required for all remote access and privileged account access.
3.4 User access shall be promptly modified upon job change and terminated upon separation.

## 4. Data Protection
4.1 Confidential and restricted data must be encrypted in transit and at rest.
4.2 Data transfers must be secured using approved encryption methods.
4.3 Regular data backups must be performed and stored securely.
4.4 Data retention periods must comply with legal and regulatory requirements.

## 5. Incident Response
5.1 All security incidents must be reported to the Information Security team immediately.
5.2 The Incident Response Team will investigate and manage all security incidents.
5.3 Root cause analysis must be performed for all security incidents.
5.4 Lessons learned must be documented and incorporated into security practices.

## 6. Compliance and Enforcement
6.1 Compliance with this policy is mandatory for all users.
6.2 Violations may result in disciplinary action, up to and including termination.
6.3 The Information Security team is responsible for monitoring compliance.
6.4 This policy shall be reviewed annually and updated as needed.`;
        break;
      
      case "privacy":
        mockPolicy = `# Privacy Policy

## 1. Introduction
[Company Name] is committed to protecting the privacy and security of personal data. This policy outlines how we collect, use, disclose, and safeguard personal information in compliance with applicable data protection laws.

## 2. Data Collection
2.1 We collect personal data directly from individuals or from authorized third parties.
2.2 We collect only the minimum necessary personal data required for legitimate business purposes.
2.3 Categories of personal data we collect may include:
   - Contact information (name, email, phone number)
   - Professional information (job title, department)
   - Technical information (IP address, device information)
   - Usage information (service utilization, preferences)

## 3. Purpose of Processing
3.1 We process personal data for the following purposes:
   - Providing and improving our services
   - Managing customer relationships
   - Ensuring security of our systems
   - Complying with legal obligations
3.2 We process personal data only for the purposes for which it was collected, unless otherwise legally permitted.

## 4. Data Subject Rights
4.1 Individuals have the following rights regarding their personal data:
   - Right to access
   - Right to rectification
   - Right to erasure
   - Right to restrict processing
   - Right to data portability
   - Right to object
4.2 Requests to exercise these rights should be directed to our Data Protection Officer.

## 5. Data Retention
5.1 We retain personal data only for as long as necessary for the purposes for which it was collected.
5.2 Retention periods are determined based on:
   - Legal and regulatory requirements
   - Contractual obligations
   - Business needs
   - Data subject expectations

## 6. International Data Transfers
6.1 Personal data may be transferred to countries outside the originating jurisdiction.
6.2 Such transfers will be subject to appropriate safeguards in accordance with applicable laws.

## 7. Data Security
7.1 We implement appropriate technical and organizational measures to protect personal data.
7.2 Security measures are regularly reviewed and updated to address new risks.`;
        break;
      
      // Add other policy types as needed
      default:
        mockPolicy = "# Generated Policy\n\nThis is a placeholder for the generated policy content.";
    }
    
    // Adjust level of detail based on slider value
    if (detailLevel < 30) {
      // For low detail, provide only key sections
      const sections = mockPolicy.split('\n\n').filter(section => section.startsWith('##') || section.startsWith('#'));
      mockPolicy = sections.join('\n\n');
    } else if (detailLevel > 70) {
      // For high detail, add more specific clauses
      mockPolicy += '\n\n## 8. Additional Controls\n8.1 Regular security awareness training shall be conducted for all personnel.\n8.2 Vulnerability assessments shall be performed quarterly.\n8.3 Penetration testing shall be conducted annually.\n8.4 All critical systems shall be monitored 24/7.\n\n## 9. Vendor Management\n9.1 Third-party vendors must comply with all security requirements.\n9.2 Vendor risk assessments shall be conducted prior to engagement.\n9.3 Vendor compliance shall be verified annually.\n\n## 10. Audit and Accountability\n10.1 System audit logs shall be maintained for all critical systems.\n10.2 Audit logs shall be protected from unauthorized access and modification.\n10.3 Audit records shall be retained for a minimum of one year.\n10.4 Independent security audits shall be performed annually.';
    }
    
    // If user provided specific requirements in the prompt, mention them
    if (prompt.trim()) {
      mockPolicy += `\n\n## Custom Requirements\nThe following specific requirements have been incorporated based on your input:\n- ${prompt.trim().split('\n').join('\n- ')}`;
    }
    
    setGeneratedPolicy(mockPolicy);
    setIsGenerating(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPolicy);
    // In a real implementation, you would show a toast notification here
  };

  const handleDetailLevelChange = (value: number[]) => {
    setDetailLevel(value[0]);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl">AI Policy Generator</CardTitle>
        <CardDescription>
          Generate customized policies aligned with industry best practices and regulatory requirements
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!generatedPolicy ? (
          <div className="space-y-6">
            <div>
              <Label className="text-base">Select Policy Type</Label>
              <RadioGroup 
                value={policyType} 
                onValueChange={setPolicyType}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3"
              >
                {policyTypes.map((type) => (
                  <div key={type.id} className="flex items-start space-x-3">
                    <RadioGroupItem value={type.id} id={`policy-${type.id}`} className="mt-1" />
                    <Label htmlFor={`policy-${type.id}`} className="font-normal cursor-pointer">
                      <div className="font-semibold">{type.name}</div>
                      <div className="text-sm text-gray-500">{type.description}</div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <div>
              <Label className="text-base">Level of Detail</Label>
              <div className="mt-2">
                <Slider
                  value={[detailLevel]}
                  min={0}
                  max={100}
                  step={1}
                  className="my-5"
                  onValueChange={handleDetailLevelChange}
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Basic</span>
                  <span>Standard</span>
                  <span>Comprehensive</span>
                </div>
              </div>
            </div>
            
            <div>
              <Label className="text-base">Specific Requirements (Optional)</Label>
              <Textarea
                placeholder="Enter any specific requirements or considerations for your policy..."
                className="mt-2 resize-none h-28"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <p className="text-sm text-gray-500 mt-2">
                Add industry-specific needs, mention relevant regulations, or include company-specific practices
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center">
                <FileText className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-semibold">Generated {policyTypes.find(p => p.id === policyType)?.name}</span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200 overflow-auto max-h-[500px]">
              <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800">
                {generatedPolicy}
              </pre>
            </div>
            <div className="bg-blue-50 p-3 rounded-md text-sm text-blue-800">
              <p>
                <strong>Note:</strong> This AI-generated policy is provided as a starting point. 
                It should be reviewed by legal and compliance experts before implementation.
              </p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-end">
        {!generatedPolicy ? (
          <Button onClick={generatePolicy} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Policy"
            )}
          </Button>
        ) : (
          <Button variant="outline" onClick={() => setGeneratedPolicy("")}>
            Generate Another Policy
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}