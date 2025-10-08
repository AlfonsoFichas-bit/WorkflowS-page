import type { FunctionComponent } from "preact";
import { useState } from "preact/hooks";
import MaterialSymbol from "./MaterialSymbol.tsx";

interface User {
    name: string;
    email: string;
}

interface UserMenuProps {
    user: User;
}

export const UserMenu: FunctionComponent<UserMenuProps> = ({ user }) => {
    const [isOpen, setIsOpen] = useState(false);

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .substring(0, 2)
            .toUpperCase();
    };

    return (
        <div class="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                class="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                <div class="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                    {getInitials(user.name)}
                </div>
            </button>

            {isOpen && (
                <div
                    class="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                    role="menu"
                    aria-orientation="vertical"
                >
import { UserMenuItems } from "./UserMenuItems.tsx";

                    <div class="py-1" role="none">
                        <div class="px-4 py-2 border-b">
                            <p class="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                            <p class="text-sm text-gray-500 truncate">{user.email}</p>
                        </div>
                        <UserMenuItems />
                    </div>
                </div>
            )}
        </div>
    );
};
