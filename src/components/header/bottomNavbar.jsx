"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DropDownMenu from "./dropDownMenu";
import MegaMenu from "./megaMenu";
import { menuList } from "@/lib/fackData/menuList";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import useActiveNavLink from "@/hooks/useActiveNavLink";
import useStickyHeader from "@/hooks/useStickyHeader";

const BottomNavbar = ({ linkColor }) => {
  const LogoLink = useRef(null);
  useStickyHeader(linkColor);
  const pathName = usePathname();
  useActiveNavLink(pathName);

  const [isWhite, setIsWhite] = useState(true);

  useEffect(() => {
    if (!LogoLink.current) return;

    const el = LogoLink.current;

    const observer = new MutationObserver(() => {
      setIsWhite(el.classList.contains("text-white"));
    });

    observer.observe(el, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // начальное значение
    setIsWhite(el.classList.contains("text-white"));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="bottom-navbar flex justify-between items-center">
        <div>
          <Link
            ref={LogoLink}
            href="/"
            className={cn(`logo text-primary-foreground ${linkColor}`)}
          >
            <Image
              width={"120"}
              height={"35"}
              src={isWhite ? "/UnitLogoOne.png" : "/UnitLogoTwo.png"}
              alt=""
            />
          </Link>
        </div>
        <nav>
          <ul className="flex items-center">
            {menuList.map(({ id, isDropdown, name, path, isMegaMenu }) => {
              return (
                <li key={id} className="group">
                  <Link
                    href={path}
                    data-id={id}
                    className={cn(
                      `nav-link text-xl font-medium px-7 py-[34px] flex items-center gap-2  group-hover:bg-primary group-hover:text-secondary-foreground ${linkColor}`,
                    )}
                  >
                    {name}
                    {(isDropdown || isMegaMenu) && (
                      <span
                        className={` transition-all duration-500 rotate-180 group-hover:rotate-0 group-hover:text-secondary-foreground`}
                      >
                        <svg
                          width="12"
                          height="9"
                          viewBox="0 0 12 9"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M11 8L6 2L1 8" />
                        </svg>
                      </span>
                    )}
                  </Link>
                  {isDropdown.length && (
                    <DropDownMenu dropDownList={isDropdown} parentId={id} />
                  )}
                  {isMegaMenu.length && (
                    <MegaMenu dropDownList={isMegaMenu} parentId={id} />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default BottomNavbar;
