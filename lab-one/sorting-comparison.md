# Quick Sort Compared with Other Sorting Algorithms

## Quick Sort

Quick Sort is a divide-and-conquer algorithm that partitions the input around a pivot and recursively sorts the left and right partitions.

- Best case time complexity: `O(n log n)`
- Average case time complexity: `O(n log n)`
- Worst case time complexity: `O(n^2)`
- Space complexity: `O(log n)` on average because of recursion, `O(n)` in the worst case
- Stability: not stable in its standard in-place form

## Merge Sort

Merge Sort splits the input into halves, sorts each half, and then merges the results.

- Best case time complexity: `O(n log n)`
- Average case time complexity: `O(n log n)`
- Worst case time complexity: `O(n log n)`
- Space complexity: `O(n)`
- Stability: stable

Merge Sort is predictable and stable, but it needs extra memory, so it is usually less space-efficient than Quick Sort.

## Heap Sort

Heap Sort builds a heap structure and repeatedly extracts the largest or smallest element.

- Best case time complexity: `O(n log n)`
- Average case time complexity: `O(n log n)`
- Worst case time complexity: `O(n log n)`
- Space complexity: `O(1)` for the in-place version
- Stability: not stable

Heap Sort has strong worst-case guarantees and low memory use, but it is often slower in practice than well-tuned Quick Sort because of poorer cache locality.

## Built-in Sorting Methods

In JavaScript, `Array.prototype.sort()` is the built-in sorting method.

- Time complexity: implementation-dependent, but commonly optimized with `O(n log n)` behavior for general cases
- Space complexity: implementation-dependent
- Stability: modern JavaScript engines generally use stable sorts

The built-in sort is usually the best practical choice for production code because it is heavily optimized in the engine. Quick Sort is still useful for learning and for comparing algorithmic tradeoffs.

## Quick Sort vs the Others

- Quick Sort is usually very fast in practice and uses little extra memory.
- Merge Sort is better when stability matters.
- Heap Sort is better when worst-case guarantees and low memory use matter.
- Built-in sorting is best when you want a reliable, optimized standard library solution.

## Quick Sort Variant Used in This Project

The project includes two versions:

- `quickSort`: classic partition-based Quick Sort.
- `quickSortOptimized`: a version that switches to insertion sort for tiny partitions and reduces recursion depth by processing the smaller partition first.

That optimization improves practical performance on small or partially sorted inputs.
