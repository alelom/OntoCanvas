# Undo, redo and delete

This page explains how to delete classes and relationships from the canvas, what a deletion removes from the
ontology, and how to undo and redo your edits.

## Delete classes and relationships

1. Select what you want to delete on the canvas: click a class or an edge (its line or its label). Hold ++ctrl++ while
   clicking classes to select more than one. See [Moving around and selecting](../canvas.md) for other ways to select.
2. Press ++delete++ or ++backspace++.

Deletion is done with the keyboard only: the context menu and the editing toolbar have no delete command.

Classes and relationships are deleted without a confirmation. Use **Undo** if you deleted the wrong thing.

The key does nothing:

- while the cursor is in a text field (a dialog field, the query editor), where it edits the text. The search box is
  the exception: when classes are selected, the key leaves the search box and deletes them;
- when nothing deletable is selected;
- when OntoCanvas is embedded in another page, where the canvas is read-only (see [Embedding](../embedding.md)).

Individuals drawn in the graph are not part of the ontology. Delete leaves them alone, along with their links. See
[Individuals](../data/individuals.md).

### What a deletion removes

| You delete | What is removed from the ontology |
|---|---|
| A class | Every statement about the class, the `rdfs:domain` and `rdfs:range` statements that name it, and the relationships drawn to and from it, including read-only restrictions that point to it. |
| A `subClassOf` edge | The `rdfs:subClassOf` statement between the two classes. |
| An edge of an object property | The restriction behind the edge and the property's `rdfs:domain` and `rdfs:range` for that pair of classes. The property itself stays. |
| An external class (a class of another ontology drawn on the canvas) | The node, and the domain, range and restriction statements that point to that class. The class's own ontology is not changed. |
| A data property box under `owl:Thing` | The data property itself, after a confirmation (see [Data properties](data-properties.md#data-properties-of-every-class)). |

!!! note
    To remove a data property restriction from a class, open the class's **Edit class properties** dialog and click
    **Remove** next to the restriction. See [Data properties](data-properties.md#restrict-a-data-property-on-a-class).

### Relationships that cannot be deleted

Some relationships cannot be written back by OntoCanvas, so they cannot be deleted on their own:

- restrictions of a kind other than ∃ and qualified cardinality, such as ∀, ∋ or ⟲;
- relationships drawn from a class expression (∪ ∩ ¬ {}) in a property's domain or range;
- restrictions whose target is an imported class.

If your selection includes one, OntoCanvas deletes the rest and shows a message that starts *These relationships can't
be deleted in the editor yet (adjust them in the ontology source):*, listing each one and why. Change them in the
ontology file instead. They are removed when you delete the class they start or end at.

See [Restrictions](../owl/restrictions.md) and [Class expressions](../owl/class-expressions.md).

### Delete properties

Object, data and annotation properties are deleted from their menus at the top of the page, each with a confirmation:

| Property | How | Undoable |
|---|---|---|
| Object property | **🗑** in the **Object Properties** menu. Deletes every relationship that uses it; the confirmation says how many. | No |
| Data property | **🗑** in the **Data Properties** menu. A second confirmation names the classes that restrict it; their restrictions are deleted too. | No |
| Annotation property | **🗑** in the **Annotation Properties** menu. | Yes |

See [Relationships](relationships.md#delete-an-object-property), [Data properties](data-properties.md#delete-a-data-property)
and [Annotation properties](annotation-properties.md#delete-an-annotation-property).

## Undo and redo

Use the **Undo** and **Redo** buttons in the toolbar at the top of the page, or the keyboard:

| Action | Windows and Linux | macOS |
|---|---|---|
| Undo | ++ctrl+z++ | ++cmd+z++ |
| Redo | ++ctrl+shift+z++ or ++ctrl+y++ | ++cmd+shift+z++ or ++cmd+y++ |

The buttons are disabled when there is nothing to undo or redo. The shortcuts do not work while the cursor is in a text
field; there they undo your typing instead.

Undo after deleting a class restores all of it: its label, comment, annotation values, its axioms and restrictions, and
the relationships that pointed to it, including read-only ones. Try it with
[undo-delete-class.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/saving/undo-delete-class.ttl):
click *Wall*, press ++delete++, then **Undo**.

### What can be undone

| Edit | Undoable |
|---|---|
| Adding a class | Yes |
| Editing a class in **Edit class properties**: label, comment, annotation values, data property restrictions | Yes |
| Setting the comment of several classes at once | Yes |
| Adding a relationship | Yes |
| Editing a relationship in **Edit edge** | Yes |
| **Paste relationships** | Yes |
| Deleting a selection with ++delete++ | Yes |
| Deleting an annotation property | Yes |
| Changing a cardinality in **Edit data property restriction** | No |
| Adding, editing or deleting an object property | No |
| Adding, editing or deleting a data property | No |
| Adding or editing an annotation property | No |
| Display changes: layout, colours, visibility, positions | No |

A new edit after an undo clears the redo history. Opening another ontology clears both histories.

Undo and redo change the ontology in the browser only. Save to write the result to a file; see
[Saving](../saving.md).
