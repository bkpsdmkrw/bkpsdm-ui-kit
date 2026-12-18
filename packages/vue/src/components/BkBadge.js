import { defineComponent, h } from 'vue';
import { normalizeColor, warnUnknownColor } from '../utils.js';

const VALID_TYPES = ['primary', 'success', 'info', 'warning', 'danger', 'cyan', 'lime', 'dark'];

/**
 * BkBadge
 * Props : type, soft, dot
 * Slot  : default
 * Contoh: <BkBadge type="success" dot>Aktif</BkBadge>
 *         <BkBadge type="warning" soft>Menunggu</BkBadge>
 *
 * Alias warna warisan didukung: `error` → `danger`, `grey-darken-4` → `dark`.
 */
export default defineComponent({
  name: 'BkBadge',
  props: {
    type: { type: String, default: 'primary' },
    soft: { type: Boolean, default: false },
    dot: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const type = normalizeColor(props.type);
      warnUnknownColor('BkBadge', props.type, VALID_TYPES);
      const variant = props.soft ? `bk-badge-soft-${type}` : `bk-badge-${type}`;
      return h(
        'span',
        { ...attrs, class: ['bk-badge', variant, attrs.class] },
        [
          props.dot ? h('span', { class: 'bk-badge-dot' }) : null,
          slots.default ? slots.default() : null,
        ]
      );
    };
  },
});
