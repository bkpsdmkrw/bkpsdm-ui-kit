import { defineComponent, h, watch, nextTick, onMounted, onBeforeUnmount, ref, mergeProps } from 'vue';
import BkIcon from './BkIcon.js';

let uidCounter = 0;
const openModals = new Set();

function acquireScrollLock(instance) {
  if (typeof document === 'undefined') return;
  openModals.add(instance);
  if (openModals.size === 1) document.body.style.overflow = 'hidden';
}

function releaseScrollLock(instance) {
  if (typeof document === 'undefined') return;
  openModals.delete(instance);
  if (openModals.size === 0) document.body.style.overflow = '';
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function getFocusable(container) {
  if (!container) return [];
  return Array.prototype.slice.call(container.querySelectorAll(FOCUSABLE_SELECTOR))
    .filter((el) => el.getClientRects().length > 0 || el.offsetParent !== null);
}

/**
 * BkModal — v-model: terbuka/tertutup.
 *
 * - Scroll lock diterapkan juga saat modal di-mount dalam keadaan terbuka
 *   (watcher `immediate`), dan aman untuk modal bertumpuk (dihitung).
 * - Mengelola fokus: fokus ke elemen pertama saat buka, focus trap Tab,
 *   dan mengembalikan fokus ke elemen pemicu saat tutup.
 * - Judul dihubungkan lewat `aria-labelledby`.
 */
export default defineComponent({
  name: 'BkModal',
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: null },
    size: { type: String, default: null },
    closeOnBackdrop: { type: Boolean, default: true },
  },
  emits: ['update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    const backdropRef = ref(null);
    const titleId = `bk-modal-title-${++uidCounter}`;
    const instance = {};
    let hasScrollLock = false;
    let previouslyFocused = null;

    const close = () => emit('update:modelValue', false);

    const syncScrollLock = (open) => {
      if (open !== hasScrollLock) {
        hasScrollLock = open;
        if (open) acquireScrollLock(instance);
        else releaseScrollLock(instance);
      }
    };

    const focusOnOpen = () => {
      if (typeof document === 'undefined') return;
      previouslyFocused = document.activeElement;
      nextTick(() => {
        if (!props.modelValue || !backdropRef.value) return;
        const focusables = getFocusable(backdropRef.value);
        if (focusables.length) focusables[0].focus();
        else backdropRef.value.focus();
      });
    };

    const restoreFocus = () => {
      if (typeof document === 'undefined') return;
      const target = previouslyFocused;
      previouslyFocused = null;
      if (target && typeof target.focus === 'function' && document.contains(target)) {
        nextTick(() => target.focus());
      }
    };

    const onKey = (e) => {
      if (!props.modelValue) return;
      // Saat mode `v-if` (modal belum di-render dalam DOM) Escape tidak
      // di sini — ditangani di watcher. Tapi bila modal tertutup, skip Tab trap.
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      if (!backdropRef.value) return;
      const root = backdropRef.value;
      if (!root) return;
      const focusables = getFocusable(root);
      if (!focusables.length) {
        e.preventDefault();
        root.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !root.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    watch(
      () => props.modelValue,
      (open) => {
        if (typeof document === 'undefined') return;
        syncScrollLock(open);
        if (open) focusOnOpen();
        else restoreFocus();
      },
      { immediate: true }
    );

    onMounted(() => {
      if (typeof document !== 'undefined') document.addEventListener('keydown', onKey);
    });
    onBeforeUnmount(() => {
      if (typeof document !== 'undefined') document.removeEventListener('keydown', onKey);
      if (hasScrollLock) {
        hasScrollLock = false;
        releaseScrollLock(instance);
      }
      restoreFocus();
    });

    // Jika komponen di-mount dengan modelValue=true (pola v-if), watcher
    // `immediate` sudah berjalan di setup — tapi `document` belum tentu
    // siap (mis. SSR/hydration). Pastikan lock diterapkan setelah mount
    // bila modal masih terbuka.
    onMounted(() => {
      if (props.modelValue && !hasScrollLock) syncScrollLock(true);
    });

    return () => h('div', mergeProps(attrs, {
      ref: backdropRef,
      class: ['bk-modal-backdrop', props.modelValue ? 'is-open' : ''],
      role: 'dialog',
      'aria-modal': 'true',
      tabindex: '-1',
      'aria-labelledby': props.title ? titleId : attrs['aria-labelledby'],
      onClick: (e) => { if (props.closeOnBackdrop && e.target === e.currentTarget) close(); },
    }), [
      h('div', { class: ['bk-modal', props.size ? 'bk-modal-' + props.size : ''] }, [
        props.title
          ? h('div', { class: 'bk-modal-header' }, [
              h('div', { class: 'bk-modal-title', id: titleId }, props.title),
              h('button', { type: 'button', class: 'bk-icon-btn bk-ms-auto', 'aria-label': 'Tutup', onClick: close }, [h(BkIcon, { name: 'x' })]),
            ])
          : null,
        h('div', { class: 'bk-modal-body' }, slots.default ? slots.default() : null),
        slots.footer ? h('div', { class: 'bk-modal-footer' }, slots.footer()) : null,
      ]),
    ]);
  },
});
