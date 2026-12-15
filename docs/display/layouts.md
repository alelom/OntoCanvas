# Layouts

This page explains how OntoCanvas arranges the graph and how you change the way it looks: the layout modes, the
options under **Display options**, text sizes, the per-relationship settings in the **Object Properties** menu, and
how node positions are kept and restored. Use it when the graph is hard to read or you want a different arrangement.

The display controls appear in the toolbar once an ontology is open. Everything you set here is part of the
[display configuration](display-config.md), which OntoCanvas keeps in your browser and which you can save to a file.

## Choose a layout mode

Pick a layout from the select under **Display options:**. The graph is laid out again at once.

| Layout | How it places the nodes | Good for |
|---|---|---|
| **Hierarchical DAG** (default) | Tiers from the relationships ticked **Tiers** in the **Object Properties** menu (`subClassOf` by default): a superclass above its subclasses, a container above what it contains. Each parent is centred over its children in tight tiers. The result is the same every time. | The most compact view of a class hierarchy. |
| **Hierarchical tiers+spring** | The same tiers as DAG, but within each tier the nodes slide sideways so that connected nodes cluster together, along every relationship. | A hierarchy where you also want related classes near each other. More organic than DAG, still in tiers. |
| **Hierarchical force-downward** | A force simulation (nodes repel, edges attract) with a pull down towards each node's tier. | Organic clusters in two dimensions, with roots near the top and leaves near the bottom. |
| **Layered (ELK)** | The same tiers as DAG, ordered and placed by ELK, a standard layered layout algorithm, which gives fewer edge crossings. ELK is loaded the first time you choose it; the DAG layout shows until it is ready. | Larger hierarchies with many crossing edges. |
| **Force-directed** | A physics simulation: nodes repel each other and edges act as springs. No hierarchy is enforced. | Exploring how classes are connected, rather than the top-down structure. |

To read these descriptions in the app, click the **i** button next to the layout select. The popup lists every mode
and highlights the current one. Each option in the select also shows its description when you hover it.

