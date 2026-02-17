/**
 * Sorting Algorithms Comparison Suite
 * Contains: QuickSort, MergeSort, HeapSort, and utility functions
 */

// ============================================
// 1. QUICK SORT
// ============================================

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
  }
  return arr;
}

// ============================================
// 2. MERGE SORT
// ============================================

function merge(left, right) {
  const result = [];
  let i = 0,
    j = 0;

  while (i < left.length && j < right.length) {
    // Handle objects with 'value' property (for stability tests)
    const leftVal =
      typeof left[i] === "object" && left[i].value !== undefined
        ? left[i].value
        : left[i];
    const rightVal =
      typeof right[j] === "object" && right[j].value !== undefined
        ? right[j].value
        : right[j];

    if (leftVal <= rightVal) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

// In-place MergeSort
function mergeInPlace(arr, left, mid, right) {
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);

  let i = 0,
    j = 0,
    k = left;

  while (i < leftArr.length && j < rightArr.length) {
    // Handle objects with 'value' property
    const leftVal =
      typeof leftArr[i] === "object" && leftArr[i].value !== undefined
        ? leftArr[i].value
        : leftArr[i];
    const rightVal =
      typeof rightArr[j] === "object" && rightArr[j].value !== undefined
        ? rightArr[j].value
        : rightArr[j];

    if (leftVal <= rightVal) {
      arr[k++] = leftArr[i++];
    } else {
      arr[k++] = rightArr[j++];
    }
  }

  while (i < leftArr.length) arr[k++] = leftArr[i++];
  while (j < rightArr.length) arr[k++] = rightArr[j++];
}

function mergeSortInPlace(arr, left = 0, right = arr.length - 1) {
  if (left < right) {
    const mid = Math.floor((left + right) / 2);
    mergeSortInPlace(arr, left, mid);
    mergeSortInPlace(arr, mid + 1, right);
    mergeInPlace(arr, left, mid, right);
  }
  return arr;
}

// ============================================
// 3. HEAP SORT
// ============================================

function heapify(arr, n, i) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }

  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}

function heapSort(arr) {
  const n = arr.length;

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }

  return arr;
}

// ============================================
// 4. BUILT-IN SORT
// ============================================

function builtInSort(arr) {
  return arr.sort((a, b) => {
    // Handle objects with 'value' property (for stability tests)
    if (typeof a === "object" && a.value !== undefined) {
      return a.value - b.value;
    }
    // Handle numbers
    return a - b;
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Generate test data with various patterns
 */
function generateTestData(size, type = "random") {
  switch (type) {
    case "random":
      return Array.from({ length: size }, () =>
        Math.floor(Math.random() * size),
      );

    case "sorted":
      return Array.from({ length: size }, (_, i) => i);

    case "reversed":
      return Array.from({ length: size }, (_, i) => size - i);

    case "nearly-sorted":
      const arr = Array.from({ length: size }, (_, i) => i);
      // Swap 5% of elements
      for (let i = 0; i < size * 0.05; i++) {
        const a = Math.floor(Math.random() * size);
        const b = Math.floor(Math.random() * size);
        [arr[a], arr[b]] = [arr[b], arr[a]];
      }
      return arr;

    case "duplicates":
      return Array.from({ length: size }, () => Math.floor(Math.random() * 10));

    case "few-unique":
      const unique = [1, 5, 10, 15, 20];
      return Array.from(
        { length: size },
        () => unique[Math.floor(Math.random() * unique.length)],
      );

    default:
      return Array.from({ length: size }, () =>
        Math.floor(Math.random() * size),
      );
  }
}

/**
 * Benchmark a sorting function
 */
function benchmark(sortFunc, arr, name) {
  const copy = [...arr];
  const start = performance.now();
  sortFunc(copy);
  const end = performance.now();

  const isSorted = copy.every((val, i, arr) => i === 0 || arr[i - 1] <= val);

  return {
    name,
    time: (end - start).toFixed(4),
    timeMs: end - start,
    sorted: isSorted,
    size: arr.length,
  };
}

// ============================================
// EXPORTS
// ============================================

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    quickSort,
    mergeSort,
    mergeSortInPlace,
    heapSort,
    builtInSort,
    generateTestData,
    benchmark,
    partition,
    heapify,
  };
}
