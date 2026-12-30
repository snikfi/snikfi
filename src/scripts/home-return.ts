// Remembers where you were on the landing page, so coming back from a project
// puts you in the same place with the same filter and the same projects showing.

const SCROLL_KEY = 'home:scrollY';
const RESTORE_KEY = 'home:restoreScrollOnReturn';
export const EXPANDED_KEY = 'home:projectsExpanded';
export const FILTER_KEY = 'home:filter';

type NavigationEvent = Event & { from: URL; to: URL; navigationType: 'push' | 'replace' | 'traverse' };

const clean = (path: string) => path.replace(/\/+$/, '') || '/';
const isHome = (path: string) => clean(path) === '/';
// The pages in the top menu. Everything else is a project.
const isProject = (path: string) => !['/', '/about', '/contact', '/cv'].includes(clean(path));

const saveScroll = () => window.sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));

export function applyFilter(filter: string) {
  document.querySelectorAll<HTMLElement>('.filter-btn').forEach((btn) => {
    btn.classList.toggle('filter-btn--active', (btn.dataset.filter ?? 'all') === filter);
  });
  document.querySelectorAll<HTMLElement>('.grid-item[data-categories]').forEach((item) => {
    if (item.classList.contains('grid-item--hidden') && !item.classList.contains('is-shown')) return;
    const cats = item.dataset.categories?.split(',') ?? [];
    item.classList.toggle('is-filtered-out', filter !== 'all' && !cats.includes(filter));
  });
}

function returnToPlace() {
  const root = document.documentElement;
  root.dataset.returning = ''; // turns off the fade-ins whilst the page is put back
  if (window.sessionStorage.getItem(EXPANDED_KEY) === 'true') {
    document.querySelectorAll('.grid-item--hidden').forEach((item) => item.classList.add('is-shown'));
  }
  applyFilter(window.sessionStorage.getItem(FILTER_KEY) ?? 'all');

  const top = Number(window.sessionStorage.getItem(SCROLL_KEY)) || 0;
  window.scrollTo({ top, behavior: 'instant' });
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible');
  });
  requestAnimationFrame(() => requestAnimationFrame(() => delete root.dataset.returning));
}

export function setUpHomeReturn() {
  let traversing = false;
  let changedPage = false;

  document.addEventListener('astro:before-preparation', (event) => {
    const { from, to, navigationType } = event as NavigationEvent;
    changedPage = true;
    traversing = navigationType === 'traverse';
    if (isHome(from.pathname)) saveScroll();
    if (isHome(to.pathname)) {
      const restore = !isHome(from.pathname) && (traversing || isProject(from.pathname));
      window.sessionStorage.setItem(RESTORE_KEY, String(restore));
    }
  });

  // This runs before the new page is drawn, so nothing jumps or slides
  document.addEventListener('astro:after-swap', () => {
    if (isHome(window.location.pathname)) {
      if (window.sessionStorage.getItem(RESTORE_KEY) === 'true') returnToPlace();
      else window.sessionStorage.removeItem(FILTER_KEY);
    } else if (traversing) {
      window.scrollTo({ top: history.state?.scrollY ?? 0, behavior: 'instant' });
    }
  });

  // The stand-alone project pages load in full, without the smooth page change
  window.addEventListener('pagehide', () => {
    if (isHome(window.location.pathname)) saveScroll();
  });

  document.addEventListener('astro:page-load', () => {
    if (changedPage || !isHome(window.location.pathname)) return;
    const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const referrer = document.referrer ? new URL(document.referrer) : null;
    const fromProject = referrer?.origin === window.location.origin && isProject(referrer.pathname);
    if (entry?.type === 'back_forward' || (entry?.type === 'navigate' && fromProject)) returnToPlace();
    else if (entry?.type !== 'reload') window.sessionStorage.removeItem(FILTER_KEY);
  });
}
