const test = require('node:test');
const assert = require('node:assert/strict');
const { quickSort, quickSortOptimized } = require('./quickSortAlgorithms');

const algorithms = [
	['quickSort', quickSort],
	['quickSortOptimized', quickSortOptimized],
];

function expectSorted(sortFn, values) {
	const input = values.slice();
	const result = sortFn(input);
	const expected = values.slice().sort((left, right) => left - right);

	assert.deepStrictEqual(result, expected);
	assert.deepStrictEqual(input, values);
}

for (const [name, sortFn] of algorithms) {
	test(`${name} sorts an empty array`, () => {
		expectSorted(sortFn, []);
	});

	test(`${name} sorts an already sorted array`, () => {
		expectSorted(sortFn, [1, 2, 3, 4, 5]);
	});

	test(`${name} sorts an array with duplicates`, () => {
		expectSorted(sortFn, [3, 5, 2, 6, 1, 3, 2]);
	});

	test(`${name} sorts negative numbers and mixed values`, () => {
		expectSorted(sortFn, [10, -4, 7, 0, -12, 3]);
	});

	test(`${name} sorts a large dataset`, () => {
		const largeDataset = Array.from({ length: 1000 }, (_, index) => (index * 37) % 1000);
		expectSorted(sortFn, largeDataset);
	});

	test(`${name} throws for non-arrays`, () => {
		assert.throws(() => sortFn('3, 2, 1'), /Input must be an array/);
	});
}
