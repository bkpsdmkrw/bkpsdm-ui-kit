/**
 * Helper internal komponen Vue UI Kit.
 */

const COLOR_ALIASES = {
  error: 'danger',
  'grey-darken-4': 'dark',
};

export function isDev() {
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env.NODE_ENV !== 'production';
    }
  } catch (e) { /* noop */ }
  return true;
}

/** Normalisasi nama warna warisan Vuetify (error → danger, grey-darken-4 → dark). */
export function normalizeColor(type) {
  const key = type == null ? '' : String(type);
  return COLOR_ALIASES[key] || key;
}

const warned = new Set();

/** Peringatkan sekali (mode development) untuk nama warna yang tidak dikenal. */
export function warnUnknownColor(component, type, valid) {
  if (!isDev()) return;
  const key = normalizeColor(type);
  if (valid.includes(key)) return;
  const msg = `[${component}] tipe warna tidak dikenal: "${type}". Gunakan salah satu dari: ${valid.join(', ')}.`;
  if (warned.has(msg)) return;
  warned.add(msg);
  if (typeof console !== 'undefined' && console.warn) console.warn(msg);
}

export function warnOnce(message) {
  if (!isDev()) return;
  if (warned.has(message)) return;
  warned.add(message);
  if (typeof console !== 'undefined' && console.warn) console.warn(message);
}
