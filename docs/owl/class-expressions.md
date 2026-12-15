# Class expressions

This page explains how OntoCanvas shows a property whose domain or range is an anonymous class expression: a union
(`owl:unionOf`), an intersection (`owl:intersectionOf`), a complement (`owl:complementOf`) or an enumeration
(`owl:oneOf`). Read it to understand the small ∪, ∩, ¬ and `{}` marks on the canvas, and why the relationships they
mark cannot be edited.

## What a class expression is

A property's `rdfs:domain` or `rdfs:range` is usually a single class. It can also be a class built from other classes,
for example "a Section or a Detail":

```turtle
:hasOrientation rdf:type owl:ObjectProperty ;
    rdfs:domain [ rdf:type owl:Class ; owl:unionOf ( :Section :Detail ) ] ;
    rdfs:range :OrientationValue .
```

OntoCanvas draws one relationship for each class named in the expression (here, `Section → OrientationValue` and
`Detail → OrientationValue`), and adds a mark that shows those relationships belong to one expression.

| Expression | Mark | Meaning |
|---|---|---|
| `owl:unionOf ( A B )` | ∪ | A or B |
| `owl:intersectionOf ( A B )` | ∩ | both A and B |
| `owl:complementOf A` | ¬ | anything that is not A |
| `owl:oneOf ( a b )` | `{}` | exactly one of the listed individuals or values |

Each mark takes the colour of the relationship it sits on. Open
[all-class-expressions.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/all-class-expressions.ttl)
to see the four kinds side by side.

## Union and intersection marks

When a union or an intersection has two or more classes, each of their relationships gets a small dot, and thin lines
join the dots to one central badge showing ∪ or ∩.

- For an expression in the domain, the dots sit a quarter of the way along each edge, near the classes of the
  expression.
- For an expression in the range, the dots sit three quarters of the way along, again near the classes of the
  expression.
- If the classes are far apart on the canvas, the long connecting lines are replaced by short arrows pointing inward,
  each with its own small badge.

Examples:
[union.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/union.ttl)
and
[intersection.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/intersection.ttl).
In `union.ttl`, drag `Section`, `Detail` and `Elevation` apart to see the connector break into arrows.

## Complement marks

A complement names one class, so it has one relationship. That edge gets a single ¬ badge, placed near the
complemented class.

Open [complement.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/complement.ttl)
to see it.

## Enumeration marks

An enumeration lists individuals (or, for a data property, literal values). The individuals are not added to the
canvas as nodes. Instead:

- If the individuals all belong to one class, the relationship is drawn to that class, with a `{}` badge near that
  end.
- If they belong to several classes, a relationship is drawn to each class, joined by dots and lines to a central
  `{}` badge, as for a union.
- If the individuals have no class, there is no edge to draw, so a `{}` badge sits on a corner of the class at the
  other end of the property.

Open [oneOf.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/oneOf.ttl)
to see each case.

## Corner badges

Sometimes there is no edge to put a mark on. The mark is then a small badge on a corner of a box:

| Situation | Where the badge goes |
|---|---|
| A data property whose domain or range is an expression | On the data property box: top-left for a domain expression, top-right for a range expression |
| A property with an expression in its domain and no range (or `owl:Thing` as range), or the other way round | On each class of the expression; top-left for a domain expression |
| An enumeration of individuals that have no class | On the class at the other end of the property |
| A relationship that would be a loop (see below) | On the class |

## Self-loops

Some expressions name the class that is already at the other end of the property. For example, a property with
domain `Agent` and range "not an Agent":

```turtle
:made rdf:type owl:ObjectProperty ;
    rdfs:domain :Agent ;
    rdfs:range [ rdf:type owl:Class ; owl:complementOf :Agent ] .
```

The relationship would go from `Agent` to itself, and such a loop is not drawn. The ¬ mark is shown as a badge on the
top-right corner of `Agent` instead.

The same happens when a restriction on the same property already draws a loop on the class: the loop is too short,
and already carries its own label, so the mark becomes a corner badge on the class. In
[self-loop-restriction.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/self-loop-restriction.ttl),
`knows` has the range `Person ∪ Group`: the `Person → Group` edge carries the ∪ mark, and `Person` has a ∪ corner
badge next to its `∃ knows [1..*]` loop.

## Nested expressions

An expression can contain other expressions or restrictions, for example "not (an Agent or an Online Account)":

```turtle
:currentProject rdf:type owl:ObjectProperty ;
    rdfs:domain :Person ;
    rdfs:range [ rdf:type owl:Class ;
                 owl:complementOf [ rdf:type owl:Class ; owl:unionOf ( :Agent :OnlineAccount ) ] ] .
```

The mark shows the outermost operator (here ¬). Hover over it or click it to read the full expression, for example
`¬(Agent ∪ OnlineAccount)`.

When a restriction is part of the expression, as in `Employee ∩ ∃hasBadge.Badge`, no relationship is drawn to the
class inside the restriction (`Badge`). The restriction appears only in the full expression.

Open [nested.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/nested.ttl)
for more examples.

## Read an expression

To see what a mark means:

- **Hover** over the mark. A tooltip gives the position and kind of the expression and its formula, for example
  "Domain union: Section ∪ Detail".
- **Click** the mark. A dialog opens with:
    - a title such as "∪ Union class expression", "∩ Intersection class expression", "¬ Complement class expression" or
      "{} Enumeration (owl:oneOf)";
    - which property's domain or range the expression is, and whether it is an object or a datatype property;
    - the classes, individuals or values of the expression;
    - the full expression, when it is nested;
    - the class or classes at the other end of the property;
    - for an enumeration, the classes of the listed individuals;
    - an example sentence, such as "any individual that has a hasOrientation property is either a Section or a
      Detail."

Close the dialog with the × button or by clicking outside it.

You can also double-click a relationship drawn from an expression. The **Edit edge** dialog then shows the
expression at the top, with the same classes and an explanation (see below).

## Relationships drawn from an expression are read-only

You cannot edit or delete a relationship drawn from a class expression on its own. The editor treats an edge as one
domain and one range, so changing one member edge would change the whole expression: deleting it would remove the
range that every member shares, and editing it would add a separate domain next to the union, turning "or" into
"and".

- **Edit:** double-click the edge, or right-click it and choose **Edit properties**. The **Edit edge** dialog shows a
  shaded box naming the expression (for example "∪ Domain union") and its classes, and explains that "the same
  expression applies to every relationship drawn from it, so this relationship is read-only in the editor for now —
  adjust the expression in the ontology source." All fields and **OK** are disabled.
- **Delete:** select the edge and press ++delete++ or ++backspace++. The edge is kept, and a message lists it as "drawn from a class
  expression".

This also applies when only one class of the expression is drawn (for example when the other is an external term),
so no mark is shown: the edge is still read-only, and the **Edit edge** dialog says it is drawn from a class
expression in the domain or range of the property.

To change an expression, edit the ontology file in a text editor.

!!! note
    You can still delete a class that is part of an expression. Its edges go with it, and the property keeps its
    domain and range.

Open [read-only-edges.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/class-expressions/read-only-edges.ttl)
to try this.

## Saving

Class expressions are saved as they were read. When you opened a Turtle file, an expression you did not change keeps
its original layout, including a bare `owl:oneOf ( … )` and lists written over several lines. See
[Saving](../saving.md).
