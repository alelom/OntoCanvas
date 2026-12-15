# Annotation properties

This page covers annotation properties: properties such as `skos:altLabel`, `dcterms:license` or your own flags that
annotate terms without changing their logical meaning. It shows how to add and edit them, how to set their values on
classes, and how to colour classes by those values.

The annotation properties of the ontology are listed in the **Annotation Properties** menu at the top of the page.
OntoCanvas lists the properties declared as `owl:AnnotationProperty`.

## The Annotation Properties menu

The menu has these parts, from top to bottom:

| Part | What it holds |
|---|---|
| **Default (no property applies)** | The fill, border and border line of classes that no annotation property styles. |
| **Boolean properties** | Properties whose range is `xsd:boolean`. Each has colour settings for true, false and no value. |
| **Text properties (regex)** | Every other property. Each has rules that colour a class when its value matches a regular expression. |
| **From other ontologies (n)** | A collapsed group, inside each section, for properties defined in other ontologies, grouped by source. |
| **Deprecated (n)** | Properties marked `owl:deprecated`, greyed and struck through. They never style a class. |
| **Not used (n)** | Properties declared but used nowhere. |

Each property row has these buttons:

| Button | What it does |
|---|---|
| **▲** / **▼** | *Increase priority* / *Decrease priority*: move the property up or down within its section. |
| **🔎** | *Show where it is used*: lists the terms that carry the property, and their kind. |
| **✎** | *Edit annotation property*. |
| **🗑** | *Delete this annotation property*. |

A property that is used on no class cannot style anything, so its row has only **🔎**, **✎** and **🗑**.

Properties defined in another ontology are shown with their prefix, for example `skos:altLabel`, when the ontology
that defines them is referenced. See [Imported and external terms](../owl/imports-and-external-terms.md).

The example
[menu-groups.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/menu-groups.ttl)
shows every group.

## Add an annotation property

1. Open the **Annotation Properties** menu and click **+ Add annotation property**.
2. In **Label (rdfs:label)**, type the property name, for example `isVisible`.
3. Choose a datatype in **Range (rdfs:range datatype)**. Choose `xsd:boolean` for a yes/no flag; choose
   **No range (untyped)** to leave the range unstated.
4. Click **OK**, or press ++enter++.

The identifier is the label with its spaces removed, so type the label the way you want the identifier to read
(`isVisible`, not `is visible`). If a property with that identifier exists, a number is added to the new one. A label
that cannot make an identifier (for example one that is only symbols) gives the identifier `newAnnotationProperty`.

OntoCanvas writes:

```turtle
:isVisible a owl:AnnotationProperty ;
    rdfs:label "isVisible" ;
    rdfs:range xsd:boolean .
```

The range decides how the property behaves: with `xsd:boolean` it is a **Boolean** property (a checkbox on each class,
true/false styling); with any other range or none it is a **Text** property (any number of values, regex styling).

## Edit an annotation property

1. In the **Annotation Properties** menu, click **✎** next to the property.
2. In the **Edit annotation property** dialog, change **Label (rdfs:label)**, **Comment (rdfs:comment)** or
   **Range (rdfs:range datatype)**.
3. Click **OK**. **Cancel** or ++escape++ closes the dialog without changes.

The line at the top of the dialog shows the identifier used in the ontology, with its prefix for an imported property.

Open **Where it is used** at the bottom of the dialog to list the terms that carry the property. The number in the
heading is how many there are; *Not used* means none.

Changing the range between `xsd:boolean` and another datatype moves the property between **Boolean properties** and
**Text properties (regex)**.

## Set annotation values on a class

Annotation values are set per class in the class's **Edit class properties** dialog (double-click the class), under
**Set annotation properties**. The same section is in the **Add node** dialog for new classes.

- **Boolean** property: tick the checkbox for true, untick it for false. A checkbox that shows neither state means the
  class has no value.
- **Text** property: each value is listed with a **✕** button to remove it. Type a new value in the field below the
  list and click **Add** or press ++enter++. A value that looks like a web address is saved as an IRI and shown as a
  link; anything else is saved as text.

Click **OK** in the class dialog to apply. See [Classes](classes.md#set-annotation-values) for the rest of the dialog.

Values on other kinds of terms (properties, the ontology header) are not edited here; **🔎** and **Where it is used**
still list them.

## Colour classes by annotation values

The **Annotation Properties** menu styles the class nodes by their annotation values. The styling is display only: it
does not change the ontology.

### Boolean properties

Each Boolean property has three blocks: **When true:**, **When false:** and **When undefined:**. Each block has:

| Control | What it does |
|---|---|
| **Show** | Untick it to hide the classes in that state. |
| **Fill:** | The node's fill colour. |
| **Border:** | The node's border colour. |
| **B. Line:** | The border line: solid, dashed, dotted, dash-dot or dash-dot-dot. |

**When true:** always applies. **When false:** and **When undefined:** have a checkbox before their name, off by
default: *Apply this colour. If off, a lower-priority property decides this node's colour.* So by default a Boolean
property colours only the classes where it is true. Each property starts with a different fill colour.

### Text properties

Each Text property has one or more rules. A rule has a **regex** field, **Fill:**, **Border:** and **B. Line:**. A class
whose value of the property matches the regular expression gets that style. Click **+ Add regex rule** to add a rule,
and **×** to remove one. An empty or invalid regular expression matches nothing.

### Priority

When several properties could style the same class, the first one in the menu that applies wins. "Applies" means: a
Boolean property whose value on the class is true, or false or missing with that block's checkbox ticked; a Text
property with a matching rule. Use **▲** and **▼** to change the order. Classes that no property styles use
**Default (no property applies)**.

The order and the colours are part of the display configuration. See
[Display configuration](../display/display-config.md).

## Delete an annotation property

1. In the **Annotation Properties** menu, click **🗑** next to the property.
2. Confirm *Delete annotation property "…"?*.

This removes the statements about the property itself (its declaration, label, comment and range). Values already set
on classes are left in the ontology. You can undo the deletion with **Undo**; see
[Undo, redo and delete](undo-and-delete.md).

## Imported annotation properties

An annotation property defined in another ontology opens read-only: **Edit annotation property** shows a ⚠️ icon,
*This annotation property is defined in the external ontology …, so it must be edited by opening that ontology
instead.*, and its label, comment and range cannot be changed. A locally defined property has no warning. An imported
property whose range is `xsd:boolean` is listed under **Boolean properties** like a local one.
