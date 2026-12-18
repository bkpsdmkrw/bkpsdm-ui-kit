import { defineComponent, h, mergeProps } from 'vue';
import BkIcon from './BkIcon.js';

/**
 * BkCheckbox — checkbox dengan label/area klik penuh.
 *
 * Semua atribut jatuh-ke-bawah (aria-label, aria-describedby, name, id,
 * required, value, data-*) diteruskan ke elemen <input>, bukan ke <label>.
 * `class` dan `style` tetap melekat pada elemen <label> (root).
 */
export default defineComponent({
  name: 'BkCheckbox',
  inheritAttrs: false,
  props: {
    modelValue: { type: Boolean, default: false },
    label: { type: String, default: null },
    color: { type: String, default: null },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    return () => {
      const { class: cls, style, ...inputAttrs } = attrs;
      // Pisahkan listener konsumen dari atribut input yang diset komponen,
      // lalu gabungkan lewat mergeProps agar keduanya dipanggil.
      const consumerHandlers = {};
      for (const key of Object.keys(inputAttrs)) {
        if (key.startsWith('on')) {
          consumerHandlers[key] = inputAttrs[key];
          delete inputAttrs[key];
        }
      }
      const inputEl = h(
        'input',
        mergeProps(consumerHandlers, {
          ...inputAttrs,
          type: 'checkbox',
          checked: props.modelValue,
          disabled: props.disabled,
          onChange: (e) => {
            // Normalisasi ke boolean agar aman terhadap event yang datang
            // dari berbagai sumber (event synthetics pustaka pihak ketiga
            // kadang meneruskan objek selain `Event`).
            const checked = e && e.target ? e.target.checked : Boolean(e);
            emit('update:modelValue', checked);
          },
        })
      );
      return h('label', {
        class: ['bk-check', props.color ? 'bk-check-' + props.color : '', cls],
        style: style || undefined,
      }, [
        inputEl,
        h('span', { class: 'bk-check-box' }, [h(BkIcon, { name: 'check' })]),
        slots.default ? slots.default() : (props.label || null),
      ]);
    };
  },
});
