import type { FunctionComponent } from "preact";

interface HeadingProps {
    title: string;
    description?: string;
}

export const Heading: FunctionComponent<HeadingProps> = ({ title, description }) => {
    return (
        <div class="mb-8 space-y-0.5">
            <h2 class="text-xl font-semibold tracking-tight">{title}</h2>
            {description && (
                <p class="text-sm text-gray-500">{description}</p>
            )}
        </div>
    );
};
