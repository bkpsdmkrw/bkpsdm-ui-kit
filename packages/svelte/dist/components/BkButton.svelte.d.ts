import type { Snippet } from 'svelte';
import type { InertiaVisitOptions } from '../types.js';
interface Props {
    type?: string;
    size?: 'xs' | 'sm' | 'lg' | 'xl' | null;
    icon?: string | null;
    href?: string | null;
    block?: boolean;
    pill?: boolean;
    iconOnly?: boolean;
    loading?: boolean;
    disabled?: boolean;
    nativeType?: 'button' | 'submit' | 'reset';
    inertia?: boolean | InertiaVisitOptions;
    class?: string;
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
    [key: string]: unknown;
}
declare const BkButton: import("svelte").Component<Props, {}, "">;
type BkButton = ReturnType<typeof BkButton>;
export default BkButton;
