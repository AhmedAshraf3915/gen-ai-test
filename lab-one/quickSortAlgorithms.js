function quickSort(arr) {
	if (!Array.isArray(arr)) {
		throw new TypeError('Input must be an array');
	}

	const values = arr.slice();

	function sort(low, high) {
		if (low >= high) {
			return;
		}

		const pivotIndex = Math.floor((low + high) / 2);
		const pivotValue = values[pivotIndex];
		let left = low;
		let right = high;

		while (left <= right) {
			while (values[left] < pivotValue) {
				left++;
			}
			while (values[right] > pivotValue) {
				right--;
			}
			if (left <= right) {
				[values[left], values[right]] = [values[right], values[left]];
				left++;
				right--;
			}
		}

		sort(low, right);
		sort(left, high);
	}

	sort(0, values.length - 1);
	return values;
}

function quickSortOptimized(arr) {
	if (!Array.isArray(arr)) {
		throw new TypeError('Input must be an array');
	}

	const values = arr.slice();

	function insertionSort(low, high) {
		for (let index = low + 1; index <= high; index++) {
			const value = values[index];
			let position = index - 1;

			while (position >= low && values[position] > value) {
				values[position + 1] = values[position];
				position--;
			}

			values[position + 1] = value;
		}
	}

	function sort(low, high) {
		while (low < high) {
			if (high - low <= 10) {
				insertionSort(low, high);
				return;
			}

			const middle = Math.floor((low + high) / 2);
			const pivotValue = values[middle];
			let left = low;
			let right = high;

			while (left <= right) {
				while (values[left] < pivotValue) {
					left++;
				}
				while (values[right] > pivotValue) {
					right--;
				}
				if (left <= right) {
					[values[left], values[right]] = [values[right], values[left]];
					left++;
					right--;
				}
			}

			if (right - low < high - left) {
				sort(low, right);
				low = left;
			} else {
				sort(left, high);
				high = right;
			}
		}
	}

	sort(0, values.length - 1);
	return values;
}

const quickSortAlgorithms = {
	quickSort,
	quickSortOptimized,
};

if (typeof module !== 'undefined' && module.exports) {
	module.exports = quickSortAlgorithms;
}

if (typeof globalThis !== 'undefined') {
	globalThis.QuickSortAlgorithms = quickSortAlgorithms;
}