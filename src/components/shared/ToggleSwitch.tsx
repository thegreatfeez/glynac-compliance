export default function ToggleSwitch({ label, checked, onToggle }: {
    label: string;
    checked: boolean;
    onToggle: () => void;
}) {
    return (
        <button
            type="button"
            role="switch"
            aria-label={label}
            aria-checked={checked}
            onClick={onToggle}
            className="group inline-flex h-11 w-12 shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-accent"
        >
            <span aria-hidden="true" className="flex h-6 w-11 items-center rounded-full bg-line p-1 group-aria-checked:bg-favorable">
                <span className="size-4 rounded-full bg-ink motion-safe:transition-transform group-aria-checked:translate-x-5 group-aria-checked:bg-panel" />
            </span>
        </button>
    );
}
