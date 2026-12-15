# Getting started

This page shows how to open an ontology, what each part of the OntoCanvas screen is for, and how to make and save a first
edit. Read it first if you have not used OntoCanvas before; each section links to a page with the details.

## Open an ontology

When you open [OntoCanvas](https://alelom.github.io/OntoCanvas/) with no ontology in the address, the **Open ontology**
dialog appears. You can open it again at any time with the **Open ontology** button at the left end of the toolbar.

The dialog offers these ways in:

| Choice | What it does |
|---|---|
| **Open Ontology from TTL file** | Opens a file from your computer. Despite the name, the file picker also accepts RDF/XML and JSON-LD (see [Supported formats](#supported-formats)). |
| **Open ontology from URL** | Asks for an address (for example `https://example.com/ontology.ttl`). Type or paste it, then select **Open** or press ++enter++. |
| **Open last opened file: …** | Opens the last file you opened from your computer again. It shows **(none)** and is greyed out when there is none. |
| **Open last opened URL: …** | Opens the last address you opened again. It shows **(none)** when there is none. |
| **Explore data files…** and **Explore a folder…** | For data with no ontology to open first: the files are added to an empty, unsaved workspace. You can also drop files or folders on that part of the dialog. See [Data files and folders](data/data-files-and-folders.md). |
| **Previously opened** | Select it to expand a list of the files (📄) and addresses (🔗) you opened recently. Select one to open it again. |
| **Example ontologies** | Select it to expand a list of public ontologies from different domains (Pizza, FOAF, DAnO, University, Movie Locations). Select one to open it. |

To close the dialog without opening anything, press ++escape++ or click outside it.

While an ontology loads, a message says **Opening the ontology…**.

!!! note "Opening by address needs the server's permission"
    When you open an ontology by its address, your browser fetches it directly. The server that hosts it must allow
    pages from other sites to read it (it must send a CORS header). Files on `raw.githubusercontent.com` and GitHub Pages
    work. If an address cannot be read, OntoCanvas says so; see [Troubleshooting](troubleshooting.md).

You can also open an ontology with a link: add `?onto=` and the ontology's address to the OntoCanvas address, for example
`https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/tooltips.ttl`.
The dialog does not appear then. See [URL parameters](reference/url-parameters.md) for this and the other parameters.

### Supported formats

The file picker offers three groups of files:

| Format | File extensions |
|---|---|
| Turtle | `.ttl`, `.turtle` |
| RDF/XML (OWL) | `.owl`, `.rdf`, `.rdfxml` |
| JSON-LD | `.jsonld`, `.json` |

An ontology opened by its address can also be N-Triples (`.nt`), N-Quads (`.nq`), N3 (`.n3`) or TriG (`.trig`).

Whatever the format you open, OntoCanvas saves Turtle. Only a Turtle file keeps its original layout and comments when you
save it; any other format is written out as new Turtle. See [Saving](saving.md).

## A tour of the screen

The screen has four parts: the toolbar at the top, the graph in the middle, the side panel on the right (closed until you
open it) and the bottom bar.

### The toolbar

The toolbar runs across the top. Most of it appears once an ontology is open.

| Part | What it is for |
|---|---|
| **Open ontology** | Opens the dialog described above. |
| **Manage external references** | Lists the other ontologies this one refers to, and adds new ones. See [Imported and external terms](owl/imports-and-external-terms.md). |
| **Help** | Opens this documentation in a new tab. |
| **Display options:** | The layout list (for example **Hierarchical DAG** or **Force-directed**), the boxes **owl:Thing data properties once** and **Stack many leaves under their parent**, the **↶ Restore positions** button after a layout change, and **Text display options** for wrapping and font sizes. See [Layouts](display/layouts.md) and [Display configuration](display/display-config.md). |
| **Object Properties**, **Data Properties**, **Annotation Properties** | Menus that open to list the ontology's properties, show or hide and style them, and add new ones. See [Relationships](editing/relationships.md), [Data properties](editing/data-properties.md) and [Annotation properties](editing/annotation-properties.md). |
| **Search:** | The search box and its **Search options**. See [Search](search.md). |
| **Undo**, **Redo** | Undo and redo your edits. See [Undo, redo and delete](editing/undo-and-delete.md). |
| **Save changes** | Appears once you have changed the ontology. See [Save your work](#save-your-work). |
| **Save display config**, **Load display config**, **Reset display config** | Keep the look of the graph (positions, colours, layout) in a `.display.json` file, load it again, or start again from the defaults. See [Display configuration](display/display-config.md). |

### The graph

The graph fills the middle of the screen. Classes are boxes; relationships are arrows with their name as a label. Hover
over a box or an arrow to see its description. Scroll to zoom, and drag with the right mouse button to move around. See
[Moving around and selecting](canvas.md).

The graph has its own small toolbar in its top-left corner:

| Button | What it does |
|---|---|
| **Add Node** | Then click an empty place on the graph to add a class there. |
| **Add Edge** | Then drag from one class to another to add a relationship between them. |
| **Edit Edge** | Appears when one relationship is selected; opens its **Edit edge** dialog. |
| **SPARQL query** | Opens the side panel on the **Query** tab. See [SPARQL queries](data/sparql.md). |
| **Add individuals** or **Individuals (n)** | Opens the side panel on the **Individuals** tab. See [Individuals](data/individuals.md). |
| **SHACL checks** | Opens the side panel on the **Checks** tab. See [Checks (SHACL)](data/checks.md). |

The **Reset view** button in the bottom-right corner of the graph fits the whole graph in view. It also puts the display
options back to their defaults; see [Moving around and selecting](canvas.md).

### The side panel

The side panel opens on the right of the graph when you select **SPARQL query**, **Individuals** or **SHACL checks**. It
has a tab for each. Select the same button again, or the **×** in the panel, to close it.

### The bottom bar

The bar along the bottom shows, from left to right:

- the OntoCanvas version, which links to the project on GitHub;
- **Ontology:** and the name of the open ontology, with its version and prefix when it declares them, and **versions ▾**
  when other versions are known (see [Term URIs and versions](uris-and-versions.md));
- **Nodes:** and **Edges:**, the number drawn;
- **Edges:**, a legend of the relationship types with their colours. Select a name to search for it;
- **Show comments**, which adds a term's `rdfs:comment` to its tooltip (see
  [Descriptions and images](display/descriptions-and-images.md));
- **Relationship names select:**, shown only when there are individuals (see [Individuals](data/individuals.md));
- **Selected:**, what is selected (see [Moving around and selecting](canvas.md));
- a warning link such as **⚠️ issues** when the ontology or its data has problems. Select it to see the list.

## Make a first edit

To rename a class:

1. Double-click the class on the graph. The **Edit class properties** dialog opens.
2. Change the text in **Label:**.
3. Select **OK**, or press ++enter++.

The new name appears on the graph, and **Save changes** appears in the toolbar. If you change your mind, select **Undo**
or press ++ctrl+z++.

To add a class, double-click an empty place on the graph, type a label in the **Add node** dialog and select **OK**. To
connect two classes, select **Add Edge** and drag from one class to the other. See [Classes](editing/classes.md) and
[Relationships](editing/relationships.md) for everything else you can change.

## Save your work

1. Select **Save changes** in the toolbar.
2. OntoCanvas saves the ontology as Turtle. By default your browser downloads it as a `.ttl` file with the name of the file
   you opened.

If you opened the file from your computer, and your browser lets web pages write to files, you can tick
**Overwrite file on save** under **Save changes** before you save: the file you opened is then replaced in place, with
no download.

See [Saving](saving.md) for what is kept of the original file.
