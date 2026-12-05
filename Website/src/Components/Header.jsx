import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import DropdownMenu from "./Dropdown"; // renamed for clarity
import MobileMenu from "./MobileMenu";
import { getNavigationCurrent } from "./navigation";

import Logo from "../assets/Logo.webp";

const desktopNavMinWidth = 1300;

function Head() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < desktopNavMinWidth);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < desktopNavMinWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="bg-white pt-6 pb-0 relative overflow-visible z-[1000] px-1">
      <HeaderContent isMobile={isMobile} />
      <div className="w-[99%] h-0.5 bg-gray-700 mx-auto mt-1"></div>
    </header>
  );
}

// eslint-disable-next-line react/prop-types -- Only Head supplies its responsive navigation state.
function HeaderContent({ isMobile }) {
  const { pathname } = useLocation();

  return (
    <div>
      <div className="flex items-center justify-between w-full min-w-[96vw] max-w-[100vw] mb-2 px-4">
        {/* Left: Mobile menu + Logo */}
        <div className="flex items-center gap-2 sm:gap-4">
          {isMobile && (
            <div className="flex justify-start">
              <MobileMenu />
            </div>
          )}

          <div className="flex justify-center">
            <Link to="/">
            <img
              src={Logo}
              alt="Company Logo"
              className="w-[180px] sm:w-[200px] md:w-[220px] lg:w-[240px] h-auto max-w-full"
            />

            </Link>
          </div>
        </div>

        {/* Center: Dropdown Navigation */}
        {!isMobile && (
          <div className="flex min-w-0 flex-1 items-center">
            <DropdownMenu />
          </div>
        )}

          {/* Right side: Partner Button */}
            <div className="flex justify-end ml-2 sm:ml-8">
              <Link
                to="/Partner"
                aria-current={getNavigationCurrent(pathname, { route: "/Partner" })}
                className={`relative text-white bg-gradient-to-r from-orange-500 to-orange-600 
                  hover:from-orange-600 hover:to-orange-700 hover:scale-[1.02] active:scale-[0.98]
                  border-2 border-orange-600 hover:border-orange-700 rounded-lg 
                  shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out
                  px-3 py-2 sm:px-6 sm:py-3 md:mr-10 mb-2 text-sm sm:text-base font-semibold whitespace-nowrap
                  before:absolute before:inset-0 before:rounded-lg before:bg-white before:opacity-0 
                  hover:before:opacity-5 before:transition-opacity before:duration-300
                  ring-2 ring-orange-300 ring-opacity-0 hover:ring-opacity-30
                  aria-[current=page]:ring-orange-700 aria-[current=page]:underline aria-[current=page]:underline-offset-4
                  backdrop-blur-sm overflow-hidden group`}
              >
                <span className="relative z-10">
                  Become a Partner
                </span>
              </Link>
            </div>

      </div>
    </div>
  );
}

export default Head;
