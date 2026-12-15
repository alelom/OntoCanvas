# Descriptions and images

This page explains what OntoCanvas shows when you hover a term on the canvas: its description, its comment, and its
images. It also covers the note drawn above imported terms and how label colours are chosen. Use it to understand
what a tooltip tells you, and how to write an ontology whose terms are described and illustrated in OntoCanvas.

## Read a term's tooltip

Hover a class, a relationship (its label or its line), a data property box or an individual drawn in the graph. A
tooltip opens next to the cursor at once, and follows the cursor while it has only text.

| What you hover | What the tooltip shows |
|---|---|
| A class | Its description. For an imported class, a first line says where it comes from: `(Imported from <address>)`, or `(Defined by <address>)` for a class declared here but defined in another ontology. |
| A relationship label or line | The description of the relationship. |
| A data property box | Its description, then notes about its range when it has no `rdfs:range` of its own (for example where its datatype comes from), and `(Imported from <address>)` for an imported data property. |
| An individual | Its description. |

A term with no description shows no tooltip, unless it has a note or images.

Try it with
[tooltips.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/tooltips.ttl).

## Describe a term with a definition and a comment

OntoCanvas reads two properties for a term's description:

- `skos:definition`, what the term means;
- `rdfs:comment`, commentary on it: rationale, examples, the standard it corresponds to.

| The term has | The tooltip shows |
|---|---|
| Only `rdfs:comment` | The comment, as the description. |
| Only `skos:definition` | The definition, as the description. |
| Both | The definition, then the comment under a small **Comment** label. |

```turtle
:Wall rdf:type owl:Class ;
    rdfs:label "Wall" ;
    skos:definition "A vertical structure that encloses or divides a space." ;
    rdfs:comment "Corresponds to the wall of the standard this ontology follows." .
```

Hovering *Wall* shows the definition, then **Comment** and the comment.

!!! note
    The editing dialogs edit `rdfs:comment` only. A `skos:definition` is shown, never changed.

### Hide the comments

The **Show comments** box in the bottom bar is ticked by default. Untick it to hide the **Comment** sections; the
definitions stay. A term with no definition still shows its comment as its description, whatever the box says.
Your choice is remembered in this browser.

### Several values and languages

A term can have several definitions or comments, in several languages. All of them are shown, one after another,
in this order:

1. the language your browser is set to,
2. English,
3. values with no language tag,
4. other languages, by language tag.

Values in the same group are in alphabetical order. A term's label is chosen by the same order, from its
`rdfs:label`, or its `skos:prefLabel` when it has no `rdfs:label`.

Try it with
[definitions.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/definitions.ttl).
*Roof* has several definitions and comments, in English, German and with no language tag.

## Show images in a term's tooltip

A class, a relationship or a data property can show images in its tooltip, under its description.

```turtle
:Gear rdf:type owl:Class ;
    rdfs:label "Gear" ;
    foaf:depiction <images/Gear_depiction_01.png> , <images/Gear_depiction_02.png> .
```

### The properties OntoCanvas reads

| Property | When it is read |
|---|---|
| `exampleImage` of the ADIRO drawing metadata vocabulary (`https://w3id.org/adiro/aec_drawing_metadata#exampleImage`) | Only when the ontology declares it as an `owl:AnnotationProperty`, or imports the module that defines it (`https://w3id.org/adiro/aec_drawing_metadata`). |
| `foaf:depiction` | Whenever it is used. |
| `schema:image` | Whenever it is used. Its value is the image's address, or an image node whose `schema:contentUrl` is the address. |
| A property declared `rdfs:subPropertyOf` one of these, directly or not | Read as that property. |

No other property is read, even one named `exampleImage` in another namespace. `foaf:img` is not read: it is meant
for images of people.

```turtle
:photo rdf:type owl:AnnotationProperty ;
    rdfs:subPropertyOf foaf:depiction .

:Washer :photo <images/Washer_photo.png> .

:Nut schema:image [ rdf:type schema:ImageObject ;
                    schema:contentUrl <images/Nut_schema_object.png> ] .
```

When a term has images from several properties, they are shown in one sequence: `exampleImage` first, then
`foaf:depiction`, then `schema:image`. Within one property, images are sorted by name with numbers in numeric order,
so `Widget_01.png`, `Widget_02.png` and `Widget_03.png` show in that order whatever order the file lists them in.
The same image is shown once.

### Where the images are loaded from

- A full address (`https://…`) is loaded from that address. A link to an image's page on GitHub is changed to the
  address of the image file itself.
- A relative address, such as `<images/Gear.png>`, is found next to the ontology, when the ontology was opened from a
  web address. Publish the images in a folder beside the ontology file.
- When the ontology was opened from a file on your computer, a relative address cannot be found, and the tooltip says
  **Image not available**.

An image that cannot be loaded shows **Image not available** with its address, which you can click to try it in a
new tab. A class whose example image cannot be reached is also listed under **⚠️ issues** in the bottom bar, as
**Unreachable Example Images**.

### Look through several images

1. Hover the term. Its tooltip shows the first image, in a box of fixed size.
2. With several images, they change every 2 seconds, and `‹ 1/3 ›` under them shows which one you see.
3. Move the cursor onto the tooltip: it stays where it opened while the cursor is on the term or on it.
4. Click **‹** or **›** to go back or forward. The images then stop changing on their own.
5. Click the image to open it in a new tab.

The tooltip closes a moment after the cursor leaves both the term and the tooltip.

If your system asks for reduced motion, the images do not change on their own; use **‹** and **›**. In a very small
window, such as a small embedded view, the tooltip shows links named **Example image** (or **Example image 1**,
**Example image 2**, …) instead of the images.

Try it with
[example-images.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/example-images.ttl)
(images from `exampleImage`, including a missing one) and
[image-properties.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/image-properties.ttl)
(images from `foaf:depiction`, `schema:image` and a subproperty).

To add or remove an image on a class, edit the class and change the values of the image property in its annotation
properties; see [Classes](../editing/classes.md) and [Annotation properties](../editing/annotation-properties.md).

## See which ontology defines a term

A class, relationship or data property defined in another ontology is drawn dimmed, with a small line above its
label naming that ontology:

- `(defined by: base)` when the ontology has a prefix, here `base`;
- `(defined by: imported-note-other)` when it has none: the name is taken from the ontology's address;
- `(imported)` when nothing is known about it.

Terms of the OWL, RDF, RDFS and XSD vocabularies, such as `owl:Thing`, are drawn dimmed too, but with no line. A
relationship shows the line only when its **Label** is ticked in the **Object Properties** menu.

The prefix comes from the ontology's external reference; see
[Imported and external terms](../owl/imports-and-external-terms.md).

Try it with
[imported-note.ttl](https://alelom.github.io/OntoCanvas/?onto=https://raw.githubusercontent.com/alelom/OntoCanvas/main/examples/display/imported-note.ttl).

## Label colours

You can give classes any fill colour in the **Annotation Properties** menu. OntoCanvas chooses the colour of each
label so that it stays readable on its fill: dark text on a light fill, light text on a dark one. Dimmed terms and
terms faded by a search get a label colour that stays readable on their faded fill.
