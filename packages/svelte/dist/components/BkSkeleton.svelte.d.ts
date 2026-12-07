import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'title' | 'avatar' | string;
    width?: string | null;
    class?: string;
    style?: string;
}
declare const BkSkeleton: import("svelte").Component<Props, {}, "">;
type BkSkeleton = ReturnType<typeof BkSkeleton>;
export default BkSkeleton;
