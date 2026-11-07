import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UDivider } from '../src';

describe('UDivider', () => {
  it('暴露分隔语义', () => {
    const wrapper = mount(UDivider);
    expect(wrapper.attributes('role')).toBe('separator');
    expect(wrapper.attributes('aria-orientation')).toBe('horizontal');
  });

  it('渲染中间文本', () => {
    const wrapper = mount(UDivider, { props: { text: '分组' } });
    expect(wrapper.text()).toContain('分组');
  });
});
