import { type FunctionComponent } from "preact";
import MaterialSymbol from "../components/MaterialSymbol.tsx";
import type { User, NavItem } from "./AppLayout.tsx"; // Import types from the layout
import { SidebarUserMenu } from "../components/SidebarUserMenu.tsx";

// Helper to combine classes
const cn = (...args: (string | boolean | undefined)[]) => args.filter(Boolean).join(" ");

interface SidebarProps {
    user: User;
    navItems: NavItem[];
    isCollapsed: boolean;
    setCollapsed: (isCollapsed: boolean) => void;
    isMobileOpen: boolean;
    onClose: () => void;
}

const SidebarContent: FunctionComponent<Omit<SidebarProps, 'isMobileOpen' | 'onClose'>> = (
    { user, navItems, isCollapsed, setCollapsed }
) => {
    const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    return (
        <div
            class={cn(
                "flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300 ease-in-out",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            <div class={"h-14 px-3 border-b border-gray-200 flex items-center " + (isCollapsed ? "justify-center" : "justify-start")}>
                {isCollapsed ? (
                    <a
                      href="/dashboard"
                      aria-label="Ir al inicio del Dashboard"
                      class="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-blue-600 text-white font-bold"
                    >
                      W
                    </a>
                ) : (
                    <a href="/dashboard" class="text-xl font-bold text-blue-600">WorkflowS</a>
                )}
            </div>
            {/* Navigation */}
            <nav class="flex-1 overflow-y-auto p-2 pt-4 space-y-2">
                {navItems.map((item) => (
                    <a
                        key={item.title}
                        href={item.href}
                        class={cn(
                            "flex items-center gap-3 rounded-md p-1.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600",
                            isCollapsed && "justify-center"
                        )}
                        title={isCollapsed ? item.title : undefined}
                    >
                        <MaterialSymbol icon={item.iconName} class="icon-md flex-shrink-0" />
                        {!isCollapsed && <span class="transition-opacity duration-200 whitespace-nowrap">{item.title}</span>}
                    </a>
                ))}
            </nav>

            {/* Footer */}
            <div class="p-2 border-t border-gray-200">
                <SidebarUserMenu user={user} isCollapsed={isCollapsed} />
            </div>
        </div>
    );
};

export default function SidebarIsland({
    user,
    navItems,
    isCollapsed,
    setCollapsed,
    isMobileOpen,
    onClose,
}: SidebarProps) {
    return (
        <>
            {/* Mobile Sidebar */}
            {isMobileOpen && (
                <div class="lg:hidden fixed inset-0 z-40">
                    {/* Overlay */}
                    <div class="absolute inset-0 bg-black/50" onClick={onClose} />
                    {/* Sidebar Content */}
                    <div class="relative h-full w-64">
                        <SidebarContent 
                            user={user}
                            navItems={navItems}
                            isCollapsed={false} // Mobile is never collapsed
                            setCollapsed={() => {}} // No-op on mobile
                        />
                    </div>
                </div>
            )}

            {/* Desktop Sidebar */}
            <div class="hidden lg:block fixed inset-y-0 left-0 z-30">
                <SidebarContent 
                    user={user}
                    navItems={navItems}
                    isCollapsed={isCollapsed}
                    setCollapsed={setCollapsed}
                />
            </div>
        </>
    );
}