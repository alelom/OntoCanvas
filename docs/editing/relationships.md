# Relationships

This page covers relationships between classes: the edges you draw on the canvas, and the object properties they use.
Use it to connect two classes, change or constrain a connection, and create or edit the object properties themselves.

In OntoCanvas an edge between two classes is either a `subClassOf` link (see [Classes](classes.md)) or a use of an
object property, such as `contains` or `hasPart`. The object properties are listed in the **Object Properties** menu at
the top of the page.

## Add a relationship between two classes

1. In the editing toolbar at the top left of the canvas, click **Add Edge**.
2. Press on the source class and drag to the target class, then release. Releasing on the same class does nothing.
3. The **Add edge** dialog opens. **From:** and **To:** show the two classes.
4. In **Relationship:**, type part of the object property's name and pick it from the list. Hovering a result shows its
   description. Properties from referenced ontologies are listed too, marked *(external)*. If only one property
   matches, it is picked for you.
5. To give the relationship a cardinality, tick **OWL restriction** and fill in **Min:** and **Max:** under
   **Cardinality**. Leave **Max:** empty for no upper bound.
6. Click **OK**, or press ++enter++.

The relationship type starts as `subClassOf`. If you click **OK** with text in **Relationship:** that does not match a
known type, OntoCanvas asks you to pick one from the search results. If the same relationship already exists between
the two classes, it reports that the edge could not be added.

When you add a relationship with an object property, OntoCanvas writes:

- the source class as an `rdfs:domain` of the property, and the target as an `rdfs:range`, unless they are already
  there;
- an `owl:Restriction` on the source class: `owl:someValuesFrom` the target, or a qualified cardinality
  (`owl:onClass` with `owl:minQualifiedCardinality`, `owl:maxQualifiedCardinality`, or `owl:qualifiedCardinality`
  when Min and Max are equal) when you gave one.

```turtle
:Room rdfs:subClassOf [
    a owl:Restriction ;
    owl:onProperty :contains ;
    owl:onClass :Door ;
    owl:minQualifiedCardinality "1"^^xsd:nonNegativeInteger
] .
```

!!! tip
    [add-relationship-then-ok.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/relationships/add-relationship-then-ok.ttl)
    is a small ontology to try this on: type a relationship name and click **OK** straight away.

### Copy relationships to another class

The context menu of a class (right-click) has two commands for reusing relationships:

- **Copy relationships targeting this** copies every relationship that points to the class.
- **Paste relationships**, on another class, adds the same relationships from the same source classes, now pointing to
  that class. It is disabled until you have copied something.

A paste can be undone like any other edit.

## Edit a relationship

To open the **Edit edge** dialog for a relationship, do one of the following:

- Double-click the edge or its label.
- Right-click the edge and choose **Edit properties**.
- Select the edge and click **Edit Edge** in the editing toolbar.

| Field | What it does |
|---|---|
| **Relationship:** | The property the edge uses. Type to search, as when adding. The property's description is shown below the field. |
| **From:** / **To:** | The source and target classes. Change them to move the edge. |
| **OWL restriction** | Whether the edge is an OWL restriction on the source class. Restrictions are drawn as a thick continuous line, other connections as a dashed line. |
| **Cardinality** (**Min:**, **Max:**) | Shown when **OWL restriction** is ticked. Leave **Max:** empty for no upper bound. |

Click **OK** or press ++enter++ to apply; **Cancel** or ++escape++ closes the dialog without changes.

- Unticking **OWL restriction** removes the restriction and keeps the property's domain and range, so the edge stays,
  drawn dashed.
- Ticking it on an edge that comes from the property's domain and range adds a restriction for it.
- Changing the relationship, the source or the target replaces the old edge with the new one.

When an edge is a restriction, the dialog also shows a box titled **OWL restriction** that says in words what the
restriction means. See [Restrictions](../owl/restrictions.md) for the restriction kinds and how they are drawn.

## Add an object property

1. Open the **Object Properties** menu and click **+ Add object property**.
2. In **Label (rdfs:label)**, type the property name, for example `contains part`. The line under
   **Identifier (derived from label):** shows the IRI it will get, in lowerCamelCase (`…#containsPart`).
