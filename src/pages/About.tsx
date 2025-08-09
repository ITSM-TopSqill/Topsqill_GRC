import { CheckCircle, Shield, Award, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About SecureGRC</h1>
            <p className="text-xl opacity-90">
              We are a leading provider of Governance, Risk, and Compliance solutions, dedicated to helping organizations navigate the complex landscape of cybersecurity and regulatory compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="md:flex md:gap-12 items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm">
                  <div className="flex justify-center mb-4">
                    <div className="bg-blue-600 p-3 rounded-full">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-2">Our Mission</h3>
                  <p className="text-gray-600 text-center">
                    To enable organizations to build resilience against cyber threats and achieve regulatory compliance through innovative GRC solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6">
                Founded in 2010, SecureGRC was established by a team of cybersecurity experts and compliance professionals who recognized the growing challenges organizations face in managing governance, risk, and compliance in an increasingly complex digital landscape.
              </p>
              <p className="text-gray-600 mb-6">
                Over the years, we've grown from a small consultancy to a comprehensive GRC solution provider, helping hundreds of organizations across various industries strengthen their security posture and maintain regulatory compliance.
              </p>
              <p className="text-gray-600">
                Today, our team of certified professionals continues to push the boundaries of GRC excellence, leveraging cutting-edge technologies and methodologies to deliver exceptional results for our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These principles guide our approach to delivering exceptional GRC services and building lasting relationships with our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Integrity</h3>
              <p className="text-gray-600">
                We uphold the highest ethical standards in all our business practices and client relationships.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in every aspect of our work, continuously improving our services and expertise.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Collaboration</h3>
              <p className="text-gray-600">
                We work closely with our clients, understanding their unique needs to deliver tailored solutions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-xl mb-3">Innovation</h3>
              <p className="text-gray-600">
                We embrace innovative approaches and technologies to address evolving security and compliance challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the experts leading our mission to provide outstanding GRC solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="h-64 bg-gray-200"></div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-1">Sarah Johnson</h3>
                <p className="text-blue-600 mb-4">Chief Executive Officer</p>
                <p className="text-gray-600 mb-4">
                  With over 20 years of experience in cybersecurity leadership, Sarah brings strategic vision and industry expertise to SecureGRC.
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-gray-400 hover:text-blue-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.27 20.1H3.65V9.24h3.62V20.1zM5.47 7.76h-.03c-1.22 0-2-.83-2-1.87 0-1.06.8-1.87 2.05-1.87 1.24 0 2 .8 2.02 1.87 0 1.04-.78 1.87-2.05 1.87zM20.34 20.1h-3.63v-5.8c0-1.45-.52-2.45-1.83-2.45-1 0-1.6.67-1.87 1.32-.1.23-.11.55-.11.88v6.05H9.28s.05-9.82 0-10.84h3.63v1.54c.48-.72 1.35-1.76 3.28-1.76 2.4 0 4.2 1.57 4.2 4.92v6.14z"></path>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-blue-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="h-64 bg-gray-200"></div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-1">Michael Rodriguez</h3>
                <p className="text-blue-600 mb-4">Chief Technology Officer</p>
                <p className="text-gray-600 mb-4">
                  Michael leads our technical strategy and innovation, with deep expertise in security technologies and GRC platforms.
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-gray-400 hover:text-blue-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.27 20.1H3.65V9.24h3.62V20.1zM5.47 7.76h-.03c-1.22 0-2-.83-2-1.87 0-1.06.8-1.87 2.05-1.87 1.24 0 2 .8 2.02 1.87 0 1.04-.78 1.87-2.05 1.87zM20.34 20.1h-3.63v-5.8c0-1.45-.52-2.45-1.83-2.45-1 0-1.6.67-1.87 1.32-.1.23-.11.55-.11.88v6.05H9.28s.05-9.82 0-10.84h3.63v1.54c.48-.72 1.35-1.76 3.28-1.76 2.4 0 4.2 1.57 4.2 4.92v6.14z"></path>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-blue-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="h-64 bg-gray-200"></div>
              <div className="p-6">
                <h3 className="font-bold text-xl mb-1">Emily Chen</h3>
                <p className="text-blue-600 mb-4">Head of Compliance Services</p>
                <p className="text-gray-600 mb-4">
                  Emily brings extensive knowledge in regulatory compliance across industries, helping clients navigate complex requirements.
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-gray-400 hover:text-blue-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.27 20.1H3.65V9.24h3.62V20.1zM5.47 7.76h-.03c-1.22 0-2-.83-2-1.87 0-1.06.8-1.87 2.05-1.87 1.24 0 2 .8 2.02 1.87 0 1.04-.78 1.87-2.05 1.87zM20.34 20.1h-3.63v-5.8c0-1.45-.52-2.45-1.83-2.45-1 0-1.6.67-1.87 1.32-.1.23-.11.55-.11.88v6.05H9.28s.05-9.82 0-10.84h3.63v1.54c.48-.72 1.35-1.76 3.28-1.76 2.4 0 4.2 1.57 4.2 4.92v6.14z"></path>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-blue-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Certifications</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We maintain the highest industry standards through professional certifications and partnerships.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 place-items-center">
            <div className="bg-white p-4 rounded-lg shadow-sm w-full h-24 flex items-center justify-center">
              <span className="font-bold text-lg text-gray-700">ISO 27001</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm w-full h-24 flex items-center justify-center">
              <span className="font-bold text-lg text-gray-700">CISSP</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm w-full h-24 flex items-center justify-center">
              <span className="font-bold text-lg text-gray-700">CISA</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm w-full h-24 flex items-center justify-center">
              <span className="font-bold text-lg text-gray-700">CISM</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm w-full h-24 flex items-center justify-center">
              <span className="font-bold text-lg text-gray-700">PCI DSS</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}