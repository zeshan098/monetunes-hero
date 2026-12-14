export type ArtistQuery =
  | { kind: 'empty' }
  | { kind: 'name'; name: string }
  | { kind: 'spotify-artist'; id: string }
  | { kind: 'spotify-other'; resource: string };

const SPOTIFY_ID = /^[A-Za-z0-9]{22}$/;
const SPOTIFY_HOST = 'open.spotify.com';
const SPOTIFY_URI_PREFIX = 'spotify:';

function parseSpotifyUri(uri: string): ArtistQuery {
  const [, rawResource = '', id = ''] = uri.split(':');
  const resource = rawResource.toLowerCase();
  if (resource === 'artist' && SPOTIFY_ID.test(id)) return { kind: 'spotify-artist', id };
  return { kind: 'spotify-other', resource: resource || 'link' };
}

function parseSpotifyUrl(url: URL): ArtistQuery {
  const segments = url.pathname.split('/').filter(Boolean);
  const [first = '', second = '', third = ''] = segments;
  const [rawResource, id] = first.startsWith('intl-') ? [second, third] : [first, second];
  const resource = rawResource.toLowerCase();
  if (resource === 'artist' && SPOTIFY_ID.test(id)) return { kind: 'spotify-artist', id };
  return { kind: 'spotify-other', resource: resource || 'link' };
}

function toUrl(input: string): URL | null {
  const candidate = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  try {
    return new URL(candidate);
  } catch {
    return null;
  }
}

export function parseArtistQuery(raw: string): ArtistQuery {
  const input = raw.trim();
  if (!input) return { kind: 'empty' };
  if (input.toLowerCase().startsWith(SPOTIFY_URI_PREFIX)) return parseSpotifyUri(input);

  const url = toUrl(input);
  if (url && url.hostname.toLowerCase() === SPOTIFY_HOST) return parseSpotifyUrl(url);

  return { kind: 'name', name: input.replace(/\s+/g, ' ') };
}
