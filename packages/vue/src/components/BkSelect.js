import { defineComponent, h, mergeProps } from 'vue';

/**
 * BkSelect — select native.
 *
 * Props:
 *  - modelValue: string | number | null (null didukung untuk state kosong)
 *  - options: Array<string | { value, label, disabled? }>
 *  - placeholder: teks opsi kosong
 *  - clearable: menambahkan opsi kosong yang bisa dipilih untuk reset;
 *    nilai kosong di-emit sebagai `null` (tanpa clearable: `''`)
 *  - emptyLabel: label opsi kosong saat clearable (default: placeholder / 'Semua')
 *
 * Slot <option> tetap didukung bila `options` tidak diisi.
 */
export default defineComponent({
  name: 'BkSelect',
  props: {
    modelValue: { type: [String, Number], default: null },
    options: { type: Array, default: null },
    placeholder: { type: String, default: null },
    emptyLabel: { type: String, default: null },
    clearable: { type: Boolean, default: false },
    size: { type: String, default: null },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    return () => {
      const cls = ['bk-select'];
      if (props.size) cls.push('bk-select-' + props.size);

      const opts = props.options && props.options.length
        ? props.options.map((o) => {
            const value = typeof o === 'string' ? o : o.value;
            const label = typeof o === 'string' ? o : o.label;
            const optDisabled = typeof o === 'string' ? false : Boolean(o.disabled);
            return h('option', { value, disabled: optDisabled || undefined }, label);
          })
        : slots.default ? slots.default() : null;

      let emptyOption = null;
      if (props.clearable) {
        emptyOption = h(
          'option',
          { value: '' },
          props.emptyLabel || props.placeholder || 'Semua'
        );
      } else if (props.placeholder) {
        // Perilaku lama: placeholder tidak bisa dipilih (gunakan clearable untuk reset)
        emptyOption = h('option', { value: '', disabled: true }, props.placeholder);
      } else if (props.modelValue === null || props.modelValue === undefined) {
        // Pastikan select bisa menampilkan state kosong saat modelValue null
        emptyOption = h('option', { value: '' }, '');
      }

      return h('select', mergeProps(attrs, {
        class: [cls],
        value: props.modelValue === null || props.modelValue === undefined ? '' : String(props.modelValue),
        disabled: props.disabled,
        onChange: (e) => {
          const raw = e.target.value;
          emit('update:modelValue', raw === '' && props.clearable ? null : raw);
        },
      }), [
        emptyOption,
        opts,
      ]);
    };
  },
});
