import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    name: string | number;
    title?: string | null;
    icon?: string | null;
    titleSnippet?: Snippet;
    class?: string;
    children?: Snippet;
}
declare const BkAccordionItem: import("svelte").Component<Props, {}, "">;
type BkAccordionItem = ReturnType<typeof BkAccordionItem>;
export default BkAccordionItem;
