/** 分割线方向。 */
export type DividerOrientation = 'horizontal' | 'vertical';

/** 分割线属性。 */
export interface Props {
  /**
   * 方向。
   * @default 'horizontal'
   */
  orientation?: DividerOrientation;
  /** 中间文本。 */
  text?: string;
  /**
   * 是否虚线。
   * @default false
   */
  dashed?: boolean;
}

/** 分割线插槽。 */
export interface Slots {
  /** 自定义中间内容。 */
  default: () => unknown;
}
