# Rekomendasi Update `@bkpsdm/ui-kit`

Dokumen ini berisi temuan kekurangan `@bkpsdm/ui-kit` / `@bkpsdm/ui-kit-vue`
versi **1.1.1** saat audit UI/UX frontend SIDIK. Tujuannya agar dapat
didelegasikan langsung ke tim UI-KIT. Semua workaround yang sudah diterapkan
di sisi aplikasi dicatat di bagian “Workaround saat ini”.

## Ringkasan prioritas

| Prioritas | Area | Dampak di SIDIK |
|---|---|---|
| Tinggi | Ikon belum lengkap (`chevron-up`, `arrow-left`, `file`) | Ikon kosong tanpa error, tombol tidak dikenali |
| Tinggi | `BkInput` menimpa listener `@input` dari konsumen | Filter/pencarian yang memakai `@input` tidak berjalan |
| Tinggi | `BkSelect` tidak bisa dikosongkan kembali | Filter yang dipilih tidak dapat di-reset ke “Semua” |
| Sedang | Utility CSS `bk-items-center`, `bk-justify-center`, `bk-text-truncate` tidak tersedia | Layout sidebar/tabel bergantung utility yang tidak ada |
| Sedang | `BkModal` scroll lock tidak berjalan saat mount dalam keadaan terbuka | Body halaman tetap bisa di-scroll di belakang modal |
| Sedang | `BkCheckbox` meneruskan `aria-label` ke `<label>`, bukan `<input>` | Aksesibilitas checkbox baris tabel kurang |
| Rendah | `BkButton` belum punya state `loading`; `type` adalah varian bukan atribut HTML | Perlu teks/disabled manual di tiap halaman |
| Rendah | Sinkronisasi tema & inisialisasi runtime SPA | Perlu memanggil `Bk.init` ulang setelah mount/navigasi |

---

## 1. Ikon belum lengkap

**Ditemukan:** kamus `ICONS` v1.1.1 berisi 67 ikon dan belum memiliki:
`chevron-up`, `arrow-left`, `file`. `BkIcon` merender `<span class="bk-icon">`
kosong jika nama tidak dikenal (tanpa warning di dev).

**Dampak:** tombol kembali (`arrow-left`), toggle kredensial login
(`chevron-up`), dan menu unduh PDF (`file`) tampil tanpa ikon.

**Usulan:**
- Tambahkan ikon minimal: `chevron-up`, `arrow-left`, `file`.
- Buat `BkIcon` memberi fallback yang terlihat (mis. `info`) dan
  `console.warn` pada mode development untuk nama yang tidak terdaftar.
- Sinkronkan tipe `IconName` di `ui-kit.esm.d.ts` dan dokumentasi daftar ikon.

**Workaround saat ini:**
- `pages/login.vue` memakai `chevron-down` + rotasi CSS.
- `pages/putusan/admin/index.vue` dan `pages/putusan/atasan/index.vue`
  memakai `chevron-left`.
- `components/ui/TableToolbar.vue` memakai `file-text` untuk PDF.
- `composables/useIconMap.ts` memetakan `mdi-chevron-up` ke `chevron-down`.

---

## 2. `BkInput` menimpa event `@input` konsumen

**Ditemukan:** di `BkInput.js`, props dirender sebagai:

```js
h('input', {
  ...attrs,
  onInput: (e) => emit('update:modelValue', e.target.value),
})
```

Karena `onInput` ditulis setelah `...attrs`, listener `@input` dari komponen
induk tertimpa dan tidak pernah dipanggil.

**Dampak:** filter/pencarian yang mengandalkan `@input="refetch"` tidak
berjalan (ditemukan di halaman SIAGA). Konsumen harus memakai `watch` atau
`@change` sebagai workaround.

**Usulan:**
- Gabungkan listener: panggil listener `attrs.onInput` lalu emit
  `update:modelValue`, atau emit event native `input` setelah update model.
- Konsistenkan fallthrough attrs untuk mode dengan `icon`/`password` (saat ini
  `id`, `aria-*`, dan listener masuk ke `<input>` dalam wrapper, bukan wrapper).

---

## 3. `BkSelect` tidak dapat dikosongkan

**Ditemukan:** opsi placeholder dibuat `disabled: true`. Setelah pengguna
memilih nilai, tidak ada cara mengembalikan pilihan ke kosong dari UI.
`modelValue` juga bertipe `[String, Number]` dengan default `''`, sehingga
`null` memicu peringatan Vue di mode development.

**Dampak:** filter “Zona Risiko”, “Jenis ASN”, dan “OPD” tidak bisa di-reset ke
“Semua”. Form dengan field opsional juga sulit dikosongkan.

**Usulan:**
- Tambahkan prop `clearable` (tombol clear) atau izinkan opsi kosong.
- Dukung `modelValue: null` dan emit `null`/`''` saat dikosongkan.
- Dukung opsi `{ value, label, disabled }` untuk kebutuhan form.

**Workaround saat ini:** setiap halaman menambahkan opsi `{ value: "", label:
"Semua ..." }` dan menghapus `placeholder` pada select filter.

---

## 4. Utility CSS belum lengkap

**Ditemukan:** `@bkpsdm/ui-kit/css` belum menyediakan kelas yang dipakai
template aplikasi:
- `.bk-items-center`
- `.bk-justify-center`
- `.bk-text-truncate`
- token `--bk-hover` (beberapa komponen aplikasi memakai fallback)

**Dampak:** alignment sidebar/loading tabel dan truncation teks tidak
konsisten.

