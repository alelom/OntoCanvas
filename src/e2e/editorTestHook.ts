/**
 * E2E test hook: programmatic control for browser automation (e.g. Playwright).
 * This file is the only place that defines and attaches __EDITOR_TEST__ to the window.
 * Implementation code (e.g. main.ts) must not contain E2E-specific logic; it only calls attachEditorTestHook with dependencies.
 */
import type { Network } from 'vis-network/esnext';
import type { Store } from 'n3';
import type { StoreTerm } from '../sparql/runQuery';
import type { GraphData, GraphEdge, ObjectPropertyInfo, DataPropertyInfo, AnnotationPropertyInfo } from '../types';
import type { ExternalOntologyReference } from '../storage/types';
import { parseEdgeId } from '../utils/edgeId';
import { isViewSettled } from '../ui/viewSettle';
import { areImportsSettled } from '../ui/importsSettle';
import { pushUndoable } from '../workflows/undoRedo';
import { storeLocalFileContent, retrieveLocalFileContent } from '../lib/localFileTokenStorage';
import { fileState } from '../state/appState';
import { collectDisplayConfig } from '../workflows/displayConfigFiles';
import { loadDisplayConfigFromIndexedDB, saveDisplayConfigToIndexedDB } from '../storage/displayConfigStore';

/** Use getters for state that is set after app init (e.g. when a file is loaded) so the hook always sees current values. */
export interface EditorTestDeps {
  hideOpenOntologyModal: () => void;
  getRawData: () => GraphData;
  getNetwork: () => Network | null;
  showContextMenu: (event: MouseEvent, network: Network, container: HTMLElement, nodeId?: string | null, edgeId?: string | null) => void;
  performDeleteSelection: () => boolean;
  performUndo: () => void;
  performRedo: () => void;
  getUndoStack: () => unknown[];
  getRelationshipLabel: (type: string, objectProperties: ObjectPropertyInfo[], externalOntologyReferences: ExternalOntologyReference[]) => string;
  getObjectProperties: () => ObjectPropertyInfo[];
  getExternalOntologyReferences: () => ExternalOntologyReference[];
  openEditModalForNode: (nodeId: string) => void;
  openEditModalForEdge: (edgeId: string) => void;
  showEditEdgeModal: (from: string, to: string, type: string) => void;
  showAddEdgeModal: (from: string, to: string, callback: (data: { from: string; to: string; id?: string } | null) => void) => void;
  showAddNodeModal: (x: number, y: number) => void;
  showEditDataPropertyModal: (name: string) => void;
  getDataProperties: () => DataPropertyInfo[];
  getAnnotationProperties: () => AnnotationPropertyInfo[];
  getTtlStore: () => Store | null;
  storeToTurtle: (store: Store, externalOntologyReferences?: ExternalOntologyReference[], originalTtlString?: string) => Promise<string>;
  applyFilter: (preservePositions: boolean) => void;
  showEditRelationshipTypeModal: (type: string, edgeStylesContent: HTMLElement, onApply: () => void) => void;
  debugLog: (...args: unknown[]) => void;
  addTestLog: (message: string) => void;
  getTestLogs: () => string[];
  isDebugMode: () => boolean;
  saveTtl: () => Promise<void>;
  setHasUnsavedChanges: (value: boolean) => void;
  updateSaveButtonVisibility: () => void;
  getHasUnsavedChanges: () => boolean;
  loadTtlDirectly: (ttlString: string, fileName?: string, pathHint?: string) => Promise<void>;
}

/**
 * Attach the editor test hook to window.__EDITOR_TEST__. Call this once from the app entry (e.g. main.ts) after all deps are available.
 */
