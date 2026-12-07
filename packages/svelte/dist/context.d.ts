export interface AccordionContext {
    isOpen: (name: string | number) => boolean;
    toggle: (name: string | number) => void;
}
export interface DropdownContext {
    close: () => void;
}
export declare function setAccordionContext(ctx: AccordionContext): void;
export declare function getAccordionContext(): AccordionContext | null;
export declare function setDropdownContext(ctx: DropdownContext): void;
export declare function getDropdownContext(): DropdownContext | null;
