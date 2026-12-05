/* eslint-disable react/prop-types -- Menu data and internal handlers are supplied by this navigation module. */
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./styles/MobileMenu.css";
import { useState } from "react";
import dropdownData from "./data.jsx";
import { getNavigationCurrent, headerLinks } from "./navigation";

const unstyledButton = {
  background: "none",
  border: "none",
  padding: 0,
  margin: 0,
  font: "inherit",
  color: "inherit",
  textAlign: "left",
  width: "100%",
};

function MobileDropdown({ title, items, route, current, closeMenu }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = (item) => {
    if (item.route) {
      navigate(`/${item.route.replace(/^\/+/, "")}`); // Navigate to the route if it exists
      closeMenu(); // Close the mobile menu after navigation
    }
  };

  return (
    <div className="mobile-dropdown">
      {route ? (
        <div className="mobile-dropdown-title" style={{ gap: "12px" }}>
          <Link
            to={`/${route.replace(/^\/+/, "")}`}
            aria-current={current}
            onClick={closeMenu}
            style={{ flex: 1 }}
          >
            {title}
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={`Toggle ${title} submenu`}
            aria-expanded={isOpen}
            style={{
              ...unstyledButton,
              width: "44px",
              minHeight: "44px",
              textAlign: "center",
              flexShrink: 0,
            }}
          >
            <span className={`arrow ${isOpen ? "open" : ""}`}>&#x25BE;</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="mobile-dropdown-title"
          style={unstyledButton}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <span aria-current={current}>{title}</span>
          <span className={`arrow ${isOpen ? "open" : ""}`}>&#x25BE;</span>
        </button>
      )}

      {isOpen && (
        <div className="mobile-dropdown-content">
          {items.map((item, index) => (
            <div key={index} className="mobile-dropdown-item">
              {item.subItems ? (
                <MobileDropdown
                  title={item.label}
                  items={item.subItems}
                  route={item.inlineSubmenu ? item.route : undefined}
                  closeMenu={closeMenu}
                />
              ) : (
                <button
                  type="button"
                  style={unstyledButton}
                  onClick={() => handleClick(item)}
                  disabled={!item.route}
                >
                  {item.label}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenu() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => {
    setMenuOpen(false); // Close the mobile menu
  };

  return (
    <div className="mobile-menu-container">
      <button
        type="button"
        className={`hamburger-icon ${menuOpen ? "open" : ""}`}
        style={{ background: "none", border: "none", padding: 0 }}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </button>
      <div className={`mobile-menu overflow-y-auto overscroll-contain ${menuOpen ? "open" : ""}`}>
        <nav aria-label="Main navigation">
          {Object.values(headerLinks).map((item) => (
            <Link key={item.route} to={item.route} aria-current={getNavigationCurrent(pathname, item)} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          {dropdownData.map((dropdown) => (
            <MobileDropdown
              key={dropdown.title}
              {...dropdown}
              current={getNavigationCurrent(pathname, dropdown)}
              closeMenu={closeMenu}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}

export default MobileMenu;
