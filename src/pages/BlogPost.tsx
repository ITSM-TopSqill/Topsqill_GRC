import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, User, Tag, MessageCircle, Share2 } from "lucide-react";

export default function BlogPostPage() {
  const { id } = useParams<{ id: string }>();

  // This is a mock function that would be replaced with actual data fetching
  const getPostData = (postId: string) => {
    // In a real app, this would fetch data from an API based on the post ID
    return {
      title: "The Future of Cybersecurity Compliance in 2025 and Beyond",
      date: "July 15, 2025",
      author: "Sarah Johnson, CISO",
      categories: ["Cybersecurity", "Compliance"],
      content: `
        <h2>Introduction</h2>
        <p>As regulatory requirements continue to evolve and cyber threats become more sophisticated, organizations must adapt their compliance approaches. This article explores emerging trends in cybersecurity compliance and provides actionable strategies for staying ahead of regulatory changes.</p>
        
        <h2>The Evolving Compliance Landscape</h2>
        <p>The cybersecurity compliance landscape is rapidly changing, with new regulations being introduced and existing ones updated to address emerging threats. Organizations are facing increasing pressure to demonstrate compliance with multiple frameworks simultaneously, including GDPR, CCPA, HIPAA, PCI DSS, and industry-specific regulations.</p>
        
        <p>In 2025, we're seeing a shift towards more harmonized global standards, but regional variations still create significant complexity for multinational organizations. The challenge lies not just in meeting these requirements, but in doing so efficiently while maintaining operational agility.</p>
        
        <h2>Key Trends in Cybersecurity Compliance</h2>
        
        <h3>1. Integrated Compliance Frameworks</h3>
        <p>Organizations are moving away from siloed compliance efforts towards integrated frameworks that address multiple regulatory requirements simultaneously. This approach reduces redundancy and provides a more comprehensive view of the organization's compliance posture.</p>
        
        <h3>2. Automation and AI in Compliance</h3>
        <p>Compliance automation tools are becoming increasingly sophisticated, leveraging artificial intelligence to streamline assessments, monitor controls, and generate comprehensive reports. These tools can significantly reduce the manual effort required for compliance activities and improve accuracy.</p>
        
        <h3>3. Continuous Compliance Monitoring</h3>
        <p>The traditional annual audit approach is giving way to continuous compliance monitoring, where organizations maintain ongoing visibility into their compliance status. This shift enables more timely identification and remediation of issues before they become significant problems.</p>
        
        <h3>4. Privacy-by-Design Requirements</h3>
        <p>Regulations are increasingly requiring organizations to implement privacy-by-design principles in their systems and processes. This approach embeds privacy considerations into the design and operation of systems, rather than addressing them as an afterthought.</p>
        
        <h2>Strategies for Effective Cybersecurity Compliance</h2>
        
        <h3>1. Develop a Unified Compliance Strategy</h3>
        <p>Rather than treating each regulatory requirement separately, develop a unified compliance strategy that addresses common requirements across multiple frameworks. Identify overlapping controls and streamline your approach to reduce duplication of effort.</p>
        
        <h3>2. Leverage Technology for Efficiency</h3>
        <p>Invest in GRC tools that can automate compliance activities, centralize documentation, and provide real-time visibility into your compliance status. Look for solutions that can integrate with your existing security tools to leverage the data you already collect.</p>
        
        <h3>3. Build a Strong Compliance Culture</h3>
        <p>Compliance is not just a technical issue—it requires a strong organizational culture. Ensure that employees understand the importance of compliance and their role in maintaining it. Regular training and awareness programs can help embed compliance into your organization's DNA.</p>
        
        <h3>4. Engage with Regulators</h3>
        <p>Take a proactive approach to regulatory engagement. Participate in industry forums, provide feedback on proposed regulations, and establish relationships with regulators. This engagement can provide valuable insights into regulatory expectations and future directions.</p>
        
        <h2>Conclusion</h2>
        <p>As cybersecurity compliance continues to evolve, organizations that take a strategic approach will be better positioned to meet requirements efficiently and effectively. By implementing integrated frameworks, leveraging technology, building a strong compliance culture, and engaging with regulators, organizations can transform compliance from a burden into a business advantage.</p>
        
        <p>The future of cybersecurity compliance lies not just in meeting minimum requirements, but in using compliance as a foundation for a robust security program that protects the organization and builds trust with customers, partners, and regulators.</p>
      `,
      relatedPosts: [
        { id: "enterprise-risk-management", title: "Building a Robust Enterprise Risk Management Framework" },
        { id: "gdpr-compliance-guide", title: "GDPR Compliance: A Comprehensive Guide for 2025" },
        { id: "cloud-security-challenges", title: "Overcoming Cloud Security Challenges in 2025" }
      ]
    };
  };

  const post = getPostData(id || "default");

  return (
    <div className="min-h-screen">
      {/* Article Header */}
      <section className="bg-gradient-to-r from-slate-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-4">
              {post.categories.map((category, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                  {category}
                </span>
              ))}
            </div>
            <h1 className="text-4xl font-bold mb-6">{post.title}</h1>
            <div className="flex flex-wrap items-center text-sm opacity-90 mb-6">
              <div className="flex items-center mr-6 mb-2">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center mb-2">
                <User className="h-4 w-4 mr-2" />
                <span>{post.author}</span>
              </div>
            </div>
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white/20">
              <Link to="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="lg:w-2/3">
              {/* Article Body */}
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }}></div>
                
                {/* Tags */}
                <div className="mt-10 pt-6 border-t">
                  <div className="flex flex-wrap gap-2 mb-4 items-center">
                    <Tag className="h-4 w-4 mr-2 text-gray-500" />
                    <span className="text-gray-500 mr-2">Tags:</span>
                    {post.categories.map((category, index) => (
                      <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Social Sharing */}
                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center">
                    <span className="text-gray-500 mr-4">Share this article:</span>
                    <div className="flex space-x-3">
                      <button className="bg-blue-100 p-2 rounded-full">
                        <Share2 className="h-5 w-5 text-blue-600" />
                      </button>
                      <button className="bg-green-100 p-2 rounded-full">
                        <MessageCircle className="h-5 w-5 text-green-600" />
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Author Bio */}
                <div className="mt-10 pt-6 border-t">
                  <div className="flex items-start">
                    <div className="bg-purple-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mr-4">
                      <span className="text-purple-600 font-bold">SJ</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{post.author}</h3>
                      <p className="text-gray-600">
                        Sarah Johnson is a Certified Information Security Officer with over 15 years of experience in cybersecurity and compliance. She specializes in helping organizations navigate complex regulatory requirements while maintaining effective security operations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Comments Section */}
              <div className="mt-10 bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-6">Comments</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-gray-100 p-2 rounded-full w-10 h-10 flex items-center justify-center mr-4">
                      <span className="font-semibold text-gray-600">JD</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold">John Doe</h4>
                        <span className="text-gray-500 text-sm">July 16, 2025</span>
                      </div>
                      <p className="text-gray-600 mt-1">
                        Great article! I especially found the section on integrated compliance frameworks valuable. We've been struggling with managing multiple frameworks, and I'll be implementing some of your suggestions.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-gray-100 p-2 rounded-full w-10 h-10 flex items-center justify-center mr-4">
                      <span className="font-semibold text-gray-600">MP</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold">Maria Perez</h4>
                        <span className="text-gray-500 text-sm">July 17, 2025</span>
                      </div>
                      <p className="text-gray-600 mt-1">
                        I'd be interested in hearing more about how AI is being used for compliance monitoring. Do you have any specific tools you'd recommend for a mid-sized organization?
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Comment Form */}
                <div className="mt-8 pt-6 border-t">
                  <h4 className="font-semibold mb-4">Leave a Comment</h4>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Your email"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                      <textarea
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={4}
                        placeholder="Your comment"
                      ></textarea>
                    </div>
                    <Button>Submit Comment</Button>
                  </form>
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-8">
              {/* Related Posts */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {post.relatedPosts.map((related, index) => (
                    <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                      <Link to={`/blog/${related.id}`} className="hover:text-blue-600 transition-colors font-medium">
                        {related.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Categories */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4">Categories</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Link to="/blog?category=risk-management" className="hover:text-blue-600 transition-colors">
                      Risk Management
                    </Link>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">12</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link to="/blog?category=compliance" className="hover:text-blue-600 transition-colors">
                      Compliance
                    </Link>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">15</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link to="/blog?category=governance" className="hover:text-blue-600 transition-colors">
                      Governance
                    </Link>
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">8</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link to="/blog?category=audit" className="hover:text-blue-600 transition-colors">
                      Audit
                    </Link>
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">10</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <Link to="/blog?category=cybersecurity" className="hover:text-blue-600 transition-colors">
                      Cybersecurity
                    </Link>
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">14</span>
                  </div>
                </div>
              </div>
              
              {/* Newsletter Sign Up */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4">Subscribe</h3>
                <p className="text-gray-600 mb-4">
                  Get the latest GRC insights delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <Button className="w-full">Subscribe</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-purple-900 text-white">
        <div className="container mx-auto px-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">Need Help with Your GRC Strategy?</h2>
              <p className="opacity-90 mb-6 md:mb-0">
                Our expert consultants can help you navigate complex compliance requirements and build a robust governance framework.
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