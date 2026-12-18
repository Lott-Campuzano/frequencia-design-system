/**
 * Tipos compartidos de estados, slots y props base para react-nostalgia.
 * Motor de animaciones integrado: Audaz (reemplazo propio de Framer Motion, licencia MIT).
 */

export type ComponentState =
  | "default"
  | "hover"
  | "active"
  | "focus-visible"
  | "disabled"
  | "loading"
  | "error"
  | "empty";

export interface StatefulProps {
  state?: ComponentState;
  loading?: boolean;
  error?: string | boolean;
  disabled?: boolean;
  empty?: boolean;
  emptyLabel?: string;
}

export function resolveComponentState(props: StatefulProps): ComponentState {
  if (props.state) return props.state;
  if (props.disabled) return "disabled";
  if (props.loading) return "loading";
  if (props.error) return "error";
  if (props.empty) return "empty";
  return "default";
}
