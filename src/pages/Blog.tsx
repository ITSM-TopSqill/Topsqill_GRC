import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">GRC Insights Blog</h1>
            <p className="text-xl opacity-90">
              Expert perspectives on governance, risk management, and compliance
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8">Featured Article</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="md:flex">
                <div className="md:w-2/5">
                  <div className="h-64 md:h-full bg-purple-100 flex items-center justify-center">
                    <span className="text-purple-300 text-xl font-semibold">Featured Image</span>
                  </div>
                </div>
                <div className="md:w-3/5 p-6 md:p-8">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Cybersecurity</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Compliance</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">
                    <Link to="/blog/cybersecurity-compliance-2025" className="hover:text-blue-600 transition-colors">
                      The Future of Cybersecurity Compliance in 2025 and Beyond
                    </Link>
                  </h3>
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span className="mr-4">July 15, 2025</span>
                    <User className="h-4 w-4 mr-1" />
                    <span>Sarah Johnson, CISO</span>
                  </div>
                  <p className="text-gray-600 mb-6">
                    As regulatory requirements continue to evolve and cyber threats become more sophisticated, organizations must adapt their compliance approaches. This article explores emerging trends in cybersecurity compliance and provides actionable strategies for staying ahead of regulatory changes.
                  </p>
                  <Button asChild>
                    <Link to="/blog/cybersecurity-compliance-2025" className="inline-flex items-center">
                      Read Article <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Latest Articles</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                All Categories
              </Button>
              <Button variant="outline" size="sm">
                Filter
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog Post 1 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-blue-100 flex items-center justify-center">
                <span className="text-blue-300 text-lg font-semibold">Article Image</span>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Risk Management</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  <Link to="/blog/enterprise-risk-management" className="hover:text-blue-600 transition-colors">
                    Building a Robust Enterprise Risk Management Framework
                  </Link>
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">July 10, 2025</span>
                  <User className="h-4 w-4 mr-1" />
                  <span>Michael Chen</span>
                </div>
                <p className="text-gray-600 mb-4">
                  An effective enterprise risk management framework is essential for identifying, assessing, and mitigating risks across the organization.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog/enterprise-risk-management">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Blog Post 2 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-green-100 flex items-center justify-center">
                <span className="text-green-300 text-lg font-semibold">Article Image</span>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">Compliance</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  <Link to="/blog/gdpr-compliance-guide" className="hover:text-blue-600 transition-colors">
                    GDPR Compliance: A Comprehensive Guide for 2025
                  </Link>
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">July 5, 2025</span>
                  <User className="h-4 w-4 mr-1" />
                  <span>Elena Petrov</span>
                </div>
                <p className="text-gray-600 mb-4">
                  Stay updated with the latest GDPR requirements and learn how to implement effective compliance measures for your organization.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog/gdpr-compliance-guide">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Blog Post 3 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-red-100 flex items-center justify-center">
                <span className="text-red-300 text-lg font-semibold">Article Image</span>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Audit</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  <Link to="/blog/internal-audit-best-practices" className="hover:text-blue-600 transition-colors">
                    Internal Audit Best Practices for Modern Organizations
                  </Link>
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">June 28, 2025</span>
                  <User className="h-4 w-4 mr-1" />
                  <span>Robert Thompson</span>
                </div>
                <p className="text-gray-600 mb-4">
                  Discover how leading organizations are transforming their internal audit functions to add greater value and insights.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog/internal-audit-best-practices">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Blog Post 4 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-purple-100 flex items-center justify-center">
                <span className="text-purple-300 text-lg font-semibold">Article Image</span>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">Security</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  <Link to="/blog/cloud-security-challenges" className="hover:text-blue-600 transition-colors">
                    Overcoming Cloud Security Challenges in 2025
                  </Link>
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">June 22, 2025</span>
                  <User className="h-4 w-4 mr-1" />
                  <span>David Garcia</span>
                </div>
                <p className="text-gray-600 mb-4">
                  As organizations continue their cloud migration journey, new security challenges emerge. Learn how to address them effectively.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog/cloud-security-challenges">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Blog Post 5 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-orange-100 flex items-center justify-center">
                <span className="text-orange-300 text-lg font-semibold">Article Image</span>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">VAPT</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  <Link to="/blog/vulnerability-assessment-guide" className="hover:text-blue-600 transition-colors">
                    A Complete Guide to Vulnerability Assessment in 2025
                  </Link>
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">June 15, 2025</span>
                  <User className="h-4 w-4 mr-1" />
                  <span>Jessica Williams</span>
                </div>
                <p className="text-gray-600 mb-4">
                  Learn the latest approaches to conducting effective vulnerability assessments and penetration tests in today's complex environments.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog/vulnerability-assessment-guide">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Blog Post 6 */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="h-48 bg-indigo-100 flex items-center justify-center">
                <span className="text-indigo-300 text-lg font-semibold">Article Image</span>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">Governance</span>
                </div>
                <h3 className="text-xl font-bold mb-2">
                  <Link to="/blog/it-governance-frameworks" className="hover:text-blue-600 transition-colors">
                    Comparing IT Governance Frameworks: COBIT, ITIL, and ISO
                  </Link>
                </h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">June 10, 2025</span>
                  <User className="h-4 w-4 mr-1" />
                  <span>Thomas Anderson</span>
                </div>
                <p className="text-gray-600 mb-4">
                  A comparative analysis of popular IT governance frameworks to help you choose the right one for your organization.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/blog/it-governance-frameworks">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline">
              Load More Articles <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Tag className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold mb-1">Risk Management</h3>
              <p className="text-sm text-gray-600">12 Articles</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg text-center">
              <div className="bg-green-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Tag className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold mb-1">Compliance</h3>
              <p className="text-sm text-gray-600">15 Articles</p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg text-center">
              <div className="bg-purple-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Tag className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-bold mb-1">Governance</h3>
              <p className="text-sm text-gray-600">8 Articles</p>
            </div>
            <div className="bg-red-50 p-6 rounded-lg text-center">
              <div className="bg-red-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                <Tag className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="font-bold mb-1">Audit</h3>
              <p className="text-sm text-gray-600">10 Articles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-gray-600 mb-8">
              Stay updated with the latest insights, trends, and best practices in governance, risk management, and compliance.
            </p>
            <div className="flex flex-col md:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-purple-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your GRC Approach?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Contact us today to learn how our services can help your organization strengthen governance, manage risks, and ensure compliance.
              </p>
            </div>
            <div>
              <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-gray-100">
                <Link to="/contact">Schedule a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}