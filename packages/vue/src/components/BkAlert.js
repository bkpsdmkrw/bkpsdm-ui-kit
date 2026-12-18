import { defineComponent, h, ref } from 'vue';
import BkIcon from './BkIcon.js';
import { normalizeColor, warnUnknownColor } from '../utils.js';

const TYPE_ICONS = {
  success: 'check-circle',
  danger: 'x-circle',
  error: 'x-circle',
  warning: 'alert',
  primary: 'bell',
  info: 'info',
  dark: 'info',
  'grey-darken-4': 'info',
};

const VALID_TYPES = ['info', 'success', 'warning', 'danger', 'primary', 'dark'];

/**
 * BkAlert
 * Props : type, title, dismissible
 * Slot  : default (isi alert)
 * Event : close
 * Contoh: <BkAlert type="success" title="Berhasil" dismissible>Data tersimpan.</BkAlert>
 *
 * Alias warna warisan didukung: `error` → `danger`, `grey-darken-4` → `dark`.
 */
export default defineComponent({
  name: 'BkAlert',
  props: {
    type: { type: String, default: 'info' },
    title: { type: String, default: null },
    dismissible: { type: Boolean, default: false },
  },
  emits: ['close'],
  setup(props, { slots, attrs, emit }) {
    const closed = ref(false);
    return () => {
      if (closed.value) return null;
      const type = normalizeColor(props.type);
      warnUnknownColor('BkAlert', props.type, VALID_TYPES);
      return h(
        'div',
        { ...attrs, class: ['bk-alert', `bk-alert-${type}`, attrs.class], role: 'alert' },
        [
          h('span', { class: 'bk-alert-icon' }, [h(BkIcon, { name: TYPE_ICONS[type] || TYPE_ICONS[props.type] || 'info' })]),
          h('div', [
            props.title ? h('div', { class: 'bk-alert-title' }, props.title) : null,
            h('div', { class: 'bk-alert-body' }, slots.default ? slots.default() : null),
          ]),
          props.dismissible
            ? h(
                'button',
                {
                  type: 'button',
                  class: 'bk-alert-close',
                  'aria-label': 'Tutup',
                  onClick: () => {
                    closed.value = true;
                    emit('close');
                  },
                },
                [h(BkIcon, { name: 'x' })]
              )
            : null,
        ]
      );
    };
  },
});
