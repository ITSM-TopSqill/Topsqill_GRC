import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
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

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link to="/">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Home
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link to="/about">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      About Us
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {services.map((service) => (
                        <ListItem
                          key={service.title}
                          title={service.title}
                          href={service.href}
                        >
                          {service.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>GRC Tools</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {tools.map((tool) => (
                        <ListItem
                          key={tool.title}
                          title={tool.title}
                          href={tool.href}
                        >
                          {tool.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link to="/case-studies">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Case Studies
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link to="/blog">
                    <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                      Blog
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <Button asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-6 py-4 space-y-1">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <div className="block px-3 py-2 font-medium">Services</div>
            <div className="pl-4">
              {services.map((service) => (
                <Link
                  key={service.title}
                  to={service.href}
                  className="block px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {service.title}
                </Link>
              ))}
            </div>
            <div className="block px-3 py-2 font-medium">GRC Tools</div>
            <div className="pl-4">
              {tools.map((tool) => (
                <Link
                  key={tool.title}
                  to={tool.href}
                  className="block px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {tool.title}
                </Link>
              ))}
            </div>
            <Link
              to="/case-studies"
              className="block px-3 py-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Case Studies
            </Link>
            <Link
              to="/blog"
              className="block px-3 py-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <div className="pt-2">
              <Button asChild className="w-full">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const services = [
  {
    title: "GRC Consulting",
    href: "/services/grc-consulting",
    description: "Strategic governance frameworks, risk management, and compliance solutions.",
  },
  {
    title: "Audit Services",
    href: "/services/audit",
    description: "Comprehensive internal and external audit services for regulatory compliance.",
  },
  {
    title: "VAPT",
    href: "/services/vapt",
    description: "Vulnerability Assessment and Penetration Testing to identify security gaps.",
  },
  {
    title: "Cybersecurity",
    href: "/services/cybersecurity",
    description: "Advanced security strategies and managed security services.",
  },
];

const tools = [
  {
    title: "Risk Management",
    href: "/tools/risk-management",
    description: "Tools for identifying, assessing, and managing organizational risks.",
  },
  {
    title: "Compliance Tools",
    href: "/tools/compliance",
    description: "Solutions to maintain regulatory compliance across industries.",
  },
  {
    title: "Security Assessment",
    href: "/tools/security-assessment",
    description: "Advanced tools for vulnerability assessment and penetration testing.",
  },
  {
    title: "Governance Platforms",
    href: "/tools/governance",
    description: "Comprehensive platforms for IT governance and policy management.",
  },
];