"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children }) => {
  const pathName = usePathname();
  const isActive = pathName === href || pathName.startsWith(`${href}/`);
  return (
    <div>
      <Link
        href={href}
        className={isActive ? "border-b-2 border-red-500" : "border-none"}
      >
        {children}
      </Link>
    </div>
  );
};

export default NavLink;
