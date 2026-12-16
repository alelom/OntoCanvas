/**
 * Sharing a search by link (#266). `?search=<text>` fills the search box when the ontology the link opens has loaded, in
 * place of the search saved with that ontology's display settings; once an ontology is loaded, the address bar follows the
 * search box, so a link copied from it opens the same search.
 *
 * The link's search is read from the address the page was opened with, when this module loads (with the app), so that
 * the address bar can change (and follow the box) without losing it. It applies to the ontology the link opens: another
 * ontology opened later, or the user typing in the box, ends it. A link that names no ontology (`onto`, or `localFile` for
 * a file reopened from this browser) carries no search: it would apply to whatever the recipient opens first.
 *
 * The link's search is shown, not kept: while it applies, the display settings saved in the browser keep the search the
 * ontology had before (#267 review).
 */

export const SEARCH_PARAM = 'search';

/** The search a query string names, trimmed, or null when it names none. */
export function searchFromQueryString(queryString: string): string | null {
  const value = new URLSearchParams(queryString).get(SEARCH_PARAM)?.trim();
  return value ? value : null;
}

/** The path, query and hash of `href` with the search set to `query`, or without one when `query` is blank. */
export function withSearchParam(href: string, query: string): string {
  const url = new URL(href);
  const value = query.trim();
  if (value) url.searchParams.set(SEARCH_PARAM, value);
  else url.searchParams.delete(SEARCH_PARAM);
  return url.pathname + url.search + url.hash;
}

/** Whether a query string names the ontology it opens, so that a search next to it can be shared. */
function namesOntology(queryString: string): boolean {
  const params = new URLSearchParams(queryString);
  return params.has('onto') || params.has('localFile');
}

let linkSearch: string | null =
  typeof window !== 'undefined' && namesOntology(window.location.search) ? searchFromQueryString(window.location.search) : null;
let loadsStarted = 0;
/** The search saved with the ontology before the link's search was shown in its place. */
let searchUnderLink = '';

/** The search the link names, while it applies: for the ontology the link opens, until the user types in the box. */
export function searchFromLink(): string | null {
  return linkSearch;
}

/** An ontology starts loading. The first is the one the link opens; another one ends the link's search. */
export function noteOntologyLoadStarted(): void {
  loadsStarted++;
  if (loadsStarted > 1) linkSearch = null;
}

/** The search the ontology's display settings had, which the link's search is shown in place of. */
export function rememberSearchUnderLink(saved: string): void {
  searchUnderLink = saved;
}

/** The search to save in the browser with the ontology: the one it had before while the link's search is shown. */
export function searchToSave(searchBox: string): string {
  return linkSearch === null ? searchBox : searchUnderLink;
}

/** The user typed in the search box: what they type is the search now. */
export function dropLinkSearch(): void {
  linkSearch = null;
}

/**
 * Make the address bar say what the search box says, without a new history entry, and only when it differs. Only next to
 * the ontology it names: an address with none (a file opened from the computer) gets no search, so it cannot be shared.
 */
export function syncSearchParamInAddressBar(query: string): void {
  const current = window.location.pathname + window.location.search + window.location.hash;
  const next = withSearchParam(window.location.href, namesOntology(window.location.search) ? query : '');
  if (next !== current) window.history.replaceState(window.history.state, '', next);
}
