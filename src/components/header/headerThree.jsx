"use client";
import { usePathname } from "next/navigation";
import BottomNavbar from "./bottomNavbar";
import MobileNavbar from "./mobileNavbar";

const HeaderThree = () => {
  const pathname = usePathname();
  const transparent = pathname === "/" || pathname.startsWith("/category/");
  const overlaysHero = transparent || /^\/home-[1-4]\/?$/.test(pathname);
  return (
    <header className={`${overlaysHero ? "absolute top-0 left-0" : "relative"} z-50 w-full ${transparent ? "bg-transparent" : "bg-primary"}`}>
      <div className=" container-fluid ">
        <div className="container border-white border-b">
          <div className=" hidden xl:block">
            <BottomNavbar linkColor="text-white" />
          </div>
        </div>
      </div>
      <div className="xl:hidden block">
        <MobileNavbar transparent={transparent} />
      </div>
    </header>
  );
};

export default HeaderThree;
