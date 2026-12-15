# Imported and external terms

This page explains how OntoCanvas handles terms that belong to another ontology: ontologies you import with
`owl:imports`, other vocabularies your ontology refers to, and classes declared in your file but defined elsewhere.
Read it to understand the dimmed nodes on the canvas, why some terms cannot be edited, and how to manage the list of
external references.

## How external terms look

Any class, relationship or data property that belongs to another ontology is drawn differently from your own terms:

- **Dimmed:** the node is drawn semi-transparent, at 50% opacity by default. You can change the opacity for each
  ontology in the [external references dialog](#manage-external-references).
- **Noted:** a small line above the label says where the term comes from, for example `(defined by: lib)`. It shows
  the prefix of the defining ontology, or its name when it has no prefix. The label itself is the term's plain name.
- **Explained on hover:** the tooltip of an imported class starts with `(Imported from …)`, and that of a class
  declared locally but defined elsewhere with `(Defined by …)`, followed by the term's description.

Terms of the OWL, RDF, RDFS and XSD vocabularies, such as `owl:Thing`, are dimmed too, but have no "defined by" line.

Open [imported-note.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/imported-note.ttl)
to see the note on classes and relationships.

## Imported ontologies

When the ontology you open has `owl:imports` statements, OntoCanvas tries to read each imported ontology in the
background, a moment after the ontology opens. It also reads the imports of those ontologies, up to three levels
deep and twenty ontologies in all.

What an imported ontology declares is used as read-only context:

- **Its properties** are listed in the **Object Properties**, **Data Properties** and **Annotation Properties** menus, in a
  collapsed group named "From other ontologies", with the import's prefix. They are listed even when your ontology
  does not use them. They are not drawn on the canvas, cannot be edited or deleted, and are never written into your
  ontology when you save.
- **Its labels and ranges** are used for the properties your ontology uses but does not declare itself.
- **Its prefixes** are used to show the terms of the namespaces it brings in.

The classes of an imported ontology are drawn only when your ontology refers to them, for example as a superclass,
as the domain or range of a property, or as the target of a restriction. They are drawn dimmed, as described above.

Reading an import can fail: the address may be offline, or its server may not allow a web page to read it. OntoCanvas
also gives up on an import that takes more than 8 seconds or is larger than 5 MB. When an import cannot be read,
nothing changes: the ontology still opens and works, but the import's properties are not listed and its terms show
only their local names.

!!! note
    An import written as a relative address, such as `owl:imports <parent.ttl>`, is read from next to the file you
    opened, so it works when you open the ontology by its web address. When you open the file from your computer,
    there is nowhere to read the import from, and nothing changes.

Open [fetchable-child.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/imports/fetchable-child.ttl)
to see an import that is read: its parent's class `Document` is drawn faded, and its properties appear in the menus.

## Use imported terms

Your ontology can use the classes and properties of an imported ontology without declaring them. OntoCanvas shows
them as follows:

- A relationship to an imported class is drawn to a dimmed node for that class.
- A restriction that points to an imported class is drawn, but it is read-only: the **Edit edge** dialog is locked,
  and pressing ++delete++ keeps the edge and says it is "a restriction on an imported class". To change it, edit the
  ontology file. See [Restrictions](restrictions.md).
- An imported data property used in a restriction is listed once, under **Data Properties**.
- In the edit dialogs, the identifier of an imported term is shown with its prefix, for example `lib:dueDate`, when
  its ontology has a prefix; otherwise its full IRI is shown.

Open [imported-terms.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/imports/imported-terms.ttl)
to see these cases. Its import does not need to be readable.

## Manage external references

The external references are the other ontologies and vocabularies that your ontology refers to. OntoCanvas builds the
list when an ontology opens, from:

- its `owl:imports` statements;
- the `@prefix` declarations of a Turtle file;
- the namespaces of the terms the ontology uses, other than its own and the standard OWL, RDF, RDFS and XSD ones;
- the references you added or changed earlier for the same file, which your browser remembers.

To open the list, click **Manage external references** in the toolbar, under **Open ontology**. The dialog
**Manage External Ontology References** opens.

### Show or hide external nodes

At the top of the dialog:

| Option | What it does |
|---|---|
| **Display external references in graph** | Untick it to hide the nodes of external classes from the canvas. |
| **External node layout:** | Where external nodes are placed relative to the classes that refer to them: **Auto-layout**, **Always right**, **Always top**, **Always bottom** or **Always left**. |

### Change a reference

Each reference in the list shows its address, which you can click to open in a new browser tab, and these settings:

| Setting | What it does |
|---|---|
| **Use prefix** | Tick it to show the terms of this ontology with a prefix, then type the prefix name in the field next to it. Untick it to show them without a prefix. |
| **Opacity:** | How transparent the nodes of this ontology are on the canvas, from 10% to 100%. The default is 50%. |
| **Delete** | Removes the reference from the list. |

For an imported ontology, a line under the address gives its version:

| Line | Meaning |
|---|---|
| `Version: reading…` | The import is still being read. |
| `Version 1.0.0` | The version the imported ontology declares. |
| `· pinned to this release` | Your `owl:imports` names this release's `owl:versionIRI`, so later releases do not change what you import. |
| `· follows the latest release` | Your `owl:imports` names the ontology's own IRI, so it reads whichever release is the latest. |
| `· 1.1.0 available` | A newer release of the imported ontology exists. |
| `No version declared` | The imported ontology was read, but declares no version. |
| `Version unknown: the import could not be read` | The import could not be read (see above). |

When the import is a file address, neither the ontology's IRI nor its version IRI, the line does not say whether it is
pinned.

### Add a reference

1. In **Add External Ontology**, type the address of the ontology, for example
   `http://purl.org/dc/elements/1.1/`.
2. Click **Add**, or press ++enter++. The button shows "Validating..." while OntoCanvas reads the address.
3. If the address returns an RDF ontology, it is added to the list. Its prefix is taken from the ontology's
   `vann:preferredNamespacePrefix` when it declares one, or otherwise guessed from the address. Change it with
   **Use prefix** if needed.
4. Click **Close**.

If the address is not a valid URL, already in the list, cannot be read, or does not return RDF, a message says so and
nothing is added.

Once a reference is added, the classes of that ontology can be searched in the **Add from referenced ontology** tab
of the **Add node** dialog (double-click an empty part of the canvas to open it). A class added this way is drawn as
an external node, not created as a new class of your ontology. See [Classes](../editing/classes.md).

!!! note
    Changes in this dialog are remembered by your browser for this file. What is written to the file when you save
    depends on how it was opened. For a Turtle file, saving keeps the file's `owl:imports` as they were. For a file
    opened in another format, saving adds an `owl:imports` for each reference in the list that the ontology does not
    already import, except the standard vocabularies. See [Saving](../saving.md).

## Open an external ontology

To look at the ontology an external class comes from:

1. Right-click the dimmed node of the external class.
2. Choose **Open external ontology**.

The ontology opens in OntoCanvas in a new browser tab. If you opened the ontology you are editing from a file on your
computer, OntoCanvas first looks for the external ontology's file in the same folder (it asks once for access to the
folder) and opens it from there when it finds it. Otherwise it opens the ontology by its web address.

