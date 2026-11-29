import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithRouter } from '@/test/renderWithRouter';
import { NumberBar } from './NumberBar';

describe('NumberBar', () => {
  it('renders 9 accessible navigation links pointing to /numbers?n=1..9 in navigate mode', () => {
    renderWithRouter(<NumberBar mode="navigate" />);

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(9);
    expect(links[0]).toHaveAttribute('href', '/numbers?n=1');
    expect(links[8]).toHaveAttribute('href', '/numbers?n=9');
    expect(links[0]).toHaveAccessibleName(/Explore Number 1/i);
  });

  it('renders a tablist with roving tabindex and calls onSelect on click in select mode', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    renderWithRouter(<NumberBar mode="select" selectedNumber={3} onSelect={onSelect} />);

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(9);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[2]).toHaveAttribute('tabIndex', '0');
    expect(tabs[0]).toHaveAttribute('tabIndex', '-1');

    await user.click(tabs[6]);
    expect(onSelect).toHaveBeenCalledWith(7);
  });

  it('supports ArrowRight, ArrowLeft (with wrap-around), Home, and End keyboard navigation', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    renderWithRouter(<NumberBar mode="select" selectedNumber={1} onSelect={onSelect} />);

    const tabs = screen.getAllByRole('tab');
    tabs[0].focus();

    await user.keyboard('{ArrowRight}');
    expect(onSelect).toHaveBeenLastCalledWith(2);

    await user.keyboard('{End}');
    expect(onSelect).toHaveBeenLastCalledWith(9);

    await user.keyboard('{Home}');
    expect(onSelect).toHaveBeenLastCalledWith(1);

    // Wrap around from 1 -> 9 on ArrowLeft
    tabs[0].focus();
    await user.keyboard('{ArrowLeft}');
    expect(onSelect).toHaveBeenLastCalledWith(9);
  });
});
