import { describe, expect, it } from 'vitest';
import { parseArtistQuery } from './parseArtistQuery';

const ARTIST_ID = '06HL4z0CvFAxyc27GXpf02';

describe('parseArtistQuery', () => {
  it.each(['', '   ', '\n\t'])('treats %j as empty', (input) => {
    expect(parseArtistQuery(input)).toEqual({ kind: 'empty' });
  });

  it('returns a trimmed name with collapsed whitespace', () => {
    expect(parseArtistQuery('  Dua   Lipa ')).toEqual({ kind: 'name', name: 'Dua Lipa' });
  });

  it.each([
    `https://open.spotify.com/artist/${ARTIST_ID}`,
    `https://open.spotify.com/artist/${ARTIST_ID}?si=abc123`,
    `open.spotify.com/artist/${ARTIST_ID}`,
    `https://open.spotify.com/intl-de/artist/${ARTIST_ID}`,
    `HTTPS://OPEN.SPOTIFY.COM/artist/${ARTIST_ID}/`,
    `spotify:artist:${ARTIST_ID}`,
  ])('detects the artist id in %s', (input) => {
    expect(parseArtistQuery(input)).toEqual({ kind: 'spotify-artist', id: ARTIST_ID });
  });

  it.each([
    ['https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC', 'track'],
    ['https://open.spotify.com/album/1DFixLWuPkv3KT3TnV35m3', 'album'],
    ['spotify:playlist:37i9dQZF1DXcBWIGoYBM5M', 'playlist'],
    ['https://open.spotify.com/artist/too-short', 'artist'],
    ['https://open.spotify.com/', 'link'],
  ])('flags %s as a non-artist Spotify link', (input, resource) => {
    expect(parseArtistQuery(input)).toEqual({ kind: 'spotify-other', resource });
  });

  it('keeps names that only look like URLs from other hosts', () => {
    expect(parseArtistQuery('https://soundcloud.com/artist')).toEqual({
      kind: 'name',
      name: 'https://soundcloud.com/artist',
    });
  });

  it('keeps names that contain dots', () => {
    expect(parseArtistQuery('will.i.am')).toEqual({ kind: 'name', name: 'will.i.am' });
  });
});
