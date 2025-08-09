import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone, Youtube, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center space-x-2">
              <img
                src="https://static.wixstatic.com/media/438a8e_5a9b9a13a06c4b8ea2926581208e266f~mv2.png/v1/crop/x_21,y_28,w_835,h_834/fill/w_134,h_136,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/TopSqillStatics%20(17).png"
                alt="Topsqill Logo"
                className="h-14 w-14 object-contain"
              />
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-36 h-10 rounded-md flex items-center justify-center mt-2">
                <span className="font-bold text-white">Topsqill GRC</span>
              </div>
              {/* <span className="font-bold text-xl">SecureGRC</span> */}
            </Link>

            <p className="text-gray-400 mb-6">
              Leading provider of Governance, Risk, and Compliance solutions tailored to your organization's needs.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/topsqillrealty" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
                <Facebook size={20} />
              </a>
              <a href="https://x.com/TopsqillRealty" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
                <Twitter size={20} />
              </a>
              <a href="https://www.linkedin.com/company/topsqill-realty/" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} />
              </a>
              <a href="https://www.youtube.com/@TopSqillRealty" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
                <Youtube size={20} />
              </a>
              <a href="https://www.instagram.com/topsqill_realty/" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-gray-400 hover:text-white transition-colors">
                  GRC Tools
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-gray-400 hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-gray-400 mr-2 mt-0.5" />
                <span className="text-gray-400">
                  Address B-449 , Bhutani Technopark , Sector 127 , Noida-201313
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-400">+91 9355135887</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-400">info@topsqill.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Subscribe to Our Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Stay updated with the latest in GRC, cybersecurity, and compliance.
            </p>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-gray-800 border-gray-700 text-white"
              />
              <Button className="w-full">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Topsqill GRC. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy-policy" className="text-gray-500 hover:text-white text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-500 hover:text-white text-sm">
                Terms of Service
              </Link>
              {/* <Link to="/cookie-policy" className="text-gray-500 hover:text-white text-sm">
                Cookie Policy
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}