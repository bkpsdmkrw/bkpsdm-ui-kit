import type { HTMLAttributes } from 'svelte/elements';
interface Props extends HTMLAttributes<HTMLDivElement> {
    value?: string;
    length?: number;
    oncomplete?: (code: string) => void;
    class?: string;
}
declare const BkOtp: import("svelte").Component<Props, {}, "value">;
type BkOtp = ReturnType<typeof BkOtp>;
export default BkOtp;
