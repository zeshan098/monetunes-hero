// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { STRIP_SOCIETIES } from '@/config/societies';
import { SocietyStrip } from './SocietyStrip';

afterEach(cleanup);

function scrollingTrack() {
  const list = screen.getByRole('list', { name: 'Collection societies we reconcile with' });
  const track = list.parentElement;
  if (!track) throw new Error('Logo list has no scrolling track');
  return track;
}

describe('SocietyStrip', () => {
  it('pauses and resumes the scrolling logos from the button', () => {
    render(<SocietyStrip />);
    expect(scrollingTrack().style.animationPlayState).toBe('');

    fireEvent.click(screen.getByRole('button', { name: 'Pause logo carousel' }));
    expect(scrollingTrack().style.animationPlayState).toBe('paused');

    fireEvent.click(screen.getByRole('button', { name: 'Play logo carousel' }));
    expect(scrollingTrack().style.animationPlayState).toBe('');
  });

  it('exposes each society logo once, with alt text', () => {
    render(<SocietyStrip />);
    const logos = screen.getAllByRole('img');
    expect(logos).toHaveLength(STRIP_SOCIETIES.length);
    expect(logos.map((logo) => logo.getAttribute('alt'))).toEqual(
      STRIP_SOCIETIES.map((society) => `${society.name} logo`),
    );
  });
});
