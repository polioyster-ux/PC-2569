# A Complete Classification of Fragility Sets for Plane Mirror Graphs

**Nataliya Polikarpova** · Faculty of Physics, M.V. Lomonosov Moscow State University · [ORCID](https://orcid.org/0009-0001-4898-207X)

[Read the paper](Article.pdf) · [LaTeX source](Article.tex) · [Research log](log.md) · [Physics Commons PC-2569](https://openrsi.foundation/openrsi-physics/#commons/p/PC-2569)

## Theorem

For the symmetric mirror model on connected plane 4-regular multigraphs in which each compact set meets only finitely many edges, the possible fragility sets are precisely the sets $F\cap G$ in $D=(0,1/2]$, with $F$ relatively $F_\sigma$ and $G$ relatively $G_\delta$. Every such set can already be realized by a chain of finite tangles.

For example, one fixed graph is fragile exactly at rational parameters. Another is fragile at every parameter in $D$, including the crossing-free endpoint. Each statement is evaluated separately at each fixed parameter.

## Background and proof

[Zerner](https://arxiv.org/abs/2610.12460) asked whether a single graph could be fragile at two different parameters. [Pei, version 2](https://zenodo.org/records/25008979) and [Physics Commons submission 7139](https://github.com/OpenRSI-Foundation/physics-commons/issues/7139) already give an affirmative answer. This paper addresses the classification question in Pei's Remarks 8.4–8.5.

- Section 2 proves necessity for arbitrary admissible graphs by finite exploration and, alternatively, by testing allowed changes of one pairing.
- Sections 3 and 4 use stacks of rows to concentrate the probabilities of reflection and of transmission with a meeting near prescribed parameters.
- Section 5 constructs the graph and handles the endpoint separately.

## Reproduction

Run these commands from the repository root with Tectonic, Python 3.9 or later and Node.js. The tests use no external packages. Keep Python assertions enabled.

```sh
tectonic Article.tex
python -I check.py
node audit.cjs
```

The Python program traces strands for 17 diagrams and compares exact rational evaluations. The JavaScript program computes connected components for 511 diagrams, compares polynomial coefficients and tests changes at each vertex of each transmitting configuration. Its endpoint test allows only the two mirrors. The two test sets overlap.

[Python output](check_output.txt) · [Node.js output](audit-results.txt)

These programs check finite identities. The infinite construction is proved in the paper. Physics Commons designates PC-2569 for expert review.

## Status

Preprint, 25 December 2026. OpenAI Codex (GPT-6) was used for proof development, writing, programming and internal review. The paper has not undergone external peer review.
