import { Home, Calendar, BarChart3, Settings } from "lucide-react";
import Link from "next/link";

const Sidebar = () => {
  return (
    <aside className="absolute top-[70px] bottom-0 left-0 hidden w-[70px] border-r border-slate-200 bg-[#F5F5F5] sm:block">
      <nav className="flex flex-col gap-2 p-3 pt-6">
        <Link href="#" className="active-sidebar-link" aria-label="Accueil">
          <Home className="h-5 w-5" />
        </Link>
        <Link href="#" className="sidebar-link" aria-label="Calendrier">
          <Calendar className="h-5 w-5" />
        </Link>
        <Link href="#" className="sidebar-link" aria-label="Statistiques">
          <BarChart3 className="h-5 w-5" />
        </Link>
        <Link href="#" className="sidebar-link" aria-label="Paramètres">
          <Settings className="h-5 w-5" />
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