This menu item appears only for classes drawn from another ontology, not for stubs declared in your own file, and only
when the class's ontology is in the external references list.

## Terms defined elsewhere

Ontologies often reuse terms that are really defined in another ontology. A common case is a class from a standard
vocabulary, brought in for alignment and declared locally as a small "stub", typically with `rdfs:isDefinedBy`
pointing at its source:

```turtle
geo:Geometry rdf:type owl:Class ;
    rdfs:isDefinedBy <http://www.opengis.net/ont/geosparql> .
```

OntoCanvas treats such terms as belonging elsewhere, in the same way as imported terms:

- **Dimmed** on the canvas, so they read as "not part of this ontology's own definitions".
- **Noted** with a `(defined by: …)` line above the label, using the prefix declared for the defining ontology (for
  example `(defined by: geo)` above `Geometry`).
- **Read-only:** in the **Edit class properties** dialog, the label, comment, annotation properties and data property
  restrictions cannot be changed. A ⚠️ icon in the dialog's header explains, when you point at it, that the class is
  defined in the external ontology and must be edited by opening that ontology instead.
- **Explained on hover:** the tooltip starts with a `(Defined by …)` note, followed by the term's description.

A class counts as defined elsewhere when:

- it has an `rdfs:isDefinedBy` that points to an ontology other than the one you opened, or
- its own IRI is in a namespace other than your ontology's, even without `rdfs:isDefinedBy`.

Terms in your ontology's own namespace stay fully editable.

Relationships and data properties can also be defined elsewhere. Their edit dialogs have a **Defined by
(rdfs:isDefinedBy)** field. Setting it to another ontology's IRI marks the property as imported: its label can no
longer be edited, and it can be shown with a prefix (for example `geo:hasGeometry`).

### A stub with the same local name as your own class

Your ontology may have a class with the same local name as an external stub it specialises, for example your own
`:Party` that is a subclass of a standard's `std:Party`. OntoCanvas keeps them apart:

- your class is a normal, editable node with the name `Party`, wherever the two are declared in the file;
- the stub is a separate, dimmed external node;
- a `subClassOf` edge joins your class to the stub.

Open [same-local-name-stub.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/imports/same-local-name-stub.ttl)
to see this.
