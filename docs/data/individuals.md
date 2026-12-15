# Individuals

Individuals (instance data, or the A-box) are the members of your classes: a particular building, room or sensor rather than
the class `Building`. This page explains how OntoCanvas lists them, draws them in the graph on request, and shows everything
known about one. Use it when the file you open holds individuals, or when you add data files to an ontology.

Individuals are shown, never edited: you cannot change, delete or save them from OntoCanvas.

## Open a file that has individuals

Individuals come from two places:

- the ontology file itself, when it declares individuals alongside its classes;
- data files and addresses you add to the open ontology (see [Data files and folders](data-files-and-folders.md)).

When there are individuals, the graph toolbar button next to **SPARQL query** reads **Individuals (N)**, with their count.
With none, it reads **Add individuals**. Click it to open the **Individuals** tab of the side panel.

What is drawn when the file opens depends on how many individuals there are:

- **Up to 30 individuals:** every one is drawn in the graph by itself. Try
  [individuals-small.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-small.ttl).
- **More than 30:** only the classes are drawn. Each class with individuals carries a count badge, and you draw individuals when
  you ask for them. Try
  [individuals-hub.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-hub.ttl),
  which has 135 individuals.

## How individuals look in the graph

| What | How it is drawn |
|---|---|
| An individual | An orange ellipse with its label (or the end of its IRI). A name longer than 30 characters is shortened in the middle; the tooltip keeps it whole. |
| Its class | A dashed orange arrow from the individual to its class node |
| A link between two individuals | A solid orange arrow labelled with the relationship, for example `hosts` |
| A class of the data that is not in the ontology | A faded, dashed stub node, with the count of its individuals |

Hover over an individual for its tooltip: its IRI, its classes, its description, its first ten data values, and what a
double-click would draw. When its values name images, the tooltip shows them.

When an individual is selected, the bottom bar shows its label followed by "(individual)". A selected link between
individuals is shown as "(link between individuals)".

### Spread individuals clear of classes

While there are individuals, the layout controls (with **Stack many leaves under their parent**) include a
**Spread individuals clear of classes** checkbox. Ticked (the default),
the drawn individuals are spread so that they stay clear of the classes and of each other, and near what they link to.
Unticked, each sits on a ring around its class.

## Draw individuals in the graph

The graph draws at most **300 individuals** at once, and each request draws at most **50**. A button that cannot draw more
says **Limit reached**; use **Clear individuals** (below) to start again.

### From a class: the count badge

A class node with individuals in the loaded data carries a round orange badge with their count, near its bottom-right corner.

1. Hover over the badge to see how many individuals the class has and how many a click draws.
2. Click the badge to draw a sample of up to 50 of them.
3. Click again to draw the next 50.

The right-click menu of the class node offers the same as an entry, for example
**Show 50 individuals (0 displayed/120 total)**, then **Show 50 more individuals (50 displayed/120 total)**, and finally
**All 120 individuals displayed**.

### From an individual: its neighbours

Double-click a drawn individual to draw the individuals linked to it, in either direction, 50 at a time. The individual stays
where it was and its neighbours are placed around it.

### From the Individuals tab

See [Browse individuals in the Individuals tab](#browse-individuals-in-the-individuals-tab) below: each type has a button to
draw its individuals in batches, each individual a button to draw it alone, and the card of an individual a button to draw its
neighbours.

### From the search box

The graph's search box also finds individuals that are not drawn. Its suggestions end with an **Individuals** group (up to 10
matches, with how many more there are).

- Click a suggestion to draw that individual, select it, bring it into view and open its card in the Individuals tab.
- Click **with neighbours** on the suggestion to draw it with the individuals linked to it.

See [Search](../search.md) for the search box itself.

### From a relationship name

When there are individuals, the bottom bar has a choice **Relationship names select:** with **definitions** and **instances**.

- **definitions** (the default): a relationship name in the bottom bar's list or the search finds the relationship between
  classes.
- **instances**: the same name draws the individuals linked by that relationship (both ends of each link, 50 at a time) and
  selects those links.

The choice is remembered in the browser. The
[individuals-records.ttl example](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-records.ttl&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-records-data.trig)
shows it with `hasWall`.

### Clear the individuals

