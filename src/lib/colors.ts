export type ThemeColor = "default" | "primary" | "secondary" | "success" | "warning" | "danger"

export const pressedColors: Record<ThemeColor, string> = {
  default:
    "data-[pressed]:bg-elevated-25 data-[pressed]:text-primary data-[pressed]:hover:bg-elevated-30 data-[pressed]:active:bg-elevated-30 data-[pressed]:hover:active:bg-elevated-30",
  primary:
    "data-[pressed]:bg-sl-blue data-[pressed]:text-on-accent data-[pressed]:hover:bg-sl-blue-hover data-[pressed]:active:bg-sl-blue-press data-[pressed]:hover:active:bg-sl-blue-press",
  secondary:
    "data-[pressed]:bg-primary data-[pressed]:text-on-secondary data-[pressed]:hover:bg-primary/90 data-[pressed]:active:bg-primary/80 data-[pressed]:hover:active:bg-primary/80",
  success:
    "data-[pressed]:bg-success data-[pressed]:text-on-success data-[pressed]:hover:bg-success/90 data-[pressed]:active:bg-success/80 data-[pressed]:hover:active:bg-success/80",
  warning:
    "data-[pressed]:bg-warning data-[pressed]:text-on-warning data-[pressed]:hover:bg-warning/90 data-[pressed]:active:bg-warning/80 data-[pressed]:hover:active:bg-warning/80",
  danger:
    "data-[pressed]:bg-danger data-[pressed]:text-on-danger data-[pressed]:hover:bg-danger/90 data-[pressed]:active:bg-danger/80 data-[pressed]:hover:active:bg-danger/80",
}

export const checkedTrackColors: Record<ThemeColor, string> = {
  default: "group-data-[checked]:bg-elevated-50",
  primary: "group-data-[checked]:bg-sl-blue",
  secondary: "group-data-[checked]:bg-primary",
  success: "group-data-[checked]:bg-success",
  warning: "group-data-[checked]:bg-warning",
  danger: "group-data-[checked]:bg-danger",
}

export const checkedThumbColors: Record<ThemeColor, string> = {
  default: "",
  primary: "",
  secondary: "data-[checked]:bg-on-secondary",
  success: "data-[checked]:bg-on-success",
  warning: "data-[checked]:bg-on-warning",
  danger: "data-[checked]:bg-on-danger",
}

export const checkedControlColors: Record<ThemeColor, string> = {
  default:
    "data-[checked]:bg-elevated-50 data-[checked]:text-primary group-hover:data-[checked]:bg-elevated-40",
  primary:
    "data-[checked]:bg-sl-blue data-[checked]:text-on-accent group-hover:data-[checked]:bg-sl-blue-hover",
  secondary:
    "data-[checked]:bg-primary data-[checked]:text-on-secondary group-hover:data-[checked]:bg-primary/90",
  success:
    "data-[checked]:bg-success data-[checked]:text-on-success group-hover:data-[checked]:bg-success/90",
  warning:
    "data-[checked]:bg-warning data-[checked]:text-on-warning group-hover:data-[checked]:bg-warning/90",
  danger:
    "data-[checked]:bg-danger data-[checked]:text-on-danger group-hover:data-[checked]:bg-danger/90",
}

export const fillColors: Record<ThemeColor, string> = {
  default: "bg-elevated-50",
  primary: "bg-sl-blue",
  secondary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
}

export const ringColors: Record<ThemeColor, string> = {
  default: "ring-elevated-50",
  primary: "ring-sl-blue",
  secondary: "ring-primary",
  success: "ring-success",
  warning: "ring-warning",
  danger: "ring-danger",
}

export const buttonColors: Record<Exclude<ThemeColor, "default" | "primary">, string> = {
  secondary:
    "data-[color=secondary]:bg-primary data-[color=secondary]:text-on-secondary data-[color=secondary]:hover:bg-primary/90 data-[color=secondary]:active:bg-primary/80 data-[color=secondary]:hover:active:bg-primary/80",
  success:
    "data-[color=success]:bg-success data-[color=success]:text-on-success data-[color=success]:hover:bg-success/90 data-[color=success]:active:bg-success/80 data-[color=success]:hover:active:bg-success/80",
  warning:
    "data-[color=warning]:bg-warning data-[color=warning]:text-on-warning data-[color=warning]:hover:bg-warning/90 data-[color=warning]:active:bg-warning/80 data-[color=warning]:hover:active:bg-warning/80",
  danger:
    "data-[color=danger]:bg-danger data-[color=danger]:text-on-danger data-[color=danger]:hover:bg-danger/90 data-[color=danger]:active:bg-danger/80 data-[color=danger]:hover:active:bg-danger/80",
}
