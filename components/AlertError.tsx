import type { FunctionComponent } from "preact";

interface AlertErrorProps {
    errors: string[];
    title?: string;
    class?: string;
}

export const AlertError: FunctionComponent<AlertErrorProps> = ({ errors, title, class: className = '' }) => {
    if (!errors || errors.length === 0) {
        return null;
    }

    // Base classes for the alert container, inspired by common alert styles
    const baseClasses = "border-l-4 border-red-500 bg-red-50 p-4 text-red-700";
    const finalClasses = [baseClasses, className].filter(Boolean).join(' ');

    // Deduplicate errors before rendering
    const uniqueErrors = Array.from(new Set(errors));

    return (
        <div class={finalClasses} role="alert">
            <h5 class="font-bold">{title || 'Something went wrong.'}</h5>
            <ul class="list-inside list-disc text-sm mt-2">
                {uniqueErrors.map((error, index) => (
                    <li key={index}>{error}</li>
                ))}
            </ul>
        </div>
    );
};
