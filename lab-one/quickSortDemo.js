function parseInput(value) {
	if (!value.trim()) {
		throw new Error('Please enter at least one number.');
	}

	const tokens = value.split(/[\s,]+/).filter(Boolean);
	const numbers = tokens.map((token) => {
		const parsed = Number(token);
		if (Number.isNaN(parsed)) {
			throw new Error(`"${token}" is not a valid number.`);
		}
		return parsed;
	});

	return numbers;
}

window.addEventListener('load', () => {
	const algorithms = window.QuickSortAlgorithms;
	if (!algorithms) {
		document.getElementById('debugOutput').textContent = 'Quick sort algorithms failed to load.';
		return;
	}

	const { quickSort, quickSortOptimized } = algorithms;
	const inputArray = document.getElementById('inputArray');
	const resultOutput = document.getElementById('resultOutput');
	const debugOutput = document.getElementById('debugOutput');
	const visualizer = document.getElementById('visualizer');
	const soundToggle = document.getElementById('soundToggle');
	const sampleValues = '8, 3, 7, 1, 9, 2, 5, 4, 6';
	let isAnimating = false;
	let audioContext = null;

	function renderResult(sortedValues, algorithmName, originalValues) {
		resultOutput.textContent = `${algorithmName}: [${sortedValues.join(', ')}]`;
		debugOutput.textContent = `Parsed ${originalValues.length} values successfully. Original: [${originalValues.join(', ')}]`;
	}

	function ensureAudio() {
		if (!soundToggle.checked) {
			return null;
		}

		if (!audioContext) {
			const AudioContextClass = window.AudioContext || window.webkitAudioContext;
			if (!AudioContextClass) {
				return null;
			}
			audioContext = new AudioContextClass();
		}

		if (audioContext.state === 'suspended') {
			audioContext.resume();
		}

		return audioContext;
	}

	function playTone(value, minValue, maxValue) {
		const context = ensureAudio();
		if (!context) {
			return;
		}

		const oscillator = context.createOscillator();
		const gainNode = context.createGain();
		const normalized = maxValue === minValue ? 0.5 : (value - minValue) / (maxValue - minValue);
		const frequency = 220 + normalized * 520;

		oscillator.type = 'sine';
		oscillator.frequency.value = frequency;
		gainNode.gain.value = 0.0001;

		oscillator.connect(gainNode);
		gainNode.connect(context.destination);
		oscillator.start();
		gainNode.gain.exponentialRampToValueAtTime(0.06, context.currentTime + 0.01);
		gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.12);
		oscillator.stop(context.currentTime + 0.14);
	}

	function sleep(ms) {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	function setDebug(message) {
		debugOutput.textContent = message;
	}

	function setControlsDisabled(disabled) {
		inputArray.disabled = disabled;
		document.getElementById('sortBasicBtn').disabled = disabled;
		document.getElementById('sortOptimizedBtn').disabled = disabled;
		document.getElementById('fillSampleBtn').disabled = disabled;
		document.getElementById('clearBtn').disabled = disabled;
	}

	function renderBars(values, activeIndices = [], sortedIndices = []) {
		visualizer.innerHTML = '';
		const minValue = Math.min(...values);
		const maxValue = Math.max(...values);

		values.forEach((value, index) => {
			const wrap = document.createElement('div');
			wrap.className = 'bar-wrap';

			const bar = document.createElement('div');
			bar.className = 'bar';
			if (activeIndices.includes(index)) {
				bar.classList.add('current');
			}
			if (sortedIndices.includes(index)) {
				bar.classList.add('sorted');
			}

			const numericHeight = maxValue === minValue ? 100 : 20 + ((value - minValue) / (maxValue - minValue)) * 100;
			bar.style.height = `${numericHeight}px`;
			bar.title = String(value);

			const label = document.createElement('span');
			label.className = 'bar-value';
			label.textContent = value;

			wrap.appendChild(bar);
			wrap.appendChild(label);
			visualizer.appendChild(wrap);
		});
	}

	async function animateQuickSort(values, leftBound, rightBound, sortedIndices = new Set()) {
		if (leftBound >= rightBound) {
			if (leftBound === rightBound) {
				sortedIndices.add(leftBound);
			}
			return values;
		}

		const pivotIndex = Math.floor((leftBound + rightBound) / 2);
		const pivotValue = values[pivotIndex];
		let left = leftBound;
		let right = rightBound;
		const minValue = Math.min(...values);
		const maxValue = Math.max(...values);

		while (left <= right) {
			while (values[left] < pivotValue) {
				renderBars(values, [left, pivotIndex], Array.from(sortedIndices));
				setDebug(`Comparing ${values[left]} against pivot ${pivotValue}. Moving left pointer.`);
				await sleep(180);
				left++;
			}

			while (values[right] > pivotValue) {
				renderBars(values, [right, pivotIndex], Array.from(sortedIndices));
				setDebug(`Comparing ${values[right]} against pivot ${pivotValue}. Moving right pointer.`);
				await sleep(180);
				right--;
			}

			if (left <= right) {
				setDebug(`Swapping ${values[left]} and ${values[right]}.`);
				if (left !== right) {
					playTone(values[left], minValue, maxValue);
					playTone(values[right], minValue, maxValue);
				}
				[values[left], values[right]] = [values[right], values[left]];
				renderBars(values, [left, right], Array.from(sortedIndices));
				await sleep(220);
				left++;
				right--;
			}
		}

		await animateQuickSort(values, leftBound, right, sortedIndices);
		await animateQuickSort(values, left, rightBound, sortedIndices);

		for (let index = leftBound; index <= rightBound; index++) {
			sortedIndices.add(index);
		}
		renderBars(values, [], Array.from(sortedIndices));
		return values;
	}

	async function handleSort(strategy) {
		try {
			if (isAnimating) {
				return;
			}

			const parsedValues = parseInput(inputArray.value);
			const originalValues = parsedValues.slice();
			const algorithmName = strategy === quickSort ? 'quickSort' : 'quickSortOptimized';
			isAnimating = true;
			setControlsDisabled(true);
			setDebug(`Parsed input: [${parsedValues.join(', ')}]. Starting animated ${algorithmName}...`);
			renderBars(parsedValues);
			const sortedValues = await animateQuickSort(parsedValues, 0, parsedValues.length - 1, new Set());
			renderResult(sortedValues, algorithmName, originalValues);
			renderBars(sortedValues, [], Array.from({ length: sortedValues.length }, (_, index) => index));
			setDebug(`${algorithmName} complete. The array is fully sorted.`);
		} catch (error) {
			resultOutput.textContent = 'No sorted result available.';
			debugOutput.textContent = `Debug error: ${error.message}`;
		} finally {
			isAnimating = false;
			setControlsDisabled(false);
		}
	}

	document.getElementById('sortBasicBtn').addEventListener('click', () => handleSort(quickSort));
	document.getElementById('sortOptimizedBtn').addEventListener('click', () => handleSort(quickSortOptimized));
	document.getElementById('fillSampleBtn').addEventListener('click', () => {
		inputArray.value = sampleValues;
		debugOutput.textContent = 'Loaded sample data. Click a sort button to continue.';
		resultOutput.textContent = 'No result yet.';
		renderBars(parseInput(sampleValues));
	});
	document.getElementById('clearBtn').addEventListener('click', () => {
		inputArray.value = '';
		resultOutput.textContent = 'No result yet.';
		debugOutput.textContent = 'Waiting for input...';
		visualizer.innerHTML = '';
	});

	inputArray.value = sampleValues;
	debugOutput.textContent = 'Sample data loaded. Use either sort button to test the algorithms.';
	renderBars(parseInput(sampleValues));
});