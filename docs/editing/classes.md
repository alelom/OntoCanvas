# Classes

This page shows how to add classes to an ontology, edit their label, comment and annotation values, edit several classes
at once, and connect a class to its parents. It also lists which classes cannot be edited and why.

Every change described here is held in the browser until you save. See [Saving](../saving.md) for how to write the
ontology back to a Turtle file.

## Add a class

You can open the **Add node** dialog in two ways:

- In the editing toolbar at the top left of the canvas, click **Add Node**, then click an empty space on the canvas
  where the new class should go.
- Double-click an empty space on the canvas.

The new class is placed where you clicked. Then:

1. In **Label**, type the class name as people should read it, for example `Wall segment`.
2. Check the line under **Identifier (derived from label):**. It shows the IRI the class will get: the ontology's
   namespace followed by the label in UpperCamelCase, for example `…#WallSegment`.
3. Optionally fill in **Comment (rdfs:comment)**, the annotation values and the data property restrictions (see
   [The class dialog](#the-class-dialog) below).
4. Click **OK**, or press ++enter++.

**OK** stays disabled while the label is empty. If another class already has the same identifier (the comparison
ignores case), the dialog shows *A node with the same identifier already exists.* and you need a different label.

To close the dialog without adding anything, click **Cancel**, press ++escape++, or click outside the dialog.

OntoCanvas writes the new class as an `owl:Class` with an `rdfs:label`:

```turtle
:WallSegment a owl:Class ;
    rdfs:label "Wall segment" .
```

!!! tip
    The example [label-differs-from-name.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/uris/label-differs-from-name.ttl)
    shows how identifiers relate to labels. Add a class labelled `Wall segment` to see the identifier `WallSegment`
    derived.

### Add a class from a referenced ontology

When the ontology references external ontologies (see
[Imported and external terms](../owl/imports-and-external-terms.md)), the **Add node** dialog has a second tab,
**Add from referenced ontology**.

1. Open the **Add node** dialog and click **Add from referenced ontology**.
2. In **Search class**, type part of the class name or label. Matching classes are listed with the ontology they come
   from.
3. Click a result. Its description appears below the list. A class that is already on the canvas is marked
   *The node related to this class is already existing in the editor canvas.*
4. Click **OK**.

The class is drawn as an external node. It is not declared as a class of your ontology; connect it to your own
classes with relationships (see [Relationships](relationships.md)) to use it.

## Edit a class

To open the **Edit class properties** dialog for a class, do one of the following:

- Double-click the class.
- Right-click the class and choose **Edit properties...**.

Change what you need, then click **OK** or press ++enter++. **Cancel**, ++escape++ or a click outside the dialog
closes it without changes.

!!! note
    ++enter++ confirms the dialog even while the cursor is in the comment box, so a comment cannot contain line breaks
    typed in this dialog.

### Rename a class

Change the text in **Label** and click **OK**. Renaming changes only the class's `rdfs:label`. The class keeps its IRI,
which the dialog shows under **Identifier:**, so relationships and other ontologies that refer to the class are not
affected.

## The class dialog

The **Add node** and **Edit class properties** dialogs share these fields. Sections appear only when the ontology has
something to put in them.

| Field | What it does |
|---|---|
| **Label** | The class's `rdfs:label`. |
| **Identifier** | The class's IRI. Read-only. In **Add node** it is derived from the label; in **Edit class properties** it is the IRI the class already has. |
| **Comment (rdfs:comment)** | A free-text description, written as `rdfs:comment`. Leave it empty to remove the comment. |
| **Set annotation properties** | One row per annotation property of the ontology, grouped as in the [Annotation Properties menu](annotation-properties.md). Shown only when the ontology has annotation properties. |
| **Assign data property restriction** | The data properties this class restricts, with their cardinality. Shown only when the ontology has data properties. |

The ℹ️ icon in the title bar of **Edit class properties** summarises what the dialog edits.

### Set annotation values

In **Set annotation properties**:

- A **boolean** annotation property (one whose range is `xsd:boolean`) has a checkbox. Tick it to set the value to
  true, untick it to set it to false. A checkbox that shows neither state means the class has no value for that
  property.
- Any other annotation property can hold several values. Each value is listed with a **✕** button to remove it. To add
  a value, type it in the field under the list and click **Add** or press ++enter++ (this adds the value without
  closing the dialog). A value that looks like a web address is shown as a link and saved as an IRI; anything else is
  saved as text.

Example images are values of this kind: a class shows the images named by its image annotation property (for example
`exampleImage`) in its tooltip. Add or remove the image addresses here. See
[Descriptions and images](../display/descriptions-and-images.md) for which properties are read as images and how they
are shown.

!!! note
    The **Comment (rdfs:comment)** field edits only `rdfs:comment`. A `skos:definition` can be edited here as an
    annotation value when the ontology declares `skos:definition` as an annotation property.

### Assign a data property restriction

In **Assign data property restriction**:

1. Choose a property in the **-- data property --** list.
2. Optionally type **Min:** and **Max:** cardinalities. Leave **Max:** empty for no upper bound.
3. Click **Add**.

The restriction is listed as `label [min..max]` with a **Remove** button. Min and Max must be whole numbers of 0 or
more, and Min cannot be larger than Max. See [Data properties](data-properties.md) for how restrictions are drawn and
saved.

## Edit several classes at once

You can set the same comment on several classes in one step.

1. Select the classes: click the first one, then hold ++ctrl++ and click the others.
2. Double-click one of the selected classes.
3. The dialog shows *multiple nodes selected* in **Label**, which cannot be changed. Type the comment in
   **Comment (rdfs:comment)**. If all the selected classes already have the same comment, it is shown.
4. Click **OK**.

Every selected class gets that comment; an empty comment removes the comments. Labels, annotation values and data
property restrictions cannot be edited for several classes at once.

## Make a class a subclass of another

A parent class is drawn as an edge labelled `subClassOf` from the subclass to its parent.

1. In the editing toolbar, click **Add Edge**.
2. Press on the subclass and drag to the parent class, then release.
3. The **Add edge** dialog opens with **Relationship:** set to `subClassOf` and **OWL restriction** unticked.
4. Click **OK**.

OntoCanvas writes `:Child rdfs:subClassOf :Parent`. A class can have several parents: add one edge for each.

To remove a parent, select the `subClassOf` edge and press ++delete++ (see [Undo, redo and delete](undo-and-delete.md)).
To move it to another parent, double-click the edge and change **To:** in the **Edit edge** dialog. See
[Relationships](relationships.md) for the edge dialogs in detail.

The context menu of a class (right-click) also has **Select all parents ↑** and **Select all children ↓**, which select
every ancestor or descendant of the class through `subClassOf`.

## What you cannot edit

Some classes open read-only, or not at all:

| Class | What happens |
|---|---|
| A class defined in an imported or referenced ontology | **Edit class properties** opens with every field disabled and a ⚠️ icon in its title bar: *This class is defined in the external ontology …, so it must be edited by opening that ontology instead.* |
| A class declared in this file whose `rdfs:isDefinedBy` names another ontology | Treated the same way: it is defined elsewhere, so it is read-only here. |
| The `owl:Thing` node drawn for data properties of every class | Read-only; it is drawn for display only (see [Data properties](data-properties.md)). |
| Individuals drawn in the graph | Not editable. Double-clicking an individual draws the individuals linked to it instead. See [Individuals](../data/individuals.md). |

To change an imported class, open the ontology that defines it: right-click the class and choose
**Open external ontology** when the menu offers it.

When OntoCanvas is embedded in another page, the whole canvas is read-only. See [Embedding](../embedding.md).
