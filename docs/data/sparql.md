# SPARQL queries

The **Query** tab of the side panel runs SPARQL queries over the open ontology, the ontologies read with it as context, and any
data you added to it. Use it to ask questions the graph does not answer at a glance: every subclass at any depth, the
individuals of a class, counts, or a derived set of triples. Queries are read-only: nothing you run changes the ontology.

!!! note
    The side panel is not available in an embedded view.

## Open the Query tab

1. Open an ontology (or [data files with no ontology](data-files-and-folders.md)).
2. In the graph toolbar, next to **Add Edge**, click **SPARQL query**.

The side panel opens on the **Query** tab. Click **SPARQL query** again, or the **×** at the top of the panel, to close it.
The panel also has an **Individuals** tab (see [Individuals](individuals.md)) and a **Checks** tab (see
[Checks (SHACL)](checks.md)).

Try it with [query-panel.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/query-panel.ttl),
a small ontology whose header comment lists queries to run: a property path, a language tag, a blank node, an aggregate,
`ASK`, `CONSTRUCT` and a refused update.

## Write and run a query

The editor starts with a query you can run as it is:

- for an ontology, a `SELECT` that lists every class with its label;
- for a file that holds individuals, a `SELECT` that lists the individuals with their classes.

Above the query are `PREFIX` lines for `rdf`, `rdfs`, `owl` and `xsd`, followed by every prefix the open file declares, so you
can write names such as `:Room` or `owl:Class` straight away.

To run a query:

1. Edit the text in the editor.
2. Click **Run**, or press ++ctrl+enter++ (++cmd+enter++ on a Mac).
3. To stop a query that takes too long, click **Stop**. The status line then says "Stopped."

The status line next to **Run** says how many rows or triples came back and how long the query took.

For example, with `query-panel.ttl` open:

```sparql
SELECT ?c WHERE { ?c rdfs:subClassOf+ :Space }
```

returns `:Bedroom` and `:Room`, the subclasses of `:Space` at any depth.

!!! warning
    `INSERT`, `DELETE` and other update queries are refused with "SPARQL update queries are not supported: queries are
    read-only." To change the ontology, edit it on the canvas.

### Edit the query

The editor highlights SPARQL syntax, matches brackets and wraps long lines. It keeps its own undo history:

| Keys | Action |
|---|---|
| ++ctrl+enter++ / ++cmd+enter++ | Run the query |
| ++ctrl+z++ | Undo the last edit in the editor |
| ++ctrl+y++ or ++ctrl+shift+z++ | Redo |
| ++tab++ | Leave the editor (focus moves to the next control) |

When you open another ontology, an editor you have not edited gets the new file's starting query and prefixes. Undo does not
bring back the previous ontology's query. A query you have edited is kept; if the new file declares other prefixes than the
ones in your query, a note says that a name like `:Room` may not match, and you should edit the `PREFIX` lines.

!!! note
    If the editor cannot be loaded (for example, offline), a plain text box takes its place. You can still write and run
    queries in it.

## What a query runs over

A query sees, as one dataset:

- the triples of the open ontology, including your unsaved edits;
- the ontologies read as context: the ontology's imports and the ontologies named by added data (see
  [Data files and folders](data-files-and-folders.md)). They are read-only;
- the data you added in the **Individuals** tab, including every named graph, even the ones you unticked there.

When data is added, a line above the editor says "Querying the ontology and N data files." with a **manage in Individuals**
button that opens the tab where data is added and removed.

!!! note
    Classes drawn as faded stubs because they come from another ontology are not part of the open ontology's own triples. They
    are only in the query data when that ontology is read as context.

The default graph of a query is the merge of every graph: a triple stated in two files or two named graphs counts once. To
query one named graph, use `GRAPH`:

```sparql
SELECT ?s ?p ?o WHERE { GRAPH <http://example.org/batch/1> { ?s ?p ?o } } LIMIT 20
```

## Read the results

What you see depends on the kind of query.

| Query | Result |
|---|---|
| `SELECT` | A table with one column per variable (`?class`, `?label`, …) |
| `ASK` | `true` or `false` |
| `CONSTRUCT`, `DESCRIBE` | The triples, as Turtle text |

In the table:

- an IRI is shown as a prefixed name (`owl:Class`) when a prefix fits, otherwise in full as `<…>`;
- a literal is quoted, with its language tag (`"Raum"@de`) or its datatype (`"5"^^xsd:integer`);
- a blank node is shown as `_:label`;
- an empty cell means the variable has no value in that row.

Hover over a cell to see its full value. When a value names an image (a `.png`, `.jpg` or similar path or address), hovering
the cell shows the image, if it can be found in the folder you opened or next to the data's address.

### Result limits

