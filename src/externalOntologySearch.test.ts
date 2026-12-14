import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Store, DataFactory } from 'n3';
import { searchExternalClasses, fetchExternalOntologyClasses, clearExternalClassesCache, preloadExternalOntologyClasses, fetchExternalOntologyTtl, CorsOrNetworkError, FetchTimeoutError, getReferencedExternalClassesFromStore, getStubExternalClassForUri, servedFrom, type ExternalOntologyReference } from './externalOntologySearch';

const RDFS = 'http://www.w3.org/2000/01/rdf-schema#';
// const OWL = 'http://www.w3.org/2002/07/owl#'; // Unused - kept for reference
const TA = 'http://example.org/task-assignment#';
const PM = 'http://example.org/project-mgmt#';

// Mock fetch globally
global.fetch = vi.fn();

describe('externalOntologySearch', () => {
  beforeEach(() => {
    clearExternalClassesCache();
    vi.clearAllMocks();
  });

  describe('searchExternalClasses', () => {
    it('should return empty array for empty query', async () => {
      const refs: ExternalOntologyReference[] = [];
      const results = await searchExternalClasses('', refs);
      expect(results).toEqual([]);
    });

    it('should return empty array for whitespace-only query', async () => {
      const refs: ExternalOntologyReference[] = [];
      const results = await searchExternalClasses('   ', refs);
      expect(results).toEqual([]);
    });

    it('should search case-insensitively', async () => {
      // Mock fetch to return empty (we'll test with mock data)
      (global.fetch as any).mockResolvedValue({
        ok: true,
        text: async () => '',
      });

      // We need to mock the actual fetchExternalOntologyClasses behavior
      // For now, let's test the search logic with direct data
      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
      ];

      // Since we can't easily mock the internal fetch, let's test the search logic
      // by creating a test that uses the actual function but mocks the fetch response
      const mockTurtle = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" ;
          rdfs:comment "A line representing an axis" .

        dano:Composite a owl:Class ;
          rdfs:label "Composite" .
      `;

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => mockTurtle,
        headers: {
          get: () => 'text/turtle',
        },
      });

      const results = await searchExternalClasses('a', refs);
      
      // Should find AxisLine (contains 'a') and Composite (contains 'a')
      expect(results.length).toBeGreaterThan(0);
      const axisLineResult = results.find((r) => r.localName === 'AxisLine');
      expect(axisLineResult).toBeDefined();
    });

    it('should match by localName', async () => {
      const mockTurtle = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" .
      `;

      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => mockTurtle,
        headers: {
          get: () => 'text/turtle',
        },
      });

      const results = await searchExternalClasses('axis', refs);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some((r) => r.localName === 'AxisLine')).toBe(true);
    });

    it('should match by label', async () => {
      const mockTurtle = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" .
      `;

      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => mockTurtle,
        headers: {
          get: () => 'text/turtle',
        },
      });

      const results = await searchExternalClasses('line', refs);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some((r) => r.label.toLowerCase().includes('line'))).toBe(true);
    });

    it('should prioritize exact matches', async () => {
      const mockTurtle = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "AxisLine" .

        dano:AxisLineExtended a owl:Class ;
          rdfs:label "AxisLineExtended" .
      `;

      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => mockTurtle,
        headers: {
          get: () => 'text/turtle',
        },
      });

      const results = await searchExternalClasses('axisline', refs);
      expect(results.length).toBeGreaterThan(0);
      // Exact match should come first
      if (results.length > 1) {
        const firstResult = results[0];
        expect(firstResult.localName.toLowerCase() === 'axisline' || 
               firstResult.label.toLowerCase() === 'axisline').toBe(true);
      }
    });

    it('should search across multiple ontologies', async () => {
      const mockTurtle1 = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" .
      `;

      const mockTurtle2 = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix ex: <http://example.org/ontology#> .

        ex:AnotherClass a owl:Class ;
          rdfs:label "Another Class" .
      `;

      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
        { url: 'http://example.org/ontology', usePrefix: true, prefix: 'ex' },
      ];

      (global.fetch as any)
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockTurtle1,
          headers: { get: () => 'text/turtle' },
        })
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockTurtle2,
          headers: { get: () => 'text/turtle' },
        });

      const results = await searchExternalClasses('class', refs);
      expect(results.length).toBeGreaterThan(0);
    });

    it('should handle single character queries', async () => {
      const mockTurtle = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" .

        dano:Composite a owl:Class ;
          rdfs:label "Composite" .

        dano:Dimension a owl:Class ;
          rdfs:label "Dimension" .
      `;

      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
      ];

      (global.fetch as any).mockResolvedValueOnce({
        ok: true,
        text: async () => mockTurtle,
        headers: {
          get: () => 'text/turtle',
        },
      });

      const results = await searchExternalClasses('a', refs);
      // Should find all classes containing 'a' (AxisLine, Composite, Dimension)
      expect(results.length).toBeGreaterThan(0);
      const axisLineResult = results.find((r) => r.localName === 'AxisLine');
      expect(axisLineResult).toBeDefined();
    });
  });

  describe('getReferencedExternalClassesFromStore', () => {
    it('returns external classes that appear as domain/range in the store', () => {
      const store = new Store();
      store.addQuad(DataFactory.namedNode(TA + 'assignedTo'), DataFactory.namedNode(RDFS + 'domain'), DataFactory.namedNode(TA + 'Task'));
      store.addQuad(DataFactory.namedNode(TA + 'assignedTo'), DataFactory.namedNode(RDFS + 'range'), DataFactory.namedNode(PM + 'Person'));
      store.addQuad(DataFactory.namedNode(TA + 'forProject'), DataFactory.namedNode(RDFS + 'domain'), DataFactory.namedNode(TA + 'Task'));
      store.addQuad(DataFactory.namedNode(TA + 'forProject'), DataFactory.namedNode(RDFS + 'range'), DataFactory.namedNode(PM + 'Project'));

      const mainBase = TA.replace('#', '') + '#';
      const refs: ExternalOntologyReference[] = [{ url: 'http://example.org/project-mgmt', usePrefix: true, prefix: 'pm' }];

      const result = getReferencedExternalClassesFromStore(store, mainBase, refs);

      expect(result.length).toBe(2);
      const uris = result.map((c) => c.uri).sort();
      expect(uris).toContain(PM + 'Person');
      expect(uris).toContain(PM + 'Project');
      const person = result.find((c) => c.uri === PM + 'Person');
      expect(person?.localName).toBe('Person');
    });

    it('excludes local (main ontology) classes', () => {
      const store = new Store();
      store.addQuad(DataFactory.namedNode(TA + 'assignedTo'), DataFactory.namedNode(RDFS + 'range'), DataFactory.namedNode(PM + 'Person'));
      store.addQuad(DataFactory.namedNode(TA + 'Task'), DataFactory.namedNode(RDFS + 'subClassOf'), DataFactory.namedNode(TA + 'Assignment'));

      const mainBase = TA;
      const refs: ExternalOntologyReference[] = [{ url: 'http://example.org/project-mgmt', usePrefix: true }];

      const result = getReferencedExternalClassesFromStore(store, mainBase, refs);

      expect(result.length).toBe(1);
      expect(result[0].uri).toBe(PM + 'Person');
    });
  });

  describe('getStubExternalClassForUri', () => {
    it('returns stub with label from local name when ref matches', () => {
      const refs: ExternalOntologyReference[] = [{ url: 'http://example.org/project-mgmt', usePrefix: true }];
      const stub = getStubExternalClassForUri(PM + 'Project', refs);
      expect(stub).not.toBeNull();
      expect(stub!.uri).toBe(PM + 'Project');
      expect(stub!.localName).toBe('Project');
      expect(stub!.label).toBe('Project');
      expect(stub!.ontologyUrl).toBe('http://example.org/project-mgmt');
    });
    it('returns null when no ref matches namespace', () => {
      const refs: ExternalOntologyReference[] = [{ url: 'http://other.org/ns', usePrefix: true }];
      expect(getStubExternalClassForUri(PM + 'Project', refs)).toBeNull();
    });
  });

  describe('fetchExternalOntologyClasses', () => {
    it('should cache results', async () => {
      const mockTurtle = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" .
      `;

      (global.fetch as any).mockResolvedValue({
        ok: true,
        text: async () => mockTurtle,
        headers: {
          get: () => 'text/turtle',
        },
      });

      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
      ];

      // First call
      const result1 = await fetchExternalOntologyClasses('https://w3id.org/dano', refs);
      expect(result1.length).toBeGreaterThan(0);

      // Second call should use cache (fetch should only be called once)
      const result2 = await fetchExternalOntologyClasses('https://w3id.org/dano', refs);
      expect(result2.length).toBe(result1.length);
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    it('should return empty array on fetch error', async () => {
      (global.fetch as any).mockRejectedValue(new Error('Network error'));

      const result = await fetchExternalOntologyClasses('https://invalid-url.com', []);
      expect(result).toEqual([]);
    });

    it('should return empty array on HTTP error', async () => {
      (global.fetch as any).mockResolvedValue({
        ok: false,
        status: 404,
      });

      const result = await fetchExternalOntologyClasses('https://w3id.org/dano', []);
      expect(result).toEqual([]);
    });

    it('should use content negotiation to request Turtle format', async () => {
      const turtleContent = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" .
      `;

      const mockFetch = vi.fn();
      mockFetch.mockResolvedValue({
        ok: true,
        text: async () => turtleContent,
        headers: {
          get: (name: string) => name === 'content-type' ? 'text/turtle' : null,
        },
      });
      global.fetch = mockFetch;

      const result = await fetchExternalOntologyClasses('https://w3id.org/dano', []);
      
      // Verify Accept header includes Turtle and other RDF formats for content negotiation
      expect(mockFetch).toHaveBeenCalledWith(
        'https://w3id.org/dano',
        expect.objectContaining({
          headers: expect.objectContaining({
            'Accept': expect.stringContaining('text/turtle'),
          }),
          redirect: 'follow',
        })
      );
      
      expect(result.length).toBeGreaterThan(0);
    });

    it('should handle HTML response gracefully (content negotiation failure)', async () => {
      const htmlResponse = `<!DOCTYPE html>
<html>
<head><title>DAnO Ontology</title></head>
<body>
  <p>This is an HTML page, not RDF/Turtle content.</p>
</body>
</html>`;

      (global.fetch as any).mockResolvedValue({
        ok: true,
        text: async () => htmlResponse,
        headers: {
          get: (name: string) => name === 'content-type' ? 'text/html' : null,
        },
      });

      const result = await fetchExternalOntologyClasses('https://w3id.org/dano', []);
      // Should return empty array instead of throwing
      expect(result).toEqual([]);
    });

    it('should detect and skip HTML content before parsing', async () => {
      const htmlResponse = '<!DOCTYPE html><html><body>Not RDF</body></html>';

      (global.fetch as any).mockResolvedValue({
        ok: true,
        text: async () => htmlResponse,
        headers: {
          get: () => 'text/html',
        },
      });

      const result = await fetchExternalOntologyClasses('https://w3id.org/dano', []);
      expect(result).toEqual([]);
    });
  });

  describe('preloadExternalOntologyClasses', () => {
    it('should pre-fetch and cache all external ontologies', async () => {
      const mockTurtle1 = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix dano: <https://w3id.org/dano#> .

        dano:AxisLine a owl:Class ;
          rdfs:label "Axis Line" .
      `;

      const mockTurtle2 = `
        @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
        @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
        @prefix owl: <http://www.w3.org/2002/07/owl#> .
        @prefix ex: <http://example.org/ontology#> .

        ex:ExampleClass a owl:Class ;
          rdfs:label "Example Class" .
      `;

      const refs: ExternalOntologyReference[] = [
        { url: 'https://w3id.org/dano', usePrefix: true, prefix: 'dano' },
        { url: 'http://example.org/ontology', usePrefix: true, prefix: 'ex' },
      ];

      (global.fetch as any)
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockTurtle1,
          headers: {
            get: (name: string) => name === 'content-type' ? 'text/turtle' : null,
          },
        })
        .mockResolvedValueOnce({
          ok: true,
          text: async () => mockTurtle2,
          headers: {
            get: (name: string) => name === 'content-type' ? 'text/turtle' : null,
          },
        });

      await preloadExternalOntologyClasses(refs);

      // Verify both ontologies were fetched
      expect(global.fetch).toHaveBeenCalledTimes(2);
      
      // Verify classes are cached
      const danoClasses = await fetchExternalOntologyClasses('https://w3id.org/dano', refs);
      const exClasses = await fetchExternalOntologyClasses('http://example.org/ontology', refs);
      
      expect(danoClasses.length).toBeGreaterThan(0);
      expect(exClasses.length).toBeGreaterThan(0);
      
      // Verify cache is used (fetch should not be called again)
      const danoClasses2 = await fetchExternalOntologyClasses('https://w3id.org/dano', refs);
      expect(danoClasses2.length).toBe(danoClasses.length);
      expect(global.fetch).toHaveBeenCalledTimes(2); // Still 2, not 4
    });
  });

  describe('fetchExternalOntologyTtl timeout, size and cache bounds', () => {
    /** A response whose body takes `ms` to arrive, and gives up (rejects) when the request is aborted. */
    const slowBody = (body: string, ms: number, init?: RequestInit) => {
      const response = {
        ok: true,
        status: 200,
        url: 'https://example.com/slow.ttl',
        headers: { get: (h: string) => (h.toLowerCase() === 'content-type' ? 'text/turtle' : null) },
        text: () =>
          new Promise<string>((resolve, reject) => {
            const timer = setTimeout(() => resolve(body), ms);
            init?.signal?.addEventListener('abort', () => {
              clearTimeout(timer);
              reject(Object.assign(new Error('aborted'), { name: 'AbortError' }));
            });
          }),
      };
      return Promise.resolve(response);
    };

    beforeEach(() => {
      clearExternalClassesCache();
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });

    it('gives up on a body that is still arriving when the timeout is over, not only on slow headers', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody('@prefix : <#> .', 5000, init));
      const result = fetchExternalOntologyTtl('https://example.com/slow-body.ttl', { timeoutMs: 1000 });
      await vi.advanceTimersByTimeAsync(1500);
      expect(await result).toBeNull();
    });

    it('waits as long as the timeout it is given (the ontology the user opened may be slow)', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody('@prefix : <#> .', 6000, init));
      const result = fetchExternalOntologyTtl('https://example.com/slow-but-fine.ttl', { timeoutMs: 30000 });
      await vi.advanceTimersByTimeAsync(7000);
      expect(await result).toBe('@prefix : <#> .');
    });

    it('keeps the 2 second timeout by default', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody('@prefix : <#> .', 6000, init));
      const result = fetchExternalOntologyTtl('https://example.com/default-timeout.ttl');
      await vi.advanceTimersByTimeAsync(2500);
      expect(await result).toBeNull();
    });

    it('throws a FetchTimeoutError, not nothing, when the ontology the user opened (throwOnCors) is too slow', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody('@prefix : <#> .', 5000, init));
      const result = fetchExternalOntologyTtl('https://example.com/slow-user.ttl', { throwOnCors: true, timeoutMs: 1000 });
      const caught = result.catch((e) => e);
      await vi.advanceTimersByTimeAsync(1500);
      const err = await caught;
      expect(err).toBeInstanceOf(FetchTimeoutError);
      expect(err.timeoutMs).toBe(1000);
      expect(err.message).toContain('https://example.com/slow-user.ttl');
      expect(err.message).toContain('1 second');
    });

    it('throws it too when the headers never arrive, without trying other URLs after the wait', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation(
        (_url: string, init: RequestInit) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })));
          })
      );
      const caught = fetchExternalOntologyTtl('https://example.com/no-headers.ttl', { throwOnCors: true, timeoutMs: 1000 }).catch((e) => e);
      await vi.advanceTimersByTimeAsync(1500);
      expect(await caught).toBeInstanceOf(FetchTimeoutError);
      expect((global.fetch as ReturnType<typeof vi.fn>).mock.calls.filter((c) => String(c[0]).includes('no-headers'))).toHaveLength(1);
    });

    it('still returns null for a background read that is too slow', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody('@prefix : <#> .', 5000, init));
      const result = fetchExternalOntologyTtl('https://example.com/slow-background.ttl', { timeoutMs: 1000 });
      await vi.advanceTimersByTimeAsync(1500);
      expect(await result).toBeNull();
    });

    it('returns nothing for a body larger than maxBytes, and does not keep it', async () => {
      const big = '@prefix : <#> . ' + 'x'.repeat(2000);
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody(big, 0, init));
      const first = fetchExternalOntologyTtl('https://example.com/big.ttl', { maxBytes: 1000 });
      await vi.advanceTimersByTimeAsync(10);
      expect(await first).toBeNull();
      // Not cached: with a larger limit the next call fetches again and gets it.
      const second = fetchExternalOntologyTtl('https://example.com/big.ttl', { maxBytes: 100000 });
      await vi.advanceTimersByTimeAsync(10);
      expect(await second).toBe(big);
    });

    /** A response whose body is a stream of `chunkBytes`-byte chunks with no end and no Content-Length: the
     * only way to know it is too large is to count what has arrived. `pulled()` is how many were read. */
    const endlessStream = (chunkBytes: number) => {
      let pulled = 0;
      let cancelled = false;
      const body = new ReadableStream<Uint8Array>({
        pull(controller) {
          pulled++;
          controller.enqueue(new Uint8Array(chunkBytes).fill(97));
        },
        cancel() {
          cancelled = true;
        },
      });
      const response = {
        ok: true,
        status: 200,
        url: 'https://example.com/endless.ttl',
        headers: { get: (h: string) => (h.toLowerCase() === 'content-type' ? 'text/turtle' : null) },
        body,
        text: () => {
          throw new Error('the whole body must not be buffered with text()');
        },
      };
      return { response, pulled: () => pulled, cancelled: () => cancelled };
    };

    it('stops reading as soon as the byte budget is passed, without buffering the rest of an endless body', async () => {
      const stream = endlessStream(100);
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue(stream.response);

      const result = fetchExternalOntologyTtl('https://example.com/endless.ttl', { maxBytes: 1000 });
      await vi.advanceTimersByTimeAsync(10);

      expect(await result).toBeNull();
      expect(stream.pulled()).toBeLessThan(20); // about ten chunks, not an unbounded number
      expect(stream.cancelled()).toBe(true);
    });

    it('reads a body within the budget from the stream, whole and decoded', async () => {
      const text = '@prefix : <#> . # héllo';
      const bytes = new TextEncoder().encode(text);
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(bytes.slice(0, 10));
          controller.enqueue(bytes.slice(10));
          controller.close();
        },
      });
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
        ok: true,
        status: 200,
        url: 'https://example.com/streamed.ttl',
        headers: { get: (h: string) => (h.toLowerCase() === 'content-type' ? 'text/turtle' : null) },
        body,
      });

      const result = fetchExternalOntologyTtl('https://example.com/streamed.ttl', { maxBytes: 100000 });
      await vi.advanceTimersByTimeAsync(10);

      expect(await result).toBe(text);
    });

    it('skips the common vocabularies (FOAF, SKOS, …) by default, but reads them when asked, as an import of one is', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody('@prefix : <#> .', 0, init));

      const skipped = fetchExternalOntologyTtl('http://xmlns.com/foaf/0.1/');
      await vi.advanceTimersByTimeAsync(5);
      expect(await skipped).toBeNull();
      expect(global.fetch).not.toHaveBeenCalled();

      const read = fetchExternalOntologyTtl('http://xmlns.com/foaf/0.1/', { fetchStandardVocabularies: true });
      await vi.advanceTimersByTimeAsync(5);
      expect(await read).toBe('@prefix : <#> .');
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    it('never fetches the reserved vocabularies (owl, rdf, rdfs, xsd, xml), whatever is asked', async () => {
      for (const url of ['http://www.w3.org/2002/07/owl', 'http://www.w3.org/XML/1998/namespace#']) {
        const result = fetchExternalOntologyTtl(url, { fetchStandardVocabularies: true });
        await vi.advanceTimersByTimeAsync(5);
        expect(await result).toBeNull();
      }
      expect(global.fetch).not.toHaveBeenCalled();
    });

    it('also gives up on the follow-up requests (the alternate link, the guessed Turtle URLs) when their bodies stall', async () => {
      // The first answer is an HTML page pointing at a Turtle file; every request after that sends headers and
      // then never the body. The timer must stay on through each body, or the whole read hangs for good.
      const html = '<!DOCTYPE html><html><head><link rel="alternate" type="text/turtle" href="/real.ttl"></head></html>';
      let calls = 0;
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => {
        calls++;
        if (calls === 1) {
          return Promise.resolve({
            ok: true,
            status: 200,
            url: 'https://example.com/page.html',
            headers: { get: (h: string) => (h.toLowerCase() === 'content-type' ? 'text/html' : null) },
            text: () => Promise.resolve(html),
          });
        }
        return slowBody('@prefix : <#> .', 10 * 60 * 1000, init); // headers now, body "never"
      });

      const result = fetchExternalOntologyTtl('https://example.com/page.html', { timeoutMs: 1000 });
      let settled = false;
      void result.then(() => (settled = true));
      await vi.advanceTimersByTimeAsync(60_000); // a minute: each stalled request may take its 1 s, none may take forever

      expect(calls).toBeGreaterThan(2); // the follow-ups really were tried
      expect(settled).toBe(true);
      expect(await result).toBeNull();
    });

    it('keeps only a bounded number of ontologies in its cache', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockImplementation((_url: string, init: RequestInit) => slowBody('@prefix : <#> .', 0, init));
      const get = async (n: number) => {
        const r = fetchExternalOntologyTtl(`https://example.com/cache-${n}.ttl`);
        await vi.advanceTimersByTimeAsync(5);
        return r;
      };
      for (let i = 0; i < 80; i++) await get(i);
      const callsBefore = (global.fetch as ReturnType<typeof vi.fn>).mock.calls.length;
      await get(79); // the latest is still cached
      expect((global.fetch as ReturnType<typeof vi.fn>).mock.calls.length).toBe(callsBefore);
      await get(0); // the oldest was evicted
      expect((global.fetch as ReturnType<typeof vi.fn>).mock.calls.length).toBeGreaterThan(callsBefore);
    });
  });

  describe('servedFrom: where an ontology was finally served from (#136)', () => {
    const answer = (url: string) => ({
      ok: true,
      status: 200,
      url,
      headers: { get: (h: string) => (h.toLowerCase() === 'content-type' ? 'text/turtle' : null) },
      text: async () => '@prefix : <http://example.org/o#> . :A a :B .',
    });

    it('is the address after redirects, e.g. the release file a version IRI points to', async () => {
      const served = 'https://pages.example.org/onto/4.0.0/onto.ttl';
      (global.fetch as ReturnType<typeof vi.fn>).mockResolvedValue(answer(served));
      await fetchExternalOntologyTtl('https://w3id.example.org/onto/4.0.0');
      expect(servedFrom('https://w3id.example.org/onto/4.0.0')).toBe(served);
    });

    it('is null for an address never fetched, or one that failed', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockRejectedValue(new TypeError('Failed to fetch'));
      await fetchExternalOntologyTtl('https://example.com/never.ttl');
      expect(servedFrom('https://example.com/never.ttl')).toBeNull();
      expect(servedFrom('https://example.com/other.ttl')).toBeNull();
    });
  });

  describe('fetchExternalOntologyTtl with throwOnCors', () => {
    it('throws CorsOrNetworkError when fetch throws and throwOnCors is true', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockRejectedValue(new TypeError('Failed to fetch'));
      await expect(
        fetchExternalOntologyTtl('https://example.com/ontology.ttl', { throwOnCors: true })
      ).rejects.toThrow(CorsOrNetworkError);
    });

    it('returns null when fetch throws and throwOnCors is false (default)', async () => {
      (global.fetch as ReturnType<typeof vi.fn>).mockRejectedValue(new TypeError('Failed to fetch'));
      const result = await fetchExternalOntologyTtl('https://example.com/ontology.ttl');
      expect(result).toBeNull();
    });
  });

  // A header outside the CORS safelist makes the browsers that send it (WebKit, so every browser on iOS/iPadOS, and
  // Firefox) send a preflight first, which w3id.org answers with a redirect and GitHub Pages with 405, so the load
  // fails there (#254).
  describe('requests need no CORS preflight', () => {
    const SAFELISTED = new Set(['accept', 'accept-language', 'content-language', 'content-type', 'range']);
    const unsafeHeaderNames = () =>
      (global.fetch as ReturnType<typeof vi.fn>).mock.calls
        .flatMap(([, init]) => Object.keys((init?.headers as Record<string, string>) ?? {}))
        .filter((name) => !SAFELISTED.has(name.toLowerCase()));
    const notFound = { ok: false, status: 404, headers: { get: () => null }, text: async () => '' };

    it('sends only safelisted headers on the first request, the alternate link and the guessed Turtle URLs', async () => {
      (global.fetch as ReturnType<typeof vi.fn>)
        .mockResolvedValueOnce({
          ok: true,
          status: 200,
          url: 'https://example.github.io/onto/index.html',
          headers: { get: (name: string) => (name === 'content-type' ? 'text/html' : null) },
          text: async () => '<!DOCTYPE html><html><head><link rel="alternate" type="text/turtle" href="https://example.github.io/onto/onto.ttl"></head></html>',
        })
        .mockResolvedValue(notFound);

      await fetchExternalOntologyTtl('https://example.org/onto');

      expect((global.fetch as ReturnType<typeof vi.fn>).mock.calls.length).toBeGreaterThan(2);
      expect(unsafeHeaderNames()).toEqual([]);
    });

    it('sends only safelisted headers on the known fallback after a timeout', async () => {
      (global.fetch as ReturnType<typeof vi.fn>)
        .mockRejectedValueOnce(Object.assign(new Error('aborted'), { name: 'AbortError' }))
        .mockResolvedValue(notFound);

      await fetchExternalOntologyTtl('https://w3id.org/dano');

      expect((global.fetch as ReturnType<typeof vi.fn>).mock.calls.length).toBe(2);
      expect(unsafeHeaderNames()).toEqual([]);
    });
  });
});
