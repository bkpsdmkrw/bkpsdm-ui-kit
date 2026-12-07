<script lang="ts">
  import {
    BkAccordion,
    BkAccordionItem,
    BkAlert,
    BkAppShell,
    BkAvatar,
    BkBadge,
    BkBreadcrumb,
    BkButton,
    BkCard,
    BkChart,
    BkCheckbox,
    BkChip,
    BkDrawer,
    BkDropdown,
    BkDropdownItem,
    BkEmpty,
    BkField,
    BkIcon,
    BkInput,
    BkLink,
    BkList,
    BkListItem,
    BkModal,
    BkOtp,
    BkPagination,
    BkProgress,
    BkRadio,
    BkSelect,
    BkSelectSearch,
    BkSkeleton,
    BkSpinner,
    BkStatCard,
    BkSteps,
    BkSwitch,
    BkTabs,
    BkTextarea,
    BkThemeToggle,
    BkTimeline,
    BkTimelineItem,
    BkToastHost,
    BkTooltip,
  } from '../src/lib/index.js';

  let inputVal = $state('Dewi');
  let textVal = $state('catatan');
  let selectVal = $state('a');
  let searchVal = $state('a');
  let checked = $state(true);
  let radioVal = $state<string | number | boolean | null>('x');
  let switchVal = $state(true);
  let tabVal = $state<string | number | null>('a');
  let pageVal = $state(2);
  let modalOpen = $state(true);
  let drawerOpen = $state(true);
  let accordionVal = $state<Array<string | number>>(['a']);
  let otpVal = $state('123');
</script>

<div>
  <BkAppShell title="Uji SSR" brandTitle="BKPSDM" brandSub="Laravel Rust">
    {#snippet sidebar()}
      <BkLink class="bk-nav-link" href="/dashboard" active={true}>
        <BkIcon name="home" />
        <span class="bk-nav-label">Dashboard</span>
      </BkLink>
    {/snippet}

    {#snippet sidebarFooter()}
      <BkAvatar label="AR" color="blue" />
    {/snippet}

    {#snippet topbarRight()}
      <BkThemeToggle mode="dropdown" />
      <BkThemeToggle mode="button" />
    {/snippet}

    <BkButton type="primary" size="lg" icon="plus">Simpan</BkButton>
    <BkButton type="soft-danger" size="sm" icon="trash">Hapus</BkButton>
    <BkButton loading={true}>Menyimpan</BkButton>
    <BkBadge type="success" dot>Aktif</BkBadge>
    <BkBadge type="warning" soft>Menunggu</BkBadge>
    <BkAlert type="success" title="Berhasil" dismissible>Data tersimpan.</BkAlert>

    <BkCard title="Profil" subtitle="Data pribadi" footer="Terverifikasi">
      {#snippet actions()}
        <BkButton type="outline" size="sm">Ubah</BkButton>
      {/snippet}
      Isi kartu
    </BkCard>

    <BkIcon name="graduation" />

    <BkField label="Nama" hint="Sesuai KTP" required>
      <BkInput bind:value={inputVal} icon="user" password />
    </BkField>
    <BkField label="NIP" error="Wajib diisi">
      <BkInput value="" invalid />
    </BkField>

    <BkTextarea bind:value={textVal} />
    <BkSelect
      bind:value={selectVal}
      options={[{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]}
    />
    <BkSelectSearch bind:value={searchVal} options={[{ value: 'a', label: 'Alpha' }]} />
    <BkCheckbox bind:checked label="PNS" />
    <BkRadio bind:group={radioVal} value="x" label="Laki-laki" name="jk" />
    <BkSwitch bind:checked={switchVal} label="Notifikasi" success />
    <BkAvatar label="DS" color="blue" status="online" />
    <BkChip type="primary" removable>Tag</BkChip>
    <BkProgress value={65} label="Kemajuan" color="success" striped />
    <BkSpinner size="lg" primary />
    <BkSkeleton variant="avatar" />
    <BkEmpty title="Belum ada data" text="Mulai unggah." />

    <BkList>
      <BkListItem title="Dewi" sub="Pranata Komputer" icon="user" hover />
    </BkList>

    <BkTimeline>
      <BkTimelineItem title="Mulai" text="Berkas diterima" time="09:00" color="success" />
    </BkTimeline>

    <BkStatCard label="Pegawai Aktif" value="2.847" delta="+3,2%" icon="users" foot="142 OPD" />
    <BkSteps items={['Data Diri', 'Berkas', 'Selesai']} active={1} />
    <BkBreadcrumb items={[{ label: 'Beranda', href: '/' }, { label: 'Data Pegawai' }]} />
    <BkTabs bind:value={tabVal} tabs={[{ key: 'a', label: 'Profil' }, { key: 'b', label: 'Riwayat' }]} />
    <BkPagination bind:page={pageVal} pages={10} />
    <BkPagination
      links={[
        { url: null, label: '&laquo; Sebelumnya', active: false },
        { url: '/pegawai?page=1', label: '1', active: true },
        { url: '/pegawai?page=2', label: '2', active: false },
        { url: '/pegawai?page=2', label: 'Berikutnya &raquo;', active: false },
      ]}
    />

    <BkModal bind:open={modalOpen} title="Konfirmasi">
      Isi modal
      {#snippet footer()}Aksi{/snippet}
    </BkModal>
    <BkDrawer bind:open={drawerOpen} title="Detail">Isi drawer</BkDrawer>

    <BkDropdown>
      {#snippet trigger()}Menu{/snippet}
      <BkDropdownItem icon="eye">Lihat</BkDropdownItem>
    </BkDropdown>

    <BkTooltip text="Keterangan" position="bottom">Hover saya</BkTooltip>

    <BkAccordion bind:value={accordionVal} single>
      <BkAccordionItem name="a" title="Pertanyaan" icon="info">Jawaban</BkAccordionItem>
    </BkAccordion>

    <BkOtp bind:value={otpVal} />
    <BkChart
      type="line"
      data={{ labels: ['Jan', 'Feb'], datasets: [{ data: [10, 20] }] }}
      height={200}
    />

    {#snippet footer()}
      <span>Footer SSR</span>
    {/snippet}
  </BkAppShell>

  <BkToastHost position="tl" />
</div>