Click **Clear individuals** in the Individuals tab to remove every drawn individual, including those drawn by themselves when
the file opened. They stay hidden until the data changes. **Reset view**, on the graph, also clears them as it resets the layout.

### While the search dims the graph

While a search is active, only the individuals that match it stay: those of a highlighted class, those linked by a matching
relationship, and those it names.

## Classes of the data that are not in the ontology

Individuals often belong to classes the open ontology does not declare: classes from another ontology, or never declared at
all. OntoCanvas draws each such class as a faded stub node so the individuals are joined to something.

- The stub shows the count of its individuals. Click its badge, choose the entry in its right-click menu, or double-click it to
  draw its individuals.
- Once an ontology that declares the class is read as context, the stub takes its label and says which ontology defines it, and
  its right-click menu offers **Open external ontology**.
- At most 50 such classes are drawn, those with the most individuals first. When there are more, the bottom bar says how many
  are not drawn; draw their individuals from the Individuals tab.

Try [individuals-vocabulary.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-vocabulary.ttl),
where three individuals belong to a class the file never declares.

## Individuals are read-only

Individuals and their links are drawn for reading only:

- right-clicking an individual or one of its links opens no menu;
- double-clicking one draws its neighbours instead of opening an edit dialog;
- while only individuals are selected, the graph toolbar has no **Edit** button;
- they are never written to the ontology or saved.

To change instance data, edit the data file in another tool and add it again.

## Browse individuals in the Individuals tab

Open the tab with the **Individuals (N)** (or **Add individuals**) button in the graph toolbar.

From top to bottom, it shows:

1. How many individuals come from the ontology file itself, when it holds some.
2. The controls to add data and the list of added data (see [Data files and folders](data-files-and-folders.md)).
3. While individuals are drawn, "Drawn in the graph: N of 300 individuals (the most it draws)." with **Clear individuals**.
4. A filter box and the individuals grouped by type.
5. The card of the individual you chose.

### Find an individual

- Individuals are grouped by class, the largest group first, each with its count, for example "Sensor (120)". Individuals with
  no class are in a "No class" group.
- Click a group's row to open or close it. An open group lists 50 individuals; **Show 50 more rows (50 of 120)** lists more.
- Type in **Filter individuals by label or name** to list only the matching ones; every group with a match opens.

### Draw from the tab

- Each group row has a button that draws the individuals of that type in batches:
  **Show 50 (0 displayed/120 total)**, then **Show 50 more (50 displayed/120 total)**, until **All 120 displayed**.
- Each individual's row has a button that draws that individual alone: **Show 1 (0 displayed/1 total)**, then
  **All 1 displayed**. Rows of drawn individuals are marked.

### The card of an individual

Click an individual's name to open its card. The card shows:

- its label (or name), its IRI, and its classes after "Class:". A class or property drawn in the graph is a button that selects
  it there;
- other labels, after "Also labelled:";
- **Draw in graph** (or **Show in graph** once it is drawn), which draws it, selects it and brings it into view;
- **Show 50 neighbours (0 displayed/122 total)**, which draws it with the individuals linked to it, 50 at a time;
- **Copy IRI**, which copies its IRI to the clipboard;
- **Properties (N)**: its properties, the values of a repeated property together. A value that is another individual is a
  button that opens that individual's card. A value naming an image shows the image under it, or why it cannot be shown;
- **Images of it (N)**, when images are linked to it;
- **Referenced by (N)**, collapsed: what refers to it, by property, with counts;
- the named graph of each statement, when its statements come from more than one graph.

**◀ Back** and **Forward ▶** move between the cards you visited.

## Example files

| Example | Shows |
|---|---|
| [instance-data.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/instance-data.ttl) | A file of instance data: one class drawn with its four individuals |
| [individuals-small.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-small.ttl) | 10 individuals, all drawn by themselves |
| [individuals-building.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-building.ttl) | 17 individuals with nine kinds of relationship, an individual of two classes, one whose class is not declared |
| [individuals-hub.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-hub.ttl) | 135 individuals: count badges, batches of 50, neighbours |
| [individuals-vocabulary.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-vocabulary.ttl) | Individuals of an undeclared class joined to a faded stub; class and relationship buttons in the card |
| [individuals-records.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-records.ttl&data=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/sparql/individuals-records-data.trig) | Two named graphs of data: search for "room 01", the card, Back, Copy IRI, relationship names selecting instances |
