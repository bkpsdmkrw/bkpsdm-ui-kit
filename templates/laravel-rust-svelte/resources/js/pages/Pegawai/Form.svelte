<script lang="ts">
  import { useForm } from '@inertiajs/svelte';
  import {
    BkButton,
    BkCard,
    BkField,
    BkInput,
    BkSelectSearch,
    BkSwitch,
    type BkSelectOption,
  } from '@bkpsdm/ui-kit-svelte';
  import AdminLayout from '../../layouts/AdminLayout.svelte';

  interface Props {
    unitOptions?: BkSelectOption[];
  }

  let {
    unitOptions = [
      { value: 'bkpsdm', label: 'BKPSDM Kab. Karawang' },
      { value: 'diskominfo', label: 'Dinas Komunikasi dan Informatika' },
      { value: 'bappeda', label: 'Badan Perencanaan Pembangunan Daerah' },
    ],
  }: Props = $props();

  const form = useForm({
    nip: '',
    nama: '',
    unit_kerja: '',
    aktif: true,
  });

  function submit(event: SubmitEvent) {
    event.preventDefault();
    $form.post('/pegawai');
  }
</script>

<svelte:head>
  <title>Tambah Pegawai</title>
</svelte:head>

<AdminLayout title="Tambah Pegawai">
  <div class="bk-content-header">
    <div>
      <h1>Tambah Data Pegawai</h1>
      <p class="bk-sub">Formulir terhubung langsung ke endpoint Laravel Rust via Inertia <code>useForm</code>.</p>
    </div>
    <BkButton type="ghost" icon="chevron-left" href="/pegawai">Kembali</BkButton>
  </div>

  <BkCard title="Identitas Pegawai" subtitle="Lengkapi data sesuai SK pengangkatan">
    <form class="bk-flex-col bk-gap-4" onsubmit={submit}>
      <BkField label="NIP" error={$form.errors.nip} hint="18 digit angka tanpa spasi" required>
        <BkInput
          bind:value={$form.nip}
          placeholder="199001012019031001"
          icon="id-card"
          invalid={Boolean($form.errors.nip)}
        />
      </BkField>

      <BkField label="Nama Lengkap" error={$form.errors.nama} required>
        <BkInput
          bind:value={$form.nama}
          placeholder="Dewi Sartika, S.Kom."
          icon="user"
          invalid={Boolean($form.errors.nama)}
        />
      </BkField>

      <BkField label="Perangkat Daerah" error={$form.errors.unit_kerja} required>
        <BkSelectSearch
          bind:value={$form.unit_kerja}
          options={unitOptions}
          placeholder="Cari perangkat daerah…"
        />
      </BkField>

      <BkSwitch bind:checked={$form.aktif} label="Status pegawai aktif" success />

      <div class="bk-flex bk-gap-2 bk-mt-2">
        <BkButton nativeType="submit" type="primary" icon="save" loading={$form.processing}>
          Simpan Pegawai
        </BkButton>
        <BkButton type="outline" href="/pegawai">Batal</BkButton>
      </div>
    </form>
  </BkCard>
</AdminLayout>
