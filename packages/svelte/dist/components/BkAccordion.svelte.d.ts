import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    value?: Array<string | number>;
    single?: boolean;
    onchange?: (value: Array<string | number>) => void;
    class?: string;
    children?: Snippet;
}
declare const BkAccordion: import("svelte").Component<Props, {}, "value">;
type BkAccordion = ReturnType<typeof BkAccordion>;
export default BkAccordion;
