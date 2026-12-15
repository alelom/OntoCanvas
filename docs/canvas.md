# Moving around and selecting

This page explains how to move around the graph, select classes and relationships, read their tooltips, and use the
right-click menu and double-click. It covers the mouse and touch screens. For a one-page list of every key and gesture, see
[Keyboard, mouse and touch](reference/keyboard-and-touch.md).

## Zoom and pan

| To | With a mouse | On a touch screen |
|---|---|---|
| Zoom in or out | Turn the mouse wheel over the graph. | Pinch with two fingers. |
| Pan (move the view) | Drag an empty part of the graph with the **right** mouse button. | Drag with two fingers. |

On a touch screen you can pan and pinch in the same movement: the part of the graph under your fingers stays under them.

!!! note
    Dragging an empty part of the graph with the left mouse button does not pan. Use the right button. In an
    [embedded view](embedding.md), where nothing can be edited, the left button pans too.

## Fit the graph in view

OntoCanvas fits the whole graph in view when it opens an ontology and after it lays the graph out again.

The **Reset view** button, in the bottom-right corner of the graph, also fits the whole graph in view.

!!! warning "Reset view also resets the display options"
    **Reset view** does more than fit the graph. It sets the layout back to **Hierarchical DAG**, puts the text sizes
    and edge colours back to their defaults, puts the styling by annotation properties back to its defaults, shows every
    relationship type and its label again, clears the search box and puts its options back to their defaults,
    and removes any individuals drawn on the graph. Save your display options first if you want to keep them; see
    [Display configuration](display/display-config.md).

## Select classes and relationships

| To | Do this |
|---|---|
| Select a class | Click it (on a touch screen, tap it). |
| Select a relationship | Click its line or its label. |
| Add a class to the selection, or remove it | Hold ++ctrl++ and click the class. |
| Select a class and everything above it | Right-click the class and choose **Select all parents ↑**. |
| Select a class and everything below it | Right-click the class and choose **Select all children ↓**. |
| Clear the selection | Click an empty part of the graph. |

When you select a class, the relationships attached to it are highlighted.

What you select is shown in the bottom bar, after **Selected:**:

| Selection | Bottom bar shows |
|---|---|
| One class | Its name, then **Labellable:** and the value of its `labellableRoot` annotation (**N/A** when it has none). |
| One relationship | Its name. |
| Several classes | **Selected: n nodes** |
| Several relationships | **Selected: n relationships** |
| One individual | Its name, then **(individual)**. |
| A class that only the data uses | Its name, then **(class of the data)**. |
| A link between two individuals | Its relationship, then **(link between individuals)**. |

When OntoCanvas knows the term's web address, the name is a link: select it to open that address in a new tab.

## Move classes

Drag a class with the left mouse button (on a touch screen, with one finger) to move it. The edges follow it.

OntoCanvas keeps the positions you set as part of the display configuration. To lay the graph out again from scratch,
choose a layout in **Display options:**; **↶ Restore positions** puts the classes back where they were before the change.
See [Layouts](display/layouts.md).

## Read tooltips

Hover over a class, a relationship's line, a relationship's label or a data property to see its tooltip. The tooltip
appears straight away and follows the pointer. It shows:

- a note when the term comes from another ontology, such as `(Imported from …)` or `(Defined by …)`;
- the term's description: its `skos:definition`, or its `rdfs:comment` when it has no definition;
- its `rdfs:comment` under a **Comment** label, after the definition, when **Show comments** is ticked in the bottom bar;
- its example images, if it has any.

A tooltip with images stays where it opened, so you can move the pointer onto it. When there are several images they
change every two seconds, and **‹ 1/3 ›** lets you step through them. See
[Descriptions and images](display/descriptions-and-images.md).

Hovering also explains the marks drawn for class expressions (∪ ∩ ¬ {}) and the badge that counts a class's individuals.
See [Class expressions](owl/class-expressions.md) and [Individuals](data/individuals.md).

Try it with [tooltips.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/tooltips.ttl)
or [definitions.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/definitions.ttl).

## Use the right-click menu

Right-click a class or a relationship to open its menu. On a touch screen, touch and hold it for half a second, without
moving your finger. Press ++escape++ or click elsewhere to close the menu. Items that do not apply are greyed out.

### On a class

| Item | What it does |
|---|---|
| **Copy URI** | Copies the class's full URI to the clipboard. Hover over the item to see the URI first. |
| **Copy version-pinned URI (version)** | Copies the class's URI in the version of the ontology you have open. Greyed out, with the reason in its tooltip, when the ontology declares no version. See [Term URIs and versions](uris-and-versions.md). |
| **Copy relationships targeting this** | Remembers every relationship drawn that points to this class. |
| **Paste relationships** | Adds the remembered relationships so that they point to this class instead. Greyed out until you have copied some. If a relationship cannot be added (for example, it already exists), OntoCanvas tells you why. |
| **Select all parents ↑** | Selects the class and every class above it in the hierarchy. |
| **Select all children ↓** | Selects the class and every class below it in the hierarchy. |
| **Show n individuals (…)** | Shown when the class has individuals: draws them on the graph. It reads **All n individuals displayed** when they are all drawn. See [Individuals](data/individuals.md). |
| **Edit properties...** | Opens the **Edit class properties** dialog. See [Classes](editing/classes.md). |
| **Open external ontology** | Replaces **Edit properties...** on a class that belongs to an ontology listed in **Manage external references**: opens that ontology. See [Imported and external terms](owl/imports-and-external-terms.md). |

A data property box offers the same items, except the selection items and the individuals.

### On a relationship

| Item | What it does |
|---|---|
| **Copy URI** | Copies the relationship's full URI. |
| **Copy version-pinned URI (version)** | Copies its URI in the version of the ontology you have open. |
| **Edit properties** | Opens the **Edit edge** dialog. See [Relationships](editing/relationships.md). |

### Elsewhere

- On an individual drawn on the graph, there is no menu: individuals are read-only.
- On a class that only the data uses, the menu offers to draw its individuals and, when an ontology read for the data
  declares the class, **Open external ontology**.
- In an [embedded view](embedding.md), the menu offers only **Copy URI** and **Copy version-pinned URI**.

Try the version-pinned URI with [version-pinned-uris.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/uris/version-pinned-uris.ttl).

## Double-click

| Double-click | Opens |
|---|---|
| A class | The **Edit class properties** dialog for that class. |
| One of several selected classes | The same dialog for all of them at once. The label shows **multiple nodes selected**; the comment you type is given to every selected class. |
| A data property box | The dialog for that data property, or for the class's restriction on it. |
| A relationship's line or label | The **Edit edge** dialog. |
| An empty part of the graph | The **Add node** dialog, to add a class at that place. |
| An individual | Draws the individuals linked to it. |
| A class that only the data uses | Draws its individuals. |

In an embedded view, double-clicking an individual or a class of the data still draws individuals; nothing else happens.

## Other clicks on the graph

- Click a class-expression mark (∪ ∩ ¬ {}) to see the details of the expression. See
  [Class expressions](owl/class-expressions.md).
- Click the badge with the count of a class's individuals to draw them. See [Individuals](data/individuals.md).
- Select **Add Node** in the graph's toolbar, then click an empty part of the graph, to add a class there.
- Select **Add Edge**, then drag from one class to another, to add a relationship. See
  [Relationships](editing/relationships.md).
