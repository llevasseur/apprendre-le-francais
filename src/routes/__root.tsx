import {
  createRootRoute,
  type ErrorComponentProps,
  HeadContent,
  Link,
  Scripts,
  useNavigate,
  useRouter,
} from '@tanstack/react-router';
import { type ReactNode, useEffect } from 'react';
import { isLearnerId } from '../lib/marks.ts';
import { startProgress } from '../lib/progress.ts';
import { sections } from '../lib/sections.ts';
import appCss from '../styles.css?url';

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,400..900&family=Gentium+Book+Plus:ital,wght@0,400;0,700;1,400&display=swap';

/** `?learner=<id>` is the carry link (ADR 0004). Anything but a valid id is dropped. */
type RootSearch = { learner?: string };

export const Route = createRootRoute({
  validateSearch: (search: Record<string, unknown>): RootSearch =>
    isLearnerId(search.learner) ? { learner: search.learner } : {},
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { name: 'theme-color', content: '#003da5' },
      { name: 'description', content: 'Quebec French for friends: pronouns, verbs and the words to point with.' },
      { title: 'Apprendre le français' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: FONTS_URL },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
  errorComponent: RouteError,
});

// The chrome lives in the shell so the not-found and error views keep the top bar and tabs.
function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang='en'>
      <head>
        <HeadContent />
      </head>
      <body>
        <header className='topbar'>
          <div className='topbar-inner'>
            <Link to='/' className='wordmark' lang='fr'>
              <span className='wordmark-lys' aria-hidden='true'>
                ⚜
              </span>
              apprendre le français
            </Link>
            <nav className='tabs' aria-label='Sections'>
              <ul>
                {sections.map((section) => (
                  <li key={section.id}>
                    <Link to={section.path} className='tab' lang='fr'>
                      {section.tab}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main className='page'>{children}</main>
        <ProgressSync />
        <Scripts />
      </body>
    </html>
  );
}

/** Loads saved marks after hydration, and adopts a carry link's id then strips it from the URL. */
function ProgressSync() {
  const { learner } = Route.useSearch();
  const navigate = useNavigate();
  useEffect(() => {
    startProgress(learner);
    if (learner) {
      void navigate({ to: '.', search: (prev) => ({ ...prev, learner: undefined }), replace: true });
    }
  }, [learner, navigate]);
  return null;
}

function NotFound() {
  return (
    <section className='notice'>
      <h1 lang='fr'>introuvable</h1>
      <p>There is no page at this address.</p>
      <p>
        <Link to='/'>Back to the start</Link>
      </p>
    </section>
  );
}

function RouteError({ error }: ErrorComponentProps) {
  const router = useRouter();
  const message = error instanceof Error ? error.message : '';
  return (
    <section className='notice' role='alert'>
      <h1 lang='fr'>oups</h1>
      <p>Something went wrong loading this page.</p>
      {message ? <p className='notice-detail'>{message}</p> : null}
      <p className='notice-actions'>
        <button type='button' className='button' onClick={() => router.invalidate()}>
          Try again
        </button>
        <Link to='/'>Back to the start</Link>
      </p>
    </section>
  );
}
