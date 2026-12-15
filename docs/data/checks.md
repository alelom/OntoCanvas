# Checks (SHACL)

The **Checks** tab of the side panel checks the open ontology and the data added to it against SHACL shapes, and shows a report
of what does not conform. Use it to validate instance data against rules (a reading has exactly one region, a value is a string)
without leaving the browser. Checks are read-only: they change nothing.

!!! note
    The side panel is not available in an embedded view.

## Try the example

The [readings example](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/checks/readings.ttl&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/checks/readings-data.ttl&checks=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/checks/manifest.json)
opens an ontology of readings, adds its data, and loads a manifest of checks. The Checks tab opens with two shapes files
loaded. Click **Run checks**: the report groups 4 violations and 1 warning by shape, and lists one SPARQL-based shape as not
checked.

## Open the Checks tab

In the graph toolbar, next to **Add Edge**, click **SHACL checks**. The side panel opens on the **Checks** tab. Click the button
again, or the **×** at the top of the panel, to close it.

## Load shapes

Shapes are SHACL shapes in Turtle (or N-Triples or TriG). When no shapes are loaded, the **Load shapes…** section is open. Next to
**From**:

- **Files…**: pick shapes files (`.ttl`, `.turtle`, `.shacl`, `.nt`, `.trig`), query files (`.rq`, `.sparql`) or a manifest
  (`.json`), one or several at once;
- **Folder…**: pick a folder of checks. When the folder has a manifest, what it lists is loaded; otherwise its `.rq` files and the
  Turtle files named like shapes (`*.shacl.ttl`, or a name containing `shape` or `shapes`) are loaded;
- the address field (`https://…/manifest.json`): type the address of a manifest, a query or a shapes file, then click **Load** or
  press ++enter++.

A line under the controls says what was loaded, for example "2 shapes files loaded.", and names the first file that could not
be read and why.

Each loaded shapes file is listed with its name, the number of shapes in it that are run, and the manifest it came with. Click
**Remove** to unload it. Loading a file again from the same place replaces it.

!!! note
    A shapes file must hold at least one shape with a target; otherwise it is not loaded ("it holds no SHACL shape with a
    target").

The shapes and saved queries you load are kept for the session, also when you open another ontology: the checks of a domain
usually apply to all of its files.

### Load checks by link

Add `checks=` to a link, with the address of a manifest, a query or a shapes file. Repeat it for several. The checks are loaded
once the ontology and its data are open. When they include shapes, the side panel opens on the Checks tab; when they are only
queries, it opens on the Query tab. See also [URL parameters](../reference/url-parameters.md).

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&data=<DATA_URL>&checks=<MANIFEST_URL>
```

## Write a manifest

A manifest is a JSON file that lists saved SPARQL queries and SHACL shapes files, by path relative to the manifest. One manifest
loads both: the shapes go to the Checks tab and the queries to the Query tab (see [SPARQL queries](sparql.md)).

```json
{
  "title": "Readings checks",
  "queries": [
    "queries/readings-by-region.rq",
    { "path": "queries/unread.rq", "title": "The readings with no text", "description": "Those with an outcome, or with nothing" }
  ],
  "shapes": [
    "shapes/readings.shacl.ttl",
    "shapes/no-web-addresses.shacl.ttl"
  ]
}
```

| Field | Meaning |
|---|---|
| `title` | The name the queries and shapes are grouped under. Without it, the manifest's file name is used. |
| `queries` | A list of query files: a path, or an object with `path` and an optional `title` and `description` |
| `shapes` | A list of shapes files, in the same form |

A manifest must list at least one query or one shapes file. A saved query without a `title` is named by its first comment line,
or else by its file name.

When you pick files one by one, a manifest finds the files it lists among the files picked, by name. Pick the folder, or the
manifest together with its files.

!!! note
    A manifest opened from an address does not load files it names on your machine or a private network (`localhost`, private
    IP ranges), unless the manifest itself is served from that same place.

## Run the checks

1. Load shapes.
2. Click **Run checks**. It is disabled until shapes are loaded.
3. The status line shows the progress, "Checking shape 2 of 5…". Click **Stop** to stop after the current shape.

When the run ends, the status line sums it up:

- "Conforms: 3 shapes checked in 120 ms." when there is nothing to report;
- "4 violations, 1 warning: 3 shapes checked in 120 ms." otherwise.

### What is checked

- The data checked is the open ontology and every graph of the data added to it, including graphs you unticked in the
  Individuals tab. A triple stated twice counts once.
- The ontologies read as context (imports, and the ontologies the data names) are not part of the checked data.
- The shapes run are those with a target (`sh:targetClass`, `sh:targetNode`, `sh:targetSubjectsOf`, `sh:targetObjectsOf`), and
  node shapes that are also classes (their target is implicit).

!!! warning "SPARQL-based shapes are not checked"
    Shapes that use SPARQL-based constraints or targets (`sh:sparql`, `sh:target`), directly or through the shapes they use, are
    not run: one query per focus node is too slow in the browser. The report lists them as not checked, so a report without them
    is never read as "conforms" for them.

Opening another ontology stops a run and clears the report.

## Read the report

The report groups the results by shape, in the order the shapes ran. Each shape's heading shows its name and its counts, for
example "shapes:Reading (2 violations, 1 warning)". Click the heading to collapse or expand it.

Within a shape, violations come first. Each result shows:

| Part | Meaning |
|---|---|
| Severity | **Violation**, **Warning** or **Info**, from the shape's `sh:severity` (Violation by default) |
| Focus node | The node that does not conform. When it is an individual, it is a button that opens its card in the Individuals tab (see [Individuals](individuals.md)). |
| Path | The property the constraint is on, in SPARQL property path syntax, such as `:readText`, `^:inRoom` or `:a/:b*` |
| `=` value | The value that failed, when there is one |
| Message | The shape's `sh:message`, or else the name of the constraint that failed (for example `MinCountConstraintComponent`). Hover it for the constraint's name. |

Names are shown with the prefixes of the open file and of the shapes files.

A report shows at most 500 results, violations first, then warnings, then infos. A line under it says how many are not shown.
Each shape's counts still count all of its results.

## Show the results in the graph

- **Show all in graph (N focus nodes)**, at the top of the report, outlines every focus node of the report in the graph and
  brings them into view.
- **Show in graph**, in a shape's heading, does the same for that shape's results.

Nothing is selected. Individuals that are not drawn yet are drawn first, up to the limit of 300 individuals the graph draws. A
line under the button says what happened, for example:

- "3 focus nodes outlined in the graph."
- "None of these focus nodes is drawn."
- "These focus nodes are all that is drawn: there is nothing to single out."
- "… matches in the graph: too many to outline." (more than 500)

and, when the limit left some out, how many individuals were not drawn.

## When something goes wrong

| Message | What to do |
|---|---|
| "Open an ontology or add data first: there is nothing to check yet." | Open an ontology or data files, then run again. |
| "Nothing was loaded." with a reason | Check the file type, the manifest's paths, or that the server lets other sites read the address. |
| "it could not be fetched (offline, or the server does not allow other sites to read it)" | Use an address that allows cross-site reads, such as `raw.githubusercontent.com`, or load the files from your computer. |
| "The check failed: …" | Read the reason; it usually points at a shape the validator could not read. |