3. Fill in the optional fields (see the table below).
4. Click **OK**.

**OK** stays disabled until the label gives a valid identifier. A message under the identifier explains what is wrong,
for example *An object property with this identifier already exists.*

| Field | What it does |
|---|---|
| **Label (rdfs:label)** | The human-readable name. |
| **Has cardinality** | When ticked (the default), relationships of this property can have a min/max cardinality, for example `contains [0..3]`. |
| **Comment (rdfs:comment)** | A description of the property. |
| **Domain (rdfs:domain)** | The class the property applies to. Type to search the classes. |
| **Range (rdfs:range)** | The class the property points to. Type to search the classes. |
| **Defined by (rdfs:isDefinedBy, optional URI)** | The ontology that defines the property, when it comes from another vocabulary. |
| **Subproperty of (rdfs:subPropertyOf, optional)** | A parent object property. Type to search the object properties. |

A property with both a domain and a range is drawn as an edge from the domain class to the range class.

## Edit an object property

1. Open the **Object Properties** menu.
2. Click **✎** (*Edit object property*) next to the property.
3. Change the fields in the **Edit object property** dialog and click **OK**.

The fields are those of the add dialog, without **Has cardinality**. **Defined by (rdfs:isDefinedBy)** is shown but
cannot be changed here.

### Rename an object property

Unlike a class, an object property gets a new IRI when you change its label to one that derives a different
identifier. The dialog shows this before you confirm: the line above the label changes to
**Identifier (will become):** with the new IRI. Every relationship that uses the property follows the rename.

If you change only the comment, domain or range, the identifier is kept, even when the label and the identifier differ.

### Domain and range

**Domain (rdfs:domain)** and **Range (rdfs:range)** are the property's global domain and range: they apply wherever the
property is used. They are not restrictions on a single edge. To constrain one relationship (for example its
cardinality), edit that edge instead.

- Leave a field empty to assert no domain or range.
- Type `owl:Thing` to assert the universal domain or range on purpose. A property that asserts `owl:Thing` shows it in
  the field, so you can see it and remove it.

## Delete an object property

1. Open the **Object Properties** menu.
2. Click **🗑** (*Delete this object property*) next to the property.
3. Confirm. When relationships use the property, the confirmation says how many edges will be deleted with it.

The property and every relationship that uses it are removed. This cannot be undone with **Undo**; see
[Undo, redo and delete](undo-and-delete.md).

## Show, label and colour relationship types

Each row of the **Object Properties** menu also has **Show**, **Label**, **Tiers** and **Color** controls. They change
only how relationships are drawn, not the ontology. See [Display configuration](../display/display-config.md) and
[Layouts](../display/layouts.md).

The menu lists the ontology's own properties first. Properties from other ontologies are in a collapsed
**From other ontologies** group, and deprecated ones in **Deprecated**.

## What you cannot edit

| Relationship or property | What happens |
|---|---|
| `subClassOf` | It has no ✎ or 🗑 in the **Object Properties** menu. Its edges can be added, edited and deleted like any other. |
| An object property defined in an imported or referenced ontology | **Edit object property** opens with its fields disabled and a ⚠️ icon: *This object property is defined in the external ontology …, so it must be edited by opening that ontology instead.* |
| A property declared only in an imported ontology | Listed for context, with no ✎ or 🗑. |
| A restriction of a kind OntoCanvas cannot write back (for example ∀, ∋, ⟲, or an unqualified cardinality) | **Edit edge** is locked and says *Editing or deleting this restriction isn't available yet — adjust it in the ontology source.* |
| A restriction whose target is an imported class | **Edit edge** is locked. |
| A relationship drawn from a class expression (∪ ∩ ¬ {}) in a property's domain or range | **Edit edge** is locked and explains that the same expression applies to every relationship drawn from it. See [Class expressions](../owl/class-expressions.md). |

Locked relationships cannot be deleted on their own either; see [Undo, redo and delete](undo-and-delete.md). The
example [read-only-edges.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/read-only-edges.ttl)
shows locked relationships, and
[restriction-kinds.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/restrictions/restriction-kinds.ttl)
shows which restriction kinds can be edited.
