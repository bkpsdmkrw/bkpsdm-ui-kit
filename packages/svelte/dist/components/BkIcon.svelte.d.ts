import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLSpanElement> {
    name: string;
    class?: string;
}
declare const BkIcon: import("svelte").Component<Props, {}, "">;
type BkIcon = ReturnType<typeof BkIcon>;
export default BkIcon;
