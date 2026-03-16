import { Link, useLocation } from "react-router-dom";
import { Heart, X, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type LucideIcon } from "lucide-react";

interface SidebarItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

interface DashboardSidebarProps {
  items: SidebarItem[];
  title: string;
  collapsed: boolean;
  onToggle: () => void;
}

export function DashboardSidebar({ items, title, collapsed, onToggle }: DashboardSidebarProps) {
  const location = useLocation();
  const currentFullPath = location.pathname + location.search;

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && (
        <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden" onClick={onToggle} />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full flex-col border-r border-border bg-card transition-all duration-300 lg:relative lg:z-auto ${
          collapsed ? "-translate-x-full lg:w-20 lg:translate-x-0" : "w-64 translate-x-0"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary">
              <Heart className="h-5 w-5 text-primary-foreground" />
            </div>
            {!collapsed && <span className="text-lg font-bold text-foreground">{title}</span>}
          </Link>
          <Button variant="ghost" size="icon" onClick={onToggle} className="lg:flex">
            {collapsed ? <ChevronLeft className="h-4 w-4 rotate-180" /> : <X className="h-4 w-4 lg:hidden" />}
            {!collapsed && <ChevronLeft className="hidden h-4 w-4 lg:block" />}
          </Button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {items.map((item) => {
            const isActive = currentFullPath === item.path || (item.path === location.pathname && !location.search);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-brand ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
