import { LoaderCircle, Search } from 'lucide-react';
import { useId, useRef, useState, type FormEvent } from 'react';
import { parseArtistQuery } from '@/lib/parseArtistQuery';
import { buttonClasses } from '../ui/button';

type SearchStatus =
  | { kind: 'idle' }
  | { kind: 'invalid'; message: string }
  | { kind: 'searching'; target: string };

const EMPTY_HINT = 'Enter an artist name or paste a Spotify artist link.';

function statusFor(rawInput: string): SearchStatus {
  const query = parseArtistQuery(rawInput);
  switch (query.kind) {
    case 'empty':
      return { kind: 'invalid', message: EMPTY_HINT };
    case 'spotify-other':
      return {
        kind: 'invalid',
        message: `That’s a Spotify ${query.resource} link. Paste an artist link (open.spotify.com/artist/…) or type a name.`,
      };
    case 'spotify-artist':
      return { kind: 'searching', target: `Spotify artist ${query.id}` };
    case 'name':
      return { kind: 'searching', target: query.name };
  }
}

export function SearchForm() {
  const [status, setStatus] = useState<SearchStatus>({ kind: 'idle' });
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const statusId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = statusFor(inputRef.current?.value ?? '');
    setStatus(next);
    if (next.kind === 'invalid') inputRef.current?.focus();
  }

  const invalid = status.kind === 'invalid';

  return (
    <form role="search" aria-label="Find your royalties" noValidate onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
        <div className="relative flex-1">
          <label htmlFor={inputId} className="sr-only">
            Artist name or Spotify link
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-secondary"
          />
          <input
            ref={inputRef}
            id={inputId}
            name="artist"
            type="text"
            autoComplete="off"
            autoCapitalize="words"
            spellCheck={false}
            enterKeyHint="search"
            placeholder="Artist name or Spotify link"
            aria-invalid={invalid || undefined}
            aria-describedby={statusId}
            onChange={() => invalid && setStatus({ kind: 'idle' })}
            className={`h-12 w-full rounded border bg-surface-1 pl-11 pr-4 text-base text-fg-primary transition-colors duration-150 placeholder:text-fg-secondary focus:border-fg-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg-primary/70 ${
              invalid ? 'border-accent-brand-text' : 'border-fg-primary/[0.14]'
            }`}
          />
        </div>
        <button type="submit" className={buttonClasses('primary', 'lg')}>
          Find my royalties
        </button>
      </div>
      <p id={statusId} role="status" className="text-sm">
        {status.kind === 'invalid' && <span className="mt-3 block text-accent-brand-text">{status.message}</span>}
        {status.kind === 'searching' && <SearchingMessage target={status.target} />}
      </p>
    </form>
  );
}

function SearchingMessage({ target }: { target: string }) {
  return (
    <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-fg-secondary">
      <LoaderCircle aria-hidden="true" className="size-4 shrink-0 text-accent-brand-text motion-safe:animate-spin" />
      <span>
        Searching for <span className="font-semibold text-fg-primary">{target}</span>…
      </span>
      <span className="rounded border border-fg-primary/[0.14] px-1.5 py-px text-[11px] font-medium uppercase tracking-wider text-fg-muted">
        Demo · nothing is sent
      </span>
    </span>
  );
}
