import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    class?: string;
    children?: Snippet;
}
declare const BkTimeline: import("svelte").Component<Props, {}, "">;
type BkTimeline = ReturnType<typeof BkTimeline>;
export default BkTimeline;
