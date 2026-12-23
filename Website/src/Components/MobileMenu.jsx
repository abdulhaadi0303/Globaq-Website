/* eslint-disable react/prop-types -- Menu data and internal handlers are supplied by this navigation module. */
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import "./styles/MobileMenu.css";
import { useState } from "react";
import dropdownData from "./data.jsx";
import { getDropdownCurrent, getNavigationCurrent, getNavigationHref, getNavigationLinkState, headerLinks } from "./navigation";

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

function MobileGroupedItems({ groups, closeMenu }) {
  return (
    <div className="ml-2 grid gap-2 border-l border-white/20 pb-2 pl-3">
      {groups.map(({ label, subItems }) => (
        <details key={label} className="group rounded-lg border border-white/15 bg-white/5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold leading-snug text-orange-100 marker:content-none focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-orange-400 [&::-webkit-details-marker]:hidden">
            {label}
            <FiChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
          </summary>
          <ul className="mobile-grouped-links border-t border-white/10 px-2 py-1">
            {subItems.map(({ label: service, standard, route, sectionOrigin }) => (
              <li key={route}>
                <Link to={getNavigationHref(route)} state={getNavigationLinkState(route, sectionOrigin)} onClick={closeMenu}>
                  {standard && <span className="block font-semibold">{standard}</span>}
                  <span className={standard ? undefined : "block font-semibold"}>{service}</span>
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

function MobileDropdown({ title, items, route, current, closeMenu, grouped = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = (item) => {
    if (item.route) {
      navigate(getNavigationHref(item.route));
      closeMenu(); // Close the mobile menu after navigation
    }
  };

  return (
    <div className={grouped ? "mobile-dropdown w-full min-w-0" : "mobile-dropdown"}>
      {route ? (
        <div className="mobile-dropdown-title" style={{ gap: "12px" }}>
          <Link
            to={getNavigationHref(route)}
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
          {grouped ? <MobileGroupedItems groups={items} closeMenu={closeMenu} /> : items.map((item, index) => (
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
  const location = useLocation();
  const { pathname } = location;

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
              current={getDropdownCurrent(location, dropdown)}
              closeMenu={closeMenu}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}

export default MobileMenu;
