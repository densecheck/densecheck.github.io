---
marp: true
theme: default
paginate: true
size: 16:9
title: Why You Should Reinvent Enumerative Property-Based Testing
description: A 30-minute talk about practical testing, research opportunities, and an executable Book of Proofs
style: |
  section {
    font-family: Inter, Avenir Next, Avenir, Helvetica, Arial, sans-serif;
    font-size: 29px;
    line-height: 1.24;
    padding: 52px 64px;
  }
  h1 { font-size: 52px; line-height: 1.04; }
  h2 { font-size: 39px; line-height: 1.08; }
  h3 { font-size: 27px; color: #4b5563; }
  code { font-size: 0.78em; }
  pre { padding: 0.55em 0.7em; }
  table { font-size: 0.78em; }
  blockquote { color: #334155; border-left-color: #7c3aed; }
  small { color: #64748b; }
  section.lead {
    background: #111827;
    color: #f8fafc;
  }
  section.lead h1, section.lead h2, section.lead h3 { color: #f8fafc; }
---

<!-- _class: lead -->
<!-- _paginate: false -->

# Why You Should Reinvent Enumerative Property-Based Testing?

### Reasons in ascending order of ambition

<!--
Timing: 0:00 to 0:30

Speaker notes:

- Open with the title as a genuine question.
- Personal starting point: "I wanted to give every lambda term a number."
- The talk gives three answers, and each answer asks for a little more ambition.
-->

---

# Tonight's Agenda

## Reasons to Reinvent It in Ascending Order of Ambition

1. **Practical** (Mere Mortal Level)
   Find bugs, learn the machinery, and prove the construction.

2. **Research** (Superior Mortals and AI)
   Discover better ways to generate and explore test spaces.

3. **The grand dream**  
   Imagine an executable *Book of Proofs*.

> You can benefit from the first answer without believing the third.

<!--
Timing: 0:30 to 2:00

Speaker notes:

- This slide is the agenda and the answer to the title.
- Frame the sections as reasons in ascending order of ambition.
- The practical answer already justifies the work. The later sections ask what might become possible if better mathematicians and tool builders keep pushing.
- Return to this ladder at the end.
-->

---

## One specification, three confidence mechanisms

| Mechanism | What the computer does | Result |
|---|---|---|
| Random property testing | Samples generated examples | Evidence and counterexamples |
| Enumerative property testing | Checks an ordered region | A complete result for that region |
| Formal verification | Checks a general argument | A theorem for every permitted input |

The property can stay the same while the confidence mechanism changes.

<!--
Timing: 2:00 to 3:30

Speaker notes:

- Start from the familiar purpose of property-based testing: write intended behavior as executable code, then let the computer look for a counterexample.
- Enumeration replaces random choice with predictable, indexable cases.
- Proof uses induction and logic instead of a finite collection of examples.
- Avoid presenting this as a hierarchy where testing is worthless and proof is perfect. Each mechanism has a different cost and catches different mistakes.
-->

---

## Indexed examples

```text
for n in 0 .. bound:
    value = decode(n)
    check(property(value))
```

- Re-run a failure using its index
- Resume a run from a known position
- Divide ranges among workers
- Record the exact prefix that was checked
- Sample indices when exhaustive testing costs too much

<small>The guarantee covers the chosen input region. It does not imply code coverage or coverage of every interesting behavior.</small>

<!--
Timing: 3:30 to 5:00

Speaker notes:

- A stable index acts as the address of a test value under a fixed enumeration.
- This gives deterministic replay and makes partitioning straightforward.
- "Exhaustive" always needs a scope. For an infinite space, a real test run checks a finite region.
- Sampling and enumeration can complement each other. An indexed space does not force one traversal strategy.
- SmallCheck is a classic example of bounded exhaustive testing over small values.
-->

---

## Lambda calculus as a test case

- Alonzo Church developed lambda calculus in the 1930s
- It models computation using functions and substitution
- Alan Turing developed a very different machine model
- The two models capture the same class of computable functions
- Lambda syntax is tiny enough to write and transform on paper

<!--
Timing: 5:00 to 6:00

Speaker notes:

- Keep the history informal and short.
- Church attacked computation through functions. Turing independently described an abstract machine and later studied under Church at Princeton.
- The equivalence concerns the formal models. The Church-Turing thesis connects those models to the informal idea of an effective mechanical procedure.
- Lambda calculus works well here because it is minimal, universal, and connected to features in modern programming languages.

Sources:

- https://plato.stanford.edu/entries/church-turing/
- https://universityarchives.princeton.edu/2014/11/alan-turings-princeton-university-file-available-online/
-->

---

## Three forms of lambda terms

| Form | Example | Meaning |
|---|---|---|
| Variable | `x` | Refer to a value |
| Abstraction | `λx.x` | Define a function |
| Application | `(λx.x) y` | Apply a function |

```text
(λx.x) y  ⟶  y
```

Names such as `ID` or `TRUE` are abbreviations, not a fourth language construct.

<!--
Timing: 6:00 to 7:00

Speaker notes:

- Use the recorded handwriting here if available.
- Explain lambda as "a function that takes x and returns x."
- Reduction substitutes the argument for the bound variable.
- Parentheses and names help humans read the expression, but the core language still contains only variables, abstractions, and applications.
-->

---

## Boolean logic from functions

```text
TRUE  = λa.λb.a        choose the first argument
FALSE = λa.λb.b        choose the second argument

AND   = λp.λq.p q FALSE
```

```text
AND TRUE
= (λp.λq.p q FALSE) TRUE
= λq.TRUE q FALSE
= λq.q
```

Functions alone can express recognizable computation.

<!--
Timing: 7:00 to 8:30

Speaker notes:

- Work this reduction by hand and pause on the result.
- `AND TRUE` becomes identity because `TRUE` chooses its first argument.
- Applying the resulting function to `FALSE` returns `FALSE`.
- This is the emotional payoff of the lambda introduction. A tiny symbolic system already contains familiar logic.
- Skip OR unless the audience asks for another example.
-->

---

## Binding structure

| Named terms | de Bruijn terms |
|---|---|
| `λx.x` and `λy.y` | `λ.0` |
| `TRUE = λa.λb.a` | `λ.λ.1` |
| `FALSE = λa.λb.b` | `λ.λ.0` |

- `0` refers to the nearest enclosing binder
- `1` refers to the next binder outward
- A closed term has no unbound variable

The representation records binding structure without depending on parameter names.

<!--
Timing: 8:30 to 10:00

Speaker notes:

- Draw a line from each variable occurrence to the lambda that binds it.
- Renaming x to y does not change that structure. The vocabulary is alpha-equivalence.
- Contrast `λx.λy.x` with `λx.λy.y`. The names alone do not matter, but the binding relationship does.
- De Bruijn indices make the relationship structural and give the enumerator a canonical representation.
- Clarify that this only collapses changes to bound-variable names. It does not identify every pair of programs that compute the same result.
-->

---

## Numbering the syntax tree

```dafny
datatype Term =
  | IDX(value: nat)
  | ABS(body: Term)
  | APP(func: Term, arg: Term)

function natToTerm(n: nat): Term {
  var q := n / 3;
  match n % 3
  case 0 => IDX(q)
  case 1 => ABS(natToTerm(q))
  case 2 =>
    var (x, y) := unpair(q);
    APP(natToTerm(x), natToTerm(y))
}
```

The remainder selects the constructor. The quotient carries its contents.

<!--
Timing: 10:00 to 12:00

Speaker notes:

- The datatype mirrors the three forms introduced on paper.
- Division by three separates the constructor tag from its payload.
- IDX uses one natural number. ABS recursively decodes one child.
- APP needs two child indices, so `unpair` splits one natural number into a pair.
- Explain the contract of pairing here. Keep the square-root arithmetic in the appendix.
- This first function enumerates all raw terms, including terms with free variables. The next slide adds the closed-term constraint.

Code source: ../densecheck-dafny/src/Lambdas.dfy
-->

---

## Enumerating closed terms directly

At a given binder depth:

- `IDX` may select only an available binder
- `ABS` adds one available binder
- `APP` keeps the same binder depth in both children

```dafny
function intToClosedTerm(n: nat): Term
  ensures intToClosedTerm(n).isClosed()
```

| Index | Closed term |
|---:|---|
| 0 | `λ.0` |
| 1 | `(λ.0) (λ.0)` |
| 2 | `λ.λ.0` |
| 4 | `λ.(0 0)` |
| 6 | `λ.λ.1` |

<!--
Timing: 12:00 to 13:30

Speaker notes:

- A closed term gives every variable occurrence an enclosing binder.
- The construction tracks how many binders are currently available and reserves indices for them.
- Under an abstraction, one more variable becomes legal. Application passes the same environment to each child.
- The postcondition states that every decoded value is closed.
- The concrete implementation uses `l + 1` as the number of available binders and starts the top level at `l = -1`. Keep that convention out of the main explanation unless someone asks.

Code source: ../densecheck-dafny/src/Lambdas.dfy
-->

---

## A bijection has two obligations

| Round trip | What it establishes |
|---|---|
| `decode(encode(term)) == term` | Every valid term has an address |
| `encode(decode(n)) == n` | Different addresses remain distinct |

Together, the laws establish a bijection between natural numbers and closed terms.

```dafny
lemma anyClosedTermRoundTrips(term: Term)
  requires term.isClosed()
  ensures intToClosedTerm(closedTermToInt(term)) == term

lemma natToTermRoundTrip(n: nat)
  ensures closedTermToInt(intToClosedTerm(n)) == n
```

<!--
Timing: 13:30 to 15:00

Speaker notes:

- These are the same kinds of round-trip properties that we could test with generated examples.
- The first direction says the decoder reaches every valid term.
- The second direction prevents two natural numbers from collapsing onto the same term.
- Together they establish coverage and uniqueness.
- The names in the source mix `int` and `nat`, but all public indices shown here are natural numbers.

Code source: ../densecheck-dafny/src/Lambdas.dfy
-->

---

## The abstraction proof case

```dafny
lemma roundTripTermToNat(term: Term)
  ensures natToTerm(termToNat(term)) == term
{
  match term
  case ABS(body) =>
    roundTripTermToNat(body);
    var b := termToNat(body);

    assert natToTerm(b) == body;
    assert natToTerm(termToNat(term))
           == ABS(natToTerm(b));
}
```

- `ensures` states the obligation
- The recursive call supplies the smaller case
- Dafny checks the constructor arithmetic and termination

<!--
Timing: 15:00 to 16:30

Speaker notes:

- This is an abbreviated excerpt. The source includes arithmetic assertions that expose the quotient and remainder facts to Dafny.
- Assume the body round-trips. Encoding the abstraction adds its constructor tag. Decoding removes the tag and recursively recovers the body.
- The shape resembles a property-based test, but the recursive lemma establishes the claim for every term.
- This is the practical gateway into formal verification: the property already says what you need to prove.

Code source: ../densecheck-dafny/src/Lambdas.dfy
-->

---

## DenseCheck as a controlled search

```text
position 247
    decode with the current enumeration
    evaluate the property
    record pass or failure at position 247
```

- The position serves as a replay token
- Ranges support checkpointing and parallel work
- A finite prefix can be exhausted
- Randomly chosen positions reuse the same decoder

<small>The first failing position can differ from the smallest syntax tree. Stability also depends on keeping the enumeration definition fixed.</small>

<!--
Timing: 16:30 to 18:00

Speaker notes:

- Connect the proof back to the testing tool.
- The verified bijection makes the input space accountable. The property under test remains a separate specification.
- A correct enumeration does not prove the client program correct.
- The lowest failing index only means "first in this order." This limitation creates the first research question.
- Transition: once the construction works, what would make its ordering and representation useful for finding bugs sooner?
-->

---

<!-- _class: lead -->

## Research questions

- How should the space be ordered?
- Can richer valid inputs be constructed directly?
- Which enumeration guarantees compose?
- Can indexed spaces support mathematical AI?

<!--
Timing: 18:00 to 19:00

Speaker notes:

- Label this section honestly. These are opportunities to investigate, not demonstrated advantages of DenseCheck.
- The goal is to show that a small bijection opens real tool-design and empirical questions.
-->

---

## Ordering controls which bugs appear first

Possible notions of “small” include:

- Constructor depth
- Total syntax size
- Balance among constructors
- Gödel index
- Domain-specific cost

The best order can depend on the workload and the property.

<small>Etna found that changing input order allowed SmallCheck to solve 17 additional tree-workload tasks within its time limit.</small>

<!--
Timing: 19:00 to 20:45

Speaker notes:

- A bijection is also a search policy because real test runs stop.
- Etna's 2026 enumerator-sensitivity experiment changed whether tree inputs appeared before or after integer inputs. SmallCheck solved 17 additional tasks with the tree-last order in the tested BST and RBT workloads.
- Constructor ordering also changes early examples.
- Ask which orderings expose particular classes of bugs sooner.
- Shrinking remains related but separate. The lowest index need not be the simplest explanation of a failure.

Source: https://arxiv.org/abs/2603.27002, section 4.3
-->

---

## Validity and sampling

### Construct the intended space

- Closed terms instead of arbitrary terms
- Well-typed terms instead of syntax that will be rejected
- Structures satisfying domain invariants

### Explore it in more than one way

- Exhaust small regions
- Sample larger regions by index
- Adapt the sampling policy without changing the decoder

<small>Feat provides precedent for functional enumeration with exhaustive testing and random sampling.</small>

<!--
Timing: 20:45 to 22:15

Speaker notes:

- Direct construction can avoid spending most of the test budget on rejected values.
- Richer constraints make coverage and efficiency harder to establish.
- Feat defines efficiently computable functional enumerations and an algebra closed under sums, products, guarded recursion, and bijections.
- The research question concerns the tradeoff among validity guarantees, coverage, distribution, and computational cost.

Source: https://doi.org/10.1145/2364506.2364515
-->

---

## Verified enumeration components

| Component | Proof obligation |
|---|---|
| Choice | Constructor regions remain disjoint and complete |
| Product | Pairing and unpairing are inverses |
| Recursion | Every recursive lookup makes progress |
| Constraint | The encoding covers exactly the valid subset |

Research goal: assemble enumerators while reusing their correctness arguments.

<!--
Timing: 22:15 to 23:30

Speaker notes:

- This is the direction of the Gödelian toolkit.
- The current `CombinedChoice` prototype composes generation behavior, but it does not yet derive the full bijection proof automatically.
- A mature toolkit might pair each construction with laws that compose.
- Algebra, combinatorics, type theory, and formal verification all have useful ideas to contribute.

Code sources:

- ../densecheck-dafny/src/GodelianToolkit02.dfy
- ../densecheck-dafny/src/Pairing.dfy
-->

---

## Indexed spaces for mathematical AI

1. Decode an index as an expression, equation, proposition, or proof task
2. Ask a system for a proof, program, or counterexample
3. Check the result with a verifier
4. Record difficulty, duplication, and discovered relationships

An unlimited supply of candidates does not automatically create a useful curriculum.

<!--
Timing: 23:30 to 25:00

Speaker notes:

- Present this as a research environment rather than a solved training recipe.
- Indexing makes candidates reproducible and supports exact partitions of a search space.
- A checker can turn open-ended generation into a feedback loop.
- The difficult work is choosing spaces and orderings that produce varied, meaningful, appropriately difficult problems.
- This idea leads naturally to the Equational Theories Project.
-->

---

<!-- _class: lead -->

## A concrete glimpse of the grand dream

### The Equational Theories Project

- 4,694 simple equational laws on magmas
- 22,028,942 directed implication questions
- Every implication received a proof or refutation validated in Lean

Systematic organization turned a large mathematical space into a collaborative research project.

<!--
Timing: 25:00 to 26:30

Speaker notes:

- Connect this to your interest in universal algebra and OBJ.
- The project studied all ordered pairs of 4,694 selected laws, excluding self-implications.
- Humans, automated tools, and machine assistance contributed. Lean validated the final proofs and refutations.
- This project does not show that a DenseCheck-style bijection is necessary. It demonstrates the power of explicitly cataloguing and systematically exploring a mathematical universe.

Source: https://arxiv.org/abs/2512.07087
Project: https://teorth.github.io/equational_theories/
-->

---

## An executable *Book of Proofs*

Paul Erdős imagined *The Book* containing the most elegant proof of every theorem.

The speculative version:

```text
natural number  ⇄  selected formal proof
```

- Every proof has a stable address
- The construction is efficient and itself proven correct
- The ordering exposes relationships, difficulty, or elegance

Selection and organization contain the real mathematical insight.

<!--
Timing: 26:30 to 28:00

Speaker notes:

- This is the deliberately pie-in-the-sky answer to the title.
- Finite expressions and finite formal proofs form countable spaces, so natural-number encodings are available in principle.
- A godlike mathematical intelligence might offer mortals a computable, efficient, deeply revealing organization of proofs.
- A bare bijection merely assigns addresses. It does not identify truth, importance, or beauty. The dream concerns the structure exposed by the mapping and the proofs that explain it.

Source on Erdős and The Book: https://www.ams.org/books/dol/042/dol042-endmatter.pdf
-->

---

## A mathematical Golden Record

Voyager carries a record plus instructions for interpreting it.

What could an advanced mathematical intelligence leave for us?

> An executable guide to its most illuminating mathematics.

<!--
Timing: 28:00 to 28:30

Speaker notes:

- Keep this short. It is a closing image, not another technical claim.
- Voyager 1 and 2 carry gold-plated copper phonograph records containing sounds and images selected to portray life and culture on Earth. The cover includes decoding instructions.
- Your thought experiment replaces the cultural record with a compact, interpretable guide to mathematical knowledge.

Source: https://science.nasa.gov/mission/voyager/voyager-golden-record-overview/
-->

---

<!-- _class: lead -->
<!-- _paginate: false -->

## Reasons to reinvent it

**Practical:** find bugs and learn to prove the machinery  
**Research:** improve how structured spaces are generated and searched  
**The grand dream:** organize mathematical knowledge in a form we can execute

### Build an enumerator for a space you care about.

<!--
Timing: 28:30 to 29:00

Speaker notes:

- Return to the three answers from the agenda.
- You have built enough to make the questions concrete, even if the larger research program exceeds your current expertise.
- Invite people with expertise in testing, combinatorics, theorem proving, or language design to try their own construction.
- Leave minute 29:00 to 30:00 unassigned for breathing room.
-->

---

<!-- _class: lead -->
<!-- _paginate: false -->

# Appendix

<!--
Untimed backup slides.
-->

---

## Pairing two natural numbers

```dafny
function pair(a: nat, b: nat): nat {
  if a < b then b * b + a
  else a * a + a + b
}

function unpair(n: nat): (nat, nat)
  ensures var (a, b) := unpair(n);
          pair(a, b) == n
```

```dafny
lemma unpairPair(a: nat, b: nat)
  ensures unpair(pair(a, b)) == (a, b)
```

The main talk needs the contract. The square-root implementation supplies an efficient inverse.

<!--
Speaker notes:

- Use this only if someone wants the arithmetic behind application nodes.
- The pairing function visits integer lattice points in square shells.
- `pair` is at least as large as either input, which helps prove recursive calls decrease.

Code source: ../densecheck-dafny/src/Pairing.dfy
-->

---

## Closed-term validity predicate

```dafny
predicate isClosedRec(l: nat) {
  match this
  case IDX(value) => value < l
  case ABS(body) => body.isClosedRec(l + 1)
  case APP(func, arg) =>
    func.isClosedRec(l) && arg.isClosedRec(l)
}

predicate isClosed() {
  this.isClosedRec(0)
}
```

The predicate states the invariant independently of the enumerator.

<!--
Speaker notes:

- `l` is the number of binders available at the current location.
- At the top level, no variable index is valid.
- An abstraction increments the available binder count.
- Each application child sees the same binder environment.

Code source: ../densecheck-dafny/src/Lambdas.dfy
-->

---

## Design dimensions for enumerative testing

| Dimension | Examples |
|---|---|
| Generation abstraction | Streams, random-access functions, symbolic terms |
| Search metric | Depth, size, cost, Gödel index |
| Invariant handling | Filtering, pruning, direct construction |
| Traversal | Breadth first, depth first, indexed sampling |

Each choice changes performance, guarantees, or the meaning of “small.”

<!--
Speaker notes:

- This slide preserves the broader taxonomy from the original research notes.
- SmallCheck and LeanCheck emphasize bounded structural enumeration.
- Feat provides functional random access over size-indexed enumerations.
- DenseCheck experiments with natural-number indexing and reusable constructions.
-->

---

## Important distinctions

- Exhausting an input prefix does not establish code coverage
- A proven enumerator does not prove the client program
- The lowest failing index can differ from the smallest counterexample
- Enumerating expressions does not enumerate exactly the true statements
- A bijection assigns addresses before it supplies interpretation

<!--
Speaker notes:

- Use this slide when the audience pushes on overclaiming.
- These distinctions keep the practical and speculative parts compatible.
-->

---

## References

- Runciman, Naylor, and Lindblad. [*SmallCheck and Lazy SmallCheck*](https://doi.org/10.1145/1543134.1411292), 2008.
- Duregård, Jansson, and Wang. [*Feat: Functional Enumeration of Algebraic Types*](https://doi.org/10.1145/2364506.2364515), 2012.
- Keles et al. [*Etna: An Evaluation Platform for Property-Based Testing*](https://arxiv.org/abs/2603.27002), 2026.
- Bolan et al. [*The Equational Theories Project*](https://arxiv.org/abs/2512.07087), 2025.
- Stanford Encyclopedia of Philosophy. [*The Church-Turing Thesis*](https://plato.stanford.edu/entries/church-turing/).
- NASA. [*Golden Record Overview*](https://science.nasa.gov/mission/voyager/voyager-golden-record-overview/).

<!--
Speaker notes:

- Local source PDFs for SmallCheck, Feat, and Etna also live in the ChatGPT project source collection.
- The Dafny source lives in the sibling `densecheck-dafny` repository.
-->
