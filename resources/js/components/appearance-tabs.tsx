import { Sun } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export default function AppearanceToggleTab({
    className = '',
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                'inline-flex items-center gap-2 rounded-lg bg-neutral-100 p-1.5 text-sm text-neutral-700',
                className,
            )}
            {...props}
        >
            <span className="flex items-center rounded-md bg-white px-3.5 py-1.5 font-medium text-neutral-900 shadow-xs">
                <Sun className="-ml-1 h-4 w-4" />
                <span className="ml-1.5">Light (Default)</span>
            </span>
        </div>
    );
}
