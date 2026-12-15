# Keyboard, mouse and touch

This page lists every keyboard shortcut, mouse action and touch gesture OntoCanvas responds to. Use it as a quick
reference; [Moving around and selecting](../canvas.md) explains the graph in more detail.

On a Mac, use ++cmd++ wherever this page says ++ctrl++ for a keyboard shortcut. Ctrl+click on the graph uses ++ctrl++ on
every system.

## Keyboard shortcuts

### Anywhere on the page

| Keys | What they do |
|---|---|
| ++ctrl+z++ | Undo the last edit to the ontology. |
| ++ctrl+shift+z++ or ++ctrl+y++ | Redo the edit you undid. |
| ++ctrl+f++ | Put the cursor in the search box (instead of the browser's own search). |
| ++delete++ or ++backspace++ | Delete the selected classes and relationships. |
| ++escape++ | Close the right-click menu, the search suggestions, or one of the dialogs listed under [In dialogs](#in-dialogs). |

While you type in a text field, ++ctrl+z++, ++ctrl+y++, ++delete++ and ++backspace++ act on the text in the field, not on
the ontology. The one exception: when classes are selected and the cursor is in the search box, ++delete++ and
++backspace++ delete the selected classes.

Deleting and undoing are described in [Undo, redo and delete](../editing/undo-and-delete.md). In an
[embedded view](../embedding.md) nothing can be deleted.

### In the search box

These keys work while the list of suggestions is open. See [Search](../search.md).

| Keys | What they do |
|---|---|
| ++arrow-down++, ++arrow-up++ | Move through the suggestions. |
| ++enter++ | Pick the highlighted suggestion. |
| ++escape++ | Close the suggestions. |

### In dialogs

| Keys | Where | What they do |
|---|---|---|
| ++enter++ | **Edit class properties**, **Add node**, **Edit edge** | Select **OK**. |
| ++escape++ | **Edit class properties**, **Add node**, **Edit edge**, **Edit data property**, **Edit annotation property**, **Edit object property** | Close the dialog without changing anything. |
| ++enter++ | The label field of **Add object property**, **Add data property** and **Add annotation property** | Select **OK**. |
| ++enter++ | A field for an annotation value, in **Edit class properties** | Add the value. The dialog stays open. |
| ++enter++ / ++escape++ | **Open ontology from URL** | Select **Open** / **Cancel**. |
| ++escape++ | **Open ontology** | Close the dialog. |
| ++escape++ | A notice or error message that pops up (for example when an address cannot be opened) | Close it. |
| ++enter++ | The address field under **Add External Ontology**, in **Manage External Ontology References** | Select **Add**. |
| ++enter++ or ++space++ | An ℹ️, 💡 or ⚠️ icon in a dialog, when it has the keyboard focus | Show the note the icon stands for, as a click does. |

### In the side panel

| Keys | Where | What they do |
|---|---|---|
| ++ctrl+enter++ | The SPARQL query editor, on the **Query** tab | Run the query. See [SPARQL queries](../data/sparql.md). |
| ++ctrl+z++, ++ctrl+shift+z++ | The SPARQL query editor | Undo and redo your typing in the editor. |
| ++enter++ | The address field for data, on the **Individuals** tab | Add the data at that address. See [Data files and folders](../data/data-files-and-folders.md). |
| ++enter++ | The address field for shapes, on the **Checks** tab | Load the shapes at that address. See [Checks (SHACL)](../data/checks.md). |

## Mouse

| Action | Where | What it does |
|---|---|---|
| Turn the wheel | The graph | Zoom in or out. |
| Drag with the right button | An empty part of the graph | Pan (move the view). |
| Drag with the left button | An empty part of the graph, in an embedded view only | Pan. |
| Drag with the left button | A class or data property box | Move it. |
| Click | A class | Select it. |
| Click | A relationship's line or label | Select the relationship. |
| ++ctrl++ + click | A class | Add it to the selection, or remove it. |
| Click | An empty part of the graph | Clear the selection. |
| Click | A class-expression mark (∪ ∩ ¬ {}) | Show the details of the expression. |
| Click | The badge with the count of a class's individuals | Draw the individuals. |
| Hover | A class, a relationship's line or label, a data property, a mark or a badge | Show its tooltip. |
| Right-click | A class, a data property box or a relationship | Open its menu. See [Use the right-click menu](../canvas.md#use-the-right-click-menu). |
| Double-click | A class | Open **Edit class properties**. |
| Double-click | One of several selected classes | Edit all of them at once. |
| Double-click | A relationship's line or label | Open **Edit edge**. |
| Double-click | An empty part of the graph | Open **Add node** to add a class there. |
| Double-click | An individual | Draw the individuals linked to it. |
| Double-click | A class that only the data uses | Draw its individuals. |
| Select **Add Node**, then click | An empty part of the graph | Open **Add node** to add a class there. |
| Select **Add Edge**, then drag | From one class to another | Add a relationship between them. |

## Touch

| Gesture | Where | What it does |
|---|---|---|
| Tap | A class or relationship | Select it. |
| Drag with one finger | A class | Move it. |
| Drag with two fingers | Anywhere on the graph | Pan. The part of the graph under your fingers stays under them. |
| Pinch | Anywhere on the graph | Zoom in or out. You can pinch and pan in the same movement. |
| Touch and hold for half a second, without moving | A class, a data property box or a relationship | Open its menu, as a right-click does. |

Dragging an empty part of the graph with one finger does not pan, except in an embedded view; use two fingers.
