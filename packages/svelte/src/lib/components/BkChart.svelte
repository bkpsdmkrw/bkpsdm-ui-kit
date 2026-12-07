<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    type?: string;
    data: Record<string, unknown>;
    options?: Record<string, unknown> | null;
    height?: number | string;
    ariaLabel?: string;
    class?: string;
    style?: string;
  }

  let {
    type = 'line',
    data,
    options = null,
    height = 260,
    ariaLabel = 'Grafik',
    class: className = '',
    style = '',
    ...rest
  }: Props = $props();

  let canvas: HTMLCanvasElement | undefined = $state();
  let failed = $state(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let chart: any = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let ChartCtor: any = null;

  const boxHeight = $derived(typeof height === 'number' ? `${height}px` : height);
  const mergedStyle = $derived([`height: ${boxHeight}`, style].filter(Boolean).join('; '));

  function syncThemeDefaults() {
    if (!ChartCtor || typeof document === 'undefined') return;
    const cs = getComputedStyle(document.documentElement);
    ChartCtor.defaults.font.family = cs.getPropertyValue('--bk-font').trim() || 'Inter, sans-serif';
    ChartCtor.defaults.color = cs.getPropertyValue('--bk-muted').trim() || '#737373';
  }

  $effect(() => {
    if (typeof window === 'undefined' || !canvas) return;
    let cancelled = false;
    const currentType = type;
    const currentData = data;
    const currentOptions = options;

    async function mountChart() {
      if (!ChartCtor) {
        try {
          // @ts-ignore chart.js adalah peer dependency opsional
          const mod = await import('chart.js/auto');
          ChartCtor = mod.default || mod.Chart;
        } catch {
          if (!cancelled) failed = true;
          return;
        }
      }
      if (cancelled || !canvas) return;

      syncThemeDefaults();
      if (chart) {
        chart.destroy();
        chart = null;
      }
      const base = { responsive: true, maintainAspectRatio: false };
      chart = new ChartCtor(canvas, {
        type: currentType,
        data: currentData,
        options: Object.assign(base, currentOptions || {}),
      });
    }

    mountChart();

    const onTheme = () => {
      syncThemeDefaults();
      if (chart) chart.update();
    };
    document.addEventListener('bk:theme', onTheme);

    return () => {
      cancelled = true;
      document.removeEventListener('bk:theme', onTheme);
      if (chart) {
        chart.destroy();
        chart = null;
      }
    };
  });
</script>

<div class={['bk-chart-box', className]} style={mergedStyle} {...rest}>
  {#if failed}
    <div class="bk-chart-fallback" style="display: flex">
      Chart.js belum terpasang — jalankan: npm install chart.js
    </div>
  {:else}
    <canvas bind:this={canvas} aria-label={ariaLabel}></canvas>
  {/if}
</div>
