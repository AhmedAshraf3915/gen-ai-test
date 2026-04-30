const { performance } = require('node:perf_hooks');
const { quickSort, quickSortOptimized } = require('./quickSortAlgorithms');

function buildDataset(size) {
	return Array.from({ length: size }, (_, index) => (index * 73) % size);
}

function measure(name, sortFn, values) {
	const input = values.slice();
	const start = performance.now();
	const sorted = sortFn(input);
	const end = performance.now();

	return {
		name,
		timeMs: end - start,
		isSorted: sorted.every((value, index, array) => index === 0 || array[index - 1] <= value),
	};
}

function measureBuiltIn(values) {
	const input = values.slice();
	const start = performance.now();
	const sorted = input.sort((left, right) => left - right);
	const end = performance.now();

	return {
		name: 'builtInSort',
		timeMs: end - start,
		isSorted: sorted.every((value, index, array) => index === 0 || array[index - 1] <= value),
	};
}

function run() {
	const datasetSizes = [1_000, 10_000, 25_000];

	for (const size of datasetSizes) {
		const dataset = buildDataset(size);
		const results = [
			measure('quickSort', quickSort, dataset),
			measure('quickSortOptimized', quickSortOptimized, dataset),
			measureBuiltIn(dataset),
		];

		console.log(`\nDataset size: ${size}`);
		for (const result of results) {
			console.log(`${result.name}: ${result.timeMs.toFixed(3)} ms | sorted=${result.isSorted}`);
		}
	}
}

run();
