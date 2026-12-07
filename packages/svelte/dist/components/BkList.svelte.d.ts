import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    class?: string;
    children?: Snippet;
}
declare const BkList: import("svelte").Component<Props, {}, "">;
type BkList = ReturnType<typeof BkList>;
export default BkList;
