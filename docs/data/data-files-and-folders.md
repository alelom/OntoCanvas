# Data files and folders

This page explains how to bring instance data into OntoCanvas: data files on their own with no ontology, data added to an open
ontology from files, addresses, dropped files or a whole local folder, and the ontologies that data names. Use it when you want
to look at or query the output of a process, a dataset, or any RDF data next to the ontology that describes it.

Data you add is read-only and never saved. It stays in your browser: nothing is uploaded. Once added, its individuals are
listed in the [Individuals](individuals.md) tab, can be drawn in the graph, and are included in
[SPARQL queries](sparql.md) and [checks](checks.md).

## Supported data files

| Format | Extensions |
|---|---|
| Turtle | `.ttl`, `.turtle` |
| N-Triples | `.nt` |
| N-Quads | `.nq` |
| TriG | `.trig` |
| JSON-LD | `.jsonld` |
| RDF/XML | `.rdf`, `.owl` |
| Notation3 | `.n3` |

Any of these can be gzip-compressed (`part-0001.nq.gz`). A compressed file is decompressed in the browser, and its format is
told from its name without `.gz`.

Named graphs (in N-Quads, TriG or JSON-LD) are kept: each is listed in the Individuals tab, and queries can address it.

## Explore data files with no ontology

When you have data but no ontology to open first:

