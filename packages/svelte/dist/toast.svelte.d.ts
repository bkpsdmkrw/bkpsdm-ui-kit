import type { BkFlashBag, BkToastEntry, BkToastOptions } from './types.js';
export declare const toastState: {
    items: BkToastEntry[];
};
declare function push(opts: BkToastOptions): number;
declare function dismiss(id: number): void;
declare function clear(): void;
declare function fromFlash(flash: BkFlashBag | null | undefined): number;
export declare const toast: {
    push: typeof push;
    success: (message: string, title?: string, duration?: number) => number;
    danger: (message: string, title?: string, duration?: number) => number;
    error: (message: string, title?: string, duration?: number) => number;
    warning: (message: string, title?: string, duration?: number) => number;
    info: (message: string, title?: string, duration?: number) => number;
    dismiss: typeof dismiss;
    clear: typeof clear;
    fromFlash: typeof fromFlash;
};
export {};
