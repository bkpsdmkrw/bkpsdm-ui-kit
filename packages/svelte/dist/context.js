import { getContext, setContext } from 'svelte';
const ACCORDION_KEY = Symbol('bkAccordion');
const DROPDOWN_KEY = Symbol('bkDropdown');
export function setAccordionContext(ctx) {
    setContext(ACCORDION_KEY, ctx);
}
export function getAccordionContext() {
    return getContext(ACCORDION_KEY) ?? null;
}
export function setDropdownContext(ctx) {
    setContext(DROPDOWN_KEY, ctx);
}
export function getDropdownContext() {
    return getContext(DROPDOWN_KEY) ?? null;
}
