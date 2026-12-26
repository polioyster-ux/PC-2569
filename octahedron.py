"""Check the two-terminal octahedron in Section 6, for every local pairing."""
from itertools import product
from collections import Counter

# The octahedron is K_{2,2,2}. Delete the edge (0,2). External ends are 6 and 7.
edges = [(i,j) for i in range(6) for j in range(i+1,6)
         if i//2 != j//2 and (i,j)!=(0,2)] + [(0,6),(2,7)]
adj = [[] for _ in range(8)]
for u,v in edges:
    adj[u].append(v)
    adj[v].append(u)
assert len(edges)==13 and all(len(a)==4 for a in adj[:6])
# Ordering is arbitrary because all three pairings are tested at each vertex.
hist = Counter()
for state in product((1,2,3),repeat=6):
    previous,at=6,0
    used={(0,6)}
    while at<6:
        nxt=adj[at][adj[at].index(previous)^state[at]]
        edge=tuple(sorted((at,nxt)))
        assert edge not in used
        used.add(edge)
        previous,at=at,nxt
    assert at==7
    hist[len(used)]+=1
assert sum(hist.values())==729
print("Exit 6 to exit 7 in all 729 assignments.")
print("Length including the two external edges",sorted(hist.items()))
