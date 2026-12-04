import { Search } from "lucide-react";
import { auditModuleLabels, auditStatusLabels } from "@/types/auditLog";

function FilterSelect({ label, value, onChange, options, allLabel }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: Record<string, string>;
    allLabel: string;
}) {
    return (
        <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} className="min-h-11 rounded-lg border border-line bg-canvas px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent">
            <option value="">{allLabel}</option>
            {Object.entries(options).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
        </select>
    );
}

export default function ActivityLogFilters({ search, module, status, onSearch, onModule, onStatus }: {
    search: string;
    module: string;
    status: string;
    onSearch: (value: string) => void;
    onModule: (value: string) => void;
    onStatus: (value: string) => void;
}) {
    return (
        <div className="flex flex-wrap gap-2">
            <label className="relative w-full sm:w-auto sm:flex-1">
                <span className="sr-only">Search activity</span>
                <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3 text-muted" />
                <input type="search" placeholder="Search activity…" value={search} onChange={(event) => onSearch(event.target.value)} className="min-h-11 w-full rounded-lg border border-line bg-canvas pr-3 pl-9 text-sm focus-visible:outline-2 focus-visible:outline-accent" />
            </label>
            <FilterSelect label="Filter by module" value={module} onChange={onModule} options={auditModuleLabels} allLabel="All modules" />
            <FilterSelect label="Filter by outcome" value={status} onChange={onStatus} options={auditStatusLabels} allLabel="All outcomes" />
        </div>
    );
}
