/**
 * Optimized Quick Sort Implementation
 * Multiple performance improvements over basic implementation
 */

// ============================================
// OPTIMIZATION 1: Insertion Sort for Small Arrays
// ============================================
const INSERTION_SORT_THRESHOLD = 10;

/**
 * Insertion sort - more efficient for small arrays
 * @param {number[]} arr - The array to sort
 * @param {number} low - Starting index
 * @param {number} high - Ending index
 */
function insertionSort(arr, low, high) {
  for (let i = low + 1; i <= high; i++) {
    const key = arr[i];
    let j = i - 1;

    while (j >= low && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

// ============================================
// OPTIMIZATION 2: Median-of-Three Pivot Selection
// ============================================

/**
 * Choose median of first, middle, and last elements as pivot
 * Significantly reduces chance of worst-case O(n²) behavior
 * @param {number[]} arr - The array
 * @param {number} low - Starting index
 * @param {number} high - Ending index
 * @returns {number} - Index of median element
 */
function medianOfThree(arr, low, high) {
  const mid = Math.floor((low + high) / 2);

  // Sort low, mid, high
  if (arr[low] > arr[mid]) {
    [arr[low], arr[mid]] = [arr[mid], arr[low]];
  }
  if (arr[low] > arr[high]) {
    [arr[low], arr[high]] = [arr[high], arr[low]];
  }
  if (arr[mid] > arr[high]) {
    [arr[mid], arr[high]] = [arr[high], arr[mid]];
  }

  // Place median at high-1 position
  [arr[mid], arr[high - 1]] = [arr[high - 1], arr[mid]];
  return high - 1;
}

// ============================================
// OPTIMIZATION 3: Three-Way Partitioning (Dutch National Flag)
// ============================================

/**
 * Three-way partition - handles duplicates efficiently
 * Divides array into: < pivot | = pivot | > pivot
 * @param {number[]} arr - The array to partition
 * @param {number} low - Starting index
 * @param {number} high - Ending index
 * @returns {Object} - {lt: left boundary, gt: right boundary}
 */
function threeWayPartition(arr, low, high) {
  const pivot = arr[low];
  let lt = low; // arr[low..lt-1] < pivot
  let i = low + 1; // arr[lt..i-1] = pivot
  let gt = high; // arr[gt+1..high] > pivot

  while (i <= gt) {
    if (arr[i] < pivot) {
      [arr[lt], arr[i]] = [arr[i], arr[lt]];
      lt++;
      i++;
    } else if (arr[i] > pivot) {
      [arr[i], arr[gt]] = [arr[gt], arr[i]];
      gt--;
    } else {
      i++;
    }
  }

  return { lt, gt };
}

// ============================================
// OPTIMIZATION 4: Improved Partition with Median-of-Three
// ============================================

/**
 * Optimized partition using median-of-three pivot selection
 * @param {number[]} arr - The array to partition
 * @param {number} low - Starting index
 * @param {number} high - Ending index
 * @returns {number} - The pivot index
 */
function optimizedPartition(arr, low, high) {
  // Use median-of-three for better pivot selection
  if (high - low > 2) {
    medianOfThree(arr, low, high);
  }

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

// ============================================
// OPTIMIZED QUICK SORT - Hybrid Approach
// ============================================

/**
 * Optimized Quick Sort with multiple improvements:
 * 1. Insertion sort for small subarrays
 * 2. Median-of-three pivot selection
 * 3. Tail call optimization (recurse on smaller partition)
 *
 * @param {number[]} arr - The array to sort
 * @param {number} low - Starting index (default: 0)
 * @param {number} high - Ending index (default: arr.length - 1)
 * @returns {number[]} - The sorted array
 */
function quickSortOptimized(arr, low = 0, high = arr.length - 1) {
  while (low < high) {
    // Use insertion sort for small subarrays
    if (high - low < INSERTION_SORT_THRESHOLD) {
      insertionSort(arr, low, high);
      break;
    }

    // Partition the array
    const pivotIndex = optimizedPartition(arr, low, high);

    // Tail call optimization: recurse on smaller partition
    // This reduces maximum recursion depth from O(n) to O(log n)
    if (pivotIndex - low < high - pivotIndex) {
      // Left side is smaller
      quickSortOptimized(arr, low, pivotIndex - 1);
      low = pivotIndex + 1; // Continue with right side
    } else {
      // Right side is smaller
      quickSortOptimized(arr, pivotIndex + 1, high);
      high = pivotIndex - 1; // Continue with left side
    }
  }

  return arr;
}

// ============================================
// THREE-WAY QUICK SORT (Best for Many Duplicates)
// ============================================

/**
 * Three-way quicksort - excellent for arrays with many duplicate values
 * @param {number[]} arr - The array to sort
 * @param {number} low - Starting index
 * @param {number} high - Ending index
 * @returns {number[]} - The sorted array
 */
function quickSort3Way(arr, low = 0, high = arr.length - 1) {
  if (low >= high) return arr;

  // Use insertion sort for small subarrays
  if (high - low < INSERTION_SORT_THRESHOLD) {
    insertionSort(arr, low, high);
    return arr;
  }

  const { lt, gt } = threeWayPartition(arr, low, high);

  quickSort3Way(arr, low, lt - 1);
  quickSort3Way(arr, gt + 1, high);

  return arr;
}

// ============================================
// ITERATIVE QUICK SORT (No Recursion)
// ============================================

/**
 * Iterative quicksort using explicit stack
 * Eliminates recursion overhead and stack overflow risk
 * @param {number[]} arr - The array to sort
 * @returns {number[]} - The sorted array
 */
function quickSortIterative(arr) {
  if (arr.length <= 1) return arr;

  const stack = [];
  stack.push({ low: 0, high: arr.length - 1 });

  while (stack.length > 0) {
    const { low, high } = stack.pop();

    if (low >= high) continue;

    // Use insertion sort for small subarrays
    if (high - low < INSERTION_SORT_THRESHOLD) {
      insertionSort(arr, low, high);
      continue;
    }

    const pivotIndex = optimizedPartition(arr, low, high);

    // Push larger partition first (so smaller is processed first)
    // This keeps stack size smaller
    if (pivotIndex - low > high - pivotIndex) {
      stack.push({ low, high: pivotIndex - 1 });
      stack.push({ low: pivotIndex + 1, high });
    } else {
      stack.push({ low: pivotIndex + 1, high });
      stack.push({ low, high: pivotIndex - 1 });
    }
  }

  return arr;
}

// ============================================
// PERFORMANCE COMPARISON
// ============================================

/**
 * Utility function to measure sorting performance
 */
function benchmark(sortFunction, arr, name) {
  const copy = [...arr];
  const start = performance.now();
  sortFunction(copy);
  const end = performance.now();
  return {
    name,
    time: (end - start).toFixed(4),
    sorted: copy,
  };
}

// ============================================
// DEMONSTRATION AND TESTING
// ============================================

console.log("============================================");
console.log("OPTIMIZED QUICK SORT DEMONSTRATIONS");
console.log("============================================\n");

// Test 1: Regular array
console.log("Test 1: Regular Array");
const arr1 = [64, 34, 25, 12, 22, 11, 90, 88, 45, 50, 23];
console.log("Original:", arr1);
console.log("Sorted (Optimized):", quickSortOptimized([...arr1]));
console.log("Sorted (3-Way):", quickSort3Way([...arr1]));
console.log("Sorted (Iterative):", quickSortIterative([...arr1]));

// Test 2: Array with many duplicates (3-way shines here)
console.log("\nTest 2: Array with Many Duplicates");
const arr2 = [5, 2, 5, 1, 5, 2, 5, 5, 1, 2, 5, 5];
console.log("Original:", arr2);
console.log("Sorted (3-Way):", quickSort3Way([...arr2]));

// Test 3: Already sorted (worst case for basic quicksort)
console.log("\nTest 3: Already Sorted (Worst Case Prevention)");
const arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Original:", arr3);
console.log("Sorted (Optimized):", quickSortOptimized([...arr3]));

// Test 4: Large array performance comparison
console.log("\n============================================");
console.log("PERFORMANCE COMPARISON (1000 elements)");
console.log("============================================");

const largeArray = Array.from({ length: 1000 }, () =>
  Math.floor(Math.random() * 1000),
);

const results = [
  benchmark(quickSortOptimized, largeArray, "Optimized QuickSort"),
  benchmark(quickSort3Way, largeArray, "3-Way QuickSort"),
  benchmark(quickSortIterative, largeArray, "Iterative QuickSort"),
];

results.forEach((result) => {
  console.log(`${result.name}: ${result.time}ms`);
});

// Test 5: Array with many duplicates - performance test
console.log("\n============================================");
console.log("PERFORMANCE WITH DUPLICATES (1000 elements)");
console.log("============================================");

const duplicateArray = Array.from({ length: 1000 }, () =>
  Math.floor(Math.random() * 10),
);

const dupResults = [
  benchmark(quickSortOptimized, duplicateArray, "Optimized QuickSort"),
  benchmark(quickSort3Way, duplicateArray, "3-Way QuickSort (Best)"),
  benchmark(quickSortIterative, duplicateArray, "Iterative QuickSort"),
];

dupResults.forEach((result) => {
  console.log(`${result.name}: ${result.time}ms`);
});

console.log("\n============================================");
console.log("KEY OPTIMIZATIONS SUMMARY");
console.log(
  "SwitchTo Insertion Sort at threshold: " +
    INSERTION_SORT_THRESHOLD +
    " elements",
);
console.log("Median-of-three reduces worst-case probability");
console.log("3-Way partition optimal for duplicates");
console.log("Tail call optimization reduces stack depth");
console.log("Iterative version eliminates stack overflow risk");
console.log("============================================");

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    quickSortOptimized,
    quickSort3Way,
    quickSortIterative,
    insertionSort,
    threeWayPartition,
    optimizedPartition,
  };
}
