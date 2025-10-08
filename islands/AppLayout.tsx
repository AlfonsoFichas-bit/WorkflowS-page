import { type ComponentChildren } from "preact";
import { useState, useEffect } from "preact/hooks";
import { AppHeader } from "../components/AppHeader.tsx";
import SidebarIsland from "./SidebarIsland.tsx"; // Assuming SidebarIsland will be refactored

// Define types in one place for the layout system
export interface NavItem {
  title: string;
  href: string;
  iconName: string;
}

export interface User {
    name: string;
    email: string;
    role?: string;
    formattedRole?: string;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

interface AppLayoutProps {
    user: User;
    navItems: NavItem[];
    breadcrumbs: BreadcrumbItem[];
    children: ComponentChildren;
}

export default function AppLayout({ user, navItems, breadcrumbs, children }: AppLayoutProps) {
    // State for desktop sidebar (collapsed/expanded)
    const [isCollapsed, setIsCollapsed] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("sidebarCollapsed") === "true";
        }
        return false;
    });

    // State for mobile sidebar (open/closed)
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Effect to save collapsed state to localStorage
    useEffect(() => {
        localStorage.setItem("sidebarCollapsed", isCollapsed ? "true" : "false");
    }, [isCollapsed]);

    const mainContentMargin = isCollapsed ? "lg:ml-16" : "lg:ml-64";

    return (
        <div class="min-h-screen bg-gray-50">
            {/* Sidebar - will be refactored to accept props */}
            <SidebarIsland 
                user={user} 
                navItems={navItems} 
                isCollapsed={isCollapsed} 
                setCollapsed={setIsCollapsed} 
                isMobileOpen={isMobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
            />

            {/* Main content area */}
            <div class={`transition-all duration-300 ease-in-out ${mainContentMargin}`}>
                <AppHeader 
                    user={user} 
                    breadcrumbs={breadcrumbs}
                    onToggleMobileMenu={() => setMobileMenuOpen(!isMobileMenuOpen)}
                    isCollapsed={isCollapsed}
                    setCollapsed={setIsCollapsed}
                />
                <main class="p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
