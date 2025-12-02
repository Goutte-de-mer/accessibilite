import React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex h-[70px] items-center bg-white px-8 shadow-sm sm:justify-between sm:px-12">
      <button
        aria-label="Ouvrir le menu"
        className="block cursor-pointer sm:hidden"
      >
        <Menu size={20} className="text-anthracite" />
      </button>

      <div className="mx-auto flex items-center gap-3 sm:mx-0">
        <div className="h-10 w-10 rounded-lg bg-linear-to-br from-purple-500 to-pink-400"></div>
        <span className="text-anthracite">Logo</span>
      </div>

      <nav className="hidden gap-8 sm:flex">
        <Link
          href={"#"}
          className="text-anthracite cursor-pointer text-sm transition hover:text-purple-500"
        >
          Accueil
        </Link>
        <Link
          href={"#"}
          className="text-anthracite cursor-pointer text-sm transition hover:text-purple-500"
        >
          Fonctionnalités
        </Link>
        <Link
          href={"#"}
          className="text-anthracite cursor-pointer text-sm transition hover:text-purple-500"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
};

export default Header;
