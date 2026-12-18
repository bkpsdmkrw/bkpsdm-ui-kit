import { defineComponent, h, ref, mergeProps } from 'vue';
import BkIcon from './BkIcon.js';

/**
 * BkInput — input teks dengan ikon / toggle sandi / state.
 *
 * Atribut jatuh-ke-bawah (id, name, aria-*, listener @input/@change) selalu
 * diteruskan ke elemen <input>. `class`/`style` mengikuti elemen root
 * (wrapper saat mode ikon/sandi, atau <input> itu sendiri).
 * Listener `@input` konsumen digabungkan dengan emit `update:modelValue`
 * sehingga keduanya tetap dipanggil.
 */
export default defineComponent({
  name: 'BkInput',
  inheritAttrs: false,
  props: {
    modelValue: { type: [String, Number], default: '' },
    type: { type: String, default: 'text' },
    placeholder: { type: String, default: null },
    icon: { type: String, default: null },
    size: { type: String, default: null },
    invalid: { type: Boolean, default: false },
    valid: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    password: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { attrs, emit }) {
    const show = ref(false);
    return () => {
      const cls = ['bk-input'];
      if (props.size) cls.push('bk-input-' + props.size);
      if (props.invalid) cls.push('is-invalid');
      if (props.valid) cls.push('is-valid');
      const inputType = props.password ? (show.value ? 'text' : 'password') : props.type;
      const hasWrapper = Boolean(props.icon || props.password);

      const inputAttrs = { ...attrs };
      let wrapperClass = null;
      let wrapperStyle = null;
      if (hasWrapper) {
        wrapperClass = ['bk-input-icon', props.password ? 'bk-input-icon-end' : '', attrs.class];
        wrapperStyle = attrs.style;
        delete inputAttrs.class;
        delete inputAttrs.style;
      }

      // mergeProps menggabungkan class dan listener (mis. onInput dari konsumen)
      // sehingga emit update:modelValue dan handler konsumen sama-sama dipanggil.
      const inputEl = h('input', mergeProps(inputAttrs, {
        class: [cls],
        type: inputType,
        value: props.modelValue,
        placeholder: props.placeholder || undefined,
        disabled: props.disabled,
        onInput: (e) => emit('update:modelValue', e.target.value),
      }));

      if (!hasWrapper) return inputEl;
      return h('div', { class: wrapperClass, style: wrapperStyle || undefined }, [
        props.icon ? h(BkIcon, { name: props.icon }) : null,
        inputEl,
        props.password
          ? h('button', {
              type: 'button',
              'data-password-toggle': '',
              'aria-label': show.value ? 'Sembunyikan sandi' : 'Tampilkan sandi',
              onClick: () => { show.value = !show.value; },
            }, [h(BkIcon, { name: show.value ? 'eye-off' : 'eye' })])
          : null,
      ]);
    };
  },
});
