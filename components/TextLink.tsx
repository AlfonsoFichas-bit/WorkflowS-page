import type { FunctionComponent } from "preact";
import { JSX } from "preact/jsx-runtime";

// Define the props for the TextLink component
// It extends the standard HTML anchor attributes
type TextLinkProps = JSX.HTMLAttributes<HTMLAnchorElement> & {
    class?: string;
};

export const TextLink: FunctionComponent<TextLinkProps> = ({ class: className = '', children, ...props }) => {
    // Base classes for the link
    const baseClasses = "text-blue-600 underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current dark:decoration-neutral-500";

    // Simple class name joining
    const finalClasses = [baseClasses, className].filter(Boolean).join(' ');

    return (
        <a class={finalClasses} {...props}>
            {children}
        </a>
    );
};
