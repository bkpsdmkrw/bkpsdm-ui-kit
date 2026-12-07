import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    items?: string[];
    active?: number;
    class?: string;
}
declare const BkSteps: import("svelte").Component<Props, {}, "">;
type BkSteps = ReturnType<typeof BkSteps>;
export default BkSteps;
