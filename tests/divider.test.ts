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
});
