# Saving

This page explains how to save your edits, where the saved file goes, and what the saved Turtle looks like. Read it before
you edit an ontology that is kept under version control, where a small, reviewable change matters.

OntoCanvas reads many RDF formats (Turtle, RDF/XML, JSON-LD, N-Triples and others) but always **saves as Turtle**.

## Save your changes

The **Save changes** button appears in the toolbar as soon as you make an edit, and disappears again once the changes are
saved. If you see no **Save changes** button, there is nothing to save.

1. Make your edits.
2. Select **Save changes**.

By default the browser downloads the saved Turtle as a new file. It is named after the file you opened (for example
`building.ttl`). If the name does not end in `.ttl` or `.turtle`, `.ttl` is added (`building.owl` becomes
`building.owl.ttl`). An ontology with no file name is saved as `ontology.ttl`.

!!! note
    Undoing every edit does not hide the **Save changes** button: it stays until you save.

## Overwrite the file you opened

Instead of downloading a copy, OntoCanvas can write the changes back into the file you opened. This needs a browser that
lets a web page write to a file you chose (the File System Access API, available in Chromium-based browsers such as Chrome
and Edge).

1. Open the file from your computer with **Open ontology**, then **Open Ontology from TTL file**. You can also reopen it
   later with **Open last opened file** or from the **Previously opened** list in the same dialog.
2. If the browser asks whether OntoCanvas may edit the file, allow it.
3. Make your edits.
4. Tick **Overwrite file on save**, under the **Save changes** button.
5. Select **Save changes**. The file on disk is replaced with the saved Turtle.

After an overwrite, the saved file is what later saves are compared against, so saving again only changes what you edited
since.

If **Overwrite file on save** is ticked but OntoCanvas has no permission to write the file (for example because the
ontology was opened from a URL, or your browser cannot write files), the file is downloaded instead.

## How the Turtle is written

How the saved file is produced depends on the file you opened.

| You opened | What saving does |
|---|---|
| A Turtle file (name ending in `.ttl` or `.turtle`) | Only the lines your edits touch are rewritten. Everything else stays exactly as it was. |
| Any other format (RDF/XML, JSON-LD, N-Triples, …), or a Turtle file with another name | The whole ontology is written out as standard Turtle. |

### A Turtle file keeps its layout

When you save a Turtle file, unedited content stays byte-for-byte identical, so the difference between the old and new
file shows only your edits. OntoCanvas keeps:

- indentation, blank lines, line endings, and `#### … ####` section dividers;
- comments;
- the order of properties;
- typed literals as written (`"true"^^xsd:boolean` is not rewritten to `true`);
- `rdf:type` as written (it is not rewritten to `a`);
- OWL restrictions written as inline blank nodes, including `rdfs:subClassOf` lists with one item per line. Adding a
  relationship appends a new item without reflowing the existing ones.

This holds when you rename a class, add, change or remove a comment, add or delete a class, add, edit or remove
relationships and restrictions, edit object and data properties, set annotation properties, and edit example images.

For example, renaming the class `Door` to `Opening` in this file changes only the label line:

```turtle
<#Door> rdf:type owl:Class ;
    rdfs:label "Opening" .
```

!!! note
    In the rare case where rewriting only the touched lines would lose part of the ontology, OntoCanvas saves the whole
    file as standard Turtle instead, so no data is lost. The file is then reformatted.

### Other formats are converted

When you open another format and save, the result is valid Turtle, but the original formatting, comments and property order
are not kept: the file is converted to a fresh Turtle file. To edit with small, clean changes, open a `.ttl` file and save
it again.

## The line OntoCanvas adds to a converted file

When the whole ontology is written out as standard Turtle, OntoCanvas adds one comment line after the prefixes:

```turtle
# Created/edited with https://alelom.github.io/OntoCanvas/ version 2.13.0
```

The version is the version of OntoCanvas that saved the file. Saving again replaces the line rather than adding another.
A Turtle file saved with its layout kept does not get this line.

## Relative IRIs and `@base`

A Turtle file can write terms relative to its `@base`, as `<#Wall>` instead of a full IRI. OntoCanvas recognises these
terms when saving and changes them in place, so the file keeps its relative IRIs and no term is written a second time.

```turtle
@base <http://example.org/examples/baserelative#> .

<#Wall> rdf:type owl:Class ;
    rdfs:label "Wall" .
```

## What is not saved

Saving writes the ontology only. These are never written into the saved file:

- data files added to the ontology, and query results kept as data (see [Data files and folders](data/data-files-and-folders.md));
- imported ontologies, which are read for context only (see [Imported and external terms](owl/imports-and-external-terms.md));
- the layout, colours and other display settings, which are saved separately with **Save display config** (see
  [Display configuration](display/display-config.md)).

## Choose the serializer (debug mode)

With debug output turned on (see [Troubleshooting](troubleshooting.md#turn-on-debug-output)), a Turtle file shows a
choice under **Save changes**: **Custom TTL Serializer** keeps the layout as described above, and **rdflib Serializer**
writes standard Turtle. The choice is remembered for that file. You do not need it for normal use.

## Try it

| Example | What to try |
|---|---|
| [keeps-source-layout.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/saving/keeps-source-layout.ttl) | Saving changes only the lines an edit touches, in a file with class expressions, list values and statements spread over several lines. |
| [base-relative-iris.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/saving/base-relative-iris.ttl) | Terms written as `<#Term>` under `@base` are saved in place. Rename `Door` and save: only its label line changes. |
| [data-restriction-cardinality.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/saving/data-restriction-cardinality.ttl) | Data property restrictions are saved in the OWL 2 qualified form, and an edit changes only its own lines. |
| [undo-delete-class.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/saving/undo-delete-class.ttl) | Undo after deleting a class restores all of it before you save. |

!!! tip
    An ontology opened from a URL can only be downloaded, not overwritten. Download it, open the downloaded file with
    **Open Ontology from TTL file**, and you can then overwrite it on later saves.
