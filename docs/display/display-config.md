# Display configuration

The display configuration is how an ontology looks in OntoCanvas: its layout, node positions, colours, text sizes and
the other display settings. This page explains what it holds, how OntoCanvas keeps it in your browser, and how you
save it to a file, share it next to the ontology, load it, and reset it.

The display configuration never changes the ontology itself. Saving the ontology writes only the ontology; see
[Saving](../saving.md).

## What the display configuration holds

| Setting | Where you set it |
|---|---|
| The layout mode | The layout select under **Display options:**; see [Layouts](layouts.md) |
| The relationships that make the tiers | **Tiers** in the **Object Properties** menu |
| **owl:Thing data properties once**, **Stack many leaves under their parent**, **Spread individuals clear of classes** | **Display options:** |
| The node positions | Dragging nodes on the canvas |
| The zoom and the view position | Zooming and panning the canvas |
| Text wrap and font sizes | **Text display options** |
| **Show**, **Label** and **Color:** for each relationship | The **Object Properties** menu |
| Node colours, borders and line types, and the priority order of the annotation properties | The **Annotation Properties** menu; see [Annotation properties](../editing/annotation-properties.md) |
| The search text and the search options | The search box; see [Search](../search.md) |
| Whether external terms are shown, and where they are placed | **Display external references in graph** and **External node layout:** in the **Manage external references** dialog; see [Imported and external terms](../owl/imports-and-external-terms.md) |

## How OntoCanvas keeps it in your browser

You do not need to save anything for your display settings to last. Each time you change a setting, OntoCanvas keeps
a copy of the display configuration in your browser, under the ontology's file name. The next time you open a file
with the same name, in the same browser, it looks the same.

- Node positions are kept only once you have moved a node. Until then, the graph is laid out again each time you open
  it, with the current layout and settings.
- The copy stays in this browser on this computer. Another browser, another computer, or a private window starts from
  the defaults.
- Because the copy is found by file name, two different files with the same name share one display configuration.

To keep a display configuration with the ontology, or to share it, save it to a file.

## Save the display configuration to a file

1. Arrange the graph the way you want it.
2. Click **Save display config**.
3. Choose where to save the file. The suggested name is the ontology's name with `.display.json` in place of its
   extension: for `building.ttl`, it is `building.display.json`.

If your browser does not offer a save dialog, the file is downloaded to your downloads folder instead.

!!! tip
    Save the file in the same folder as the ontology, with the suggested name. When the ontology is opened from a web
    address, OntoCanvas then finds and applies it automatically (see below).

## Load a display configuration file

1. Open the ontology.
2. Click **Load display config**.
3. Pick the `.display.json` file.

OntoCanvas applies the configuration at once: the layout, node positions, zoom, text sizes, relationship settings and
search. It also replaces the copy kept in your browser, so the ontology opens this way next time.

A node in the file that is no longer in the ontology is ignored. A class that the file does not place is put near
the classes it is linked to.

!!! note
    The node colours set in the **Annotation Properties** menu are written to the file, but loading a file (with
    **Load display config** or from next to the ontology) does not apply them. They are kept between visits by the
    copy in your browser only.

## Have the configuration load with the ontology

When you open an ontology from a web address, OntoCanvas looks for a display configuration next to it: a file with the
same name and the extension `.display.json`.

| Ontology address | Display configuration it looks for |
|---|---|
| `https://example.org/onto/building.ttl` | `https://example.org/onto/building.display.json` |
| `https://example.org/onto/building.owl` | `https://example.org/onto/building.display.json` |
| `https://example.org/onto/building.html` | `https://example.org/onto/building.display.json` |

If it finds one, it applies it after the ontology is drawn, in place of the copy kept in your browser. If there is
none, the ontology opens with the copy kept in your browser, or with the defaults.

To publish an ontology with its look:

1. Open the ontology and arrange it.
2. Click **Save display config** and save the file with the suggested name.
3. Publish the `.display.json` file in the same folder as the ontology.

Anyone who opens the ontology from its address, for example with a link like
`https://alelom.github.io/OntoCanvas/?onto=<address of the ontology>`, sees it with your layout and colours.
A newly published file is picked up straight away.

Try it with
[hierarchy-tiers.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/layout/hierarchy-tiers.ttl).
It loads `hierarchy-tiers.display.json` from the same folder, which ticks **Tiers** for both `subClassOf` and
`contains`:

```json
{
  "version": 1,
  "layoutMode": "hierarchical-dag",
  "hierarchyRelationships": ["subClassOf", "contains"]
}
```

As the example shows, a configuration file does not need every setting. A setting it leaves out takes its default.
A file must have `"version": 1`; a file with another version is ignored.

### Versions of an ontology

When you open one version of an ontology (one that declares an `owl:versionIRI`) from an address other than the
ontology IRI, and that version has no display configuration of its own, OntoCanvas uses the display configuration of
the latest version, found next to the ontology IRI. A note in the bottom bar says so: terms added or removed since may
be placed oddly. See [Term URIs and versions](../uris-and-versions.md).

### Files opened from your computer

A web page cannot read the files beside a file you picked on its own, so a `.display.json` next to an ontology on
your computer is not loaded with it. Click **Load display config** to apply it. After that, the copy kept in your
browser brings it back each time you open the file.

## Reset the display configuration

Click **Reset display config** to start again from the defaults. It:

- forgets every node position and lays the graph out again from scratch,
- sets the layout mode to **Hierarchical DAG**, with only `subClassOf` making the tiers,
- ticks **Stack many leaves under their parent** and **Spread individuals clear of classes**,
- puts the text wrap and the font sizes back to their defaults,
- puts the **Object Properties** menu back to its defaults (**Show** on, **Label** off for `subClassOf` only, the
  default colours),
- clears the search,
- deletes the copy kept in your browser.

If you change your mind, **↶ Restore positions** puts the nodes back where they were; see
[Layouts](layouts.md#undo-a-layout-change).

!!! note
    **Reset display config** does not delete a `.display.json` file. If the ontology is opened from a web address
    with a display configuration next to it, that file is applied again the next time it is opened.

**Reset view**, on the canvas, is a lighter reset: it puts most display settings back to their defaults and fits
the graph in the window, but keeps the copy in your browser and does not forget positions on its own. See
[Layouts](layouts.md#fit-the-graph-in-the-window).
