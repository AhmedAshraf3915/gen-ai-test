# Quick Sort Demo

This folder contains a small quick sort example set with a reusable algorithm file, a Node.js entry point, and a browser demo.

## Files

- `quickSortAlgorithms.js`: shared implementation for `quickSort` and `quickSortOptimized`.
- `quickSortDemo.html`: browser markup for the interactive demo.
- `styles.css`: shared styling for the demo layout and animated bars.
- `quickSortDemo.js`: browser logic for parsing input, animation, and sound.
- `sorting-comparison.md`: complexity comparison with Merge Sort, Heap Sort, and built-in sorting.
- `quickSort.test.js`: unit tests using Node.js built-in test runner.
- `benchmark.js`: simple performance benchmark against the built-in sort.
- `development-summary.md`: summary of Copilot assistance, learnings, and performance notes.

## Algorithms

### `quickSort`

Uses the classic quick sort approach:

1. Pick the middle element as the pivot.
2. Move two pointers inward from both sides.
3. Swap out-of-place values.
4. Recursively sort the left and right partitions.

### `quickSortOptimized`

Uses the same partitioning strategy, but adds two performance improvements:

1. Switches to insertion sort for small partitions.
2. Reorders recursion so the smaller partition is processed first, which helps reduce call stack depth.

## Debugging Notes

- The browser demo validates input and shows errors when the user enters non-numeric values.
- Both functions return a new sorted array copy, so the original input is preserved in the UI.
- The browser demo animates the partition and swap flow visually so you can follow the sort step by step.
- Sound is optional and can be toggled off in the browser UI.

## Demo Preview

![Quick sort demo animation](assets/quickSortDemo.gif)

## How to Run

### Run Tests

Use Node's built-in test runner:

```bash
node --test quickSort.test.js
```

### Run Benchmark

Compare Quick Sort with the built-in sort:

```bash
node benchmark.js
```

### Read the Comparison

See [sorting-comparison.md](sorting-comparison.md) for the algorithm comparison and complexity analysis.

### Read the Summary

See [development-summary.md](development-summary.md) for how Copilot assisted in the work and what was learned.

## Browser Demo

### In the Browser

Open `quickSortDemo.html` in a browser, enter numbers separated by commas or spaces, and choose one of the sort buttons.
