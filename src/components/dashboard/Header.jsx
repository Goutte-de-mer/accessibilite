import { Search, Menu } from "lucide-react";

const Header = () => {
  return (
    <header className="absolute top-0 right-0 left-0 flex h-[70px] items-center gap-6 bg-white px-6 shadow-sm">
      <button
        aria-label="Ouvrir le menu"
        className="block cursor-pointer sm:hidden"
      >
        <Menu size={20} className="text-anthracite" />
      </button>
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-linear-to-br from-purple-500 to-pink-400"></div>
        <h1 className="text-anthracite text-sm sm:text-base">Logo</h1>
      </div>

      <div className="relative max-w-md flex-1">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          aria-label="Rechercher"
          placeholder="Rechercher…"
          className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pr-4 pl-10"
        />
      </div>
    </header>
  );
};

export default Header;
