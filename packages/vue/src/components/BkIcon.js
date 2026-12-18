import { defineComponent, h } from 'vue';
import { icons } from '@bkpsdm/ui-kit';
import { isDev } from '../utils.js';

const warned = new Set();

/**
 * BkIcon — ikon SVG dari kamus UI Kit (SSR-safe, tanpa DOM).
 * Pemakaian: <BkIcon name="graduation" /> atau <BkIcon name="plus" class="bk-stat-icon" />
 *
 * Nama yang tidak terdaftar akan memakai fallback `info` dan memberi
 * console.warn pada mode development.
 */
export default defineComponent({
  name: 'BkIcon',
  props: {
    name: { type: String, required: true },
  },
  setup(props, { attrs }) {
    return () => {
      let path = icons[props.name];
      if (!path) {
        if (isDev() && !warned.has(props.name)) {
          warned.add(props.name);
          if (typeof console !== 'undefined' && console.warn) {
            console.warn(
              `[BkIcon] Ikon tidak terdaftar: "${props.name}". Menggunakan fallback "info".`
            );
          }
        }
        path = icons.info;
      }
      return h('span', {
        ...attrs,
        class: ['bk-icon', attrs.class],
        'aria-hidden': 'true',
        innerHTML: path
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>'
          : '',
      });
    };
  },
});
