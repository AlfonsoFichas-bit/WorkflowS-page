import type { FunctionComponent } from "preact";
import MaterialSymbol from "./MaterialSymbol.tsx";

export const UserMenuItems: FunctionComponent = () => {
    return (
        <div class="py-1" role="none">
            <a
                href="/dashboard/settings"
                class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                role="menuitem"
            >
                <MaterialSymbol icon="settings" class="icon-sm" />
                <span>Settings</span>
            </a>
            <a
                href="/logout"
                class="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                role="menuitem"
            >
                <MaterialSymbol icon="logout" class="icon-sm" />
                <span>Cerrar Sesíon</span>
            </a>
        </div>
    );
};
