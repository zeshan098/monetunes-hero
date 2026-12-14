import { BookDemoDialog } from '../BookDemoDialog';
import { buttonClasses } from '../ui/button';
import { HubDiagram } from './HubDiagram';
import { SearchForm } from './SearchForm';
import { SocietyStrip } from './SocietyStrip';

const HERO_TITLE_ID = 'hero-title';
const ENTRANCE = 'motion-safe:animate-fade-up';
const entranceDelay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section aria-labelledby={HERO_TITLE_ID} className="relative bg-canvas">
      <div className="flex min-h-[calc(100dvh-80px)] flex-col md:min-h-[calc(100dvh-96px)]">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6">
          <div className="flex flex-1 flex-col justify-center pb-10 pt-20 md:pt-32 lg:pt-36">
            <div className="grid gap-10 md:grid-cols-2 xl:gap-16">
              <div>
                <h1
                  id={HERO_TITLE_ID}
                  className="max-w-2xl text-balance text-5xl font-extrabold leading-[0.98] tracking-tight text-fg-primary md:text-6xl md:leading-none lg:text-7xl"
                >
                  Find royalties you’re <span className="text-accent-brand">owed</span>.
                </h1>
                <p
                  className={`mt-6 max-w-[48ch] text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg ${ENTRANCE}`}
                  style={entranceDelay(80)}
                >
                  Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep
                  100% ownership.
                </p>
                <div className={`mt-8 max-w-xl ${ENTRANCE}`} style={entranceDelay(160)}>
                  <SearchForm />
                </div>
                <div className={`mt-6 flex flex-wrap items-center gap-2 sm:gap-x-3 ${ENTRANCE}`} style={entranceDelay(240)}>
                  <span className="text-sm text-fg-secondary">Label, publisher or manager?</span>
                  <BookDemoDialog
                    trigger={
                      <button type="button" className={buttonClasses('outline', 'sm')}>
                        Book a demo
                      </button>
                    }
                  />
                </div>
              </div>
              <div className="hidden self-start md:block md:pt-2">
                <HubDiagram />
              </div>
            </div>
          </div>
          <SocietyStrip className={ENTRANCE} />
        </div>
      </div>
    </section>
  );
}
