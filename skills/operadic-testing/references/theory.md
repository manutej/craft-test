# The mathematics, and how far it carries

**Read when** someone asks why this is called operadic, or wants to know what is proven. You do not need it to use the skill.

## The dictionary

| Testing | Mathematics |
|---|---|
| Kind of thing on a wire (`money.cents`) | a value type labelling ports |
| A box with its ports | a **colour** (object) X |
| A way of wiring boxes X₁ … Xₙ into a bigger box Y | an operation φ : (X₁, …, Xₙ) → Y |
| Opening a box to show more wiring | operadic composition φ ∘ᵢ ψ |
| A wire straight through | the identity operation |
| All possible behaviours of each kind of box | an algebra F of the operad |
| All possible contracts | another algebra, C |
| Your running part | one element of F(X) |
| "This implementation meets this contract" | a relation F(X) ⊨ C(X) |
| **"Parts conform, so the whole conforms"** | the relation is preserved by every φ |
| A fake | a second element of F(X) meeting the same c ∈ C(X) |

Spivak's 2013 operad of wiring diagrams [S20] is undirected; plans here are directed, with feedback, which needs the directed (traced) variant
and a notion of delay. Using algebras to separate *how things are joined* from *what they mean*
is the theme of Foley et al. [S18]; an algebra of contracts on wiring diagrams is in Bakirtzis et al. [S19].

## The laws, read as tests

| Relation | Does it follow from the structure? |
|---|---|
| **Boundary check** in `optest check` | Yes. φ ∘ᵢ ψ only makes sense if the outside of ψ matches the slot it fills; we ask the same of the listed cases. |
| **Grouping** | Yes. An algebra respects composition, so two ways of factoring one diagram give one result. |
| **Identity** | For a wrapper, yes (unit law). A pass-through proxy is a real box compared with a bare wire; that it changes nothing is *its* contract. |
| **Substitution** | Only with an extra hypothesis: that meeting a contract is preserved by composition. That is what the theorems below are about. |
| **Independence** | No. The law about disjoint slots concerns the order of *assembly*, not of *execution*. This is a metamorphic relation that suits the picture. |
| **Relabel** | No. Equivariance renames slots; shuffling a list is a property of one box. Also a metamorphic relation. |

So would anything be lost without the word *operad*? The boundary check, grouping, and the question "is this preserved when we join parts?" come
from it. The other relations you could invent without it.

A violated relation shows that **at least one assumption is false**: the parts meet their contracts; the contracts are complete; results are
repeatable up to the comparison; all interaction runs along drawn wires. It does not say which.

Substitution, as tested, is stricter than the law. The law says both versions meet the contract; the test compares their
results. Where the contract allows several answers, compare through the contract ("a valid order number"), not by equality.

## When "parts conform" is enough

For input-output conformance (ioco), van der Bijl, Rensink and Tretmans show that conformance is preserved by parallel
composition and hiding when no input is left unspecified [S15]. Without that condition it fails in general [S16]. Later work
weakens the assumptions and uses an associative operator, so the two-part result can be applied again and again [S17].

In practice: **list every case that can cross a wire.** Be clear about the gap: the theorems speak of every input *in every state*; `sends ⊆ accepts`
ignores state. It is a cheap approximation of the "mutual acceptance" in [S17], not a proof of the hypothesis. For more than two parts, check
again at each join.

## Agreement between the parts and the whole

Comparing the answer built from the parts with the answer from the whole, with no known right answer, is the idea of
operadic consistency in language-model reasoning [S21]. `optest locate` uses the same comparison on test verdicts. Both
share one limit: consistent is not the same as correct.

## What is and is not established here

| Claim | Standing |
|---|---|
| The laws of wiring diagrams | mathematics, published |
| Conformance composes under the stated conditions | theorem, for the ioco family |
| Real web systems meet those conditions | **usually not entirely**; hence OP5 |
| `locate` does what it says | tested on every place of a nested plan with ideal checks; 35 of 35 bugs planted in the code are caught by its tests |
| This finds more bugs than a good conventional suite | **not measured.** No controlled comparison exists that we know of |
| The name | ours. We found no earlier work applying operads by name to UI or backend testing |

**Deeper:** `../../../wiki/composition.md` for the evidence and the disagreements.
