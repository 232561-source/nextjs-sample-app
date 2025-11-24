"use client";

import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import headerDataJson from "@/data/header.json";

type LinkItem = {
  label: string;
  id?: string;
  path: string;
  type: "scroll" | "link";
};

type HeaderData = {
  logo: { text: string; url: string };
  links: LinkItem[];
  loginButton: { label: string; path: string };
  mobileMenu: { bgColor: string; hoverColor: string };
  desktopMenu: { textHoverColor: string };
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const headerData = headerDataJson as HeaderData;

  // Scroll after navigating
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
  }, [pathname]);

  const handleScrollOrNavigate = (id: string, path: string) => {
    setIsOpen(false);

    if (pathname === path) {
      const section = document.getElementById(id);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(path + "#" + id);
    }
  };

  return (
    <nav className="bg-blue-900 text-white px-6 py-4 shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div className="text-2xl font-bold cursor-pointer">
          <Link href={headerData.logo.url}>{headerData.logo.text}</Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {headerData.links.map((link) =>
            link.type === "scroll" && link.id ? (
              <button
                key={link.label}
                onClick={() => handleScrollOrNavigate(link.id!, link.path)}
                className={`text-lg ${headerData.desktopMenu.textHoverColor}`}
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                href={link.path}
                className={`text-lg ${headerData.desktopMenu.textHoverColor}`}
              >
                {link.label}
              </Link>
            )
          )}

          {/* Login Button */}
          <Link href={headerData.loginButton.path}>
            <button className="bg-white text-blue-900 font-semibold px-5 py-2 rounded-lg shadow hover:bg-gray-100 transition">
              {headerData.loginButton.label}
            </button>
          </Link>
        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden mt-3 ${headerData.mobileMenu.bgColor} border-t border-blue-700 py-3 space-y-2`}>
          {headerData.links.map((link) =>
            link.type === "scroll" && link.id ? (
              <button
                key={link.label}
                onClick={() => handleScrollOrNavigate(link.id!, link.path)}
                className={`block py-2 px-4 w-full text-left ${headerData.mobileMenu.hoverColor}`}
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.label}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-2 px-4 w-full text-left ${headerData.mobileMenu.hoverColor}`}
              >
                {link.label}
              </Link>
            )
          )}

          <Link href={headerData.loginButton.path} onClick={() => setIsOpen(false)}>
            <button className="w-full bg-white text-blue-900 font-semibold py-2 rounded-lg hover:bg-gray-200 transition mt-2">
              {headerData.loginButton.label}
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Header;
