export type InertiaMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';
export interface InertiaVisitOptions {
    method?: InertiaMethod;
    data?: Record<string, unknown>;
    replace?: boolean;
    preserveScroll?: boolean;
    preserveState?: boolean;
    only?: string[];
    except?: string[];
    headers?: Record<string, string>;
    [key: string]: unknown;
}
export interface InertiaRouterLike {
    visit(url: string, options?: InertiaVisitOptions): unknown;
    on?(event: string, callback: (event: unknown) => void): (() => void) | void;
}
export type BkThemePref = 'light' | 'dark' | 'system';
export type BkResolvedTheme = 'light' | 'dark';
export type BkToastKind = 'primary' | 'success' | 'info' | 'warning' | 'danger';
export interface BkToastOptions {
    type?: BkToastKind;
    title?: string;
    message?: string;
    duration?: number;
}
export interface BkToastEntry {
    id: number;
    type: BkToastKind;
    title: string;
    message: string;
    leaving: boolean;
}
export interface BkFlashMessage {
    type?: BkToastKind | 'error';
    title?: string | null;
    message?: string | null;
    duration?: number | null;
}
export interface BkFlashBag {
    success?: string | null;
    error?: string | null;
    danger?: string | null;
    warning?: string | null;
    info?: string | null;
    toasts?: BkFlashMessage[] | null;
}
export interface BkSelectOption {
    value: string | number;
    label: string;
    disabled?: boolean;
}
export interface BkBreadcrumbItem {
    label: string;
    href?: string;
}
export interface BkTabItem {
    key: string | number;
    label: string;
    icon?: string;
}
export interface BkPaginatorLink {
    url: string | null;
    label: string;
    active: boolean;
}
