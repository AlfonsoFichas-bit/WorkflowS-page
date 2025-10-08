import type { FunctionComponent } from "preact";

export type BreadcrumbItem = {
    title: string;
    href: string;
};

type BreadcrumbsProps = {
    breadcrumbs: BreadcrumbItem[];
};

export const Breadcrumbs: FunctionComponent<BreadcrumbsProps> = ({ breadcrumbs }) => {
    if (!breadcrumbs || breadcrumbs.length === 0) {
        return null;
    }

    return (
        <nav aria-label="breadcrumb">
            <ol class="flex items-center space-x-2 text-sm text-gray-500">
                {breadcrumbs.map((item, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    return (
                        <>
                            <li>
                                {isLast ? (
                                    <span class="font-medium text-gray-800">{item.title}</span>
                                ) : (
                                    <a href={item.href} class="hover:underline hover:text-gray-700">
                                        {item.title}
                                    </a>
                                )}
                            </li>
                            {!isLast && (
                                <li class="select-none" aria-hidden="true">/</li>
                            )}
                        </>
                    );
                })}
            </ol>
        </nav>
    );
};