1. Open the **Open ontology** dialog (it is shown when the app starts, and from the **Open ontology** button).
2. In the box that says "No ontology to open? Explore data files or a folder of them on their own, or drop them on this box:",
   do one of the following:
    - click **Explore data files…** and pick one or more files;
    - click **Explore a folder…** and pick a folder (see [Add a folder](#add-a-folder));
    - drag files or folders from your file manager and drop them on that box.

OntoCanvas opens an empty, unsaved workspace named "Data files (no ontology)" and adds the files to it as data. While the data
is read, a loading screen shows the progress, with a **Cancel** button.

The bottom bar says "Exploring data files with no ontology open. Open an ontology first, and the data after it, to see the
individuals in their full ontology context." OntoCanvas also tries to read the ontologies the data names (see
[Ontologies the data names](#ontologies-the-data-names)), so its classes get their labels.

!!! note
    Opening an ontology afterwards clears the data, as opening any other ontology does. To see the data with its ontology, open
    the ontology first, then add the data.

## Add data to the open ontology

Data is added in the **Individuals** tab:

1. Open an ontology.
2. Click **Add individuals** (or **Individuals (N)**) in the graph toolbar, next to **SPARQL query**.
3. At the top of the tab, use one of:
    - **From a file…**: pick one or more data files;
    - **From a folder…**: pick a folder of data (see [Add a folder](#add-a-folder));
    - the field **or a data URL (https://…)**: type or paste an address, then click **Add** or press ++enter++.

A progress line shows what is being read, with the number of triples read so far, and a **Cancel** button. When a file cannot
be added, the line says why.

### Drop files on the page

While the Individuals tab is open, you can drag data files or folders from your file manager and drop them on the tab or on the
graph. The area is highlighted while you drag over it.

### Several files at once

Files picked or dropped together are added as one selection: one question about their total size, one progress line
("Adding 2 of 3: …"), and **Cancel** stops the rest. If one file fails, the others are still added, and the reasons are listed
at the end.

Only one read runs at a time. Files dropped while a read is going on are not taken: the line says "Wait for this read to finish,
or Cancel it, to add more."

### Data from an address

An address must be `http` or `https`, and the server must allow other sites to read it (CORS). Otherwise the line says the
address could not be fetched. Files on `raw.githubusercontent.com` work.

### Open an ontology and its data by link

Add `data=` to a link that opens an ontology with `onto=`, once for each data file:

```text
https://alelom.github.io/OntoCanvas/?onto=<ONTOLOGY_URL>&data=<DATA_URL>&data=<DATA_URL_2>
```

The addresses can be written as they are or percent-encoded. When the link opens:

- the ontology opens, then the data is added under the loading screen;
- the side panel opens on the **Query** tab, with a line saying the data is queried, or why a file could not be added;
- the files listed in `data=` share the 50 MB limit between them (see [Size limits](#size-limits)).

`data=` needs `onto=`, is ignored in an embedded view, and is dropped from the address when you open another ontology. See
also [URL parameters](../reference/url-parameters.md).

Try [query-panel.ttl with query-panel-data.ttl added](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/query-panel.ttl&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/query-panel-data.ttl).

## Size limits

Data is held in the browser's memory, so its size is checked before and while it is read.

| Data size | What happens |
|---|---|
| Up to 2 MB | Loaded straight away |
| 2 MB to 10 MB | You are asked first: loading is slow and memory heavy, and queries should be selective |
| 10 MB to 50 MB | You are asked first, with the number of triples and the memory the data comes to, and a warning that the page may stop responding |
| Over 50 MB | Refused |

- For a selection of files, or the files of a folder, the total counts: the files share the 50 MB.
- For a compressed file, the question is based on an estimate of its size once decompressed. The read stops, and nothing of the
  file is kept, if the data passes 50 MB decompressed.
- For an address, a size announced by the server over 50 MB is refused before the download.

When data is too large, load fewer files (one part, one batch), or use a tool with a database for the whole dataset.

## Manage the data you added

The Individuals tab lists what you added:

- each file as "name — N triples", with **Remove**, which takes those individuals out of the queries and the list;
- each folder as a row with its number of data files and images, with **Remove folder**, which takes out every file from it.
  Its files are listed under it.

### Named graphs

When the data has named graphs, a **Graphs** list shows one row per graph, with its label (or IRI) and its number of quads.
Untick a graph to leave its statements out of the Individuals tab, the counts and the drawn individuals. Queries and checks
still see every graph.

The [run-parts dataset](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/run-parts/vocabulary.ttl&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/run-parts/part-0001.nq.gz&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/run-parts/part-0002.nq.gz)
has one named graph per batch.

### Numbered parts

Data is often split into numbered parts, such as `part-0001.nq.gz` or `data-0002-of-0005.ttl`. When the parts you added have
gaps, a notice says which parts seem to be missing. Click **Add files…** in the notice to add them, or **Dismiss** to hide it
until what it says changes.

### What clears the data

Opening another ontology clears the added data, and the data is never saved with the ontology.

## Add a folder

A folder adds every data file under it, in its subfolders too, in name order (`part-2` before `part-10`). Its image files
(`.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`, `.svg`) are kept for previews (see [Images in the data](#images-in-the-data)).

Use **Explore a folder…** on the start screen, **From a folder…** in the Individuals tab, or drop the folder. How the folder is
picked depends on the browser:

| Browser | What happens |
|---|---|
| Chrome, Edge | A folder picker opens. The browser asks whether the site may view the files. The folder is remembered for your next visit. |
| Firefox, Safari | The browser's folder upload dialog opens. Nothing is uploaded: the files stay on your computer. |
| Any browser | A folder dropped on the page is read the same way. |

### Reopen the last folder

In Chrome and Edge, the folder you picked last is remembered. On a later visit, a **Reopen <folder name>** button appears next to
**Explore a folder…** and **From a folder…**. Click it to add the folder again; the browser asks first whether the page may read
it. Only the folder's reference is kept, never its files.

### What is skipped

- Hidden files and folders (names starting with `.`), and `node_modules` folders.
- Office lock files (`~$…`) and downloads in progress (`.partial`, `.crdownload`, `.part`, `.download`, `.tmp`).
- Any other file that is neither data nor an image. Skipped files are counted, never opened, so an online-only file of a
  cloud-synced folder is not downloaded.

When the folder is added, the progress line sums up what was found, for example "Added 3 data files from run-0001; 2 images
kept for previews; 1 other file skipped."

### Folder limits

- A folder of more than **50,000 files** is refused while it is listed: it does not look like one dataset (a home folder, a
  whole drive). Open the folder of one run or dataset instead.
- The data files of a folder share the 50 MB data limit, with the same questions as a selection of files.
- A folder with no data files is not added, and the line says which extensions are read.
- On Windows, the browser cannot open a file whose full path is longer than 260 characters. Such files are left out and
  counted, and the rest of the folder is still added. When the data names images the folder does not seem to hold, a warning in
  the bottom bar says so.

## Ontologies the data names

Data generated by a process often says which ontologies it was made with. When you add data, OntoCanvas looks for them:

- the objects of `prov:used`, `dct:conformsTo` and `void:vocabulary` in the data;
- when the data names none, the namespaces of its classes and properties (leaving out `rdf`, `rdfs`, `owl`, `xsd` and the other
  reserved vocabularies).

The ontologies found that are not loaded yet are read on their own, with their own imports, as **context**:

- they name the classes of the individuals: a class the open ontology does not declare is drawn with its label and says which
  ontology defines it (see [Individuals](individuals.md));
- [SPARQL queries](sparql.md) run over them too;
- they cannot be edited, are never written to the open ontology, and are never saved. Opening another ontology forgets them.

A note in the bottom bar says what was read and what could not be, for example "Loaded the ontologies the data was made with:
… read as context only, to name its classes: they can't be edited or saved." On a first load, the loading screen waits up to a
few seconds for them ("Reading the ontologies the data names…"), so the classes are usually drawn with their labels at once.

!!! warning "Addresses the data makes the page request"
    Data you add can make the page request the addresses it names, and their imports, as an ontology's imports can. OntoCanvas
    limits this:

    - only `http` and `https` addresses, at most ten, each tried once;
    - addresses plainly on your machine or a private network (`localhost`, private and link-local IP ranges, `.local` names)
      are skipped, at every level of imports.

    A name that resolves to such an address, or a redirect to one, cannot be detected by the browser and is not caught.

The [adiro-run dataset](https://alelom.github.io/OntoCanvas/?onto=https://w3id.org/adiro/adiro_drawing_metadata/7.0.1&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/adiro-run/part-0001.nq.gz)
names the ontology versions it was made with. To see all of them read, start from the file on its own with
**Explore data files…**.

## Images in the data

A value that names an image (a path or address ending in `.png`, `.jpg` or similar) is shown as an image:

- under the value in the individual's card, in the Individuals tab;
- in the individual's tooltip in the graph;
- on hover over the cell in a query result.

A relative path is looked up in the folder you opened (with **Explore a folder…** or **From a folder…**), or next to the data's
address when it was added from one. An `http` or `https` address is requested only when the image is shown, and never one on
your machine or a private network. When an image cannot be shown, its place says why.

## Example datasets

The [`examples/datasets`](https://github.com/alelom/OntoCanvas/tree/main/examples/datasets) folder holds small datasets shaped
like the output of a batch process, one folder each with a README. Open the dataset's ontology, then add its data.

| Dataset | Shows |
|---|---|
| [run-parts](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/run-parts/vocabulary.ttl&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/run-parts/part-0001.nq.gz&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/run-parts/part-0002.nq.gz) | A run in numbered, gzip-compressed N-Quads parts, one named graph per batch; the graphs listed with a checkbox each. Add the other parts to see the numbered-parts notice change. |
| [adiro-run](https://alelom.github.io/OntoCanvas/?onto=https://w3id.org/adiro/adiro_drawing_metadata/7.0.1&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/datasets/adiro-run/part-0001.nq.gz) | A run that names the ontology versions it was made with: they are read as context and name the classes of its individuals. |
| [run-folder](https://github.com/alelom/OntoCanvas/tree/main/examples/datasets/run-folder) | The folder of a run: compressed parts in two named graphs, a Turtle file, and images named by the data. Download it and open the folder to see the images in the cards, tooltips and query results. |
| [adiro-job](https://github.com/alelom/OntoCanvas/tree/main/examples/datasets/adiro-job) | A whole job as a folder tree, with several runs whose parts have the same names. Local only: download it and pick its `job` folder. |
| [adiro-promotion](https://github.com/alelom/OntoCanvas/tree/main/examples/datasets/adiro-promotion) | Field assertions and a rule that derives values from the accepted ones, to run in the Query tab and keep with **Add result to the data** (see [SPARQL queries](sparql.md)). |
