import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UDivider } from '../src';

describe('UDivider', () => {
  it('暴露分隔语义', () => {
    const wrapper = mount(UDivider);
    expect(wrapper.attributes('role')).toBe('separator');
    expect(wrapper.attributes('aria-orientation')).toBe('horizontal');
  });

  it('渲染中间文本并启用左右线段', () => {
    const wrapper = mount(UDivider, { props: { text: '分组' } });
    expect(wrapper.text()).toContain('分组');
    expect(wrapper.classes()).toContain('has-text');
  });

  it('无文本时使用单条线段', () => {
    const wrapper = mount(UDivider);
    expect(wrapper.classes()).not.toContain('has-text');
  });

  it('支持线型、文本对齐与间距', () => {
    const dotted = mount(UDivider, {
      props: { variant: 'dotted', textAlign: 'start', size: 'lg' },
    });
    expect(dotted.classes()).toEqual(
      expect.arrayContaining(['is-dotted', 'u-divider--align-start', 'u-divider--lg']),
    );
    expect(dotted.classes()).not.toContain('is-dashed');
  });

  it('variant 优先于 dashed', () => {
    const wrapper = mount(UDivider, { props: { variant: 'solid', dashed: true } });
    expect(wrapper.classes()).not.toContain('is-dashed');
  });
});