The panel reads at most **500 rows** (or 500 triples) of a result. When there are more, the status line says "The first 500
rows in … ms; there are more". Add a `LIMIT`, or a more selective pattern, to see the rows you want. Your own `LIMIT` and
`OFFSET` still apply when they are smaller.

## Show a result in the graph

### Outline the result after each run

With **Show results in the graph** ticked (next to **Run**), each run outlines in the graph the classes, relationships and drawn
individuals that the result names, and brings them into view. Nothing is selected.

- A line says what was outlined, for example "2 classes outlined in the graph.", with **Clear** to remove the outline.
- When the result names more than 500 things in the graph, the line says there are too many to outline.
- When the result names everything that is drawn, nothing is outlined.

Untick the box to turn this off. Your choice is remembered in the browser.

### Select the result in the graph

Above a result that names something drawn, a **Select in graph** button says what it selects, for example
**Select in graph (2 classes)** or **Select in graph (1 relationship)**. Click it to select those nodes and edges and bring
them into view.

- A `SELECT` result is matched row by row: an IRI in a cell matches a class, a relationship or an individual drawn in the graph.
  A property named without the two ends of an edge selects every edge that uses it.
- A `CONSTRUCT` or `DESCRIBE` result is matched triple by triple. The status line says how many of its triples are in the graph,
  for example "; 2 of 3 are in the graph".
- Individuals in the result that are not drawn yet are drawn first, up to the limit of individuals the graph draws (300). The
  button says so, for example **Select in graph (draws 12 individuals)**. A query on its own never draws individuals.

A result with nothing to match (such as a `COUNT`) has no button.

## Add a CONSTRUCT result to the data

A `CONSTRUCT` or `DESCRIBE` result can be kept as data. This is how you apply a rule that derives triples and then look at
what it derived:

1. Run a `CONSTRUCT` or `DESCRIBE` query.
2. Under the result, click **Add result to the data**.

The query runs again over the same sources, without the 500-triple display limit, and its triples are added as a data source
named "Query result", in the named graph `urn:ontocanvas:result`. The status line says how many triples were added.

- The result is listed in the **Individuals** tab, can be hidden or removed like any data, is queried and drawn with the rest,
  and is never saved.
- Adding a result again replaces the one added before. The earlier result is not part of the input of the new one.
- A result of more than 200,000 triples, or of no triples, is not added; a message says why.

The [adiro-promotion dataset](https://github.com/alelom/OntoCanvas/tree/main/examples/datasets/adiro-promotion) shows this with
local files: open `fields.ttl` as the ontology, add `assertions.nq` in the Individuals tab (**From a file…**), paste the rule
in `promotion.rq` into the editor and run it. It gives two triples; **Add result to the data** keeps them as a graph of their
own, drawn and queried with the assertions.

## Reuse a query

### Query history

Every query you run is recorded for the open ontology. The **History (N)** list above the editor offers them again, newest
first, each with the time it was run and its first line.

- Choosing one puts it in the editor. It does not run it.
- The history is kept per ontology (by its ontology IRI, or by its file name when it declares none), in the browser: up to 30
  queries per ontology and 50 ontologies.
- **Clear** forgets the queries run on this ontology.

### Saved queries

You can load a library of saved queries (`.rq` or `.sparql` files):

1. Click **Load saved queries…** above the editor.
2. Next to **From**, click **Files…** to pick query files (or a manifest), **Folder…** to pick a folder of checks, or type the
   address of a manifest or a query and click **Load**.
3. Choose a query in the **Saved queries (N)** list. It is put in the editor, not run.

Each query is titled by its manifest entry, or else by its first comment line, or else by its file name. Queries loaded with a
manifest are grouped under the manifest's title. **Clear** next to the list forgets the saved queries. The library is kept
while you open other ontologies in the same session. Manifests are described in [Checks (SHACL)](checks.md).

Try it with the [readings example](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/checks/readings.ttl&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/checks/readings-data.ttl&checks=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/checks/manifest.json),
which opens an ontology with its data and a manifest of two saved queries and two shapes files.

## Prefixes in RDF/XML and JSON-LD files

For an RDF/XML file, the starting `PREFIX` lines include the namespaces declared on its root element. For a JSON-LD file, they
include the namespace terms of its `@context`, but not its term shortcuts. Try
[rdfxml-prefixes.rdf](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/rdfxml-prefixes.rdf)
and
[jsonld-prefixes.jsonld](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/jsonld-prefixes.jsonld).

## When something goes wrong

| Message | What to do |
|---|---|
| "Open an ontology first: there is nothing to query yet." | Open an ontology or data files, then run again. |
| A syntax error from the parser | Fix the query text and run it again. |
| "Another ontology was opened while the query ran, so its result was dropped. Run it again." | Run the query again on the new ontology. |