export function attachEditorTestHook(deps: EditorTestDeps): void {
  const {
    hideOpenOntologyModal,
    getRawData,
    getNetwork,
    showContextMenu,
    performDeleteSelection,
    performUndo,
    performRedo,
    getUndoStack,
    getRelationshipLabel,
    getObjectProperties,
    getExternalOntologyReferences,
    openEditModalForNode,
    openEditModalForEdge,
    showEditEdgeModal,
    showAddEdgeModal,
    showAddNodeModal,
    showEditDataPropertyModal,
    getDataProperties,
    getAnnotationProperties,
    getTtlStore,
    storeToTurtle,
    applyFilter,
    showEditRelationshipTypeModal,
    debugLog,
    addTestLog,
    getTestLogs,
    isDebugMode,
    saveTtl,
    setHasUnsavedChanges,
    updateSaveButtonVisibility,
    getHasUnsavedChanges,
    loadTtlDirectly,
  } = deps;

  (window as unknown as { __EDITOR_TEST__?: unknown }).__EDITOR_TEST__ = {
    hideOpenOntologyModal: (): void => hideOpenOntologyModal(),
    getExternalOntologyReferences: (): ExternalOntologyReference[] => getExternalOntologyReferences(),
    selectNodeByLabel: (label: string): boolean => {
      const rawData = getRawData();
      const network = getNetwork();
      const node = rawData.nodes.find((n) => (n.label || n.id) === label);
      if (node && network) {
        network.setSelection({ nodes: [node.id] });
        return true;
      }
      return false;
    },
    selectNodeById: (nodeId: string): boolean => {
      const network = getNetwork();
      if (!network) return false;
      network.setSelection({ nodes: [nodeId] });
      return network.getSelectedNodes().includes(nodeId);
    },
    selectEdgeById: (edgeId: string): boolean => {
      const network = getNetwork();
      if (!network) return false;
      network.setSelection({ edges: [edgeId] });
      setTimeout(() => {
        const selected = network.getSelectedEdges();
        if (isDebugMode()) {
          debugLog(`[SELECT EDGE] Selection result for ${edgeId}:`, { selected, includes: selected.includes(edgeId) });
        }
      }, 50);
      const selected = network.getSelectedEdges();
      return selected.includes(edgeId);
    },
    getSelectedEdges: (): string[] => {
      const network = getNetwork();
      if (!network) return [];
      return network.getSelectedEdges().map(String);
    },
    getSelectedNodes: (): string[] => {
      const network = getNetwork();
      if (!network) return [];
      return network.getSelectedNodes().map(String);
    },
    openContextMenuForNode: (nodeId: string): void => {
      const container = document.getElementById('network');
      const network = getNetwork();
      if (!container || !network) return;
      const ev = {
        clientX: 100,
        clientY: 100,
        preventDefault: () => {},
        stopPropagation: () => {},
        stopImmediatePropagation: () => {},
      } as MouseEvent;
      showContextMenu(ev, network, container, nodeId, null);
    },
    getNetwork: (): Network | null => getNetwork(),
    performDelete: (): boolean => performDeleteSelection(),
    performUndo: (): void => performUndo(),
    performRedo: (): void => performRedo(),
    getNodeIds: (): string[] => getRawData().nodes.map((n) => n.id),
    getNodeCount: (): number => getRawData().nodes.length,
    getRawDataEdges: (): GraphEdge[] => getRawData().edges,
    getUndoStackLength: (): number => getUndoStack().length,
    /** Records an undoable action as an edit would, for tests of what undo does and does not reach. */
    pushUndoable: (undo: () => void, redo: () => void): void => pushUndoable(undo, redo),
    getVisibleNodeCount: (): number =>
      parseInt(document.getElementById('nodeCount')?.textContent ?? '0', 10) || 0,
    /** Save the display config to the browser now, as the save scheduled after a change would, and wait for it. */
    saveDisplayConfigNow: async (): Promise<void> => {
      const config = collectDisplayConfig({ forBrowser: true });
      if (config) await saveDisplayConfigToIndexedDB(config, fileState.loadedFilePath, fileState.loadedFileName);
    },
    /** The search saved in the browser with the open ontology's display config, or null when none is saved. */
    getSavedSearch: async (): Promise<string | null> =>
      (await loadDisplayConfigFromIndexedDB(fileState.loadedFilePath, fileState.loadedFileName))?.searchQuery ?? null,
    clearDisplayConfig: async (): Promise<void> => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const req = indexedDB.open('OntologyEditorDisplay', 1);
        req.onerror = () => reject(req.error);
        req.onsuccess = () => resolve(req.result);
      });
      const tx = db.transaction('config', 'readwrite');
      tx.objectStore('config').clear();
      db.close();
    },
    findEdgeByLabels: (fromLabel: string, toLabel: string, typeLabel?: string): string | null => {
      const rawData = getRawData();
      const fromNode = rawData.nodes.find((n) => (n.label || n.id) === fromLabel);
      const toNode = rawData.nodes.find((n) => (n.label || n.id) === toLabel);
      if (!fromNode || !toNode) return null;
      const objectProperties = getObjectProperties();
      const externalOntologyReferences = getExternalOntologyReferences();
      const edge = rawData.edges.find((e) => {
        if (e.from !== fromNode.id || e.to !== toNode.id) return false;
        if (typeLabel) {
          const edgeTypeLabel = getRelationshipLabel(e.type, objectProperties, externalOntologyReferences);
          return edgeTypeLabel === typeLabel || e.type.includes(typeLabel);
        }
        return true;
      });
      if (!edge) return null;
      return `${edge.from}->${edge.to}:${edge.type}`;
    },
    getEdgeData: (edgeId: string): { from: string; to: string; type: string; isRestriction?: boolean; minCardinality?: number | null; maxCardinality?: number | null } | null => {
      const rawData = getRawData();
      const parsed = parseEdgeId(edgeId);
      if (!parsed) return null;
      const { from, to, type } = parsed;
      debugLog(`[GET EDGE DATA] Looking for edge: ${from} -> ${to} : ${type}`);
      debugLog(`[GET EDGE DATA] rawData.edges count: ${rawData.edges.length}`);
      debugLog('[GET EDGE DATA] rawData.edges:', rawData.edges.map((e) => `${e.from}->${e.to}:${e.type}`));
      const edge = rawData.edges.find((e) => e.from === from && e.to === to && e.type === type);
      if (!edge) {
        debugLog('[GET EDGE DATA] Edge NOT FOUND in rawData');
        return null;
      }
      debugLog('[GET EDGE DATA] Edge FOUND:', { from: edge.from, to: edge.to, type: edge.type, isRestriction: edge.isRestriction });
      return {
        from: edge.from,
        to: edge.to,
        type: edge.type,
        isRestriction: edge.isRestriction,
        minCardinality: edge.minCardinality,
        maxCardinality: edge.maxCardinality,
      };
    },
    getAllEdges: (): Array<{ from: string; to: string; type: string; isRestriction?: boolean }> => {
      return getRawData().edges.map((e) => ({ from: e.from, to: e.to, type: e.type, isRestriction: e.isRestriction }));
    },
    getTestLogs: (filter?: string): string[] => {
      const logs = getTestLogs();
      if (filter) return logs.filter((log) => log.includes(filter));
      return [...logs];
    },
    saveTtl: (): Promise<void> => saveTtl(),
    setHasUnsavedChanges: (value: boolean): void => setHasUnsavedChanges(value),
    updateSaveButtonVisibility: (): void => updateSaveButtonVisibility(),
    /** Store a file in the one-time token store ("Open external ontology" does this before opening a tab), and return
     * its token. Here, not imported from the page by its source path: that path exists only on Vite's dev server, and the
     * tests run against the built app (#116). */
    storeLocalFile: (content: string, fileName: string, pathHint: string): Promise<string> =>
      storeLocalFileContent(content, fileName, pathHint),
    /** What the token store holds for `token`, or null (it is deleted once a tab has loaded it). */
    retrieveLocalFile: (token: string): Promise<unknown> => retrieveLocalFileContent(token),
    /** Load a Turtle string and resolve once the graph view has settled, so a test can act straight away (#93). */
    loadTtlDirectly: async (ttlString: string, fileName?: string, pathHint?: string): Promise<void> => {
      await loadTtlDirectly(ttlString, fileName, pathHint);
      const deadline = performance.now() + 5000;
      while (!isViewSettled() && performance.now() < deadline) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
    },
    getSaveButtonState: (): { visible: boolean; hasUnsavedChanges: boolean; ttlStoreExists: boolean } => {
      const saveGroup = document.getElementById('saveGroup');
      const isVisible = saveGroup ? window.getComputedStyle(saveGroup).display !== 'none' : false;
      const store = getTtlStore();
      return {
        visible: isVisible,
        hasUnsavedChanges: getHasUnsavedChanges(),
        ttlStoreExists: store !== null,
      };
    },
    /**
     * Run a read-only SPARQL query over the loaded ontology's store. Comunica loads lazily on the first call.
     * Terms come back as plain `{ termType, value, language?, datatype? }` objects so they cross the page boundary.
     */
    runSparql: async (query: string) => {
      const store = getTtlStore();
      if (!store) throw new Error('No ontology loaded');
      const { runQuery } = await import('../sparql/runQuery');
      const plain = (t: StoreTerm) =>
        t.termType === 'Literal'
          ? { termType: t.termType, value: t.value, language: t.language, datatype: t.datatype.value }
          : { termType: t.termType, value: t.value };
      const result = await runQuery([store], query);
      if (result.kind === 'bindings') {
        return { ...result, rows: result.rows.map((row) => Object.fromEntries(Object.entries(row).map(([k, t]) => [k, plain(t)]))) };
      }
      if (result.kind === 'quads') {
        return { kind: result.kind, quads: result.quads.map((q) => [q.subject, q.predicate, q.object].map(plain)) };
      }
      return result;
    },
    clearTestLogs: (): void => {
      const logs = getTestLogs();
      logs.length = 0;
    },
    testLog: (message: string): void => {
      addTestLog(`[TEST] ${message}`);
    },
    editEdge: (edgeId: string): boolean => {
      const parsed = parseEdgeId(edgeId);
      if (!parsed) return false;
      showEditEdgeModal(parsed.from, parsed.to, parsed.type);
      return true;
    },
    getEditEdgeModalValues: (): { minCardinality: string; maxCardinality: string; isRestrictionChecked: boolean } | null => {
      const modal = document.getElementById('editEdgeModal');
      if (!modal || (modal as HTMLElement).style.display === 'none') return null;
      const minCardInput = document.getElementById('editEdgeMinCard') as HTMLInputElement;
      const maxCardInput = document.getElementById('editEdgeMaxCard') as HTMLInputElement;
      const isRestrictionCb = document.getElementById('editEdgeIsRestriction') as HTMLInputElement;
      return {
        minCardinality: minCardInput?.value || '',
        maxCardinality: maxCardInput?.value || '',
        isRestrictionChecked: isRestrictionCb?.checked || false,
      };
    },
    openAddNodeModal: (x?: number, y?: number): void => {
      showAddNodeModal(x ?? 100, y ?? 100);
    },
    getAddNodeModalState: (): { okDisabled: boolean; duplicateErrorVisible: boolean; duplicateErrorText: string } => {
      const okBtn = document.getElementById('addNodeConfirm') as HTMLButtonElement;
      const dupErr = document.getElementById('addNodeDuplicateError') as HTMLElement;
      return {
        okDisabled: okBtn?.disabled ?? true,
        duplicateErrorVisible: dupErr ? dupErr.style.display !== 'none' : false,
        duplicateErrorText: dupErr?.textContent?.trim() ?? '',
      };
    },
    openEditModalForNode,
    openRenameModal: openEditModalForNode, // Alias for backward compatibility with tests
    openEditModalForEdge,
    getEditEdgeModalTitle: (): string | null => {
      const modal = document.getElementById('editEdgeModal');
      if (!modal || (modal as HTMLElement).style.display === 'none') return null;
      const h3 = modal.querySelector('h3');
      return h3?.textContent?.trim() ?? null;
    },
    getEditEdgeModalFromToAndRelationship: (): { fromLabel: string; toLabel: string; relationshipValue: string } | null => {
      const modal = document.getElementById('editEdgeModal');
      if (!modal || (modal as HTMLElement).style.display === 'none') return null;
      const fromSel = document.getElementById('editEdgeFrom') as HTMLSelectElement | null;
      const toSel = document.getElementById('editEdgeTo') as HTMLSelectElement | null;
      const typeInput = document.getElementById('editEdgeType') as HTMLInputElement | null;
      if (!fromSel || !toSel || !typeInput) return null;
      const fromLabel = fromSel.options[fromSel.selectedIndex]?.text ?? '';
      const toLabel = toSel.options[toSel.selectedIndex]?.text ?? '';
      return { fromLabel, toLabel, relationshipValue: typeInput.value ?? '' };
    },
    openEditDataPropertyModal: (name: string): void => {
      showEditDataPropertyModal(name);
    },
    getObjectPropertyByName: (
      name: string
    ): { domain?: string | null; range?: string | null; hasGlobalDomain?: boolean; hasGlobalRange?: boolean; uri?: string } | null => {
      const op = getObjectProperties().find((p) => p.name === name);
      if (!op) return null;
      return {
        domain: op.domain,
        range: op.range,
        hasGlobalDomain: op.hasGlobalDomain,
        hasGlobalRange: op.hasGlobalRange,
        uri: op.uri,
      };
    },
    getDataPropertyByName: (name: string): { domains: string[]; uri?: string } | null => {
      const dp = getDataProperties().find((p) => p.name === name);
      if (!dp) return null;
      return { domains: dp.domains ?? [], uri: dp.uri };
    },
    getAnnotationProperties: (): AnnotationPropertyInfo[] => {
      return getAnnotationProperties();
    },
    getSerializedTurtle: async (): Promise<string | null> => {
      const store = getTtlStore();
      if (!store) return null;
      return storeToTurtle(store, getExternalOntologyReferences());
    },
    /** The loaded store (a new object for each load) and graph data, for waiting on a load in E2E helpers. */
    getTtlStore: (): Store | null => getTtlStore(),
    getRawData: (): GraphData => getRawData(),
    /** Whether the graph view has stopped moving after the latest render (its fit or restored view). */
    isViewSettled: (): boolean => isViewSettled(),
    /** Whether the declarations of the imports have been read, or given up on (#104). */
    areImportsSettled: (): boolean => areImportsSettled(),
    /**
     * Whether the app is ready for a test to act on: an ontology is loaded, no loading or "Open ontology"
     * dialog covers the page, the toolbar is shown, the view has settled and the declarations of the imports have
     * been read or given up on (they are read in the background and may redraw; #116). Tests wait for this instead
     * of sleeping (#93); see waitForAppReady in tests/e2e/testHelpers.ts.
     */
    isAppReady: (): boolean => {
      const hidden = (id: string) => {
        const el = document.getElementById(id);
        return !el || getComputedStyle(el).display === 'none';
      };
      return getTtlStore() !== null && getNetwork() !== null && hidden('loadingModal') && hidden('openOntologyModal') &&
        !hidden('vizControls') && isViewSettled() && areImportsSettled();
    },
    /** Quads in the live store matching subject / predicate (full IRIs; null = any), as plain objects. */
    getQuads: (subject: string | null, predicate: string | null): Array<{ subject: string; predicate: string; objectType: string; object: string }> => {
      const store = getTtlStore();
      if (!store) return [];
      return store.getQuads(subject, predicate, null, null).map((q) => ({
        subject: q.subject.value,
        predicate: q.predicate.value,
        objectType: q.object.termType,
        object: q.object.value,
      }));
    },
    openAddObjectPropertyModal: (): void => {
      document.getElementById('addRelationshipTypeBtn')?.click();
    },
    getAddObjectPropertyModalState: (): { okDisabled: boolean; validationText: string } => {
      const modal = document.getElementById('addRelationshipTypeModal');
      if (!modal || (modal as HTMLElement).style.display === 'none') {
        return { okDisabled: true, validationText: '' };
      }
      const okBtn = document.getElementById('addRelTypeConfirm') as HTMLButtonElement;
      const validationEl = document.getElementById('addRelTypeLabelValidation') as HTMLElement;
      return {
        okDisabled: okBtn?.disabled ?? true,
        validationText: validationEl?.textContent?.trim() ?? '',
      };
    },
    getObjectPropertiesListText: (): string => {
      const el = document.getElementById('edgeStylesContent');
      return el?.textContent?.trim() ?? '';
    },
    openEditObjectPropertyModal: (type: string): void => {
      const edgeStylesContent = document.getElementById('edgeStylesContent');
      if (edgeStylesContent) showEditRelationshipTypeModal(type, edgeStylesContent as HTMLElement, () => applyFilter(true));
    },
    getEditObjectPropertyIdentifierText: (): string | null => {
      const modal = document.getElementById('editRelationshipTypeModal');
      if (!modal || (modal as HTMLElement).style.display === 'none') return null;
      const el = document.getElementById('editRelTypeIdentifier');
      return el?.textContent?.trim() ?? null;
    },
    getRenderedNodeLabel: (nodeId: string): string | null => {
      const network = getNetwork();
      if (!network) return null;
      try {
        const networkAny = network as { body?: { data?: { nodes?: Map<string, { label?: string }> } } };
        const nodes = networkAny.body?.data?.nodes;
        if (!nodes) return null;
        const node = nodes.get(nodeId);
        return node?.label ?? null;
      } catch (e) {
        console.error('[getRenderedNodeLabel] Error accessing network data:', e);
        return null;
      }
    },
    getRenderedNodeOptions: (nodeId: string): { opacity?: number; title?: string } | null => {
      const network = getNetwork();
      if (!network) return null;
      try {
        const networkAny = network as {
          body?: { data?: { nodes?: Map<string, { opacity?: number; title?: string }> } };
        };
        const nodes = networkAny.body?.data?.nodes;
        if (!nodes) return null;
        const node = nodes.get(nodeId);
        if (!node) return null;
        return { opacity: node.opacity, title: node.title };
      } catch (e) {
        console.error('[getRenderedNodeOptions] Error accessing network data:', e);
        return null;
      }
    },
    getRenderedNodeColors: (): Array<{ id: string; background: string; border: string; font: string; opacity?: number }> => {
      const network = getNetwork();
      if (!network) return [];
      try {
        const networkAny = network as {
          body?: {
            data?: {
              nodes?: {
                forEach: (
                  cb: (n: {
                    id: string;
                    color?: { background?: string; border?: string };
                    font?: { color?: string };
                    opacity?: number;
                  }) => void
                ) => void;
              };
            };
          };
        };
        const nodes = networkAny.body?.data?.nodes;
        if (!nodes) return [];
        const out: Array<{ id: string; background: string; border: string; font: string; opacity?: number }> = [];
        nodes.forEach((n) =>
          out.push({
            id: String(n.id),
            background: n.color?.background ?? '',
            border: n.color?.border ?? '',
            font: n.font?.color ?? '',
            opacity: n.opacity,
          })
        );
        return out;
      } catch (e) {
        console.error('[getRenderedNodeColors] Error accessing network data:', e);
        return [];
      }
    },
    setAnnotationBooleanFill: (propName: string, state: 'true' | 'false' | 'undefined', color: string): boolean => {
      const input = document.querySelector(
        `.ap-bool-fill[data-prop="${CSS.escape(propName)}"][data-val="${state}"]`
      ) as HTMLInputElement | null;
      if (!input) return false;
      input.value = color;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    },
    getRenderedEdgeLabel: (edgeId: string): string | null => {
      const network = getNetwork();
      if (!network) return null;
      try {
        const networkAny = network as { body?: { data?: { edges?: Map<string, { label?: string }> } } };
        const edges = networkAny.body?.data?.edges;
        if (!edges) return null;
        const edge = edges.get(edgeId);
        return edge?.label ?? null;
      } catch (e) {
        console.error('[getRenderedEdgeLabel] Error accessing network data:', e);
        return null;
      }
    },
    showAddEdgeModalForTest: (from: string, to: string): void => {
      showAddEdgeModal(from, to, () => {});
    },
    getVisibleEdgeCount: (): number =>
      parseInt(document.getElementById('edgeCount')?.textContent ?? '0', 10) || 0,
    setEdgeTypeColor: (type: string, color: string): void => {
      const edgeStylesContent = document.getElementById('edgeStylesContent');
      if (!edgeStylesContent) return;
      const escapedType = CSS.escape(type);
      const colorEl = edgeStylesContent.querySelector(
        `.edge-color-picker[data-type="${escapedType}"]`
      ) as HTMLInputElement | null;
      if (colorEl) {
        colorEl.value = color;
        colorEl.dispatchEvent(new Event('change', { bubbles: true }));
      }
      applyFilter(true);
    },
    getRenderedEdgeOptions: (edgeId: string): { color?: string } | null => {
      const network = getNetwork();
      if (!network) return null;
      try {
        const networkAny = network as {
          body?: { data?: { edges?: Map<string, { color?: { color?: string } }> } };
        };
        const edges = networkAny.body?.data?.edges;
        if (!edges) return null;
        const edge = edges.get(edgeId);
        if (!edge?.color) return null;
        const c = edge.color as { color?: string };
        return { color: c.color ?? undefined };
      } catch (e) {
        console.error('[getRenderedEdgeOptions] Error accessing network data:', e);
        return null;
      }
    },
  };
}
