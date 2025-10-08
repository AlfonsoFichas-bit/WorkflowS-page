import type { FunctionComponent } from "preact";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs.tsx";
import { UserMenu } from "./UserMenu.tsx";
import MaterialSymbol from "./MaterialSymbol.tsx";

interface User {
    name: string;
    email: string;
}

interface AppHeaderProps {
    user: User;
    breadcrumbs: BreadcrumbItem[];
    onToggleMobileMenu: () => void;
    isCollapsed: boolean;
    setCollapsed: (isCollapsed: boolean) => void;
}

export const AppHeader: FunctionComponent<AppHeaderProps> = ({ user, breadcrumbs, onToggleMobileMenu, isCollapsed, setCollapsed }) => {
    return (
        <header class="bg-white shadow-sm z-10 sticky top-0">
            <div class="w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-16">
                    {/* Left side: Toggles & Breadcrumbs */}
                    <div class="flex items-center gap-2">
                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            class="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
                            aria-controls="sidebar"
                            onClick={onToggleMobileMenu}
                        >
                            <MaterialSymbol icon="menu" class="icon-md" />
                        </button>
                        {/* Desktop Collapse Button */}
                        <button
                            type="button"
                            class="hidden lg:inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
                            onClick={() => setCollapsed(!isCollapsed)}
                        >
                            <MaterialSymbol icon={isCollapsed ? "chevron_right" : "chevron_left"} class="icon-md" />
                        </button>

                        <div class="hidden lg:block ml-2">
                           <Breadcrumbs breadcrumbs={breadcrumbs} />
                        </div>
                    </div>

                    {/* User Menu */}
                    <div class="flex items-center">
                        <UserMenu user={user} />
                    </div>
                </div>
            </div>

            {/* Breadcrumbs for Mobile/Tablet */}
            <div class="lg:hidden border-t border-gray-200">
                <div class="px-4 py-3">
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
            </div>
        </header>
    );
};
