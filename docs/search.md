# Search

This page explains the search box in the toolbar: how to find a class, a relationship, a data property or an individual by
name, how matches are shown on the graph, and what the search options change. Use it when the graph is too large to find
something by eye.

## Search for a term

1. Click the box under **Search:** in the toolbar (its placeholder reads **Node or relationship...**), or press
   ++ctrl+f++ to jump to it.
2. Type a name. The graph updates as you type.
3. To start again, select the **×** at the right end of the box. It clears the search and shows the whole graph again.

While the box has text in it, it has a pulsing blue outline and a pale yellow background, to remind you that the graph is
filtered.

The search looks at every name a term can be found by, ignoring upper and lower case:

| Term | Names searched |
|---|---|
| Class | Its label, its identifier, and its prefixed name (such as `foaf:Person`) when it comes from another ontology. |
| Relationship | Its name as drawn, its label, its prefixed name and its full IRI. |
| Data property | Its name, its label, its prefixed name and its full IRI. |

When a relationship matches, the two classes it joins count as matches too. When a data property matches, the classes it
belongs to count as matches too.

You can also search for a relationship from the bottom bar: select its name in the **Edges:** legend, and OntoCanvas puts
that name in the search box.

## Use the suggestions

As soon as you type, a list of suggestions opens under the box. It lists up to 12 classes, relationships and data
properties whose names contain what you typed, each followed by its kind: **(class)**, **(relationship)** or
**(data property)**. Hover over a suggestion to see its identifier or full IRI.

To pick a suggestion, click it, or use the keys:

| Key | What it does |
|---|---|
| ++arrow-down++, ++arrow-up++ | Move through the suggestions. |
| ++enter++ | Picks the highlighted suggestion, as a click does. |
| ++escape++ | Closes the list. |

Picking a class, relationship or data property puts its name in the box and searches for it. Clicking outside the box
closes the list.

### Find an individual

When the ontology has individuals, or you have added data, the list ends with an **Individuals** group: up to 10
individuals whose label or name contains what you typed. Each is marked **(individual)**, or **(individual, drawn)** when it
is already on the graph. If more individuals match, a last line says how many and suggests filtering them in the
**Individuals** tab.

Picking an individual empties the search box, draws the individual on the graph, selects it, brings it into view and opens
its card in the side panel. Select **with neighbours** on its row instead to draw it together with the individuals linked
to it.

When the graph cannot take more individuals, the row says that the limit is reached, and picking it only opens its card.

### Draw the instances of a relationship

When the data uses a relationship, its suggestion has a button that draws the links between individuals made with it:

| Button | What it does |
|---|---|
| **Draw n instances (d displayed/t total)** | Draws the individuals linked by this relationship and selects those links. |
| **All n instances displayed: select them** | Every link is already drawn: selects them. |
| **Limit reached** | Greyed out: the graph cannot take more individuals. |

If **Relationship names select:** in the bottom bar is set to **instances**, picking the relationship's name does the same
as this button. With **definitions**, picking the name searches for the relationship as usual. See
[Individuals](data/individuals.md).

## Choose how matches are shown

Select **Search options** under the search box to open its options. Click anywhere outside them to close them.

Under **Show**, choose one:

| Option | What you see |
|---|---|
| **Highlight matches in whole graph** | The graph stays as it is. Matches are marked only by a pulsing outline. |
| **Show matches and their neighbours** | Matches and the classes directly connected to them stay visible. Everything else fades. |
| **Show matches only** | Matches stay visible. Everything else fades. This is the default. |

Faded items stay on the graph, very faint; the search does not remove anything.

In every mode, a pulsing outline surrounds what matched by its own name: the classes, the relationships and the data
property boxes. The classes that count as matches only because a matched relationship or data property joins them are
not outlined.

## Match whole names or parts of names

Under **Match**, **Exact match** is ticked by default.

| Exact match | A name matches when |
|---|---|
| Ticked | The whole name is what you typed. For example, `hasRevision` does not match `hasRevisionTable`. |
| Not ticked | The name contains what you typed anywhere. |

Upper and lower case are ignored either way. The suggestions always list names that contain what you typed, whatever this
option says; picking one puts its whole name in the box, so it matches.

## Share a search

Once an ontology is open, the address bar follows the search box: searching for `Room` adds `search=Room` to the address,
and emptying the box takes it out. To show someone what you are looking at, search for it, then copy the address and send
it. When they open it, the same ontology loads with the same search in the box and its matches highlighted.

A link's search is shown in place of the one saved with the ontology, until you type in the box or open another
ontology. It is not saved over yours: open the ontology again without the link and your own search is back. See
[URL parameters](reference/url-parameters.md#search-share-a-search).

A search can only be shared with an ontology opened by its address: the link needs `onto=` to open the same ontology.
For an ontology opened from a file on your computer, the address bar does not carry the search.

!!! note
    The link carries the search text only. The **Show** option and **Exact match** are those saved with the ontology on
    the computer that opens the link.

## What is kept

The search text, the **Show** option and **Exact match** are part of the display configuration, so they are saved and
loaded with it. See [Display configuration](display/display-config.md).

**Reset view**, in the bottom-right corner of the graph, empties the search box and puts the search options back to their
defaults (**Show matches only**, **Exact match** ticked).
