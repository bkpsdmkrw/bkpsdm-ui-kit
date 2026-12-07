<script lang="ts">
  import {
    BkAlert,
    BkBadge,
    BkButton,
    BkCard,
    BkChart,
    BkStatCard,
  } from '@bkpsdm/ui-kit-svelte';
  import AdminLayout from '../layouts/AdminLayout.svelte';

  interface StatItem {
    label: string;
    value: string | number;
    delta?: string;
    deltaUp?: boolean;
    icon?: string;
    color?: string;
    foot?: string;
  }

  interface Props {
    stats?: StatItem[];
    chartLabels?: string[];
    chartValues?: number[];
  }

  let {
    stats = [
      {
        label: 'Pegawai Aktif',
        value: '2.847',
        delta: '+3,2%',
        deltaUp: true,
        icon: 'users',
        color: 'primary',
        foot: '142 perangkat daerah',
      },
      {
        label: 'Usulan Mutasi',
        value: '34',
        delta: '+8',
        deltaUp: true,
        icon: 'arrow-swap',
        color: 'info',
        foot: '12 menunggu verifikasi',
      },
      {
        label: 'Peserta Diklat',
        value: '1.268',
        delta: '+12,5%',
        deltaUp: true,
        icon: 'graduation',
        color: 'success',
        foot: '24 program berjalan',
      },
      {
        label: 'BUP Tahun Ini',
        value: '48',
        delta: '-4%',
        deltaUp: false,
        icon: 'calendar',
        color: 'warning',
        foot: 'Verifikasi berkas berkala',
      },
    ],
    chartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
    chartValues = [42, 58, 51, 69, 76, 88],
  }: Props = $props();

  const chartData = $derived({
    labels: chartLabels,
    datasets: [
      {
        label: 'Layanan Selesai',
        data: chartValues,
        borderColor: '#2E594D',
        backgroundColor: 'rgba(46, 89, 77, 0.14)',
        fill: true,
        tension: 0.4,
      },
    ],
  });
</script>

<svelte:head>
  <title>Dashboard</title>
</svelte:head>

<AdminLayout title="Dashboard Kepegawaian">
  <div class="bk-content-header">
    <div>
      <h1>Dashboard Kepegawaian</h1>
      <p class="bk-sub">Ringkasan layanan kepegawaian berbasis Laravel Rust &amp; Inertia (Svelte 5).</p>
    </div>
    <div class="bk-flex bk-gap-2">
      <BkButton type="outline" icon="download" href="/laporan/export" inertia={false}>
        Ekspor
      </BkButton>
      <BkButton type="primary" icon="plus" href="/pegawai/create">
        Tambah Pegawai
      </BkButton>
    </div>
  </div>

  <BkAlert type="info" title="Sinkronisasi SIASN" class="bk-mb-6" dismissible>
    Status layanan sinkronisasi otomatis berjalan normal.
  </BkAlert>

  <div class="bk-grid bk-mb-6">
    {#each stats as item}
      <div class="bk-span-3">
        <BkStatCard
          label={item.label}
          value={item.value}
          delta={item.delta}
          deltaUp={item.deltaUp ?? true}
          icon={item.icon}
          color={item.color ?? 'primary'}
          foot={item.foot}
        />
      </div>
    {/each}
  </div>

  <BkCard title="Tren Penyelesaian Layanan" subtitle="6 bulan terakhir">
    {#snippet actions()}
      <BkBadge type="success" dot>Realtime</BkBadge>
    {/snippet}
    <BkChart type="line" data={chartData} height={280} />
  </BkCard>
</AdminLayout>
