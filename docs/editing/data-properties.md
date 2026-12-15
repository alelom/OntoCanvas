# Data properties

This page covers data properties: properties whose values are literals such as text, numbers or dates. It shows how
they are drawn, how to add, edit and delete them, how to set their domain and datatype, and how to restrict them on a
class with a cardinality.

The data properties of the ontology are listed in the **Data Properties** menu at the top of the page.

## How data properties are drawn

A data property is drawn as a small box connected to a class:

| Drawing | Meaning |
|---|---|
| A box under a class, joined to it by a **dashed** thin line | The class is a domain of the property (`rdfs:domain`). |
| A box under a class, joined to it by a **solid** thick line, with a cardinality such as `title [1..1]` | The class has a restriction on the property (see [Restrict a data property on a class](#restrict-a-data-property-on-a-class)). |
| A box in a separate band below the class graph | The property asserts no domain, so it is not attached to any class. |
| A box under an `owl:Thing` node | The property's domain is `owl:Thing`, so it applies to every class (see [Data properties of every class](#data-properties-of-every-class)). |

Each box shows the property's label and, on a second line, its datatype, for example `(xsd:string)`. A datatype the
property inherits from a super-property is shown as `(inherited xsd:dateTime)`. A property with no asserted range shows
no datatype. Hover a box to read its description and where its datatype comes from.

The boxes move with their class when you drag the class, and you can drag a box on its own. Their font size is set in
**Text display options** (see [Display configuration](../display/display-config.md)).

## Add a data property

1. Open the **Data Properties** menu and click **+ Add data property**.
2. In **Label (rdfs:label)**, type the property name, for example `serial number`. The line under
   **Identifier (derived from label):** shows the IRI it will get, in lowerCamelCase (`…#serialNumber`).
3. Choose a datatype in **Range (datatype)** (see [Datatypes](#datatypes)).
4. Click **OK**, or press ++enter++.

**OK** stays disabled until the label gives a valid identifier. A message explains what is wrong, for example
*A data property with this identifier already exists.*

The new property has no domain yet, so it appears in the band below the class graph, and the view moves to show it.
To attach it to classes, [edit its domains](#set-the-domains).

## Edit a data property

To open the **Edit data property** dialog, do one of the following:

- In the **Data Properties** menu, click **✎** (*Edit data property*) next to the property.
- Double-click the property's box on the canvas (a box joined by a dashed line, or one in the band below the graph).

| Field | What it does |
|---|---|
| **Identifier:** | The property's IRI. Read-only. |
| **Label (rdfs:label)** | The human-readable name. |
| **Comment (rdfs:comment)** | A description of the property. |
| **Defined by (rdfs:isDefinedBy)** | The ontology that defines the property, when it comes from another vocabulary. |
| **Range (rdfs:range datatype)** | The datatype of the property's values. |
| **Domains (rdfs:domain)** | The classes the property applies to. |

Click **OK** to apply, or **Cancel** (or ++escape++) to close without changes.

Changing the label to one that derives a different identifier also renames the property: the line above the label
becomes **Identifier (will become):** with the new IRI. Changing only other fields keeps the identifier.

### Set the domains

The **Domains (rdfs:domain)** list shows the classes the property applies to.

- To add a domain, click **Add domain**, choose a class in **-- Select a class --**, then click **Add**.
- To remove a domain, click **🗑** (*Delete domain*) next to it.
- Click **OK** to apply the changes.

When the list is empty it shows either **owl:Thing** *(asserted - all classes)*, when the property's domain is
`owl:Thing`, or *No domain asserted* *(not attached to any class)*. These are different statements: the first applies
the property to every class, the second to none. If you remove the last domain, the property moves to the band below
the class graph and the view follows it there.

### Datatypes

**Range (datatype)** and **Range (rdfs:range datatype)** offer:

| Option | Meaning |
|---|---|
| **No range asserted** | The ontology says nothing about the datatype. |
| `xsd:string`, `xsd:integer`, `xsd:decimal`, `xsd:boolean`, `xsd:date`, `xsd:dateTime`, `xsd:anyURI` | The values have that datatype. |
| `rdfs:Literal` | Any literal, stated on purpose. |

A datatype the ontology uses that is not in this list is added to the list when you edit the property.

Some ontologies declare a range that is not a single datatype: a datatype with facets such as `xsd:decimal [0.0, 1.0]`,
a union such as `xsd:string ∪ xsd:integer`, or a complement. The dialog then shows the declared range under the list as
**Range as declared:**. The facets cannot be edited in OntoCanvas yet; choosing another datatype in the list replaces
them. The example
[data-ranges.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/restrictions/data-ranges.ttl)
has several of these.

## Restrict a data property on a class

A restriction states how many values of a data property an instance of a class has, for example that every `Sheet`
has exactly one `title`.

To add or remove restrictions, open the class's **Edit class properties** dialog (double-click the class) and use
**Assign data property restriction**:

1. Choose the property in **-- data property --**.
2. Optionally type **Min:** and **Max:**. Leave **Max:** empty for no upper bound.
3. Click **Add**, then **OK**.

To remove a restriction, click **Remove** next to it in the same section, then **OK**. See
[Classes](classes.md#assign-a-data-property-restriction) for the rest of that dialog.

To change only the cardinality, double-click the restriction's box (the one joined by a solid line). The
**Edit data property restriction** dialog opens: the property and the class cannot be changed there, only **Min:** and
**Max:**. To use another property, edit the class instead.

OntoCanvas saves data property restrictions in the OWL 2 qualified form, with the datatype in `owl:onDataRange`:

```turtle
:Sheet rdfs:subClassOf [
    a owl:Restriction ;
    owl:onProperty :title ;
    owl:onDataRange xsd:string ;
    owl:qualifiedCardinality "1"^^xsd:nonNegativeInteger
] .
```

When you change the cardinality of a restriction that already names a data range, that data range is kept. Ontologies
that use the older form (`owl:minCardinality` next to `owl:onDataRange`) are read too, and rewritten in the qualified
form only when you edit that restriction. Try it with
[data-restriction-cardinality.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/saving/data-restriction-cardinality.ttl).

## Data properties of every class

A data property whose domain is `owl:Thing` applies to every class. By default OntoCanvas draws each such property
once, under an `owl:Thing` node, instead of under every class. To draw it under every class instead, untick
**owl:Thing data properties once** under **Display options**. The setting is kept in the display configuration.

The `owl:Thing` node is drawn for display only and is read-only. Its boxes are still the properties themselves:

- Double-clicking a box opens **Edit data property** for that property.
- Selecting a box and pressing ++delete++ deletes the property, after a confirmation. Select such boxes on their own:
  if anything else is selected with them, OntoCanvas asks you to select them on their own, because deleting them
  deletes the property, not only the box.

The example
[thing-data-properties.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/thing-data-properties.ttl)
shows both settings.

## Delete a data property

1. Open the **Data Properties** menu.
2. Click **🗑** (*Delete this data property*) next to the property.
3. Confirm *Delete data property "…"?*.
4. If classes restrict the property, a second confirmation names them. Confirming deletes those restrictions too.

Deleting a data property cannot be undone with **Undo**; see [Undo, redo and delete](undo-and-delete.md).

## What you cannot edit

- A data property defined in an imported or referenced ontology opens with its label, comment and range disabled and a
  ⚠️ icon: *This data property is defined in the external ontology …, so it must be edited by opening that ontology
  instead.*
- A data property declared only in an imported ontology is listed in the **Data Properties** menu for context, with no
  ✎ or 🗑.
- The facets of a declared data range (see [Datatypes](#datatypes)).

The **Data Properties** menu lists the ontology's own properties first; properties from other ontologies are in a
collapsed **From other ontologies** group. See
[Imported and external terms](../owl/imports-and-external-terms.md).
