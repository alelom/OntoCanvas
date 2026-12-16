// @vitest-environment jsdom
/**
 * Sharing a search by link (#266): `?search=` fills the search box when the ontology the link opens has loaded, and the
 * address bar follows the search box from then on.
 */
import { describe, it, expect, vi } from 'vitest';
import { searchFromQueryString, withSearchParam } from './searchParam';

/** The module as a page opened at `address` loads it: it reads the link's search from the address it starts with. */
async function openedAt(address: string) {
  window.history.replaceState(null, '', address);
  vi.resetModules();
  return import('./searchParam');
}

describe('searchFromQueryString', () => {
  it('is the search the link names, trimmed', () => {
    expect(searchFromQueryString('?onto=https://example.org/a.ttl&search=Beta')).toBe('Beta');
    expect(searchFromQueryString('?search=%20room%2001%20')).toBe('room 01');
    expect(searchFromQueryString('?search=has+wall')).toBe('has wall');
    expect(searchFromQueryString('?search=Bâtiment')).toBe('Bâtiment');
  });

  it('is null without one, or with an empty one', () => {
    expect(searchFromQueryString('?onto=https://example.org/a.ttl')).toBeNull();
    expect(searchFromQueryString('?search=')).toBeNull();
    expect(searchFromQueryString('?search=%20%20')).toBeNull();
    expect(searchFromQueryString('')).toBeNull();
  });
});

describe('withSearchParam', () => {
  it('sets the search, keeping the other parameters and the hash', () => {
    expect(withSearchParam('https://host/OntoCanvas/?onto=https%3A%2F%2Fexample.org%2Fa.ttl#x', 'Beta')).toBe(
      '/OntoCanvas/?onto=https%3A%2F%2Fexample.org%2Fa.ttl&search=Beta#x'
    );
  });

  it('replaces a search already there, and encodes spaces', () => {
    expect(withSearchParam('https://host/?search=Alpha&embed=1', 'room 01')).toBe('/?search=room+01&embed=1');
  });

  it('removes the search when the box is empty or blank', () => {
    expect(withSearchParam('https://host/?onto=a&search=Beta', '')).toBe('/?onto=a');
    expect(withSearchParam('https://host/?search=Beta', '  ')).toBe('/');
  });
});

describe('the search of the link', () => {
  const link = '/?onto=https://example.org/a.ttl&search=Beta';

  it('applies to the ontology the link opens', async () => {
    const m = await openedAt(link);
    m.noteOntologyLoadStarted();
    expect(m.searchFromLink()).toBe('Beta');
  });

  it('no longer applies once another ontology is opened', async () => {
    const m = await openedAt(link);
    m.noteOntologyLoadStarted();
    m.noteOntologyLoadStarted();
    expect(m.searchFromLink()).toBeNull();
  });

  it('no longer applies once the user types in the search box', async () => {
    const m = await openedAt(link);
    m.noteOntologyLoadStarted();
    m.dropLinkSearch();
    expect(m.searchFromLink()).toBeNull();
  });

  it('is the one the page was opened with, whatever the address bar says later', async () => {
    const m = await openedAt('/?onto=a&search=Gamma');
    window.history.replaceState(null, '', '/');
    expect(m.searchFromLink()).toBe('Gamma');
  });

  it('is none for a page opened without one', async () => {
    const m = await openedAt('/?onto=a');
    expect(m.searchFromLink()).toBeNull();
  });

  // #267 review: without the ontology, the search would apply to whatever the recipient opens first.
  it('is none for a link that names no ontology', async () => {
    const m = await openedAt('/?search=Beta');
    expect(m.searchFromLink()).toBeNull();
  });

  it('applies to a file reopened from this browser (localFile), as to an ontology opened by address', async () => {
    const m = await openedAt('/?localFile=token-1&search=Beta');
    expect(m.searchFromLink()).toBe('Beta');
  });
});

// #267 review: the link's search is shown, not saved over the recipient's own search for that ontology.
describe('searchToSave', () => {
  it('is the search saved before the link while the link applies', async () => {
    const m = await openedAt('/?onto=a&search=Beta');
    m.noteOntologyLoadStarted();
    m.rememberSearchUnderLink('Wall');
    expect(m.searchToSave('Beta')).toBe('Wall');
  });

  it('is nothing when the ontology had no saved search', async () => {
    const m = await openedAt('/?onto=a&search=Beta');
    m.noteOntologyLoadStarted();
    expect(m.searchToSave('Beta')).toBe('');
  });

  it('is the search box once the user types, or without a link', async () => {
    const linked = await openedAt('/?onto=a&search=Beta');
    linked.rememberSearchUnderLink('Wall');
    linked.dropLinkSearch();
    expect(linked.searchToSave('Room')).toBe('Room');
    const plain = await openedAt('/?onto=a');
    expect(plain.searchToSave('Room')).toBe('Room');
  });
});

describe('syncSearchParamInAddressBar', () => {
  it('writes the search box into the address bar, and takes it out when the box is emptied', async () => {
    const m = await openedAt('/?onto=a');
    m.syncSearchParamInAddressBar('Beta');
    expect(window.location.search).toBe('?onto=a&search=Beta');
    m.syncSearchParamInAddressBar('');
    expect(window.location.search).toBe('?onto=a');
  });

  it('writes no search into an address that names no ontology (a file opened from the computer), and takes one out', async () => {
    const m = await openedAt('/');
    m.syncSearchParamInAddressBar('Beta');
    expect(window.location.search).toBe('');
    window.history.replaceState(null, '', '/?search=Old');
    m.syncSearchParamInAddressBar('Beta');
    expect(window.location.search).toBe('');
  });

  it('writes the search next to a file reopened from this browser (localFile)', async () => {
    const m = await openedAt('/?localFile=token-1');
    m.syncSearchParamInAddressBar('Beta');
    expect(window.location.search).toBe('?localFile=token-1&search=Beta');
  });

  it('leaves the address bar alone when it already says so: no history entry is rewritten for nothing', async () => {
    const m = await openedAt('/?onto=a&search=Beta');
    const replace = vi.spyOn(window.history, 'replaceState');
    m.syncSearchParamInAddressBar('Beta');
    m.syncSearchParamInAddressBar(' Beta ');
    expect(replace).not.toHaveBeenCalled();
    replace.mockRestore();
  });

  it("keeps the link's search when the address bar changes before the page has read it", async () => {
    const m = await openedAt('/?onto=a&search=Beta');
    m.syncSearchParamInAddressBar('');
    expect(m.searchFromLink()).toBe('Beta');
  });
});
