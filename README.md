# Recursion

Practice problems for recursion concepts from The Odin Project.

## Fibonacci Sequence

### Iterative (`fibs.js`)
Takes a number `n` and returns an array of the first `n` Fibonacci numbers using a `for` loop.

```
fibs(8) → [0, 1, 1, 2, 3, 5, 8, 13]
```

### Recursive (`fibsRec.js`)
Solves the same problem by calling itself with `n - 1` until it hits the base case.

```
fibsRec(8) → [0, 1, 1, 2, 3, 5, 8, 13]
```

## Merge Sort (`mergeSort.js`)

A recursive implementation of the merge sort algorithm. Splits the array in half until each sub-array has 0 or 1 elements, then merges them back in sorted order.

```
mergeSort([3, 2, 1, 13, 8, 5, 0, 1]) → [0, 1, 1, 2, 3, 5, 8, 13]
```

## Usage

```bash
node fibs.js
node fibsRec.js
node mergeSort.js
```
