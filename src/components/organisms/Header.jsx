import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

// Logo component (tu versión es perfecta, la mantenemos)
const AcmeLogo = () => (
  <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
    <path
      clipRule="evenodd"
      d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
);

// Hacemos los links reutilizables
const navItems = [
  { href: "#", label: "Features" },
  { href: "#", label: "Customers" },
  { href: "#", label: "Integrations" },
];

export const Header = ({ ...rest }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isActiveLink, setActiveLink] = useState("Customers");

  const handleLinkClick = (e, label) => {
    e.preventDefault();
    setActiveLink(label);
    if (isMobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50"
      {...rest}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo y Nombre */}
          <a href="#" className="flex items-center gap-2">
            <AcmeLogo />
            <p className="font-bold text-inherit">ACME</p>
          </a>

          {/* Navegación de Escritorio */}
          <nav className="hidden sm:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = item.label === isActiveLink;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.label)}
                  className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                    isActive ? "text-indigo-600" : "text-gray-600"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Botones de Acción */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Login
            </a>
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200 transition-colors"
            >
              Sign Up
            </a>
          </div>

          {/* Botón de Menú Móvil */}
          <div className="sm:hidden">
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-500 rounded-md hover:bg-gray-100"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menú desplegable Móvil */}
      {isMobileMenuOpen && (
        <div className="sm:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-2">
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = item.label === isActiveLink;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.label)}
                    className={`block px-3 py-2 rounded-md text-base font-medium ${
                      isActive
                        ? "bg-indigo-50 text-indigo-700"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="border-t border-gray-200 pt-4 flex flex-col space-y-3 px-3">
              <a href="#" className="block text-base font-medium text-gray-700">
                Login
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-center text-base font-medium text-indigo-600 bg-indigo-100 rounded-md hover:bg-indigo-200"
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
