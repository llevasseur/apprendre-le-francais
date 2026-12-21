import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';
import { type Section, sections } from '../lib/sections.ts';

/** Must match the breakpoint in styles.css where the tabs move into the top bar. */
const WIDE_QUERY = '(min-width: 600px)';

function isCurrent(section: Section, pathname: string): boolean {
  return pathname === section.path || pathname.startsWith(`${section.path}/`);
}

/**
 * The section tabs. From 600px every section has a tab in the top bar. Under 600px the
 * bottom bar keeps the pinned sections and a "Plus" tab, which opens a sheet listing every
 * section, so the bar holds any number of them.
 */
export function SectionNav() {
  const sheetRef = useRef<HTMLDialogElement>(null);
  const pathname = useLocation({ select: (location) => location.pathname });
  const unpinnedCurrent = sections.find((section) => !section.pinned && isCurrent(section, pathname));

  // A page change, from the sheet or from the browser's back button, closes the sheet.
  useEffect(() => {
    if (pathname) sheetRef.current?.close();
  }, [pathname]);

  // From 600px the sheet is hidden, and a hidden modal would still hold the page inert.
  useEffect(() => {
    const wide = window.matchMedia(WIDE_QUERY);
    const onChange = () => {
      if (wide.matches) sheetRef.current?.close();
    };
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  const openSheet = () => sheetRef.current?.showModal();
  const closeSheet = () => sheetRef.current?.close();

  // A click that lands on the dialog itself, not on its panel, is a click on the backdrop.
  // Escape closes a modal dialog natively, so the keyboard needs no handler of its own.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const onClick = (event: MouseEvent) => {
      if (event.target === sheet) sheet.close();
    };
    sheet.addEventListener('click', onClick);
    return () => sheet.removeEventListener('click', onClick);
  }, []);

  return (
    <nav className='tabs' aria-label='Sections'>
      <ul>
        {sections.map((section) => (
          <li key={section.id} className='tab-item' data-pinned={section.pinned ? '' : undefined}>
            <Link to={section.path} className='tab' lang='fr'>
              {section.tab}
            </Link>
          </li>
        ))}
        <li className='tab-item tab-item-more'>
          <button
            type='button'
            className='tab tab-more'
            lang='fr'
            aria-haspopup='dialog'
            aria-controls='section-sheet'
            data-current={unpinnedCurrent ? '' : undefined}
            onClick={openSheet}>
            <svg
              className='tab-more-icon'
              viewBox='0 0 24 24'
              width='18'
              height='18'
              aria-hidden='true'
              focusable='false'>
              <circle cx='5' cy='12' r='2' fill='currentColor' />
              <circle cx='12' cy='12' r='2' fill='currentColor' />
              <circle cx='19' cy='12' r='2' fill='currentColor' />
            </svg>
            {unpinnedCurrent ? unpinnedCurrent.tab : 'Plus'}
          </button>
        </li>
      </ul>
      <dialog ref={sheetRef} id='section-sheet' className='section-sheet' aria-labelledby='section-sheet-title'>
        <div className='section-sheet-panel'>
          <div className='section-sheet-head'>
            <h2 id='section-sheet-title' lang='fr'>
              Toutes les sections
            </h2>
            <button type='button' className='section-sheet-close' onClick={closeSheet}>
              <span lang='fr'>Fermer</span>
            </button>
          </div>
          <ul className='section-sheet-list'>
            {sections.map((section) => (
              <li key={section.id}>
                <Link to={section.path} className='section-sheet-link' onClick={closeSheet}>
                  <span className='section-sheet-fr' lang='fr'>
                    {section.fr}
                  </span>
                  <span className='section-sheet-en'>{section.en}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </nav>
  );
}
