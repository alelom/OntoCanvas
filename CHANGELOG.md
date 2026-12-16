## [2.15.1](https://github.com/alelom/OntoCanvas/compare/v2.15.0...v2.15.1) (2026-12-16)


### Bug Fixes

* **#268:** read ADIRO's exampleImage under the metadata module's current name, adiro_drawing_metadata ([c879231](https://github.com/alelom/OntoCanvas/commit/c879231c8d1d585b0b9799f239c36e97e1af5113)), closes [#268](https://github.com/alelom/OntoCanvas/issues/268)

# [2.15.0](https://github.com/alelom/OntoCanvas/compare/v2.14.0...v2.15.0) (2026-12-16)


### Bug Fixes

* **#266:** a link's search does not replace the recipient's saved search, and needs an ontology in the address ([8a7d21c](https://github.com/alelom/OntoCanvas/commit/8a7d21cf8295546a462a4ef3b8342e4e99ebd18b)), closes [#266](https://github.com/alelom/OntoCanvas/issues/266)


### Features

* **#266:** read the link's ?search= and write the search box into the address bar ([bbc0d48](https://github.com/alelom/OntoCanvas/commit/bbc0d48c6aa3eba6fc9d12bfd12d6738dcbe910d)), closes [#266](https://github.com/alelom/OntoCanvas/issues/266)
* **#266:** the link's search fills the box on load, and the address bar follows the search box ([b9312bb](https://github.com/alelom/OntoCanvas/commit/b9312bb3cf80e8ca3d2a06b5521781affcb6c6ee)), closes [#266](https://github.com/alelom/OntoCanvas/issues/266)

# [2.14.0](https://github.com/alelom/OntoCanvas/compare/v2.13.0...v2.14.0) (2026-12-15)


### Features

* **#258:** a Zensical docs site built into dist/docs, and a Help link in the toolbar ([9fe2045](https://github.com/alelom/OntoCanvas/commit/9fe20452b9b017e6d1f1a47be7d61bcbdb58f3ad)), closes [#258](https://github.com/alelom/OntoCanvas/issues/258) [#controls](https://github.com/alelom/OntoCanvas/issues/controls)

# [2.13.0](https://github.com/alelom/OntoCanvas/compare/v2.12.1...v2.13.0) (2026-12-14)


### Bug Fixes

