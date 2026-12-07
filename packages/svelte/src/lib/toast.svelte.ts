import type { BkFlashBag, BkToastEntry, BkToastKind, BkToastOptions } from './types.js';

const DEFAULT_TITLES: Record<BkToastKind, string> = {
  primary: 'Notifikasi',
  success: 'Berhasil',
  info: 'Informasi',
  warning: 'Peringatan',
  danger: 'Gagal',
};

export const toastState = $state<{ items: BkToastEntry[] }>({
  items: [],
});

let nextId = 1;
let lastFlashSignature = '';

function normalizeKind(kind?: string | null): BkToastKind {
  if (kind === 'error') return 'danger';
  if (kind === 'success' || kind === 'danger' || kind === 'warning' || kind === 'info' || kind === 'primary') {
    return kind;
  }
  return 'primary';
}

function push(opts: BkToastOptions): number {
  const type = normalizeKind(opts.type);
  const id = nextId++;
  const entry: BkToastEntry = {
    id,
    type,
    title: opts.title ?? DEFAULT_TITLES[type],
    message: opts.message ?? '',
    leaving: false,
  };
  toastState.items = [...toastState.items, entry];

  if (typeof window !== 'undefined') {
    const duration = opts.duration ?? 4200;
    if (duration > 0) {
      setTimeout(() => dismiss(id), duration);
    }
  }
  return id;
}

function dismiss(id: number): void {
  const target = toastState.items.find((item) => item.id === id);
  if (!target || target.leaving) return;

  if (typeof window === 'undefined') {
    toastState.items = toastState.items.filter((item) => item.id !== id);
    return;
  }

  toastState.items = toastState.items.map((item) =>
    item.id === id ? { ...item, leaving: true } : item,
  );
  setTimeout(() => {
    toastState.items = toastState.items.filter((item) => item.id !== id);
  }, 220);
}

function clear(): void {
  toastState.items = [];
}

function fromFlash(flash: BkFlashBag | null | undefined): number {
  if (!flash) {
    lastFlashSignature = '';
    return 0;
  }

  const entries: BkToastOptions[] = [];
  if (flash.success) entries.push({ type: 'success', title: 'Berhasil', message: flash.success });
  if (flash.error) entries.push({ type: 'danger', title: 'Gagal', message: flash.error });
  if (flash.danger) entries.push({ type: 'danger', title: 'Gagal', message: flash.danger });
  if (flash.warning) entries.push({ type: 'warning', title: 'Peringatan', message: flash.warning });
  if (flash.info) entries.push({ type: 'info', title: 'Informasi', message: flash.info });

  if (Array.isArray(flash.toasts)) {
    for (const item of flash.toasts) {
      if (!item || (!item.message && !item.title)) continue;
      const type = normalizeKind(item.type);
      entries.push({
        type,
        title: item.title ?? DEFAULT_TITLES[type],
        message: item.message ?? '',
        duration: item.duration ?? undefined,
      });
    }
  }

  if (entries.length === 0) {
    lastFlashSignature = '';
    return 0;
  }

  const signature = JSON.stringify(entries);
  if (signature === lastFlashSignature) {
    return 0;
  }
  lastFlashSignature = signature;

  for (const entry of entries) {
    push(entry);
  }
  return entries.length;
}

export const toast = {
  push,
  success: (message: string, title = 'Berhasil', duration?: number) =>
    push({ type: 'success', title, message, duration }),
  danger: (message: string, title = 'Gagal', duration?: number) =>
    push({ type: 'danger', title, message, duration }),
  error: (message: string, title = 'Gagal', duration?: number) =>
    push({ type: 'danger', title, message, duration }),
  warning: (message: string, title = 'Peringatan', duration?: number) =>
    push({ type: 'warning', title, message, duration }),
  info: (message: string, title = 'Informasi', duration?: number) =>
    push({ type: 'info', title, message, duration }),
  dismiss,
  clear,
  fromFlash,
};
