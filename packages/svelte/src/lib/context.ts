import { getContext, setContext } from 'svelte';

export interface AccordionContext {
  isOpen: (name: string | number) => boolean;
  toggle: (name: string | number) => void;
}

export interface DropdownContext {
  close: () => void;
}

const ACCORDION_KEY = Symbol('bkAccordion');
const DROPDOWN_KEY = Symbol('bkDropdown');

export function setAccordionContext(ctx: AccordionContext): void {
  setContext(ACCORDION_KEY, ctx);
}

export function getAccordionContext(): AccordionContext | null {
  return getContext<AccordionContext | undefined>(ACCORDION_KEY) ?? null;
}

export function setDropdownContext(ctx: DropdownContext): void {
  setContext(DROPDOWN_KEY, ctx);
}

export function getDropdownContext(): DropdownContext | null {
  return getContext<DropdownContext | undefined>(DROPDOWN_KEY) ?? null;
}
