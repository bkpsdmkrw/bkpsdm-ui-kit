import type { HTMLAttributes } from 'svelte/elements';
import type { BkSelectOption } from '../types.js';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    value?: string | number;
    options?: BkSelectOption[];
    placeholder?: string;
    emptyText?: string;
    disabled?: boolean;
    name?: string;
    onchange?: (value: string | number, option: BkSelectOption | null) => void;
    class?: string;
}
declare const BkSelectSearch: import("svelte").Component<Props, {}, "value">;
type BkSelectSearch = ReturnType<typeof BkSelectSearch>;
export default BkSelectSearch;
