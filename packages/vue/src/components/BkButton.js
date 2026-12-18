import { defineComponent, h, mergeProps } from 'vue';
import BkIcon from './BkIcon.js';
import { warnOnce } from '../utils.js';

const HTML_TYPES = ['button', 'submit', 'reset'];

/**
 * BkButton
 * Props :
 *  - variant : tampilan (`primary`, `outline`, `soft-danger`, `ghost`, …)
 *  - type    : alias lama untuk `variant`; nilai HTML (`button`/`submit`/`reset`)
 *              otomatis diperlakukan sebagai `nativeType`
 *  - nativeType : atribut HTML `type` tombol (default `button`)
 *  - size, icon, href, block, pill, iconOnly, loading, disabled
 * Slot  : default (isi tombol)
 *
 * Contoh: <BkButton variant="primary" icon="plus">Simpan</BkButton>
 *         <BkButton variant="outline" size="sm" href="/pegawai">Lihat</BkButton>
 *         <BkButton native-type="submit" :loading="saving">Simpan</BkButton>
 *         <BkButton variant="ghost" icon-only icon="trash" aria-label="Hapus" />
 *
 * Catatan aksesibilitas: tombol ikon-saja (`icon-only`) wajib diberi
 * `aria-label` (atau `aria-labelledby`).
 */
export default defineComponent({
  name: 'BkButton',
  props: {
    variant: { type: String, default: null },
    type: { type: String, default: null },
    nativeType: { type: String, default: null },
    size: { type: String, default: null },
    icon: { type: String, default: null },
    href: { type: String, default: null },
    block: { type: Boolean, default: false },
    pill: { type: Boolean, default: false },
    iconOnly: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () => {
      const isHtmlType = props.type && HTML_TYPES.includes(props.type);
      const variant = props.variant || (isHtmlType ? null : props.type) || 'primary';
      const nativeType = props.nativeType || (isHtmlType ? props.type : 'button');

      const classes = ['bk-btn', `bk-btn-${variant}`];
      if (props.size) classes.push(`bk-btn-${props.size}`);
      if (props.block) classes.push('bk-btn-block');
      if (props.pill) classes.push('bk-btn-pill');
      if (props.iconOnly) classes.push('bk-btn-icon');
      if (props.loading) classes.push('is-loading');

      if (props.iconOnly && !attrs['aria-label'] && !attrs['aria-labelledby']) {
        warnOnce('[BkButton] Tombol ikon-saja (icon-only) sebaiknya memiliki aria-label.');
      }

      const children = [
        props.loading
          ? h('span', { class: 'bk-spinner bk-spinner-sm', 'aria-hidden': 'true' })
          : (props.icon ? h(BkIcon, { name: props.icon }) : null),
        slots.default ? slots.default() : null,
      ];

      if (props.href) {
        return h('a', mergeProps(attrs, {
          href: props.disabled ? undefined : props.href,
          class: classes,
          'aria-disabled': props.disabled || props.loading ? 'true' : undefined,
          'aria-busy': props.loading ? 'true' : undefined,
          onClick: (e) => {
            if (props.disabled || props.loading) e.preventDefault();
          },
        }), children);
      }
      return h('button', mergeProps(attrs, {
        type: nativeType,
        class: classes,
        disabled: props.disabled || props.loading,
        'aria-busy': props.loading ? 'true' : undefined,
      }), children);
    };
  },
});
