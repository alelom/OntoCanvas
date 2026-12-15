# Restrictions

This page explains how OntoCanvas draws OWL restrictions (`owl:someValuesFrom`, `owl:allValuesFrom`, `owl:hasValue`,
`owl:hasSelf` and cardinalities) and data ranges, which of them you can edit, and what happens to them when you save.
Read it when an ontology you open uses restrictions, or when you want to add a cardinality to a relationship.

## How a restriction is drawn

A restriction on a class, written as `rdfs:subClassOf [ a owl:Restriction ; ... ]`, is drawn as an edge from that
class to the class the restriction points to. Restriction edges are drawn as a thick continuous line; a relationship
that comes only from a property's `rdfs:domain` and `rdfs:range` is drawn as a thin dashed line.

The edge label starts with a symbol for the kind of restriction, followed by the property name, and ends with the
cardinality in square brackets when there is one.

| Restriction in the ontology | Symbol | Example label | The edge points to |
|---|---|---|---|
| `owl:someValuesFrom C` | ∃ | `∃ hasPart [1..*]` | the class `C` |
| `owl:allValuesFrom C` | ∀ | `∀ hasFloor` | the class `C` |
| `owl:hasValue a` | ∋ | `∋ hasStatus {Current}` | the class of the individual `a`; the individual is shown in braces |
| `owl:hasSelf true` | ⟲ | `⟲ knows` | the class itself (a loop) |
| `owl:onClass C` with a qualified cardinality | none | `contains [1..*]` | the class `C` |
| `owl:cardinality`, `owl:minCardinality` or `owl:maxCardinality` with no class | none | `hasRevision [2..2]` | the `rdfs:range` of the property |

A few more rules:

- An `owl:someValuesFrom` restriction shows `[1..*]`, because "some" means at least one.
- Cardinalities read `[min..max]`. A missing minimum shows as `0` and a missing maximum as `*`. An exact cardinality
  shows the same number twice, for example `[2..2]`.
- When a class has several restrictions on the same property and the same target class, they share one edge and
  their symbols are written together. For example, an `owl:someValuesFrom` and an `owl:allValuesFrom` on `hasPart`
  give one edge labelled `∃∀ hasPart [1..*]`.
- If a restriction and the property's domain and range would draw the same edge, only the restriction edge is drawn.

Some restrictions cannot be drawn, because there is no named class to point to:

- a restriction whose filler is an anonymous class (for example `owl:someValuesFrom` a union);
- an `owl:hasValue` whose individual has no class;
- a cardinality without a class, on a property that has no named `rdfs:range`.

These restrictions stay in the ontology and are saved unchanged. They are only missing from the canvas.

Open [restriction-kinds.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/restrictions/restriction-kinds.ttl)
to see one restriction of each kind.

## Read what a restriction means

To see a restriction explained in plain language:

1. Double-click the restriction edge, or its label. You can also right-click the edge and choose **Edit properties**.
2. The **Edit edge** dialog opens. Under its title, an **OWL restriction** box gives one sentence per restriction on
   the edge, for example "∀ only: every hasFloor of a Building is a Floor." or "Cardinality: every DrawingSet has
   [1..*] contains values that are a Sheet."
3. Click **Cancel** to close the dialog without changing anything.

## Which restrictions you can edit

You can edit and delete two kinds of restriction:

- `owl:someValuesFrom` (∃);
- a qualified cardinality (`owl:onClass` with `owl:minQualifiedCardinality`, `owl:maxQualifiedCardinality` or
  `owl:qualifiedCardinality`).

All other kinds are read-only: `owl:allValuesFrom` (∀), `owl:hasValue` (∋), `owl:hasSelf` (⟲) and a cardinality
without a class. An edge that combines an editable kind with a read-only one, such as `∃∀ hasPart`, is read-only
too. So is a restriction that points to a class from an imported ontology (see
[Imported and external terms](imports-and-external-terms.md)).

When you open a read-only restriction, the **OWL restriction** box is shaded and ends with "Editing or deleting this
restriction isn't available yet — adjust it in the ontology source." All fields and the **OK** button are disabled.
To change such a restriction, edit the ontology file in a text editor.

!!! note
    The editor locks these restrictions so that saving can never change what they mean. For example, editing an
    `owl:allValuesFrom` restriction through the form would rewrite it as an `owl:someValuesFrom` one.

## Set the cardinality of a relationship

