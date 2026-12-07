export { icons, icon, replaceIcons, type IconName } from '@bkpsdm/ui-kit';

export { default as BkIcon } from './components/BkIcon.svelte';
export { default as BkButton } from './components/BkButton.svelte';
export { default as BkBadge } from './components/BkBadge.svelte';
export { default as BkAlert } from './components/BkAlert.svelte';
export { default as BkCard } from './components/BkCard.svelte';
export { default as BkField } from './components/BkField.svelte';
export { default as BkInput } from './components/BkInput.svelte';
export { default as BkTextarea } from './components/BkTextarea.svelte';
export { default as BkSelect } from './components/BkSelect.svelte';
export { default as BkSelectSearch } from './components/BkSelectSearch.svelte';
export { default as BkCheckbox } from './components/BkCheckbox.svelte';
export { default as BkRadio } from './components/BkRadio.svelte';
export { default as BkSwitch } from './components/BkSwitch.svelte';
export { default as BkOtp } from './components/BkOtp.svelte';
export { default as BkAvatar } from './components/BkAvatar.svelte';
export { default as BkChip } from './components/BkChip.svelte';
export { default as BkProgress } from './components/BkProgress.svelte';
export { default as BkSpinner } from './components/BkSpinner.svelte';
export { default as BkSkeleton } from './components/BkSkeleton.svelte';
export { default as BkEmpty } from './components/BkEmpty.svelte';
export { default as BkList } from './components/BkList.svelte';
export { default as BkListItem } from './components/BkListItem.svelte';
export { default as BkTimeline } from './components/BkTimeline.svelte';
export { default as BkTimelineItem } from './components/BkTimelineItem.svelte';
export { default as BkStatCard } from './components/BkStatCard.svelte';
export { default as BkSteps } from './components/BkSteps.svelte';
export { default as BkBreadcrumb } from './components/BkBreadcrumb.svelte';
export { default as BkTabs } from './components/BkTabs.svelte';
export { default as BkPagination } from './components/BkPagination.svelte';
export { default as BkModal } from './components/BkModal.svelte';
export { default as BkDrawer } from './components/BkDrawer.svelte';
export { default as BkDropdown } from './components/BkDropdown.svelte';
export { default as BkDropdownItem } from './components/BkDropdownItem.svelte';
export { default as BkTooltip } from './components/BkTooltip.svelte';
export { default as BkAccordion } from './components/BkAccordion.svelte';
export { default as BkAccordionItem } from './components/BkAccordionItem.svelte';
export { default as BkChart } from './components/BkChart.svelte';

export { default as BkLink } from './components/BkLink.svelte';
export { default as BkToastHost } from './components/BkToastHost.svelte';
export { default as BkThemeToggle } from './components/BkThemeToggle.svelte';
export { default as BkAppShell } from './components/BkAppShell.svelte';

export { toast, toastState } from './toast.svelte.js';
export { themeState, initTheme, setTheme, toggleTheme, resolveThemePref } from './theme.svelte.js';
export type { ThemePersistOptions } from './theme.svelte.js';
export {
  configureInertia,
  getInertiaRouter,
  shouldInterceptClick,
  visitWithInertia,
  extractFlash,
  setupBkInertia,
  inertiaProgressConfig,
  type SetupBkInertiaOptions,
} from './inertia.js';

export type {
  InertiaMethod,
  InertiaVisitOptions,
  InertiaRouterLike,
  BkThemePref,
  BkResolvedTheme,
  BkToastKind,
  BkToastOptions,
  BkToastEntry,
  BkFlashMessage,
  BkFlashBag,
  BkSelectOption,
  BkBreadcrumbItem,
  BkTabItem,
  BkPaginatorLink,
} from './types.js';