!!! note
    Changing the layout mode places every node again, so positions you arranged by hand are replaced. You can bring
    them back with **↶ Restore positions** (see [Undo a layout change](#undo-a-layout-change)).

## Choose which relationships make the tiers

The three hierarchical layouts and **Layered (ELK)** stack classes in tiers. By default only `subClassOf` makes tiers:
a superclass sits above its subclasses. You can add other relationships, such as a "contains" relationship, so that
a container sits above what it contains.

1. Open the **Object Properties** menu in the toolbar.
2. In the row of the relationship, tick **Tiers**. The source of the relationship goes above its target.
3. The graph is laid out again.

Untick **Tiers** to remove a relationship from the hierarchy.

A few rules keep the tiers readable:

- A class that is in no hierarchy, but that another class points to, goes one tier below the class pointing to it.
- A class that nothing contains, but whose subclasses are contained, goes one tier below the nearest class that
  contains them all.
- A class never goes below a class that is below it.
- With `subClassOf` ticked, a class defined by `owl:equivalentClass` sits one tier below the named classes in its
  definition.

Try it with
[hierarchy-tiers.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/layout/hierarchy-tiers.ttl).
Its display configuration ticks **Tiers** for `subClassOf` and `contains`. Untick **Tiers** for `contains` to see
*Page element* move to the top.

## Set the display options

The options under **Display options:** apply to the whole graph.

| Option | What it does | Default |
|---|---|---|
| **owl:Thing data properties once** | Data properties whose `rdfs:domain` is `owl:Thing` apply to every class. Ticked, each is drawn once, under an `owl:Thing` node. Unticked, it is drawn under every class. | Ticked |
| **Stack many leaves under their parent** | In the tiered layouts, when a parent has 6 or more children that have no children of their own, they are shown as a block of several columns under it, instead of one long row. Changing it lays the graph out again. | Ticked |
| **Spread individuals clear of classes** | Shown only when the ontology has individuals. Ticked, the individuals drawn in the graph stay clear of the classes and of each other, and near what they are linked to, whichever layout placed the classes. Unticked, they sit on a ring around their class. | Ticked |

Try **owl:Thing data properties once** with
[thing-data-properties.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/thing-data-properties.ttl),
and **Stack many leaves under their parent** with
[broad-menu.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/layout/broad-menu.ttl).

## Change text wrapping and font sizes

Click **Text display options** to open the text settings. Changes apply as you type.

| Setting | What it does | Default |
|---|---|---|
| **Nodes text wrap** | The number of characters after which a class label wraps onto a new line (1 to 50). | 12 |
| **Node font size (px)**: **Min (leaves)** | The font size of the classes at the bottom of the hierarchy. | 20 |
| **Node font size (px)**: **Max (roots)** | The font size of the classes at the top of the hierarchy. Classes in between are sized by their depth. | 70, or a smaller value for a small ontology |
| **Relationships font size** | The font size of relationship labels. | 18 |
| **Data properties font size** | The font size of data property boxes. | 12 |

When an ontology is opened for the first time, the **Max (roots)** size is scaled to the number of classes: a small
ontology gets a smaller maximum, so the difference between roots and leaves is gentler.

## Show, hide and colour relationships

Each relationship type has a row in the **Object Properties** menu with these controls:

| Control | What it does |
|---|---|
| **Show** | Draws the relationship's edges. Untick it to hide every edge of that type. |
| **Label** | Writes the relationship's name on its edges. Off by default for `subClassOf`, on for the others. |
| **Tiers** | Uses the relationship to make the tiers of the hierarchical layouts (see above). |
| **Color:** | The colour of the relationship's edges. Each type gets its own colour by default. |

The ✎ and 🗑 buttons in the same row edit and delete the object property; see
[Relationships](../editing/relationships.md).

How an edge is drawn also tells you where it comes from:

- A **thick continuous line** is an OWL restriction on the class.
- A **thin dashed line** comes from the property's domain and range.

The bottom bar lists the relationships shown, with their colours, after **Edges:**. Click a name there to search
for that relationship.

Node colours and borders come from the **Annotation Properties** menu; see
[Annotation properties](../editing/annotation-properties.md). Imported terms are drawn dimmed; the dialog opened by
**Manage external references** sets whether external terms are shown and where they are placed; see
[Imported and external terms](../owl/imports-and-external-terms.md).

## Move nodes and keep their positions

You can drag any node to a new place. For moving around the canvas and selecting, see
[Moving around and selecting](../canvas.md).

- **A computed layout is not stored.** Until you move a node, the next time you open the ontology it is laid out
  again with the current layout and settings.
- **Positions you arrange are kept.** Once you drag a node, OntoCanvas saves the position of every node in your
  browser, and the graph opens the same way next time on this computer and in this browser.
- **To share positions,** save them in a display configuration file; see
  [Display configuration](display-config.md).

New classes, or classes that a saved arrangement does not place, are put near the classes they are linked to.

## Undo a layout change

When you change the layout mode, tick or untick **Tiers**, change **Stack many leaves under their parent**, or click
**Reset display config**, the nodes are placed again. The **↶ Restore positions** button then appears under the
display options.

1. Click **↶ Restore positions**.
2. Every node goes back where it was before the change.

If you try several layouts one after another, **↶ Restore positions** goes back to the positions from before the
first change. Loading a display configuration cannot be undone this way.

## Fit the graph in the window

OntoCanvas fits the whole graph in the window when it draws it again, for example after you change the layout mode
or a font size. When you open an ontology that has a saved display configuration, the zoom and view position saved
with it are restored instead.

**Reset view**, on the canvas, puts the display back to its defaults and then fits the whole graph in
the window. It sets:

- the layout mode to **Hierarchical DAG**,
- the text wrap and the node and relationship font sizes to their defaults,
- **Show** and **Label** on for every relationship, and the default relationship colours,
- the default node colours in the **Annotation Properties** menu,
- an empty search, with the default search options.

It also removes the individuals drawn in the graph. It does not change the **Tiers** settings or the display options
above.

!!! warning
    **Reset view** changes your display settings, not only the zoom. To go back to defaults and also forget saved
    positions, use **Reset display config** instead; see [Display configuration](display-config.md).