**Usulan:** tambahkan utility tersebut ke stylesheet inti (atau dokumentasikan
daftar utility resmi).

**Workaround saat ini:** didefinisikan global di `styles/main.scss`.

---

## 5. `BkModal` — scroll lock, fokus, dan aksesibilitas

**Ditemukan:**
- Watcher scroll lock tidak `immediate`:
  ```js
  watch(() => props.modelValue, (open) => {
    document.body.style.overflow = open ? 'hidden' : '';
  });
  ```
  Jika modal di-mount dengan `modelValue = true` (pola `v-if`), body tidak
  terkunci.
- Tidak ada focus trap / pengembalian fokus ke pemicu; judul modal tidak
  dihubungkan via `aria-labelledby`.
- `onBeforeUnmount` selalu mereset `overflow = ''`, berpotensi bentrok jika ada
  modal bertumpuk.

**Usulan:**
- Gunakan `watch(..., { immediate: true })` atau terapkan di `onMounted`.
- Tambahkan manajemen fokus dasar dan `aria-labelledby`.
- Hitung modal terbuka sebelum mereset overflow.

**Workaround saat ini:** `components/ui/AppDialog.vue` mengunci/membuka scroll
sendiri dengan `watch(isOpen, ..., { immediate: true })`.

---

## 6. `BkCheckbox` — atribut aksesibilitas tidak masuk ke `<input>`

**Ditemukan:** attrs diteruskan ke elemen `<label>` luar, sedangkan `<input>`
tidak menerima `aria-label`/`name`/`id` dari konsumen. Contoh pemakaian
`<BkCheckbox :aria-label="'Pilih baris 1'" />` di `BkDataTable` menghasilkan
label yang tidak punya accessible name pada input.

**Usulan:**
- Teruskan `aria-*`, `name`, `id`, `required` ke `<input>`.
- Sediakan prop/slot label yang jelas, dan pastikan klik area label memicu
  toggle.

**Workaround saat ini:** `TableToolbar.vue` tidak lagi membungkus `BkCheckbox`
dengan `<label>` (menghindari nested label).

---

## 7. `BkButton`

**Ditemukan:** belum ada prop `loading` (hanya `disabled` manual) dan prop
`type` adalah varian tampilan (`primary`, `outline`, dst.), bukan atribut HTML
`type`. Tombol ikon saja tidak otomatis mendapat `aria-label`.

**Usulan:**
- Tambahkan prop `loading` yang menampilkan spinner dan menonaktifkan klik.
- Pisahkan `variant` dan atribut HTML `type` (atau dokumentasikan dengan jelas).
- Dokumentasikan kewajiban `aria-label` untuk tombol ikon.

**Workaround saat ini:** halaman menampilkan teks “Menyimpan…/Memproses…” dan
`:disabled` manual; tombol ikon diberi `aria-label`.

---

## 8. Tema dan inisialisasi runtime pada SPA

**Ditemukan:**
- Script inti menjalankan `init(document)` saat load. Pada SPA Nuxt, elemen
  layout baru ada setelah mount sehingga inisialisasi sidebar/nav dapat
  terlewat.
- Tema ui-kit disimpan di `localStorage` (`bkpsdm-theme`), sedangkan aplikasi
  memakai cookie `sidik-theme`; `getThemePref` memprioritaskan atribut
  `data-theme-pref`.
- `Bk.init` menjalankan ulang `animateCounters` pada `[data-counter]`; perlu
  dipastikan aman dipanggil berulang pada navigasi SPA.

**Usulan:**
- Sediakan helper/panduan resmi inisialisasi SPA (`init` setelah mount dan
  setelah navigasi), serta pastikan seluruh inisialisasi idempotent.
- Sediakan opsi persistensi tema berbasis cookie agar selaras dengan aplikasi
  yang memakai cookie, atau dokumentasikan cara sinkronisasi.

**Workaround saat ini:** `plugins/bk-ui-kit.client.ts` memanggil
`window.Bk.init(document)` saat plugin, `app:mounted`, dan `page:finish`.

---

## 9. Konsistensi tipe warna semantik

**Ditemukan:** data aplikasi (warisan Vuetify) memakai nama warna `error` dan
`grey-darken-4`, sedangkan tipe ui-kit memakai `danger`, `dark`, `primary`,
`success`, `info`, `warning`. Nilai di luar daftar tidak punya CSS.

**Usulan:** dukung alias (`error` → `danger`, `grey-darken-4` → `dark`) atau
dokumentasikan daftar tipe yang valid dan tambahkan validasi di `BkBadge` /
`BkAlert`.

**Workaround saat ini:** halaman memetakan warna zona ke tipe ui-kit
(`zonaColor`).

---

## Checklist verifikasi untuk tim UI-KIT

- [ ] Ikon `chevron-up`, `arrow-left`, `file` tersedia dan terdokumentasi.
- [ ] `BkIcon` memberi fallback/warning untuk nama tidak dikenal.
- [ ] `BkInput` meneruskan/menggabungkan listener `@input` konsumen.
- [ ] `BkSelect` mendukung `clearable` / nilai kosong dan `null`.
- [ ] Utility `.bk-items-center`, `.bk-justify-center`, `.bk-text-truncate`
      tersedia di CSS inti.
- [ ] `BkModal` mengunci scroll saat mount terbuka dan mengelola fokus.
- [ ] `BkCheckbox` meneruskan atribut aksesibilitas ke `<input>`.
- [ ] `BkButton` memiliki state `loading` dan dokumentasi atribut `type`.
- [ ] Panduan inisialisasi SPA + persistensi tema cookie terdokumentasi.