1. Double-click an editable restriction edge, such as one labelled `∃ contains [1..*]` or `contains [1..*]`.
2. In the **Edit edge** dialog, make sure **OWL restriction** is ticked. The **Cardinality** section appears.
3. Enter a number in **Min**, **Max**, or both. Leave **Max** empty for no upper limit.
4. Click **OK**.

The label on the canvas changes to show the new cardinality. The restriction is written as follows:

| What you enter | What is written |
|---|---|
| No minimum and no maximum | `owl:someValuesFrom` the target class |
| A minimum, a maximum, or both | `owl:onClass` the target class, with `owl:minQualifiedCardinality` and `owl:maxQualifiedCardinality` |
| The same number as minimum and maximum | `owl:onClass` the target class, with `owl:qualifiedCardinality` |

If you untick **OWL restriction**, the cardinality fields are cleared and hidden, and clicking **OK** removes the
restriction from the class. The property's own domain and range are kept. For more on adding and changing relationships, see
[Relationships](../editing/relationships.md).

## Delete a restriction

Select an editable restriction edge and press ++delete++ or ++backspace++. To delete several, select them all first.

If the selection includes read-only restriction edges, they are kept, and a message lists them with the reason, for
example "an OWL restriction" or "a restriction on an imported class".

When you delete a class, every restriction on that class and every restriction that points to it are deleted with
it, including read-only ones. Undo restores all of them. See [Undo, redo and delete](../editing/undo-and-delete.md).

## Data property restrictions

A restriction on a data property, for example
`[ a owl:Restriction ; owl:onProperty :title ; owl:onDataRange xsd:string ; owl:qualifiedCardinality 1 ]`, is drawn as
a small box attached to the class, labelled with the property name and its cardinality, for example `title [1..1]`.

To change the cardinality of a data property restriction:

1. Double-click the data property box.
2. The **Edit data property restriction** dialog opens. The property and the class cannot be changed here.
3. Change **Min** and **Max**, then click **OK**.

To add or remove data property restrictions on a class, double-click the class and use the
**Assign data property restriction** section of the **Edit class properties** dialog. See
[Data properties](../editing/data-properties.md).

Data property restrictions are saved in the OWL 2 qualified form (`owl:onDataRange` with
`owl:minQualifiedCardinality`, `owl:maxQualifiedCardinality` or `owl:qualifiedCardinality`). OntoCanvas also reads the
older unqualified form (`owl:minCardinality` next to `owl:onDataRange`). When you edit one written in the older form,
only its cardinality lines are rewritten in the qualified form.

Open [data-restriction-cardinality.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/saving/data-restriction-cardinality.ttl)
to try this.

## Data ranges

A data property's range can be an anonymous data range instead of a named datatype: a datatype with facets, a union
or complement of datatypes, or a list of allowed values. For example:

```turtle
:confidence rdf:type owl:DatatypeProperty ;
    rdfs:range [ rdf:type rdfs:Datatype ; owl:onDatatype xsd:decimal ;
                 owl:withRestrictions ( [ xsd:minInclusive "0.0"^^xsd:decimal ] [ xsd:maxInclusive "1.0"^^xsd:decimal ] ) ] .
```

OntoCanvas shows such a range in two places:

- **On the canvas:** the data property box shows the base datatype. Hover over the box to see the full range in the
  tooltip, for example `Range: xsd:decimal [0.0, 1.0]`.
- **In the Edit data property dialog:** a **Range as declared:** line under the range list spells out the full range,
  for example `xsd:integer (0, ∞)`, `xsd:string pattern "[A-Z]+", maxLength 8`, `xsd:string ∪ xsd:integer` or
  `¬xsd:string`.

The facets cannot be edited. The dialog says "The facets aren’t editable yet; changing the range above replaces
them." If you choose another range, the anonymous data range is replaced by the datatype you chose.

A list of allowed literal values (`owl:oneOf` in a data range) is shown with a `{}` badge on the data property box.
See [Class expressions](class-expressions.md).

Open [data-ranges.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/restrictions/data-ranges.ttl)
to see facets, datatype unions and complements, and qualified data cardinalities.

## How saving keeps restrictions

When you opened a Turtle file, saving rewrites only the lines that an edit touches. Restrictions you did not edit,
including the read-only kinds and the ones that cannot be drawn, stay exactly as they were written. This includes
restrictions written over several lines inside an `rdfs:subClassOf` list. Adding a relationship adds a new item to
the list without reformatting the existing ones.

When you opened another format, the file is saved as freshly formatted Turtle. The restrictions are kept, but not
their original layout. See [Saving](../saving.md).
