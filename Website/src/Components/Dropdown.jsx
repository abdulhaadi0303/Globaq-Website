/* eslint-disable react/prop-types -- Menu data and internal handlers are supplied by this navigation module. */
import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import dropdownData from "./data.jsx";
import { getDropdownCurrent, getNavigationCurrent, getNavigationHref, getNavigationLinkState, headerLinks } from "./navigation";

const activeLinkStyle = "[&[aria-current]]:text-orange-700";

function Dropdown({ title, items, route, current, grouped = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const hoverTimer = useRef(null);
  const toggleRef = useRef(null);
  const menuId = useId();
  const hasInlineSubmenus = items?.some((item) => item.inlineSubmenu);

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const closeMenu = () => {
    clearTimeout(hoverTimer.current);
    setIsOpen(false);
  };

  const handleMouseEnter = () => {
    clearTimeout(hoverTimer.current);
    if (grouped) {
      hoverTimer.current = setTimeout(() => setIsOpen(true), 120);
      return;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = (event) => {
    const dropdown = event.currentTarget;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      if (!dropdown.contains(document.activeElement)) setIsOpen(false);
    }, 150);
  };

  const handleToggle = () => {
    clearTimeout(hoverTimer.current);
    setIsOpen((open) => !open);
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
  };

  const handleKeyDown = (event) => {
    if (event.key !== "Escape" || !isOpen) return;
    event.stopPropagation();
    closeMenu();
    toggleRef.current?.focus();
  };

  if (!items || items.length === 0) return null;

  let panelClass = "mt-1 min-w-[250px] py-2";
  if (grouped) {
    panelClass = "w-[54rem] max-w-[calc(100vw-24rem)] max-h-[calc(100dvh-var(--site-header-height,120px)-1rem)] overflow-y-auto overscroll-contain";
  } else if (hasInlineSubmenus) {
    panelClass += " max-h-[70vh] w-72 overflow-y-auto overscroll-contain";
  }

  return (
    <div
      className="relative group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onBlur={handleBlur}
      onKeyDown={grouped ? handleKeyDown : undefined}
    >
      <div className="cursor-pointer text-base font-bold text-gray-800 hover:text-orange-500 transition duration-300 flex items-center">
        {route && (
          <Link
            to={getNavigationHref(route)}
            aria-current={current}
            className={activeLinkStyle}
            onClick={closeMenu}
          >
            {title}
          </Link>
        )}
        <button
          ref={toggleRef}
          type="button"
          className={`flex items-center gap-1 text-left rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500 ${route ? "ml-1 p-1" : activeLinkStyle}`}
          aria-label={route ? `Toggle ${title} menu` : undefined}
          aria-current={route ? undefined : current}
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={handleToggle}
        >
          {!route && title}
          <DropdownArrow open={isOpen} />
        </button>
      </div>

      {isOpen && (
        <div
          id={menuId}
          className={`absolute top-full left-0 z-[9999] rounded-lg border border-gray-300 bg-white shadow-xl ${panelClass}`}
        >
          {grouped ? <GroupedDropdownItems groups={items} onNavigate={closeMenu} /> : items.map((item, index) =>
            item.inlineSubmenu ? (
              <InlineDropdownItem
                key={item.label}
                item={item}
                onNavigate={closeMenu}
                isLast={index === items.length - 1}
              />
            ) : (
              <DropdownItem
                key={index}
                item={item}
                onNavigate={closeMenu}
                isLast={index === items.length - 1}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}

function GroupedDropdownItems({ groups, onNavigate }) {
  return (
    <div className="grid grid-cols-3 gap-3 p-3">
      {groups.map(({ label, subItems }) => (
        <div key={label} className="min-w-0 rounded-lg border border-orange-100 bg-orange-50/50 p-2">
          <p className="px-2 pb-2 pt-1 text-sm font-bold leading-snug text-orange-900">{label}</p>
          <ul aria-label={label} className="space-y-0.5">
            {subItems.map(({ label: service, standard, route, sectionOrigin }) => (
              <li key={route}>
                <Link
                  to={getNavigationHref(route)}
                  state={getNavigationLinkState(route, sectionOrigin)}
                  onClick={onNavigate}
                  className="block rounded-md px-2 py-1.5 text-sm leading-snug text-gray-800 hover:bg-orange-100 hover:text-orange-950 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange-600"
                >
                  {standard && <span className="block font-semibold">{standard}</span>}
                  <span className={standard ? undefined : "block text-balance font-semibold"}>{service}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function DropdownArrow({ open, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`w-3 h-3 text-gray-600 transition-transform duration-300 ${open ? "rotate-180" : ""} ${className}`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path
        fillRule="evenodd"
        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function InlineDropdownItem({ item, isLast, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const submenuId = useId();
  const toggleLabel = `${isOpen ? "Collapse" : "Expand"} ${item.label}`;
  const style = "flex items-center gap-2 text-left text-base font-medium text-gray-800 hover:bg-orange-50 hover:text-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-orange-500";

  return (
    <div className={isLast ? "" : "border-b border-gray-200"}>
      <div className="flex">
        {item.route && (
          <Link
            to={getNavigationHref(item.route)}
            onClick={onNavigate}
            className={`${style} flex-1 px-5 py-3`}
          >
            {item.label}
          </Link>
        )}
        <button
          type="button"
          className={`${style} ${item.route ? "px-4 py-3" : "w-full justify-between px-5 py-3"}`}
          aria-label={item.route ? toggleLabel : undefined}
          aria-expanded={isOpen}
          aria-controls={submenuId}
          onClick={() => setIsOpen((open) => !open)}
        >
          {!item.route && item.label}
          <DropdownArrow open={isOpen} />
        </button>
      </div>
      <ul id={submenuId} hidden={!isOpen} className="bg-orange-50/40 py-1">
        {item.subItems.map((subItem) => (
          <li key={subItem.route}>
            <Link
              to={getNavigationHref(subItem.route)}
              onClick={onNavigate}
              className={`${style} px-7 py-2.5 text-sm`}
            >
              {subItem.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DropdownItem({ item, onNavigate, isLast }) {
  const [isSubOpen, setIsSubOpen] = useState(false);
  const [subTimeout, setSubTimeout] = useState(null);

  const hasSubItems = item.subItems && item.subItems.length > 0;
  if (!item?.label) return null;
  const Item = item.route ? Link : "div";

  const onEnter = () => {
    if (subTimeout) clearTimeout(subTimeout);
    setIsSubOpen(true);
  };

  const onLeave = () => {
    const id = setTimeout(() => setIsSubOpen(false), 150);
    setSubTimeout(id);
  };

  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <Item
        to={item.route && getNavigationHref(item.route)}
        className={`px-5 py-3 text-base font-medium flex justify-between items-center text-gray-800 bg-white border-b border-gray-200 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200 ${
          isLast ? "border-b-0" : ""
        }`}
        onClick={item.route ? onNavigate : undefined}
        style={{ cursor: item.route || hasSubItems ? "pointer" : "default" }}
      >
        <span>{item.label}</span>
        {hasSubItems && (
          <svg
            className="w-3 h-3 text-gray-400 ml-2"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </Item>

      {hasSubItems && isSubOpen && (
        <div className="absolute top-0 left-full ml-1 bg-white shadow-xl rounded-lg min-w-[250px] z-[9999] py-2 border border-gray-300">
          {item.subItems.map((subItem, idx) => (
            <Link
              key={idx}
              to={getNavigationHref(subItem.route)}
              className={`block px-5 py-3 text-base font-medium text-gray-800 bg-white border-b border-gray-200 hover:bg-orange-50 hover:text-orange-600 cursor-pointer ${
                idx === item.subItems.length - 1 ? "border-b-0" : ""
              }`}
              onClick={onNavigate}
            >
              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function HeaderLink({ item, pathname }) {
  return (
    <Link
      to={item.route}
      aria-current={getNavigationCurrent(pathname, item)}
      className={`text-base font-bold text-gray-800 hover:text-orange-600 transition duration-300 ${activeLinkStyle}`}
    >
      {item.label}
    </Link>
  );
}

function DropdownMenu() {
  const location = useLocation();
  const { pathname } = location;
  const row1Dropdowns = dropdownData.slice(0, 2);
  const row2Dropdowns = dropdownData.slice(2);

  return (
    <nav className="w-full px-3 pb-3" aria-label="Main navigation">
      <div className="mx-auto grid w-max max-w-full grid-rows-2 gap-y-4">
        {/* Row 1: Static links + some dropdowns */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <HeaderLink item={headerLinks.home} pathname={pathname} />
          <HeaderLink item={headerLinks.about} pathname={pathname} />
          {row1Dropdowns.map((dropdown) => (
            <Dropdown key={dropdown.title} {...dropdown} current={getDropdownCurrent(location, dropdown)} />
          ))}
          <HeaderLink item={headerLinks.blog} pathname={pathname} />
          <HeaderLink item={headerLinks.contact} pathname={pathname} />
        </div>

        {/* Row 2: Remaining dropdowns */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {row2Dropdowns.map((dropdown) => (
            <Dropdown key={dropdown.title} {...dropdown} current={getDropdownCurrent(location, dropdown)} />
          ))}
        </div>
      </div>
    </nav>
  );
}

export default DropdownMenu;
