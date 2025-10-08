import type { FunctionComponent } from "preact";
import { JSX } from "preact/jsx-runtime";

type InputErrorProps = JSX.HTMLAttributes<HTMLParagraphElement> & {
    message?: string;
    class?: string;
};

export const InputError: FunctionComponent<InputErrorProps> = ({ message, class: className = '', ...props }) => {
    if (!message) {
        return null;
    }

    const baseClasses = "text-sm text-red-600 dark:text-red-400";
    const finalClasses = [baseClasses, className].filter(Boolean).join(' ');

    return (
        <p class={finalClasses} {...props}>
            {message}
        </p>
    );
};
