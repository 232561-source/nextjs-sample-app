"use client";

import { FC } from "react";
import * as FaIcons from "react-icons/fa"; // import all Fa icons
import footerDataJson from "@/data/footer.json";

// Inline TypeScript types
type LinkItem = { name: string; url: string };
type SocialItem = { name: string; url: string; icon: string };
type FooterData = {
  companyLinks: LinkItem[];
  contact: { address: string; phone: string };
  quickLinks: LinkItem[];
  socialLinks: SocialItem[];
  copyright: string;
};

// Cast JSON to type
const footerData: FooterData = footerDataJson;

const Footer: FC = () => {
  // Function to render icon dynamically from string
  const renderIcon = (iconName: string) => {
    const IconComponent = FaIcons[iconName as keyof typeof FaIcons];
    return IconComponent ? <IconComponent size={20} /> : null;
  };

  return (
    <footer className="bg-blue-900 text-white mt-12">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            {footerData.companyLinks.map((link) => (
              <li key={link.name}>
                <a href={link.url} className="hover:text-blue-300 transition">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="text-sm mb-2">{footerData.contact.address}</p>
          <p className="text-sm">{footerData.contact.phone}</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {footerData.quickLinks.map((link) => (
              <li key={link.name}>
                <a href={link.url} className="hover:text-blue-300 transition">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-white">
            {footerData.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                className="hover:text-blue-300 transition"
              >
                {renderIcon(social.icon)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-blue-800 mt-6 py-4 text-center text-sm text-blue-200">
        {footerData.copyright}
      </div>
    </footer>
  );
};

export default Footer;
