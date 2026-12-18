// Type declarations — di-generate otomatis dari assets/js/ui-kit.js (jangan edit manual)

export type IconName =
  | "menu"
  | "home"
  | "grid"
  | "chart"
  | "activity"
  | "users"
  | "user"
  | "user-plus"
  | "id-card"
  | "arrow-swap"
  | "log-out"
  | "graduation"
  | "book"
  | "award"
  | "monitor"
  | "file"
  | "file-text"
  | "file-bar"
  | "calendar"
  | "clock"
  | "check"
  | "check-circle"
  | "x"
  | "x-circle"
  | "alert"
  | "info"
  | "search"
  | "bell"
  | "sun"
  | "moon"
  | "settings"
  | "help"
  | "chevron-down"
  | "chevron-up"
  | "chevron-right"
  | "chevron-left"
  | "arrow-left"
  | "arrow-right"
  | "arrow-up-right"
  | "trend-up"
  | "trend-down"
  | "download"
  | "upload"
  | "filter"
  | "plus"
  | "trash"
  | "edit"
  | "eye"
  | "eye-off"
  | "mail"
  | "copy"
  | "more"
  | "star"
  | "target"
  | "layers"
  | "shield"
  | "refresh"
  | "briefcase"
  | "building"
  | "wallet"
  | "map-pin"
  | "lock"
  | "message"
  | "database"
  | "pie"
  | "send"
  | "print"
  | "external"
  | "save"
  | "folder";

export declare const icons: Record<IconName, string> & Record<string, string>;

export declare function icon(name: IconName | (string & {}), className?: string): string;

export declare function replaceIcons(root?: ParentNode | null): void;

declare const _default: {
  icons: typeof icons;
  icon: typeof icon;
  replaceIcons: typeof replaceIcons;
};

export default _default;
