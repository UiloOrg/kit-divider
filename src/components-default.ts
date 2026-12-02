import type { Props as UDividerProps, Slots as UDividerSlots } from './UDivider.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UDivider?: UiloComponentDefault<UDividerProps, object, UDividerSlots>;
  }
}
