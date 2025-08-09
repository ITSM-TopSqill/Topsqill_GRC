import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface RiskAnalysisResult {
  score: number;
  category: 'low' | 'medium' | 'high' | 'critical';
  findings: Array<{
    title: string;
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
  }>;
  recommendations: string[];
}

export default function AIRiskAnalyzer() {
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<RiskAnalysisResult | null>(null);
  
  // This would connect to an actual AI service in production
  const analyzeRisk = async () => {
    setIsAnalyzing(true);
    
    // Simulating API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock response - in real implementation, this would come from the AI service
    const mockResult: RiskAnalysisResult = {
      score: 65,
      category: 'medium',
      findings: [
        {
          title: "Inadequate Access Controls",
          description: "Access management policies lack proper role-based controls and regular review processes.",
          severity: 'high'
        },
        {
          title: "Missing Encryption Standards",
          description: "Data encryption standards not consistently applied across all sensitive information.",
          severity: 'medium'
        },
        {
          title: "Audit Log Monitoring",
          description: "Insufficient monitoring of system audit logs for security events.",
          severity: 'medium'
        }
      ],
      recommendations: [
        "Implement role-based access control with quarterly access reviews",
        "Establish encryption standards for all data classifications",
        "Deploy automated audit log monitoring with alert mechanisms",
        "Conduct security awareness training for all staff"
      ]
    };
    
    setResult(mockResult);
    setIsAnalyzing(false);
  };
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getScoreColor = (score: number) => {
    if (score < 40) return 'text-green-600';
    if (score < 70) return 'text-yellow-600';
    return 'text-red-600';
  };
  
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">AI Risk Assessment</CardTitle>
        <CardDescription>
          Analyze your risk profile using our advanced AI engine. Enter your risk concerns, policies, 
          or scenarios below for intelligent analysis.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!result ? (
          <div className="space-y-4">
            <Textarea
              placeholder="Describe your risk scenario, policy details, or compliance concerns..."
              className="min-h-[200px] resize-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <div className="text-sm text-gray-500">
              <p>For best results, include information about:</p>
              <ul className="list-disc ml-5 mt-2">
                <li>Your industry and applicable regulations</li>
                <li>Current risk management practices</li>
                <li>Specific areas of concern</li>
                <li>Security controls in place</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">Risk Score</h3>
                <p className="text-gray-500 text-sm">Based on provided information</p>
              </div>
              <div className="text-4xl font-bold text-right">
                <span className={getScoreColor(result.score)}>{result.score}/100</span>
              </div>
            </div>
            
            <Progress value={result.score} className="h-3" />
            
            <div>
              <h3 className="font-semibold text-lg mb-3">Key Findings</h3>
              <div className="space-y-3">
                {result.findings.map((finding, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="flex justify-between mb-2">
                      <h4 className="font-medium">{finding.title}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(finding.severity)}`}>
                        {finding.severity.charAt(0).toUpperCase() + finding.severity.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">{finding.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-3">AI-Generated Recommendations</h3>
              <ul className="space-y-2">
                {result.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-md border border-blue-100">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-blue-800">
                    This AI analysis provides general guidance based on the information provided. 
                    For comprehensive risk assessment, please consult with our GRC specialists.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-end">
        {!result ? (
          <Button onClick={analyzeRisk} disabled={isAnalyzing || input.trim().length < 20}>
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Analyze Risk"
            )}
          </Button>
        ) : (
          <Button onClick={() => setResult(null)} variant="outline">
            Start New Analysis
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}