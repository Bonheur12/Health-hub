import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardSidebar } from "./DashboardSidebar";
import { type LucideIcon } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebarItems: { label: string; path: string; icon: LucideIcon }[];
  title: string;
}

export function DashboardLayout({ children, sidebarItems, title }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar
        items={sidebarItems}
        title={title}
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="flex h-16 items-center border-b border-border px-4 lg:px-8">
          <Button variant="ghost" size="icon" onClick={() => setCollapsed(false)} className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="hidden lg:flex">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
        <div className="p-4 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-6">{children}</div>
        </div>
      </main>
    </div>
  );
}