* **#256:** a touch and hold leaves the selection alone, and the pan keeps the graph under the fingers ([99af9e0](https://github.com/alelom/OntoCanvas/commit/99af9e0bc7869ada2d09e97211bb1edde80d09a0)), closes [#256](https://github.com/alelom/OntoCanvas/issues/256)
* **e2e:** a name a shared hub uses selects every area, and repeated lines are found by their line number ([0b2560a](https://github.com/alelom/OntoCanvas/commit/0b2560a3160558d062806dbef1b5439b1a5d9736))


### Features

* **#256:** pan with two fingers and open the context menu with touch and hold ([aff0c27](https://github.com/alelom/OntoCanvas/commit/aff0c273cecf50b986eda5ebc1d5eb5a7a641d5a)), closes [#256](https://github.com/alelom/OntoCanvas/issues/256)

## [2.12.1](https://github.com/alelom/OntoCanvas/compare/v2.12.0...v2.12.1) (2026-12-14)


### Bug Fixes

* **#254:** stop sending User-Agent, so ontology requests need no CORS preflight ([d895c9e](https://github.com/alelom/OntoCanvas/commit/d895c9ef09a572f1a96d153c447a2cd647260175)), closes [#254](https://github.com/alelom/OntoCanvas/issues/254)

# [2.12.0](https://github.com/alelom/OntoCanvas/compare/v2.11.0...v2.12.0) (2026-11-20)


### Bug Fixes

* **#253:** put back the spaces in the size messages; a result added again replaces the earlier one ([43fb465](https://github.com/alelom/OntoCanvas/commit/43fb46592d31189d9f35ee0c6e09fde4209c2651)), closes [#253](https://github.com/alelom/OntoCanvas/issues/253)


### Features

* **#251:** let a folder hold up to 50,000 files ([f329b03](https://github.com/alelom/OntoCanvas/commit/f329b033496136118df3f8d62c93812ee4a05545)), closes [#251](https://github.com/alelom/OntoCanvas/issues/251)
* **#251:** raise the data limit to 50 MB, asking first with the memory it takes ([8318a45](https://github.com/alelom/OntoCanvas/commit/8318a457df8e956356d023ef5adbffdc4a415826)), closes [#251](https://github.com/alelom/OntoCanvas/issues/251)
* **#253:** add a CONSTRUCT result to the data, and query the ontologies read as context ([804de9e](https://github.com/alelom/OntoCanvas/commit/804de9eafdfb0205d1fbf46813f62b9b253582f4)), closes [#253](https://github.com/alelom/OntoCanvas/issues/253)
* **#253:** the promotion example uses ADIRO's own rule and assertions ([aa21983](https://github.com/alelom/OntoCanvas/commit/aa21983a243b9222913a2f4a04671a4565968077)), closes [#253](https://github.com/alelom/OntoCanvas/issues/253)

# [2.11.0](https://github.com/alelom/OntoCanvas/compare/v2.10.0...v2.11.0) (2026-11-19)


### Bug Fixes

* **#247:** label an individual across stores; show the definition in the edge and data-property dialogs ([ca85c6e](https://github.com/alelom/OntoCanvas/commit/ca85c6ee67ed525bea39d6e8006d40bd50591257)), closes [#247](https://github.com/alelom/OntoCanvas/issues/247)


### Features

* **#247:** show skos:definition as a term's description, with rdfs:comment after it as an optional setting ([ef07af3](https://github.com/alelom/OntoCanvas/commit/ef07af35e54aff504970ed692d8e9e25c563d4b2)), closes [#247](https://github.com/alelom/OntoCanvas/issues/247)
* **#249:** choose a term's label by the display language, as descriptions are ([f08e758](https://github.com/alelom/OntoCanvas/commit/f08e75872f87797e0e0885e36bfd9cddb64e02e6)), closes [#249](https://github.com/alelom/OntoCanvas/issues/249)
* **#250:** show skos:prefLabel as a term's label when it has no rdfs:label ([a94965f](https://github.com/alelom/OntoCanvas/commit/a94965f6571b2dfda5ac3680317a089aaa1fda7b)), closes [#250](https://github.com/alelom/OntoCanvas/issues/250)

# [2.10.0](https://github.com/alelom/OntoCanvas/compare/v2.9.0...v2.10.0) (2026-11-11)


### Bug Fixes

* **sparql:** "Show in graph" finds the drawn individuals a result names, and the links between them ([b27b134](https://github.com/alelom/OntoCanvas/commit/b27b1349dabb1f07110eb77434a2c87a3e255b08)), closes [#209](https://github.com/alelom/OntoCanvas/issues/209)
* **sparql:** the [#244](https://github.com/alelom/OntoCanvas/issues/244) review: the report says what "Show in graph" did, a result's outline goes when the individuals change ([32de24f](https://github.com/alelom/OntoCanvas/commit/32de24ffa1b0c4c49c60e32c9af57c6cca4cdfd0))


### Features

* **checks:** the SHACL report shows a shape's focus nodes in the graph, or all of them ([dfdd136](https://github.com/alelom/OntoCanvas/commit/dfdd136b089d5856cdf6ed0f35b69f33658b686e))
* **sparql:** "Select in graph" draws the individuals a result names that are not drawn, then selects them ([46cee42](https://github.com/alelom/OntoCanvas/commit/46cee428147500ed632f2edd7fa3b46ad7991257)), closes [#207](https://github.com/alelom/OntoCanvas/issues/207)
* **sparql:** a query result is outlined in the graph by itself after each Run, and brought into view ([08c7bf8](https://github.com/alelom/OntoCanvas/commit/08c7bf872dc9ee35b2de0ea3ce4957b29d430121))
* **sparql:** CONSTRUCT and DESCRIBE results are shown in the graph by their triples ([8709e90](https://github.com/alelom/OntoCanvas/commit/8709e904dfbfa0132ef0e830366d2bec52cab73f))
* **sparql:** the outline of a query result pulses, as the search's does, in blue ([8348755](https://github.com/alelom/OntoCanvas/commit/8348755e03d25d00867cc11cb59490e306060cd8))

# [2.9.0](https://github.com/alelom/OntoCanvas/compare/v2.8.0...v2.9.0) (2026-11-10)


### Bug Fixes

* **checks:** the [#243](https://github.com/alelom/OntoCanvas/issues/243) review: a SPARQL constraint on a named shape is said not checked, violations shown first under the cap ([336f36a](https://github.com/alelom/OntoCanvas/commit/336f36a09903d0cf4600b94cbe04d0dff83dcb11)), closes [#239](https://github.com/alelom/OntoCanvas/issues/239)


### Features

* **checks:** saved SPARQL queries and SHACL validation from files, a folder, an address or a manifest ([9ee662f](https://github.com/alelom/OntoCanvas/commit/9ee662f10928c8a3ba2feefc3da9337ecf859799))

# [2.8.0](https://github.com/alelom/OntoCanvas/compare/v2.7.0...v2.8.0) (2026-11-09)


### Bug Fixes

* **individuals:** the [#242](https://github.com/alelom/OntoCanvas/issues/242) review: a link between individuals named by its relationship, what refers to an individual followed only when it is one ([cf9b165](https://github.com/alelom/OntoCanvas/commit/cf9b16565cd619b7b17c3cc8774462400c2b507f))


### Features

* **individuals:** the graph search finds individuals not drawn, picking one opens its record card, and a relationship name can select its instances ([b8158d2](https://github.com/alelom/OntoCanvas/commit/b8158d2a21b8f60c49355a5e1bbd0c0f5143f3be))

# [2.7.0](https://github.com/alelom/OntoCanvas/compare/v2.6.0...v2.7.0) (2026-11-09)


### Bug Fixes

* **individuals:** find crops under paths with & # and commas, show a title block's crop on it, and the [#240](https://github.com/alelom/OntoCanvas/issues/240) review ([#228](https://github.com/alelom/OntoCanvas/issues/228), [#241](https://github.com/alelom/OntoCanvas/issues/241)) ([46d9663](https://github.com/alelom/OntoCanvas/commit/46d96638d3a7871c40d3090d8fd4e0313bda97c5))
* **individuals:** the [#240](https://github.com/alelom/OntoCanvas/issues/240) review: an SVG from a folder isn't opened as a page, a folder's value looks in its folder only, ../ by address ([61462a3](https://github.com/alelom/OntoCanvas/commit/61462a333c59e9b469a4ef2b6f558a7fbf277195))


### Features

* **individuals:** open a local folder of data, and show the images its values name ([#226](https://github.com/alelom/OntoCanvas/issues/226), [#227](https://github.com/alelom/OntoCanvas/issues/227), [#228](https://github.com/alelom/OntoCanvas/issues/228)) ([1af7d93](https://github.com/alelom/OntoCanvas/commit/1af7d93718567952b088c7f58b8a547b2b9e7381))
* **individuals:** say why an image of the data cannot be shown, with the steps for a path too long on Windows ([1b708fe](https://github.com/alelom/OntoCanvas/commit/1b708fe3a40a4777dfa28b0845cd694f5c06fcb4))
* **ui:** a folder's warning names the class of the images it couldn't load, and the notes on the data's ontologies are one ([d8b9817](https://github.com/alelom/OntoCanvas/commit/d8b98173f6af80d53c38d73b9dd8d641d1fc6877))
* **ui:** notices have levels, and an error or a warning that must not be missed pops up; a folder says which images it couldn't see ([2ab3e76](https://github.com/alelom/OntoCanvas/commit/2ab3e7694cda2975c6555464457520c9650df2e3))

# [2.6.0](https://github.com/alelom/OntoCanvas/compare/v2.5.0...v2.6.0) (2026-11-06)


### Bug Fixes

* **individuals:** Cancel on the loading screen, a capped wait for the data's ontologies, and IPv6 outside global unicast is private ([#239](https://github.com/alelom/OntoCanvas/issues/239) third and fourth reviews) ([a331265](https://github.com/alelom/OntoCanvas/commit/a3312652622e310e5f7b46190e8ac62b8aefe4df))
* **individuals:** close the bypasses of the private-address filter, and filter the imports of the data's ontologies too ([#239](https://github.com/alelom/OntoCanvas/issues/239) second review) ([2130524](https://github.com/alelom/OntoCanvas/commit/2130524df8b4138731327bac2a8915ffd0714677))
* **individuals:** the data's ontologies are never read from this machine or a private network, no guessing when the data names any, and initial loads wait for them ([#239](https://github.com/alelom/OntoCanvas/issues/239) review) ([d5363c3](https://github.com/alelom/OntoCanvas/commit/d5363c35b7c041071ff7051e1bee001669716a75))


### Features

* **individuals:** "Open external ontology" on the node of a class an import declares ([#235](https://github.com/alelom/OntoCanvas/issues/235)) ([f7e1219](https://github.com/alelom/OntoCanvas/commit/f7e121968a9187a627d40f917aa9b2339b7e92dc))
* **individuals:** double-click to draw linked individuals, a loading screen that says the step, and clearer notes ([#239](https://github.com/alelom/OntoCanvas/issues/239)) ([cf446fe](https://github.com/alelom/OntoCanvas/commit/cf446fe683755c9a3cf787cb8ee5ab693d49fc43))
* **individuals:** draw each class of the data that is not in the graph, with the count badge that draws its individuals, and shorten long names on the canvas ([4027ade](https://github.com/alelom/OntoCanvas/commit/4027ade5a4b61bbb86fc82ddefb9fd33a22129bb))
* **individuals:** name the classes of individuals by the imported ontologies, and draw them as labelled class nodes ([#235](https://github.com/alelom/OntoCanvas/issues/235)) ([1e668b1](https://github.com/alelom/OntoCanvas/commit/1e668b1e262f2768a2dc8baa046934c861d49c4e)), closes [#104](https://github.com/alelom/OntoCanvas/issues/104)
* **individuals:** offer to open the ontologies the data was made with, and read them as context on request ([#236](https://github.com/alelom/OntoCanvas/issues/236)) ([9459874](https://github.com/alelom/OntoCanvas/commit/94598749f4076ae776f92e38779dbe66ff62a391))
* **individuals:** open the ontologies the data names on their own, as imports are, and say in the bottom bar what was read ([#236](https://github.com/alelom/OntoCanvas/issues/236)) ([c3ae8e8](https://github.com/alelom/OntoCanvas/commit/c3ae8e83106ad56ad846cab840c488ba7a3341ef))
* **individuals:** the individual double-clicked stays where it was, selected, with its neighbours around it ([#239](https://github.com/alelom/OntoCanvas/issues/239)) ([2af5990](https://github.com/alelom/OntoCanvas/commit/2af5990e429c7843628e6c981d3d93931229881b))
* **ui:** non-blocking notes move from the bar over the canvas to the bottom bar's issues area ([230c53e](https://github.com/alelom/OntoCanvas/commit/230c53edb7f59cd57334e1f96db07ee36ab21e1b)), closes [#136](https://github.com/alelom/OntoCanvas/issues/136) [#234](https://github.com/alelom/OntoCanvas/issues/234) [#236](https://github.com/alelom/OntoCanvas/issues/236)

# [2.5.0](https://github.com/alelom/OntoCanvas/compare/v2.4.0...v2.5.0) (2026-11-05)


### Bug Fixes

* **individuals:** a large number is not a part number, many missing parts are counted, and only the explore box takes a drop ([#238](https://github.com/alelom/OntoCanvas/issues/238) review) ([d69e248](https://github.com/alelom/OntoCanvas/commit/d69e2487c611098fa87d667d2a298526f8d08dce))


### Features

* **individuals:** name a class by its local name, with its IRI as the tooltip, when no prefix applies ([#234](https://github.com/alelom/OntoCanvas/issues/234)) ([4ca8df3](https://github.com/alelom/OntoCanvas/commit/4ca8df350cf0871ea93689bae4223917e2ad390c))
* **individuals:** start from data files, with no ontology to open first ([#234](https://github.com/alelom/OntoCanvas/issues/234)) ([4cf8c0f](https://github.com/alelom/OntoCanvas/commit/4cf8c0fdc331860f027ace4d5112b5828e18067a))
* **individuals:** tell the user when a dataset split into numbered parts is added only in part ([#225](https://github.com/alelom/OntoCanvas/issues/225)) ([45886c0](https://github.com/alelom/OntoCanvas/commit/45886c053b8ef12a20b9d36a4c6f9533db7502c9))

# [2.4.0](https://github.com/alelom/OntoCanvas/compare/v2.3.0...v2.4.0) (2026-11-05)


### Bug Fixes

* **sparql:** see the statements of named graphs in a query without GRAPH: the default graph is the union ([#224](https://github.com/alelom/OntoCanvas/issues/224)) ([7876dbe](https://github.com/alelom/OntoCanvas/commit/7876dbeab86609283c8d3883c19acdb4ad48a6d7))
* **sparql:** the default graph is the merge of every graph, each triple once, and GRAPH ?g sees only named graphs ([#237](https://github.com/alelom/OntoCanvas/issues/237) review) ([f2e4cd2](https://github.com/alelom/OntoCanvas/commit/f2e4cd29008205951c1184b9c3306307060fedf5))


### Features

* **individuals:** list the named graphs of the data, with a checkbox that leaves a graph out of the list and the graph ([#224](https://github.com/alelom/OntoCanvas/issues/224)) ([602596f](https://github.com/alelom/OntoCanvas/commit/602596f1774e6320ea5af2883123f44dfd26da7b))

# [2.3.0](https://github.com/alelom/OntoCanvas/compare/v2.2.0...v2.3.0) (2026-11-05)


### Bug Fixes

* **individuals:** estimate compressed data at 20 times its size before asking, as N-Quads compresses 20 times or more ([#223](https://github.com/alelom/OntoCanvas/issues/223)) ([00d5159](https://github.com/alelom/OntoCanvas/commit/00d5159ff0ef2ad109b3f949a5edf51f64218925))
* **individuals:** say why files added during a read are not taken, and let ?data= addresses share the limit ([#233](https://github.com/alelom/OntoCanvas/issues/233) review) ([ff1817f](https://github.com/alelom/OntoCanvas/commit/ff1817f3ee5518edbdb34f55d926f3bf58e48749))


### Features

* **individuals:** add several data files at once, and by drag and drop ([#222](https://github.com/alelom/OntoCanvas/issues/222)) ([0f93572](https://github.com/alelom/OntoCanvas/commit/0f93572f907b486a322b235a639fb180a196c3a7))
* **individuals:** read gzip-compressed data files and addresses, with a size check on the decompressed data ([#223](https://github.com/alelom/OntoCanvas/issues/223)) ([19d607b](https://github.com/alelom/OntoCanvas/commit/19d607bf1f671231557f9f6d893a7ad49ef10cea))

# [2.2.0](https://github.com/alelom/OntoCanvas/compare/v2.1.0...v2.2.0) (2026-11-03)


### Features

* draw a stub for the class of a drawn individual that is not on the canvas, make the links to the schema in the Individuals tab clickable, and fit the view after a draw ([#216](https://github.com/alelom/OntoCanvas/issues/216)) ([e0f8287](https://github.com/alelom/OntoCanvas/commit/e0f828790296d294a442c8d15a240e4e98a4fd84))


### Performance Improvements

* the relaxation compares an individual with its neighbours only, and stops when it has settled ([#216](https://github.com/alelom/OntoCanvas/issues/216)) ([d5dfec1](https://github.com/alelom/OntoCanvas/commit/d5dfec149971783a554226e49eac53f712407249))

# [2.1.0](https://github.com/alelom/OntoCanvas/compare/v2.0.0...v2.1.0) (2026-11-02)


### Features

* draw a class's individuals from its node, show their count on it, and lay out crowds of individuals without overlaps ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([5a6b370](https://github.com/alelom/OntoCanvas/commit/5a6b370b18f2f0ff38a2d54770ea562a4e240f58))
* the badge tooltip says what a click draws; make the individuals E2E steady ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([7dc2f26](https://github.com/alelom/OntoCanvas/commit/7dc2f266d7940b752e4d0029fb66bb4cc29e19fd))
* the count of individuals is a clickable badge on the class node; fix the review of [#215](https://github.com/alelom/OntoCanvas/issues/215) and the class menu after drawing ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([99db839](https://github.com/alelom/OntoCanvas/commit/99db839f7ca05e5dbf893595e113668c6351a701))

# [2.0.0](https://github.com/alelom/OntoCanvas/compare/v1.43.0...v2.0.0) (2026-10-30)


### Bug Fixes

* no Edit button for a selection of individuals, panel buttons after Edit, clearer and centred panel buttons ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([5d0fb5b](https://github.com/alelom/OntoCanvas/commit/5d0fb5bdf8b610a285266cc62b10a8738a540814))
* review of [#213](https://github.com/alelom/OntoCanvas/issues/213): at the total cap, the buttons stop offering more and nothing is added past it ([b52884a](https://github.com/alelom/OntoCanvas/commit/b52884af2d5930e2ee5482827f34e2fdfea34cae))
* the row buttons count the individual itself, so they follow a type header's press ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([f0130bc](https://github.com/alelom/OntoCanvas/commit/f0130bcb60b7aaa3ce38753003efae0e9c4368e9))


### Features

* a search hides the individuals it does not concern ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([fdd48da](https://github.com/alelom/OntoCanvas/commit/fdd48daf8bc1957864595372de8bc152c232d356))
* draw an individual and its neighbours in the graph, on demand ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([b9c04ac](https://github.com/alelom/OntoCanvas/commit/b9c04ac09b20a83616ea6c87aebdacb6d4f514a2))
* draw every individual by itself when there are 30 or fewer; examples for individuals ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([644f1e8](https://github.com/alelom/OntoCanvas/commit/644f1e8a12f72b4dde300a5d2203bb824c5bde3a))
* individuals listed per type with a header button; rows show what is drawn however it came to be ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([296e40f](https://github.com/alelom/OntoCanvas/commit/296e40f04ca01a069ff29852d3b572ab84273445))
* lay individuals out by force relaxation anchored to the classes, with a toggle shown when individuals are loaded ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([fceeaf6](https://github.com/alelom/OntoCanvas/commit/fceeaf61a83a4c6a46e8f0562fcc3c0ce173b44b))
* release the individuals in the graph as version 2.0.0 ([b223a0f](https://github.com/alelom/OntoCanvas/commit/b223a0fb896b11f8197aeaebd558fc080f00e3f0))
* remove the bottom-bar warning that individuals are not drawn ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([ce2b5e7](https://github.com/alelom/OntoCanvas/commit/ce2b5e70dba2a75cf5ddbf9eb7c125bee43e9730))
* Reset view clears the individuals; a button on each individual's row says how many it draws and how many are displayed of the total ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([9056ca3](https://github.com/alelom/OntoCanvas/commit/9056ca35da951e77e7a302afd8a8449db2a51ffa))
* the Individuals tab lists individuals in closed groups by type, without a class dropdown; the row button draws one individual, its neighbours go in the detail ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([0c2c067](https://github.com/alelom/OntoCanvas/commit/0c2c06778d43f96905d98c0b97289124d853b5fd))
* the Individuals tab says how many individuals the ontology file holds itself ([#209](https://github.com/alelom/OntoCanvas/issues/209)) ([ff5c2f7](https://github.com/alelom/OntoCanvas/commit/ff5c2f73dced2538179d510ea2e904a1f60de3a9))


### BREAKING CHANGES

* none for users. Version 2.0.0 marks the A-box (individuals) feature as a major release.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>

# [1.43.0](https://github.com/alelom/OntoCanvas/compare/v1.42.0...v1.43.0) (2026-10-30)


### Bug Fixes

* review of [#210](https://github.com/alelom/OntoCanvas/issues/210): opening another ontology resets the data loader, so no stale status is left in the Query tab ([5332c2a](https://github.com/alelom/OntoCanvas/commit/5332c2aa0dd1f72ab2dcfd177f4dae2da5863f24))


### Features

* a toolbar button for the Individuals tab, and the controls to add individuals in the tab ([#211](https://github.com/alelom/OntoCanvas/issues/211)) ([30ffb10](https://github.com/alelom/OntoCanvas/commit/30ffb10a165db7b688f9d41a6ca3c45507e45a93))
* an Instances tab to browse the individuals of the ontology and of the data added to it ([#208](https://github.com/alelom/OntoCanvas/issues/208)) ([da480c1](https://github.com/alelom/OntoCanvas/commit/da480c157d35847fffb41f3333ed5341d443df7a))

# [1.42.0](https://github.com/alelom/OntoCanvas/compare/v1.41.0...v1.42.0) (2026-10-29)


### Bug Fixes

* a data URL served as text/plain (raw.githubusercontent.com) is read by the end of its address; say what to do when the format cannot be told ([#205](https://github.com/alelom/OntoCanvas/issues/205)) ([89d5f88](https://github.com/alelom/OntoCanvas/commit/89d5f8891d597c451aed323ae0b3a0898d59f255))
* review of [#206](https://github.com/alelom/OntoCanvas/issues/206): the size tier of a download is judged by the larger of Content-Length and the decoded text ([a8b528d](https://github.com/alelom/OntoCanvas/commit/a8b528ddfd90a55c3b1253916ac306a79ad36f5f))


### Features

* ?data=<url> adds a data file to the ontology at start-up, next to ?onto= ([#205](https://github.com/alelom/OntoCanvas/issues/205)) ([336ebb8](https://github.com/alelom/OntoCanvas/commit/336ebb8c3a3e90fd6bb99fe45912cddc3f97250e))
* add a data file or URL to the open ontology and query it together ([#205](https://github.com/alelom/OntoCanvas/issues/205)) ([ca546c5](https://github.com/alelom/OntoCanvas/commit/ca546c578d7ed8e7981ffe31d50ae6ddf7c4b965))

# [1.41.0](https://github.com/alelom/OntoCanvas/compare/v1.40.2...v1.41.0) (2026-10-29)


### Bug Fixes

* review of [#204](https://github.com/alelom/OntoCanvas/issues/204): a row naming the two ends of an edge selects that edge alone; a property alone says it selects all its edges ([1c4339e](https://github.com/alelom/OntoCanvas/commit/1c4339e0af9bb5882e050b6b12bbb5e3e1fcd72e))


### Features

* show the classes and relationships a SPARQL result names in the graph ([#203](https://github.com/alelom/OntoCanvas/issues/203)) ([7e2a8e1](https://github.com/alelom/OntoCanvas/commit/7e2a8e1a00406544a128b8679e9edad77621789f))

## [1.40.2](https://github.com/alelom/OntoCanvas/compare/v1.40.1...v1.40.2) (2026-10-29)


### Bug Fixes

* edit dialogs show the real IRI of a term, new classes are UpperCamelCase ([#146](https://github.com/alelom/OntoCanvas/issues/146)); edges carry their type, so a relationship drawn twice is found between IRI nodes ([#200](https://github.com/alelom/OntoCanvas/issues/200)); review of [#199](https://github.com/alelom/OntoCanvas/issues/199): the edge and data property stages are hubs ([f2d7d1a](https://github.com/alelom/OntoCanvas/commit/f2d7d1a0a8ded0e841c3569df5e89a6019ee872d))
* review of [#202](https://github.com/alelom/OntoCanvas/issues/202): renaming an object property keeps its own namespace, as the Edit dialog shows ([9081549](https://github.com/alelom/OntoCanvas/commit/9081549d4b3dd5924320a43b1aa9e6725f1b6ccc))

## [1.40.1](https://github.com/alelom/OntoCanvas/compare/v1.40.0...v1.40.1) (2026-10-29)


### Bug Fixes

* review of [#197](https://github.com/alelom/OntoCanvas/issues/197): an edit to the engine setup file selects the unit tests, as no test imports it ([e438e0a](https://github.com/alelom/OntoCanvas/commit/e438e0a3d192f260a075d0839b8eb76e4173cca3))

# [1.40.0](https://github.com/alelom/OntoCanvas/compare/v1.39.0...v1.40.0) (2026-10-29)


### Bug Fixes

* review of [#196](https://github.com/alelom/OntoCanvas/issues/196): refresh the query panel once the new ontology is set, keep the history for the session when storage fails, cap what is stored ([ef5ce45](https://github.com/alelom/OntoCanvas/commit/ef5ce4548d1ef7b8a48bab43495079eed842b145)), closes [#182](https://github.com/alelom/OntoCanvas/issues/182)


### Features

* keep a history of the queries run on a file, with a selector to bring one back ([#182](https://github.com/alelom/OntoCanvas/issues/182)) ([260303b](https://github.com/alelom/OntoCanvas/commit/260303bc21090ffb2024233b1536bfb5408449e4))

# [1.39.0](https://github.com/alelom/OntoCanvas/compare/v1.38.0...v1.39.0) (2026-10-28)


### Bug Fixes

* review of [#195](https://github.com/alelom/OntoCanvas/issues/195): the formats the loader accepts, entities that cannot be expanded, DOCTYPE comments, no extra pass in parseRdfToQuads ([c4af973](https://github.com/alelom/OntoCanvas/commit/c4af973d9d69c38b666f968d57f781a4388a43df)), closes [#187](https://github.com/alelom/OntoCanvas/issues/187)


### Features

* start the query panel with the prefixes of an RDF/XML or JSON-LD file ([#187](https://github.com/alelom/OntoCanvas/issues/187)) ([7c534ae](https://github.com/alelom/OntoCanvas/commit/7c534ae8a8c0fb78c3a9ff110e97497ff5daebdb))

# [1.38.0](https://github.com/alelom/OntoCanvas/compare/v1.37.0...v1.38.0) (2026-10-28)


### Bug Fixes

* Ctrl+Z and Ctrl+Y in a text field belong to the field, not to the ontology's undo ([#180](https://github.com/alelom/OntoCanvas/issues/180)) ([065fd05](https://github.com/alelom/OntoCanvas/commit/065fd05baccf8833a5c6dc6beaa59ff287f19bd9))
* read only the rows shown from a query, add Stop, drop a stale result, note changed prefixes ([#180](https://github.com/alelom/OntoCanvas/issues/180)) ([f739eb8](https://github.com/alelom/OntoCanvas/commit/f739eb88600529038ed22295b3030739b3f8ce47))
* review of [#179](https://github.com/alelom/OntoCanvas/issues/179): cap an ORDER BY query, narrower Ctrl+Z guard, keep cursor and undo history in the editor ([510bb68](https://github.com/alelom/OntoCanvas/commit/510bb68f1782dbc634b24c91e87628ff88e80e9a)), closes [#180](https://github.com/alelom/OntoCanvas/issues/180)
* test what the engine is given for an ORDER BY query instead of measuring the heap ([#184](https://github.com/alelom/OntoCanvas/issues/184)) ([e822ade](https://github.com/alelom/OntoCanvas/commit/e822ade35a86441b3539035e6929e0c2faad3e83)), closes [#179](https://github.com/alelom/OntoCanvas/issues/179)


### Features

* a CodeMirror 6 editor with SPARQL highlighting in the query panel ([#178](https://github.com/alelom/OntoCanvas/issues/178)) ([e8c05a9](https://github.com/alelom/OntoCanvas/commit/e8c05a91efa1241cf4b645efa9dd2a548096dcc5))
* say in the bottom bar that individuals are not drawn, and start the query panel with a query for them ([#181](https://github.com/alelom/OntoCanvas/issues/181)) ([91d110a](https://github.com/alelom/OntoCanvas/commit/91d110a1468d9b134c4907003fdc97314569c50a)), closes [#168](https://github.com/alelom/OntoCanvas/issues/168)

# [1.37.0](https://github.com/alelom/OntoCanvas/compare/v1.36.1...v1.37.0) (2026-10-27)


### Features

* a read-only SPARQL query panel in a side panel ([#171](https://github.com/alelom/OntoCanvas/issues/171)) ([674d6ee](https://github.com/alelom/OntoCanvas/commit/674d6ee767b60ba003b8e73c8d9707109db1fe30))
* the SPARQL button joins the graph toolbar, right after Add Edge ([#171](https://github.com/alelom/OntoCanvas/issues/171)) ([9928771](https://github.com/alelom/OntoCanvas/commit/99287710736e3cb8dd3242de2c87c378620c75a0))

## [1.36.1](https://github.com/alelom/OntoCanvas/compare/v1.36.0...v1.36.1) (2026-10-27)


### Bug Fixes

* the badge commit has an author, so the badges branch can be written ([#174](https://github.com/alelom/OntoCanvas/issues/174)) ([bde4706](https://github.com/alelom/OntoCanvas/commit/bde470681c5e8363ea8976ef92a6189ad4958a2a))
* the badge commit has an author, so the badges branch can be written ([#174](https://github.com/alelom/OntoCanvas/issues/174)) ([#177](https://github.com/alelom/OntoCanvas/issues/177)) ([5cef84c](https://github.com/alelom/OntoCanvas/commit/5cef84c24e784c7840244461f6c0f57eb8158ffa))

# [1.36.0](https://github.com/alelom/OntoCanvas/compare/v1.35.1...v1.36.0) (2026-10-26)


### Bug Fixes

* SPARQL results keep their RDF kind and the store's blank nodes ([#169](https://github.com/alelom/OntoCanvas/issues/169)) ([a52eb87](https://github.com/alelom/OntoCanvas/commit/a52eb877770fbe02c698c3576251827fb11103f7))


### Features

* run read-only SPARQL over the store with a lazily loaded Comunica ([#169](https://github.com/alelom/OntoCanvas/issues/169)) ([26cf83f](https://github.com/alelom/OntoCanvas/commit/26cf83f38d7dde966bcd441c636b7708d8302e5b))

## [1.35.1](https://github.com/alelom/OntoCanvas/compare/v1.35.0...v1.35.1) (2026-10-21)


### Bug Fixes

* a class with the same local name as an external stub no longer blocks opening the ontology ([#164](https://github.com/alelom/OntoCanvas/issues/164)) ([6bb1c8d](https://github.com/alelom/OntoCanvas/commit/6bb1c8db6345279f6f9f8738288d720ae83434ff))
* every class lookup by name follows the same ranking as the graph ([#164](https://github.com/alelom/OntoCanvas/issues/164)) ([b40bfba](https://github.com/alelom/OntoCanvas/commit/b40bfba12ef29095438544afef31f56d68502227))


### Performance Improvements

* a class lookup by name ranks only the classes with that name ([#164](https://github.com/alelom/OntoCanvas/issues/164)) ([1849f34](https://github.com/alelom/OntoCanvas/commit/1849f3437886de8bb652ca5b37181396f65a80e9))

# [1.35.0](https://github.com/alelom/OntoCanvas/compare/v1.34.0...v1.35.0) (2026-10-16)


### Bug Fixes

* **#159:** the browser's copy of the display config keeps positions only once the user arranged them ([045930a](https://github.com/alelom/OntoCanvas/commit/045930aefd2808c1cfb0442f1ca718efc2bb4a7b)), closes [#159](https://github.com/alelom/OntoCanvas/issues/159) [#152](https://github.com/alelom/OntoCanvas/issues/152)


### Features

* **#159:** stack many leaf children in a block under their parent, in every tiered layout ([599ea2f](https://github.com/alelom/OntoCanvas/commit/599ea2f8007fd454a8761efb025ef53495a21d29)), closes [#159](https://github.com/alelom/OntoCanvas/issues/159)
* **#160:** rank a class defined by owl:equivalentClass below the named classes of its definition ([b426d31](https://github.com/alelom/OntoCanvas/commit/b426d311d3626e092fd9b05bcdb2e07b7eda204d)), closes [#160](https://github.com/alelom/OntoCanvas/issues/160)

# [1.34.0](https://github.com/alelom/OntoCanvas/compare/v1.33.3...v1.34.0) (2026-10-16)


### Bug Fixes

* **#152:** Restore positions sits under the layout drop-down, above Text display options ([d9164cd](https://github.com/alelom/OntoCanvas/commit/d9164cd3af4e6bb712508ff084dc1c78baf95ea3)), closes [#152](https://github.com/alelom/OntoCanvas/issues/152)


### Features

* **#151:** choose the relationships that make the tiers, with superclass and fallback placement rules ([144636e](https://github.com/alelom/OntoCanvas/commit/144636e0275abae16cd8a01034c31bec0e52d6b7)), closes [#151](https://github.com/alelom/OntoCanvas/issues/151)
* **#152:** layouts respect saved positions: unsaved nodes go near their neighbours, and trying a layout can be undone ([4cda94c](https://github.com/alelom/OntoCanvas/commit/4cda94ce517aa49cd8db5621ce2ac9fec101eab4)), closes [#152](https://github.com/alelom/OntoCanvas/issues/152)
* **#153:** Layered (ELK) layout option, with the same tiers as the other hierarchical layouts ([e849feb](https://github.com/alelom/OntoCanvas/commit/e849febc2ecfee37b506630ede3b4e65850e9105)), closes [#153](https://github.com/alelom/OntoCanvas/issues/153) [#151](https://github.com/alelom/OntoCanvas/issues/151) [#152](https://github.com/alelom/OntoCanvas/issues/152)

## [1.33.3](https://github.com/alelom/OntoCanvas/compare/v1.33.2...v1.33.3) (2026-10-16)


### Bug Fixes

* **#150:** Hierarchical DAG places each tier at the closest positions, not pushed right and shifted ([0b2f209](https://github.com/alelom/OntoCanvas/commit/0b2f20953b65d6b826444725a62b5f75f0e736c5)), closes [#150](https://github.com/alelom/OntoCanvas/issues/150)

## [1.33.2](https://github.com/alelom/OntoCanvas/compare/v1.33.1...v1.33.2) (2026-10-16)


### Bug Fixes

* **#156:** Reset display config and a layout change also forget imported nodes' saved positions ([11641b7](https://github.com/alelom/OntoCanvas/commit/11641b78a32422dfc38fcad49071331c8d8f6b48)), closes [#156](https://github.com/alelom/OntoCanvas/issues/156)

## [1.33.1](https://github.com/alelom/OntoCanvas/compare/v1.33.0...v1.33.1) (2026-10-15)


### Bug Fixes

* **#147:** a local class no longer gets the prefix of a folder under its ontology (img:) ([33638d5](https://github.com/alelom/OntoCanvas/commit/33638d5e80169264caa7ca6c1094f3ad972e7901))

# [1.33.0](https://github.com/alelom/OntoCanvas/compare/v1.32.0...v1.33.0) (2026-10-15)


### Features

* **#143:** images in the hover tooltip from foaf:depiction, schema:image and their subproperties ([22abfdf](https://github.com/alelom/OntoCanvas/commit/22abfdfb9fdf2cf21ac525ab0958d769120a3c37)), closes [#143](https://github.com/alelom/OntoCanvas/issues/143)

# [1.32.0](https://github.com/alelom/OntoCanvas/compare/v1.31.0...v1.32.0) (2026-10-15)


### Bug Fixes

* **#142:** the cursor over the image no longer pauses the rotation; only ‹ › stop it ([fd281bb](https://github.com/alelom/OntoCanvas/commit/fd281bbf8844970b9345285dcbb2feccfbff41a5)), closes [#142](https://github.com/alelom/OntoCanvas/issues/142)


### Features

* **#142:** show a term's ADIRO example images in its hover tooltip, rotating ([d57d26b](https://github.com/alelom/OntoCanvas/commit/d57d26b311f3c605295be054df08209a5656cd80)), closes [#142](https://github.com/alelom/OntoCanvas/issues/142)

# [1.31.0](https://github.com/alelom/OntoCanvas/compare/v1.30.0...v1.31.0) (2026-10-15)


### Bug Fixes

* **#136:** a version opened by its version IRI loads its display config, or the latest version's ([cca5fb4](https://github.com/alelom/OntoCanvas/commit/cca5fb4e30c1ebef6703de6e599b22935071c0a7)), closes [#136](https://github.com/alelom/OntoCanvas/issues/136)
* **#137, #141:** "Not used" means used nowhere; menu and class dialog group alike; names bold and prefixed ([161f5e5](https://github.com/alelom/OntoCanvas/commit/161f5e53ecbe5ab936d201fcf6a4327b9645cc2a)), closes [#137](https://github.com/alelom/OntoCanvas/issues/137) [#141](https://github.com/alelom/OntoCanvas/issues/141)
* **#137, #141:** property groups always start collapsed ([60cbf54](https://github.com/alelom/OntoCanvas/commit/60cbf54225f1385707ed23a2e3ad8f558243cb41)), closes [#137](https://github.com/alelom/OntoCanvas/issues/137) [#141](https://github.com/alelom/OntoCanvas/issues/141)


### Features

* **#137, #141:** deprecated properties grouped under "Deprecated", and never style classes ([d78fc87](https://github.com/alelom/OntoCanvas/commit/d78fc87a0ee1312ecb996de44b9cec78876b0037)), closes [#137](https://github.com/alelom/OntoCanvas/issues/137) [#141](https://github.com/alelom/OntoCanvas/issues/141)
* **#137:** property menus list the ontology's own properties first, the others in collapsed groups ([c9940f9](https://github.com/alelom/OntoCanvas/commit/c9940f90d2747d80b59fc09b2f95bbed849516c4)), closes [#137](https://github.com/alelom/OntoCanvas/issues/137)
* **#139, #140, #141:** annotation usages; text values settable; grouped annotation list in the class dialogs ([0467718](https://github.com/alelom/OntoCanvas/commit/04677186dc4e572c4d037b570b905c1d0297bf11)), closes [#139](https://github.com/alelom/OntoCanvas/issues/139) [#140](https://github.com/alelom/OntoCanvas/issues/140) [#141](https://github.com/alelom/OntoCanvas/issues/141) [#140](https://github.com/alelom/OntoCanvas/issues/140) [#137](https://github.com/alelom/OntoCanvas/issues/137)

# [1.30.0](https://github.com/alelom/OntoCanvas/compare/v1.29.2...v1.30.0) (2026-10-13)


### Bug Fixes

* **#132, #133:** review of [#134](https://github.com/alelom/OntoCanvas/issues/134); later versions stay selectable; "(latest)" and "(x available)" ([6abdb54](https://github.com/alelom/OntoCanvas/commit/6abdb54d9defd1e83d5ed908548f853ee1b1cdd9)), closes [#132](https://github.com/alelom/OntoCanvas/issues/132) [#133](https://github.com/alelom/OntoCanvas/issues/133)
* **#135:** imports dialog no longer lists annotation values or ontology IRIs' folders as ontologies ([81b9b83](https://github.com/alelom/OntoCanvas/commit/81b9b838b61685fe6b2f283a017f4f31c1e0dfb4)), closes [#135](https://github.com/alelom/OntoCanvas/issues/135) [#135](https://github.com/alelom/OntoCanvas/issues/135)


### Features

* **#128:** "Copy version-pinned URI (<version>)" in the context menu ([60acf0b](https://github.com/alelom/OntoCanvas/commit/60acf0bc1cfd52feae7b21a1fcb73b84eeac64b1)), closes [#128](https://github.com/alelom/OntoCanvas/issues/128)
* **#130:** show the open ontology's version in the bottom bar ([f5527d1](https://github.com/alelom/OntoCanvas/commit/f5527d18d2482edf8ae7e4e5d2f169f238dced47)), closes [#130](https://github.com/alelom/OntoCanvas/issues/130) [#128](https://github.com/alelom/OntoCanvas/issues/128) [131-#133](https://github.com/131-/issues/133)
* **#131:** imports dialog names each import's version, and whether it is pinned ([d876445](https://github.com/alelom/OntoCanvas/commit/d876445bf17cac0b1eb76434afd6cd9ef946d08d)), closes [#131](https://github.com/alelom/OntoCanvas/issues/131)
* **#132, #133:** find an ontology's other versions; list and open them from the bottom bar ([cef5bd9](https://github.com/alelom/OntoCanvas/commit/cef5bd9617a9c30c5557463239cc9d8919f33030)), closes [#132](https://github.com/alelom/OntoCanvas/issues/132) [#133](https://github.com/alelom/OntoCanvas/issues/133)

## [1.29.2](https://github.com/alelom/OntoCanvas/compare/v1.29.1...v1.29.2) (2026-10-12)


### Bug Fixes

* **#126:** type-check src/ in CI, and fix the two errors it reports ([1406dcb](https://github.com/alelom/OntoCanvas/commit/1406dcba871fae0453124d430a685db47594e780))
* **#65:** address review of [#127](https://github.com/alelom/OntoCanvas/issues/127) ([95518b7](https://github.com/alelom/OntoCanvas/commit/95518b7a6f58119f4c9f20e93be0a9a3b829d94f)), closes [#65](https://github.com/alelom/OntoCanvas/issues/65)
* **#65:** keep class expressions and unusual Turtle layouts minimal-diff on save ([ede3781](https://github.com/alelom/OntoCanvas/commit/ede37815e2f499e6ba9ccd8e3daf87a1889cb1c2)), closes [#65](https://github.com/alelom/OntoCanvas/issues/65) [#64](https://github.com/alelom/OntoCanvas/issues/64) [#65](https://github.com/alelom/OntoCanvas/issues/65) [#118](https://github.com/alelom/OntoCanvas/issues/118) [#119](https://github.com/alelom/OntoCanvas/issues/119) [#120](https://github.com/alelom/OntoCanvas/issues/120) [#121](https://github.com/alelom/OntoCanvas/issues/121) [#122](https://github.com/alelom/OntoCanvas/issues/122) [#123](https://github.com/alelom/OntoCanvas/issues/123) [#124](https://github.com/alelom/OntoCanvas/issues/124)

## [1.29.1](https://github.com/alelom/OntoCanvas/compare/v1.29.0...v1.29.1) (2026-10-09)


### Bug Fixes

* **#116:** review of [#117](https://github.com/alelom/OntoCanvas/issues/117); isolation compares the whole origin, flake report counts failed files ([5dcbd70](https://github.com/alelom/OntoCanvas/commit/5dcbd70e0c28502ee7c12bed903177f56f5cc49b)), closes [#116](https://github.com/alelom/OntoCanvas/issues/116)

# [1.29.0](https://github.com/alelom/OntoCanvas/compare/v1.28.0...v1.29.0) (2026-10-09)


### Bug Fixes

* **#104, #111:** review of [#112](https://github.com/alelom/OntoCanvas/issues/112); stream imports with a byte budget, bound the traversal, keep same-named properties, wrap long names ([8d0c190](https://github.com/alelom/OntoCanvas/commit/8d0c1902956685f9d38e8b28b044ab94324b8cd9)), closes [#104](https://github.com/alelom/OntoCanvas/issues/104) [#111](https://github.com/alelom/OntoCanvas/issues/111)
* **#104:** review of [#112](https://github.com/alelom/OntoCanvas/issues/112); load slow ontologies reliably; no redraw that clears the selection ([0748b25](https://github.com/alelom/OntoCanvas/commit/0748b2541920d25fe6ec9d0da060166cdfb562d6)), closes [#104](https://github.com/alelom/OntoCanvas/issues/104)
* **#104:** review of [#112](https://github.com/alelom/OntoCanvas/issues/112); the follow-up requests keep their timer through the body ([bd93713](https://github.com/alelom/OntoCanvas/commit/bd93713b5b5d16eedcc94a68733e1c1be46af903)), closes [#104](https://github.com/alelom/OntoCanvas/issues/104)
* **#114, #111:** own terms of a slash ontology (FOAF) are not "imported"; align the italic part of the note ([ce26797](https://github.com/alelom/OntoCanvas/commit/ce26797e0097249e4a0656daefeaa890e6aebf03)), closes [#114](https://github.com/alelom/OntoCanvas/issues/114) [#111](https://github.com/alelom/OntoCanvas/issues/111)
* **#115, #113:** an IRI ending in a slash is a namespace itself; the bar says "Ontology:" before the name ([b516f95](https://github.com/alelom/OntoCanvas/commit/b516f9501a183d12535f27758c4b4a06f6249bcb)), closes [#115](https://github.com/alelom/OntoCanvas/issues/115) [#113](https://github.com/alelom/OntoCanvas/issues/113)


### Features

* **#104, #111:** read the declarations of fetchable imports; drop the prefix from the label of imported terms ([ca7f6a5](https://github.com/alelom/OntoCanvas/commit/ca7f6a58130694e6c365e6305a60c3ba5bc6df67))
* **#104:** read the declarations of fetchable imports (module and tests, not wired in yet) ([aa27b45](https://github.com/alelom/OntoCanvas/commit/aa27b4527ea11c9ccbd9299fe9c054422926e90e)), closes [#104](https://github.com/alelom/OntoCanvas/issues/104)
* **#104:** the xml namespace is reserved too: never fetched as an import ([7f07e1c](https://github.com/alelom/OntoCanvas/commit/7f07e1c1844beac68be83c29f214733a35c0890e)), closes [#104](https://github.com/alelom/OntoCanvas/issues/104)
* **#111:** Consolas note, every externally defined term, the prefix or ontology name in italics ([ab8398c](https://github.com/alelom/OntoCanvas/commit/ab8398c86c3ca2f733747116ef5eea49580c8a8f))
* **#111:** small "(defined by: …)" / "(imported)" line above the label of imported classes and relationships ([4cb4a6f](https://github.com/alelom/OntoCanvas/commit/4cb4a6f8fc0b82364d1e648b4b4eedfdeedebf40)), closes [#111](https://github.com/alelom/OntoCanvas/issues/111)
* **#111:** the note wraps like the label; built-in terms (owl, rdf, rdfs, xsd) get no note and no prefix ([746c198](https://github.com/alelom/OntoCanvas/commit/746c1984bc216da44309ced5816de042a65135e8)), closes [#111](https://github.com/alelom/OntoCanvas/issues/111)
* **#113:** name and prefix of the open ontology in the bottom bar, count after the file ([ab5220a](https://github.com/alelom/OntoCanvas/commit/ab5220a0049b6b60df8f4350d6d7e0edcaaa5528))
* **#113:** the ontology name links to the file or URL, prefix shown as (prefix: foaf); no count when embedded ([ad1426a](https://github.com/alelom/OntoCanvas/commit/ad1426a667b2728aa905a77a91474b71578235c9))
* 15 s for the ontology the user opens, and say so when the server is too slow ([af2824c](https://github.com/alelom/OntoCanvas/commit/af2824cd4b426e38bdb15bc2dc6646cdc8fb6fd6))

# [1.28.0](https://github.com/alelom/OntoCanvas/compare/v1.27.4...v1.28.0) (2026-10-09)


### Bug Fixes

* **#103:** Open external ontology finds the imported file in the open ontology's folder ([3dc3755](https://github.com/alelom/OntoCanvas/commit/3dc3755e8305b9a64f5be27c8857c454a5481e74)), closes [#103](https://github.com/alelom/OntoCanvas/issues/103)
* **#109:** one tooltip, in one style, for nodes, edges and labels ([889df29](https://github.com/alelom/OntoCanvas/commit/889df290665b34cc390e23a27103f1790d9713d9)), closes [#109](https://github.com/alelom/OntoCanvas/issues/109)
* **#80, #103:** address review of [#110](https://github.com/alelom/OntoCanvas/issues/110) ([971bb12](https://github.com/alelom/OntoCanvas/commit/971bb12ec2cbf3a21cd31c6e27ca780a7494cec4)), closes [#80](https://github.com/alelom/OntoCanvas/issues/80) [#103](https://github.com/alelom/OntoCanvas/issues/103)


### Features

* **#80:** draw owl:Thing-domain data properties once, under owl:Thing ([30ef7a9](https://github.com/alelom/OntoCanvas/commit/30ef7a95c8cbcd488fdfe3811a71298515250746)), closes [#80](https://github.com/alelom/OntoCanvas/issues/80) [#80](https://github.com/alelom/OntoCanvas/issues/80)

## [1.27.4](https://github.com/alelom/OntoCanvas/compare/v1.27.3...v1.27.4) (2026-10-09)


### Bug Fixes

* **#107 review:** deleting an isolated user-added external node is recorded ([d5ad48a](https://github.com/alelom/OntoCanvas/commit/d5ad48a38e2e3e8887905880402b20f74c5622e1)), closes [#107](https://github.com/alelom/OntoCanvas/issues/107)
* **#107 review:** don't copy another ontology's import onto the first one ([15f5062](https://github.com/alelom/OntoCanvas/commit/15f5062ba60110d2a06d4897b7ab2b0de047b208)), closes [#107](https://github.com/alelom/OntoCanvas/issues/107)
* **#108:** editing one subClassOf item keeps the rest of the list as written ([63f53e3](https://github.com/alelom/OntoCanvas/commit/63f53e3dfc0fa5f0a652b18d7b0a71c6926ba898)), closes [#108](https://github.com/alelom/OntoCanvas/issues/108)
* **#75:** write data-property restrictions in the qualified form ([2d3324a](https://github.com/alelom/OntoCanvas/commit/2d3324a83b1df59a72978b683ba27200aa26bf15)), closes [#75](https://github.com/alelom/OntoCanvas/issues/75)
* **#77:** undo after deleting a class restores exactly what the delete removed ([2b56d68](https://github.com/alelom/OntoCanvas/commit/2b56d68ba90d853ee99d7c4bc01bd91605455309)), closes [#77](https://github.com/alelom/OntoCanvas/issues/77)
* **#90:** valid Turtle when saving without a source cache ([59d5172](https://github.com/alelom/OntoCanvas/commit/59d5172896da798c4b406aa8091a509dc37c6a4d)), closes [#90](https://github.com/alelom/OntoCanvas/issues/90)

## [1.27.3](https://github.com/alelom/OntoCanvas/compare/v1.27.2...v1.27.3) (2026-10-08)


### Bug Fixes

* **#106 review:** external restriction edges keep metadata, lock and identity; deletable ([0be579b](https://github.com/alelom/OntoCanvas/commit/0be579baecf9aeff8b60f98e97bf7290e5217c3f)), closes [#106](https://github.com/alelom/OntoCanvas/issues/106) [#102](https://github.com/alelom/OntoCanvas/issues/102)
* **#99, #100, #101:** imported terms: restriction edges, property kind, prefixed identifier ([b2011bb](https://github.com/alelom/OntoCanvas/commit/b2011bb65d2f08902774ddaa531670f01725ffd3)), closes [#99](https://github.com/alelom/OntoCanvas/issues/99) [#101](https://github.com/alelom/OntoCanvas/issues/101) [#102](https://github.com/alelom/OntoCanvas/issues/102)

## [1.27.2](https://github.com/alelom/OntoCanvas/compare/v1.27.1...v1.27.2) (2026-10-08)


### Bug Fixes

* **#93:** tell tests when the app is ready; Escape cancels pending search suggestions ([8102179](https://github.com/alelom/OntoCanvas/commit/8102179f54d53b8d7a5ef2d26a177cbe20ee8236)), closes [#93](https://github.com/alelom/OntoCanvas/issues/93)
* **#94 review:** pin corrupt-ontology outcomes, add [#98](https://github.com/alelom/OntoCanvas/issues/98) example, drop duplicate update ([4d2f058](https://github.com/alelom/OntoCanvas/commit/4d2f05851ca18a26e0f5aed3eda1f09e8830ba84)), closes [#94](https://github.com/alelom/OntoCanvas/issues/94)
* **#98:** clicking OK right after typing a relationship adds the edge ([05f3872](https://github.com/alelom/OntoCanvas/commit/05f387259050f09779f1ee1a6e77076ad5c8898f)), closes [#98](https://github.com/alelom/OntoCanvas/issues/98)

## [1.27.1](https://github.com/alelom/OntoCanvas/compare/v1.27.0...v1.27.1) (2026-10-08)


### Bug Fixes

* **#58:** edges drawn from a class expression are read-only ([b9284d5](https://github.com/alelom/OntoCanvas/commit/b9284d5a21714354de4180cb14f9c68318b66052)), closes [#58](https://github.com/alelom/OntoCanvas/issues/58)
* **#58:** lock class-expression edges from where the parser drew them ([5b4cbdf](https://github.com/alelom/OntoCanvas/commit/5b4cbdfcbbefe7c51ae8d7724e2f81cb5cf4af04)), closes [#58](https://github.com/alelom/OntoCanvas/issues/58)
* **#58:** start-up never opens the "Open ontology" dialog over a loaded ontology ([a3b0eb0](https://github.com/alelom/OntoCanvas/commit/a3b0eb01d9aaa13de4bd2ece93e76982a810bd07)), closes [#58](https://github.com/alelom/OntoCanvas/issues/58)
* **#87:** one key rule for property names and edge types; validator prefers the main ontology ([e1a4ccb](https://github.com/alelom/OntoCanvas/commit/e1a4ccb84758d41447deaa70cddd2ea1f592e22e)), closes [#87](https://github.com/alelom/OntoCanvas/issues/87)
* **#87:** one property, one edge type ([4b1e771](https://github.com/alelom/OntoCanvas/commit/4b1e771c849dfa5f4350b2638f555d92b69b5e6f)), closes [#87](https://github.com/alelom/OntoCanvas/issues/87) [#knows](https://github.com/alelom/OntoCanvas/issues/knows)
* **#87:** resolve local property names from the store when deleting and validating ([d349fe7](https://github.com/alelom/OntoCanvas/commit/d349fe7f67f155a9e9d5768233774142abacb115))

# [1.27.0](https://github.com/alelom/OntoCanvas/compare/v1.26.0...v1.27.0) (2026-10-07)


### Bug Fixes

* **#63:** OWL edge cases from the PR review ([3e02878](https://github.com/alelom/OntoCanvas/commit/3e028789f3c6570c51da9eca9848ad1f34a20655)), closes [#63](https://github.com/alelom/OntoCanvas/issues/63)
* **#63:** read OWL 2 qualified cardinalities on data-property restrictions ([cd6cde8](https://github.com/alelom/OntoCanvas/commit/cd6cde8826a19d8d6df2a1d23de0a63138ff727a)), closes [#63](https://github.com/alelom/OntoCanvas/issues/63) [#63](https://github.com/alelom/OntoCanvas/issues/63)
* **#86:** class-expression marks on a self-loop become corner badges ([e49d6e1](https://github.com/alelom/OntoCanvas/commit/e49d6e10b2257bdbe1b8d10e6d75682546f8e0e9)), closes [#86](https://github.com/alelom/OntoCanvas/issues/86)


### Features

* **#63:** draw ∀, hasValue, hasSelf and unqualified-cardinality restrictions ([62ad979](https://github.com/alelom/OntoCanvas/commit/62ad9797583ab7d498a0f0111cbdec835c6e3cc3)), closes [#63](https://github.com/alelom/OntoCanvas/issues/63) [#63](https://github.com/alelom/OntoCanvas/issues/63)
* **#63:** read nested class expressions and show their full formula ([bb3e5ce](https://github.com/alelom/OntoCanvas/commit/bb3e5ce25e0fb112428601283d9c2b4e2e6b2a55)), closes [#63](https://github.com/alelom/OntoCanvas/issues/63) [#63](https://github.com/alelom/OntoCanvas/issues/63)
* **#63:** read-only safety and full detail for restriction edges ([ec05112](https://github.com/alelom/OntoCanvas/commit/ec051124039f9794d40a9ac9af91a6cbd570336b)), closes [#63](https://github.com/alelom/OntoCanvas/issues/63) [#63](https://github.com/alelom/OntoCanvas/issues/63)
* **#63:** show anonymous data ranges (facets, datatype unions) in the modal ([e7e8533](https://github.com/alelom/OntoCanvas/commit/e7e853391cacd106b6f5eaf404e7dff25f77cb08)), closes [#63](https://github.com/alelom/OntoCanvas/issues/63) [#63](https://github.com/alelom/OntoCanvas/issues/63)

# [1.26.0](https://github.com/alelom/OntoCanvas/compare/v1.25.1...v1.26.0) (2026-10-07)


### Bug Fixes

* **#81:** classes defined elsewhere are found by the prefixed name shown ([e6a9733](https://github.com/alelom/OntoCanvas/commit/e6a9733a2f1763e8c462b34a78b0b53129c34b03)), closes [#81](https://github.com/alelom/OntoCanvas/issues/81)
* **#81:** search finds data properties; suggestions show prefixed names ([c163165](https://github.com/alelom/OntoCanvas/commit/c163165dc435d98a29941583d5066bb96c4ad0cd)), closes [#81](https://github.com/alelom/OntoCanvas/issues/81)
* **#81:** suggest what the canvas draws, including referenced external classes ([01236b9](https://github.com/alelom/OntoCanvas/commit/01236b9859c33f5daef2d14d157698abd3b78c38)), closes [#81](https://github.com/alelom/OntoCanvas/issues/81) [#81](https://github.com/alelom/OntoCanvas/issues/81)
* **#84:** outline self-loop relationships (e.g. foaf:fundedBy) around their loop ([40d8512](https://github.com/alelom/OntoCanvas/commit/40d8512703a2894d59850c01b51f631264677987)), closes [#84](https://github.com/alelom/OntoCanvas/issues/84)


### Features

* **#84:** pulsing outline around what the search matched ([cc2f132](https://github.com/alelom/OntoCanvas/commit/cc2f13241dcb06d1e8430cd20ebd32c4710ae184)), closes [#84](https://github.com/alelom/OntoCanvas/issues/84) [#84](https://github.com/alelom/OntoCanvas/issues/84)
* **#85:** search options popup with three result scopes ([ebc2422](https://github.com/alelom/OntoCanvas/commit/ebc24226f1c1bcacdf4d0fd60a91e2bebec3f63c)), closes [#85](https://github.com/alelom/OntoCanvas/issues/85)

## [1.25.1](https://github.com/alelom/OntoCanvas/compare/v1.25.0...v1.25.1) (2026-10-06)


### Bug Fixes

* **#78:** FOAF example loads the current spec; URL loads resolve relative IRIs ([a6885e4](https://github.com/alelom/OntoCanvas/commit/a6885e4a066a4ea9595f9b7770bac90c93157b53))

# [1.25.0](https://github.com/alelom/OntoCanvas/compare/v1.24.0...v1.25.0) (2026-10-06)


### Bug Fixes

* **#59,#60,#61,#62:** badge sizing follows each node's font by depth (Max for roots) ([2240111](https://github.com/alelom/OntoCanvas/commit/22401110a2fce09fe8e7ec0e9729835c0b01c888)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#59,#60,#61,#62:** corner badge when a class expression has no edge to mark ([853c86c](https://github.com/alelom/OntoCanvas/commit/853c86c0fc1523016eab8bd46d8f547374968b11)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#60,#61,#62:** address PR review on class-expression parsing and lookup ([14e596e](https://github.com/alelom/OntoCanvas/commit/14e596e224ce3aaac5bedf7ed6b97931fe68a2a6)), closes [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#71:** clip edges at nodes' live positions, not the first layout ([4454482](https://github.com/alelom/OntoCanvas/commit/44544828f33634486426bbebd1665e9ac918b116)), closes [#71](https://github.com/alelom/OntoCanvas/issues/71) [#71](https://github.com/alelom/OntoCanvas/issues/71)
* **#71:** hide edge lines under semi-transparent (imported) nodes ([16042f5](https://github.com/alelom/OntoCanvas/commit/16042f5f2bb2397013d5798ea101e06a0cfe1c6b)), closes [#71](https://github.com/alelom/OntoCanvas/issues/71) [59-#62](https://github.com/59-/issues/62) [#71](https://github.com/alelom/OntoCanvas/issues/71)
* **#72:** keep data-property boxes clear of their class node ([20cd7ef](https://github.com/alelom/OntoCanvas/commit/20cd7eff65d25c355bf2cc6f2d9a36b9e188eedf)), closes [#72](https://github.com/alelom/OntoCanvas/issues/72) [#72](https://github.com/alelom/OntoCanvas/issues/72)
* **#73:** draw arrowheads under edge labels and nodes ([ae8e928](https://github.com/alelom/OntoCanvas/commit/ae8e928e35530b6ee312bca1520e7206eb6e27b0)), closes [#73](https://github.com/alelom/OntoCanvas/issues/73) [#73](https://github.com/alelom/OntoCanvas/issues/73)


### Features

* **#59,#60,#61,#62:** draw class-expression edge marks under edge labels ([9507aa1](https://github.com/alelom/OntoCanvas/commit/9507aa1c552677bc486daa9e4fe03bcc299bb202)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#59,#60,#61,#62:** place class-expression marks on the edge's visible part ([1513a73](https://github.com/alelom/OntoCanvas/commit/1513a737ec482dec71105d68666bdc1d94565894)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#59,#60,#61,#62:** scale on-edge class-expression badges with edge length ([93d5b75](https://github.com/alelom/OntoCanvas/commit/93d5b758294c6bc88c429f7b835f130e72148884)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#59,#60,#61,#62:** size class-expression badges with the display fonts ([89088d7](https://github.com/alelom/OntoCanvas/commit/89088d7ea6c072db614f9cb412e5195ce49d87dd)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#60,#61,#62:** draw ∩ ¬ {} marks and move overlay wiring out of main.ts ([850608f](https://github.com/alelom/OntoCanvas/commit/850608ffebca2a5a98fc3790e66a36a9fe30fd02)), closes [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)
* **#60,#61,#62:** surface intersection, complement and oneOf class expressions ([9aa7d63](https://github.com/alelom/OntoCanvas/commit/9aa7d63d8d5d0b069379542e4e38cdd089699072)), closes [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#59](https://github.com/alelom/OntoCanvas/issues/59) [#60](https://github.com/alelom/OntoCanvas/issues/60) [#61](https://github.com/alelom/OntoCanvas/issues/61) [#62](https://github.com/alelom/OntoCanvas/issues/62) [#57](https://github.com/alelom/OntoCanvas/issues/57)


### Performance Improvements

* **#71:** clip edge lines only under semi-transparent nodes ([b052816](https://github.com/alelom/OntoCanvas/commit/b052816f12d94826e421f700246320d149fa9421)), closes [#71](https://github.com/alelom/OntoCanvas/issues/71)

# [1.24.0](https://github.com/alelom/OntoCanvas/compare/v1.23.0...v1.24.0) (2026-10-06)


### Features

* **#68:** copy a term's URI from the context menu and link the selected term ([57448cb](https://github.com/alelom/OntoCanvas/commit/57448cbf51d4b23fee9afeb72736569d3074ca61)), closes [#68](https://github.com/alelom/OntoCanvas/issues/68) [#localName](https://github.com/alelom/OntoCanvas/issues/localName)

# [1.23.0](https://github.com/alelom/OntoCanvas/compare/v1.22.4...v1.23.0) (2026-10-05)


### Features

* **#59:** also visualize owl:unionOf on property ranges ([5ec9e58](https://github.com/alelom/OntoCanvas/commit/5ec9e588ed6a29d644ee28252a2d3e3ac2b50227)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59)
* **#59:** visualize owl:unionOf domains instead of flattening ([f278438](https://github.com/alelom/OntoCanvas/commit/f2784387202e662161878a3b8808d1ac71150ef6)), closes [#59](https://github.com/alelom/OntoCanvas/issues/59) [#59](https://github.com/alelom/OntoCanvas/issues/59)

## [1.22.4](https://github.com/alelom/OntoCanvas/compare/v1.22.3...v1.22.4) (2026-10-01)


### Bug Fixes

* **#64:** prevent data loss when saving anonymous class expressions in domain/range ([826ef3d](https://github.com/alelom/OntoCanvas/commit/826ef3dda1191fa0d76b6b2d2e8d7c49ca44b3b4)), closes [#64](https://github.com/alelom/OntoCanvas/issues/64) [#58](https://github.com/alelom/OntoCanvas/issues/58) [#64](https://github.com/alelom/OntoCanvas/issues/64) [#58](https://github.com/alelom/OntoCanvas/issues/58)

## [1.22.3](https://github.com/alelom/OntoCanvas/compare/v1.22.2...v1.22.3) (2026-10-01)


### Bug Fixes

* cache-bust the auto-loaded display config so re-published updates load ([25c5390](https://github.com/alelom/OntoCanvas/commit/25c5390990c0f775fc350972a5853b8b5b3e34d1)), closes [#55](https://github.com/alelom/OntoCanvas/issues/55)

## [1.22.2](https://github.com/alelom/OntoCanvas/compare/v1.22.1...v1.22.2) (2026-09-30)


### Bug Fixes

* display-config save filename keeps the ontology extension ([585acc6](https://github.com/alelom/OntoCanvas/commit/585acc6bc540eba84508a8d8e215e5195540202c)), closes [#53](https://github.com/alelom/OntoCanvas/issues/53)

## [1.22.1](https://github.com/alelom/OntoCanvas/compare/v1.22.0...v1.22.1) (2026-09-30)


### Bug Fixes

* datatype-restriction range display; embed status-bar layout; iframe tests ([e6f0bc6](https://github.com/alelom/OntoCanvas/commit/e6f0bc681e7b3a93462662a5958d4594aebf550e)), closes [#49](https://github.com/alelom/OntoCanvas/issues/49) [#51](https://github.com/alelom/OntoCanvas/issues/51) [#44](https://github.com/alelom/OntoCanvas/issues/44) [#49](https://github.com/alelom/OntoCanvas/issues/49) [#50](https://github.com/alelom/OntoCanvas/issues/50) [#51](https://github.com/alelom/OntoCanvas/issues/51)

# [1.22.0](https://github.com/alelom/OntoCanvas/compare/v1.21.1...v1.22.0) (2026-09-30)


### Bug Fixes

* single-click on a relationship label now selects the edge ([570af54](https://github.com/alelom/OntoCanvas/commit/570af54835516b85f4c1c44b8092be8ac2aa6ffd)), closes [#45](https://github.com/alelom/OntoCanvas/issues/45)


### Features

* embedded read-only mode + adaptive default font size ([4d90723](https://github.com/alelom/OntoCanvas/commit/4d907239e6e285208343d5a9ab785ca5b34e783d)), closes [#44](https://github.com/alelom/OntoCanvas/issues/44) [#47](https://github.com/alelom/OntoCanvas/issues/47) [#44](https://github.com/alelom/OntoCanvas/issues/44) [#45](https://github.com/alelom/OntoCanvas/issues/45) [#47](https://github.com/alelom/OntoCanvas/issues/47)

## [1.21.1](https://github.com/alelom/OntoCanvas/compare/v1.21.0...v1.21.1) (2026-09-29)


### Bug Fixes

* **ci:** stop hygiene guard flagging its own scanner test fixtures ([7ddb6cc](https://github.com/alelom/OntoCanvas/commit/7ddb6cc4335699f65146bf4def7d91620362c551))

# [1.21.0](https://github.com/alelom/OntoCanvas/compare/v1.20.0...v1.21.0) (2026-09-29)


### Features

* selectable/legible edge labels; add public-repo hygiene guard ([e3d927c](https://github.com/alelom/OntoCanvas/commit/e3d927ca7368d690e11356509c81952d3b84cdd7)), closes [#42](https://github.com/alelom/OntoCanvas/issues/42) [#37](https://github.com/alelom/OntoCanvas/issues/37) [#42](https://github.com/alelom/OntoCanvas/issues/42) [#37](https://github.com/alelom/OntoCanvas/issues/37)

# [1.20.0](https://github.com/alelom/OntoCanvas/compare/v1.19.0...v1.20.0) (2026-09-29)


### Features

* prefix + richer read-only treatment for defined-elsewhere terms ([0d47e64](https://github.com/alelom/OntoCanvas/commit/0d47e6451d7e7c399ac635a8a000561112bff63a)), closes [#38](https://github.com/alelom/OntoCanvas/issues/38) [#39](https://github.com/alelom/OntoCanvas/issues/39)

# [1.19.0](https://github.com/alelom/OntoCanvas/compare/v1.18.3...v1.19.0) (2026-09-28)


### Features

* show rdfs:isDefinedBy (defined-elsewhere) classes dimmed and read-only ([04db282](https://github.com/alelom/OntoCanvas/commit/04db28201300d080544ce79cd96e4012ff5b9975)), closes [#38](https://github.com/alelom/OntoCanvas/issues/38)

## [1.18.3](https://github.com/alelom/OntoCanvas/compare/v1.18.2...v1.18.3) (2026-09-28)


### Bug Fixes

* external-namespace class declared as a local owl:Class stub no longer duplicates ([bb15b79](https://github.com/alelom/OntoCanvas/commit/bb15b79390acec9f9bad8caa8f99e479a79950fc)), closes [#35](https://github.com/alelom/OntoCanvas/issues/35)

## [1.18.2](https://github.com/alelom/OntoCanvas/compare/v1.18.1...v1.18.2) (2026-09-23)


### Bug Fixes

* edit-property OK no longer silently renames camelCase terms ([a26c486](https://github.com/alelom/OntoCanvas/commit/a26c4869c63366a0391215cd549b3519c94ded5f)), closes [#33](https://github.com/alelom/OntoCanvas/issues/33)

## [1.18.1](https://github.com/alelom/OntoCanvas/compare/v1.18.0...v1.18.1) (2026-09-22)


### Bug Fixes

* a blank domain or range field asserts nothing, not owl:Thing ([61143fd](https://github.com/alelom/OntoCanvas/commit/61143fd453e7ac8cf2d8a4e93ae201cc93d84b70))
* a cardinality edit keeps the data range the restriction asserts ([e05e20d](https://github.com/alelom/OntoCanvas/commit/e05e20ddcaa5105a8b8132494638f6afed6177e7))
* a new data property asserts only what the user chose ([12dce4e](https://github.com/alelom/OntoCanvas/commit/12dce4e9950b6ea0cdfde83c054399422e55b0ce))
* an empty candidate list never yields an undefined label colour ([aef07af](https://github.com/alelom/OntoCanvas/commit/aef07afa229479934600a2124f24339cb3efdc6c))
* derive node label colour from the fill so labels stay legible ([b1b0809](https://github.com/alelom/OntoCanvas/commit/b1b08093b8abcc9885deee2ccce662451cc5c4ab)), closes [#2c3e50](https://github.com/alelom/OntoCanvas/issues/2c3e50) [#23](https://github.com/alelom/OntoCanvas/issues/23)
* do not assert a range on a data property the ontology does not have ([dc24f9d](https://github.com/alelom/OntoCanvas/commit/dc24f9d38863492d0b7b7bf86f7489cbd39057de))
* free-standing data properties fade with the rest of the graph ([a826ef5](https://github.com/alelom/OntoCanvas/commit/a826ef5768c0cd380e3c276a70a4c5ed8b4730f5))
* keep rdfs:Literal out of the annotation-property range dropdowns ([d1600f1](https://github.com/alelom/OntoCanvas/commit/d1600f151123af2f133ba2d90c81754ad3a311be))
* lay the free-standing band out from the label as it is drawn ([ed3ac9d](https://github.com/alelom/OntoCanvas/commit/ed3ac9dd216c226f87755a32c9fbc867ca719aeb))
* never show an rdfs:range or rdfs:domain the ontology does not assert ([35c2f67](https://github.com/alelom/OntoCanvas/commit/35c2f6717cff5814d3d1f5483c37ff9be908680e)), closes [#25](https://github.com/alelom/OntoCanvas/issues/25)
* recognise every spelling of owl:Thing in the domain and range fields ([c19682f](https://github.com/alelom/OntoCanvas/commit/c19682fbd1fe1ddf6a2084e78dc967211932ac2d)), closes [owl#Thing](https://github.com/owl/issues/Thing)
* saving no longer duplicates subjects written with a named prefix ([c21f991](https://github.com/alelom/OntoCanvas/commit/c21f9910b26aa35462ea9684943737bdc3468833))
* show the user the data property they just created ([4f353c3](https://github.com/alelom/OntoCanvas/commit/4f353c3831f876323575cc80101d7594c0f37b25))

# [1.18.0](https://github.com/alelom/OntoCanvas/compare/v1.17.0...v1.18.0) (2026-07-09)


### Bug Fixes

* **search:** dim other relationships between the two matched nodes ([56164ab](https://github.com/alelom/OntoCanvas/commit/56164aba8b0a0e0c2f718be82aa7cf55ef2515d4))
* **search:** fade (not hide) other relationships between the searched pair ([2c29aef](https://github.com/alelom/OntoCanvas/commit/2c29aefb328ef369bb2c9179b0540f573916e3d7))
* **search:** fill search with relationship local name, not the full URL ([5cd07a5](https://github.com/alelom/OntoCanvas/commit/5cd07a50ca9d28dbf114c5ab25a8137d71f7b2df))
* **search:** stop edges fanning out of matched nodes showing at full opacity ([3d6c641](https://github.com/alelom/OntoCanvas/commit/3d6c641200e123fe114b55f7ab39589b6e76413c))


### Features

* **search:** add "Exact match" toggle (default on) for whole-name matching ([7879b51](https://github.com/alelom/OntoCanvas/commit/7879b516d9d98dda9412055021662a43682f6e27))
* **search:** add pure search-highlight opacity logic ([b5f7319](https://github.com/alelom/OntoCanvas/commit/b5f73195bf986f4ad6cf392e603eff3f6d7f0ed9))

# [1.17.0](https://github.com/alelom/OntoCanvas/compare/v1.16.0...v1.17.0) (2026-07-08)


### Features

* **graph:** make Hierarchical 00 the default layout mode ([37ab395](https://github.com/alelom/OntoCanvas/commit/37ab395a4bc6bd63ec63b9e6513242259dd3218c))
* **graph:** wire relationship-aware modes into the editor, default to DAG ([31b74e3](https://github.com/alelom/OntoCanvas/commit/31b74e3acee206df2bb59054bad9328ef3383391))
* **layouts:** add graph-distribution quality measure ([f931634](https://github.com/alelom/OntoCanvas/commit/f931634b88e41ad075e20c96a0d3ee0c8cf49674))
* **layouts:** add Hierarchical 00 layered layout algorithm ([62e81b0](https://github.com/alelom/OntoCanvas/commit/62e81b0f672c4be1ec53bc53c0c1cd64d6bd2782))
* **layouts:** add Hierarchical DAG / tiers+spring / force-downward modes ([50af097](https://github.com/alelom/OntoCanvas/commit/50af09717173ef32706f627ab565341675d89c60))
* **layouts:** add layout-mode descriptions metadata ([1b95b86](https://github.com/alelom/OntoCanvas/commit/1b95b866ade00487d29aa2b8b1344974793084f3))
* **layouts:** add relationship-aware layered ranking model ([5212637](https://github.com/alelom/OntoCanvas/commit/5212637deb236683389ee3de7c05ee44a73113e2))
* **ui:** add layout-mode hint popup describing each mode ([99bc632](https://github.com/alelom/OntoCanvas/commit/99bc632dfeadfe4ccacaf3662b82c7e67cbf2a9e))

# [1.16.0](https://github.com/alelom/OntoCanvas/compare/v1.15.0...v1.16.0) (2026-06-26)


### Bug Fixes

* **example-images:** add image URL via Enter/button without closing the modal ([60386b4](https://github.com/alelom/OntoCanvas/commit/60386b4ef660595054815f4bd7c3c5d184535fb2))
* **serializer:** persist example images (relative IRIs + multi-valued) in custom serializer ([4fbd519](https://github.com/alelom/OntoCanvas/commit/4fbd519d405827699b1e7bf69d9c8e1d3c51db61))


### Features

* **annotations:** generic multi-value editor for textual annotation properties ([c90fe71](https://github.com/alelom/OntoCanvas/commit/c90fe712dfc9d597e1bb93fa82a8b0a5297d6d86))

# [1.15.0](https://github.com/alelom/OntoCanvas/compare/v1.14.3...v1.15.0) (2026-06-17)


### Bug Fixes

* **annotations:** delete by resolved URI instead of BASE_IRI ([a1eed5c](https://github.com/alelom/OntoCanvas/commit/a1eed5c1ac33ebb5576eb98c77f7db24e5d920d0))


### Features

* **annotations:** active toggles for false/undefined + configurable default style ([0a0d03f](https://github.com/alelom/OntoCanvas/commit/0a0d03f202315336b3f9b8fc3b5e5db683a77701))
* **annotations:** distinct default fill colour per property ([a7f655a](https://github.com/alelom/OntoCanvas/commit/a7f655a065b14d06f5d4fe65c90ebb8caf8d5ea6))
* **annotations:** pure styling resolver with priority-by-list-order ([5604a95](https://github.com/alelom/OntoCanvas/commit/5604a9519bd2ec1d1f980c54898633826b917e4c))

## [1.14.3](https://github.com/alelom/OntoCanvas/compare/v1.14.2...v1.14.3) (2026-06-12)


### Bug Fixes

* e2e warmup, Image mock, edit-modal identifier-on-open ([5084721](https://github.com/alelom/OntoCanvas/commit/50847214065a13e981f9f4a3d821af6327bdf94b))
* **serializer:** inline newly-added restrictions (Phase 1b) ([6d7d16b](https://github.com/alelom/OntoCanvas/commit/6d7d16b51d88ec6cff503f6392c9e45dd0bd8951))
* **serializer:** make custom TTL save produce minimal atomic diffs ([38c7592](https://github.com/alelom/OntoCanvas/commit/38c7592417cacd490963282318f5e22d6c5d8daa))
* **serializer:** preserve multi-line subClassOf lists on append (Phase 1c) ([f39c282](https://github.com/alelom/OntoCanvas/commit/f39c282f6181890dae568a250cc22759fe23d411))
* **serializer:** preserve rdf:type on property additions (Phase 1a) ([6432f92](https://github.com/alelom/OntoCanvas/commit/6432f92a26563d2b56d6bf321c027cf0b2bb4235))
* **serializer:** preserve section-divider comments on block edits (Phase 2) ([5cc23cb](https://github.com/alelom/OntoCanvas/commit/5cc23cb44888653739497dfbbec62c6dd5bb2782))

## [1.14.2](https://github.com/alelom/OntoCanvas/compare/v1.14.1...v1.14.2) (2026-03-18)


### Bug Fixes

*  embed mode not taking all flex space ([cdb72a8](https://github.com/alelom/OntoCanvas/commit/cdb72a8ada7d9ed0c8c686d612a44a8f29a1d1f4))

## [1.14.1](https://github.com/alelom/OntoCanvas/compare/v1.14.0...v1.14.1) (2026-03-18)


### Bug Fixes

* add clearOntologyParamsFromAddressBar utility and integrate into file loading ([7bff49d](https://github.com/alelom/OntoCanvas/commit/7bff49d881035e007302b45261cec853b6f2757a))
* enhance embed mode styling and functionality ([81e4114](https://github.com/alelom/OntoCanvas/commit/81e41142a7cfe8f5dfac4b09ea0b78932db73bfb))

# [1.14.0](https://github.com/alelom/OntoCanvas/compare/v1.13.0...v1.14.0) (2026-03-18)


### Features

* add embed mode functionality for top menu visibility ([d888ea4](https://github.com/alelom/OntoCanvas/commit/d888ea4219584243fde37e2da72778ecbe4501f2))

# [1.13.0](https://github.com/alelom/OntoCanvas/compare/v1.12.0...v1.13.0) (2026-03-18)


### Bug Fixes

* improve blank line handling in Turtle serialization ([ed201b0](https://github.com/alelom/OntoCanvas/commit/ed201b089e73c19867e732d31c1efad968e7ab05))
* line ending preservation in formatting tests ([92622cc](https://github.com/alelom/OntoCanvas/commit/92622cc92a5b710b30312b136bb8f7ba4d604e5e))
* preserve blank lines between blocks in Turtle parsing ([aa190f1](https://github.com/alelom/OntoCanvas/commit/aa190f143e384701a97a71cadc26aabcf1a7d3fe))


### Features

* add diagnostic documentation and enhance blank node handling in reconstruction ([0a88318](https://github.com/alelom/OntoCanvas/commit/0a8831803ef1eb58f272c3e03b5bf85be0faeb78))
* add documentation and tests for OWL restriction preservation ([1c5434e](https://github.com/alelom/OntoCanvas/commit/1c5434e327bb648e9b50316900b3b690eca5ca99))
* enhance serializer configuration and debugging for TTL files ([9a2bded](https://github.com/alelom/OntoCanvas/commit/9a2bded9442c57315159df9931c5006f1ae3be8b))

# [1.12.0](https://github.com/alelom/OntoCanvas/compare/v1.11.0...v1.12.0) (2026-03-13)


### Features

* enhance edge style filtering and debugging in network data processing ([3952177](https://github.com/alelom/OntoCanvas/commit/39521771490de58e3570f78ebd6236b37a1c04e3))

# [1.11.0](https://github.com/alelom/OntoCanvas/compare/v1.10.0...v1.11.0) (2026-03-12)


### Features

* enhance ontology URL candidate generation for URLs without extensions ([ee318e0](https://github.com/alelom/OntoCanvas/commit/ee318e0d30346f56430e8126365d1bc5e3423d71))
* enhance ontology URL handling and blank node processing ([dcc235c](https://github.com/alelom/OntoCanvas/commit/dcc235c03395ed270ef1fd7523c5c7d272a0a6db))

# [1.10.0](https://github.com/alelom/OntoCanvas/compare/v1.9.0...v1.10.0) (2026-03-12)


### Features

* enhance ontology URL handling for .html extensions ([6959d76](https://github.com/alelom/OntoCanvas/commit/6959d76e0244e6017374af73b435d336a854886b))

# [1.9.0](https://github.com/alelom/OntoCanvas/compare/v1.8.2...v1.9.0) (2026-03-12)


### Features

* add E2E tests for external ontology URL conversion ([d41f612](https://github.com/alelom/OntoCanvas/commit/d41f612c4b17e40f961cf9e801eb39d5aeee2fdc))
* add ontology URL conversion to HTML documentation URL ([6bba2a8](https://github.com/alelom/OntoCanvas/commit/6bba2a8cffb1efe023bd7b3c68652a3bed07eabe))
* enhance source preservation tests for targeted modifications ([38e39da](https://github.com/alelom/OntoCanvas/commit/38e39da49b814c98b25cb3b197f5015f3c9d8153))
* implement node property editing workflow and enhance rename functionality ([12e26bd](https://github.com/alelom/OntoCanvas/commit/12e26bd202f71156e69f6df9fd9271b5312125cc))
* implement source preservation with position tracking for idempotent round-trip saves ([3e074b0](https://github.com/alelom/OntoCanvas/commit/3e074b00253c7b8a065a47e533aa5a5c85946c15))

## [1.8.2](https://github.com/alelom/OntoCanvas/compare/v1.8.1...v1.8.2) (2026-03-10)


### Bug Fixes

* enhance URI detection logic for external ontologies ([69267ba](https://github.com/alelom/OntoCanvas/commit/69267baa55e13462a1a6d2dd65398bcd5856b87a))

## [1.8.1](https://github.com/alelom/OntoCanvas/compare/v1.8.0...v1.8.1) (2026-03-10)


### Bug Fixes

* correct external property detection logic in parser ([5b5db13](https://github.com/alelom/OntoCanvas/commit/5b5db131713831ab2d8b7880e8be90c8bc70ff83))

# [1.8.0](https://github.com/alelom/OntoCanvas/compare/v1.7.0...v1.8.0) (2026-03-10)


### Bug Fixes

* refine circular reference detection in ontology validation ([df0e870](https://github.com/alelom/OntoCanvas/commit/df0e8701565cf03e69e6a6fc74a3b4780cf78f53))
* update edge type checks in parser tests to handle full URIs and local names ([3b46131](https://github.com/alelom/OntoCanvas/commit/3b4613128d18f7779288868d66de4f9b4e07cfc6))


### Features

* add AEC drawing metadata ontology and unit tests for edge creation ([b311058](https://github.com/alelom/OntoCanvas/commit/b311058be7eea1baa1b4857b0ebcdb73a9b9f1e5))

# [1.7.0](https://github.com/alelom/OntoCanvas/compare/v1.6.0...v1.7.0) (2026-03-10)


### Bug Fixes

* several fixes to external references behaviours ([719bf9b](https://github.com/alelom/OntoCanvas/commit/719bf9b0594aa3c22bfb94e094986db0a901bcc7))


### Features

* added ontology parser and validation before rendering, with user-friendly error handling and clickable error messages. ([3c1e539](https://github.com/alelom/OntoCanvas/commit/3c1e53917fda1e92a8145bc22f67249b1745a6a6))
* added warning bar after opening empty ontologies which made it seem like an error; added tests. ([b78b05c](https://github.com/alelom/OntoCanvas/commit/b78b05c2613090911a99279345e7bbfa01c46a8f))
* enhance ontology loading logic to check for object properties with domain/range before displaying empty canvas warning; added functionality to load display config from sibling .display.json file ([f88fb5d](https://github.com/alelom/OntoCanvas/commit/f88fb5d4815d39d5e085749dc9a14aab20269e23))

# [1.6.0](https://github.com/alelom/OntoCanvas/compare/v1.5.0...v1.6.0) (2026-03-08)


### Bug Fixes

* several fixes to implementation. Implement functions for managing external class references and enhance test coverage ([028a9c8](https://github.com/alelom/OntoCanvas/commit/028a9c827a09a3fed46dff624dd6b7b05d86f3a3))


### Features

* add support for displaying external ontology nodes/edges ([df19cb4](https://github.com/alelom/OntoCanvas/commit/df19cb4b98672f3423872c7fba1c22077001c929))

# [1.5.0](https://github.com/alelom/OntoCanvas/compare/v1.4.2...v1.5.0) (2026-03-08)


### Bug Fixes

* ensure addNodeModalShowing resets correctly when closing the add node modal ([b69ee93](https://github.com/alelom/OntoCanvas/commit/b69ee939140013eb93781f0e6e0569a4b583e118))


### Features

* enhance ontology URL loading by adding fallback for directory-style URLs and improving error handling ([3d5a868](https://github.com/alelom/OntoCanvas/commit/3d5a86840e7cf3d05bf70cdbd23060259443fe13))
* minor UX/UI improvements for tooltips and example images ([096f0af](https://github.com/alelom/OntoCanvas/commit/096f0af2c34bac96b43ac6a534988d7eacb13842))

## [1.4.2](https://github.com/alelom/OntoCanvas/compare/v1.4.1...v1.4.2) (2026-03-08)


### Bug Fixes

* manage external references regression fix + improving their fetch ([c558881](https://github.com/alelom/OntoCanvas/commit/c55888121658ac0224bfca13dbbb679aec901f30))

## [1.4.1](https://github.com/alelom/OntoCanvas/compare/v1.4.0...v1.4.1) (2026-03-08)


### Bug Fixes

*  For URLs with no file extension (e.g. ending in /), rdf-parse could not infer format from the path and threw. Now, when the app loads content from a URL like https://rub-informatik-im-bauwesen.github.io/dano/ (or from a fetched document that was originally HTML and then resolved to TTL/RDF), parsing no longer depends on a path extension. ([f730026](https://github.com/alelom/OntoCanvas/commit/f7300269d92f57cf79f4da9b27c1940226d2299a))

# [1.4.0](https://github.com/alelom/OntoCanvas/compare/v1.3.0...v1.4.0) (2026-03-08)


### Features

* minor UX/UI improvements to right context menu, modal namings and Layout option ordering ([c45023b](https://github.com/alelom/OntoCanvas/commit/c45023b938b2b5326a7b18ae183479493a0122d7))

# [1.3.0](https://github.com/alelom/OntoCanvas/compare/v1.2.0...v1.3.0) (2026-03-08)


### Features

* new support for rdf-parser with added support for major formats ([63bb528](https://github.com/alelom/OntoCanvas/commit/63bb5287392ffc1189e269f31ec5bef1ae0a4a17))
* right-click context menu select all children/parents (actually a fix to the feat incorrectly committed in 63bb5287392ffc1189e269f31ec5bef1ae0a4a17: the selection commands were "inverted") ([c44c1ba](https://github.com/alelom/OntoCanvas/commit/c44c1bac65abcc458415d23091df0f7c0bf3fcef))
* work around CORS issue ([c051776](https://github.com/alelom/OntoCanvas/commit/c05177634b5a6f8e62680b825a41f8128ded27a8))

# [1.2.0](https://github.com/alelom/OntoCanvas/compare/v1.1.1...v1.2.0) (2026-03-07)


### Features

* dataproperties drag-drop movement follows parent domain class ([c5783e9](https://github.com/alelom/OntoCanvas/commit/c5783e95ed28f310af59c99ce5f08caed9ab71fd))

## [1.1.1](https://github.com/alelom/OntoCanvas/compare/v1.1.0...v1.1.1) (2026-03-06)


### Bug Fixes

* test semantic release ([6ce0999](https://github.com/alelom/OntoCanvas/commit/6ce0999a3b779684d4b04938cf0e9d92be9ff4be))

## [1.0.4](https://github.com/alelom/OntoCanvas/compare/v1.0.3...v1.0.4) (2026-02-26)


### Bug Fixes

* add @semantic-release/npm plugin to update package.json version ([381e7f2](https://github.com/alelom/OntoCanvas/commit/381e7f2e0548d19cbd662098d3f797c16cfe9f9d))

## [1.0.3](https://github.com/alelom/OntoCanvas/compare/v1.0.2...v1.0.3) (2026-02-26)


### Bug Fixes

* update deploy workflow to fetch specific branch for releases ([1895396](https://github.com/alelom/OntoCanvas/commit/1895396f95c350fa5eccb6e0ba0fa5b95dd4c428))

## [1.0.2](https://github.com/alelom/OntoCanvas/compare/v1.0.1...v1.0.2) (2026-02-26)


### Bug Fixes

* add workflow_run trigger to deploy workflow for reliable release deployments ([d433056](https://github.com/alelom/OntoCanvas/commit/d433056f3d57fde13bfa3eb3b3ff3fabac8a375b))

## [1.0.1](https://github.com/alelom/OntoCanvas/compare/v1.0.0...v1.0.1) (2026-02-26)


### Bug Fixes

* rename release.config.js to .cjs for ES module compatibility" ([7ab5c0a](https://github.com/alelom/OntoCanvas/commit/7ab5c0ab0c5ee30a29944ffb3590df940b5a365f))
