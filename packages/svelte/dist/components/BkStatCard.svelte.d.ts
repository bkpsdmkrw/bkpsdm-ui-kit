import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    label: string;
    value?: string | number;
    delta?: string | null;
    deltaUp?: boolean;
    icon?: string | null;
    color?: string;
    foot?: string | null;
    class?: string;
}
declare const BkStatCard: import("svelte").Component<Props, {}, "">;
type BkStatCard = ReturnType<typeof BkStatCard>;
export default BkStatCard;
