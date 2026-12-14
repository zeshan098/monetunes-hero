// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { SearchForm } from './SearchForm';

afterEach(cleanup);

function search(value: string) {
  const input = screen.getByLabelText('Artist name or Spotify link');
  fireEvent.change(input, { target: { value } });
  fireEvent.click(screen.getByRole('button', { name: 'Find my royalties' }));
  return input;
}

describe('SearchForm', () => {
  it('shows a hint, marks the field invalid and keeps focus on empty submit', () => {
    render(<SearchForm />);
    const input = search('   ');
    expect(screen.getByRole('status').textContent).toContain('Enter an artist name or paste a Spotify artist link.');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(input);
  });

  it('clears the hint as soon as the visitor types', () => {
    render(<SearchForm />);
    const input = search('');
    fireEvent.change(input, { target: { value: 'D' } });
    expect(screen.getByRole('status').textContent).toBe('');
    expect(input.getAttribute('aria-invalid')).toBeNull();
  });

  it('shows the searching state for a plain artist name', () => {
    render(<SearchForm />);
    search('  Dua   Lipa ');
    expect(screen.getByRole('status').textContent).toContain('Searching for Dua Lipa…');
    expect(screen.getByRole('status').textContent).toContain('Demo · nothing is sent');
  });

  it('recognises a Spotify artist link', () => {
    render(<SearchForm />);
    search('https://open.spotify.com/artist/06HL4z0CvFAxyc27GXpf02?si=abc');
    expect(screen.getByRole('status').textContent).toContain('Searching for Spotify artist 06HL4z0CvFAxyc27GXpf02…');
  });

  it('asks for an artist link when given a Spotify track link', () => {
    render(<SearchForm />);
    search('https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC');
    expect(screen.getByRole('status').textContent).toContain('That’s a Spotify track link.');
  });
});
