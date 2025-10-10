import type { FunctionComponent } from "preact";
import { useState, useEffect, useRef } from "preact/hooks";
import type { User } from "../islands/AppLayout.tsx";
import { UserMenuItems } from "./UserMenuItems.tsx";
import MaterialSymbol from "./MaterialSymbol.tsx";

const cn = (...args: (string | boolean | undefined)[]) => args.filter(Boolean).join(" ");

interface SidebarUserMenuProps {
    user: User;
    isCollapsed: boolean;
}

export const SidebarUserMenu: FunctionComponent<SidebarUserMenuProps> = ({ user, isCollapsed }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuRef]);

    const dropdownPosition = isCollapsed 
        ? "left-full bottom-0 ml-2" // To the side
        : "bottom-full mb-2"; // Above

    return (
        <div class="relative w-full" ref={menuRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                class={cn(
                    "w-full flex items-center gap-3 rounded-md p-1.5 text-left text-gray-700 hover:bg-gray-100",
                    isCollapsed && "justify-center"
                )}
            >
                <div class="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold flex-shrink-0">
                    {getInitials(user.name)}
                </div>
                {!isCollapsed && (
                    <div class="flex-grow overflow-hidden transition-opacity duration-200">
                        <p class="font-medium text-sm truncate">{user.name}</p>
                    </div>
                )}
                {!isCollapsed && <MaterialSymbol icon="unfold_more" class="icon-sm ml-auto flex-shrink-0" />}
            </button>

            {isOpen && (
                <div
                    class={cn(
                        "absolute w-[calc(100%+0.5rem)] min-w-max rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-10",
                        dropdownPosition
                    )}
                >
                    <div class="px-4 py-2 border-b">
                        <p class="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                        <p class="text-sm text-gray-500 truncate">{user.email}</p>
                    </div>
                    <UserMenuItems />
                </div>
            )}
        </div>
    );
};
