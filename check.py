"""Direct half-edge enumeration. Python 3.9+, standard library only."""
from itertools import product
from math import prod
from fractions import Fraction as F

# Ports in clockwise order NW NE SE SW. States H V X.
pair = [(1,0,3,2),(3,2,1,0),(2,3,0,1)]

def enumerate_stack(lengths):
    links = {}
    def join(a,b):
        assert a not in links and b not in links
        links[a] = b
        links[b] = a
    n = 0
    for i, size in enumerate(lengths):
        if i:
            join(prev_left, 4*n)
            join(prev_right, 4*(n+size)-3)
        else:
            top_right = 4*size-3
        prev_left = 4*n+3
        for j in range(size-1):
            join(4*n+1, 4*n+4)
            join(4*n+2, 4*n+7)
            n += 1
        prev_right = 4*n+2
        n += 1

    def trace(port):
        visited = set()
        for _ in range(2*n):
            i,j = divmod(port,4)
            visited.add(i)
            out = 4*i + pair[state[i]][j]
            if out not in links:
                return out, visited
            port = links[out]
        raise AssertionError("strand failed to exit")

    counts = [[0,0,0] for _ in range(n+1)]
    for state in product(range(3),repeat=n):
        end, a = trace(0)
        row = counts[state.count(2)]
        if end == prev_left:
            row[0] += 1
        else:
            other, b = trace(prev_left)
            assert {end, other} == {top_right, prev_right}
            row[1] += int(bool(a & b))
            row[2] += int(end == top_right)
    return counts

def verify(lengths):
    n = sum(lengths)
    counts = enumerate_stack(lengths)
    # n+1 distinct samples determine polynomials of degree at most n.
    for j in range(1,n+2):
        p = F(j,2*(n+1))
        v,m,h = (sum(row[i]*p**(n-x)*(1-2*p)**x
                     for x,row in enumerate(counts)) for i in range(3))
        u = [((1-p)**r+(3*p-1)**r)/2 for r in lengths]
        q = prod(1-a for a in u)
        assert h == 1-q
        parity = prod(2*(1-(1-p)**r)+a-1 for r,a in zip(lengths,u))
        assert v == (q+parity)/2
        one = q*sum(a/(1-a) for a in u)
        assert m == one+q-v
        if all(lengths.count(r)%2 == 0 for r in set(lengths)):
            assert q/2 <= v <= q and one <= m <= one+q
    print(lengths, 3**n, 'assignments,', n+1, 'exact evaluations: PASS')
    return 3**n

if __name__ == '__main__':
    cases = [(r,) for r in range(1,9)]
    cases += [(1,1),(2,2),(1,1,2,2),(1,2,1,2),(1,1,4,4),
              (2,1,2,1,2,2),(2,2,2,2),(4,4),(1,)*8]
    print('Total assignments:',sum(map(verify,cases)))
