import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import AnimatedPassword from './AnimatedPassword';
import PasswordRow from './PasswordRow';
import ActionBtn from './buttons/ActionBtn';
import { HOLD_MS } from './buttons/useHoldAction';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each([13000, 14000])('cleans up a pending animation at %i ms', (time) => {
  vi.useFakeTimers();
  const { unmount } = render(<AnimatedPassword length={1} />);
  act(() => vi.advanceTimersByTime(time));
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it('restarts after the completion delay', () => {
  vi.useFakeTimers();
  const { container } = render(<AnimatedPassword length={1} />);
  act(() => vi.advanceTimersByTime(14000));
  expect(container.querySelector('.blinking')).not.toBeNull();
  act(() => vi.advanceTimersByTime(4000));
  expect(container.querySelector('.blinking')).toBeNull();
  expect(container.textContent).toBe('*');
});

it('cancels copy feedback on unmount', async () => {
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  vi.useFakeTimers();
  const { unmount } = render(
    <PasswordRow index={0} password="example" onGenerate={vi.fn()} onCopy={async () => true}
      isAnimating={false} isDarkMode={false} />
  );
  await act(async () => { fireEvent.click(screen.getAllByRole('button')[0]); });
  vi.runAllTicks();
  expect(vi.getTimerCount()).toBeGreaterThan(0);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it('cancels a pending hold just before the threshold', () => {
  vi.useFakeTimers();
  const onLongPress = vi.fn();
  const { unmount } = render(
    <ActionBtn label="Generate" icon={<span />} showLabel={false} onLongPress={onLongPress} />
  );
  fireEvent.pointerDown(screen.getByRole('button'));
  vi.advanceTimersByTime(HOLD_MS - 1);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
  vi.advanceTimersByTime(1);
  expect(onLongPress).not.toHaveBeenCalled();
});
