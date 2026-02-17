/**
 * Quick Sort Algorithm Implementation
 * Time Complexity: O(n log n) average, O(n²) worst case
 * Space Complexity: O(log n) due to recursion stack
 */

/**
 * Partitions the array and returns the pivot index
 * @param {number[]} arr - The array to partition
 * @param {number} low - Starting index
 * @param {number} high - Ending index
 * @returns {number} - The pivot index
 */
function partition(arr, low, high) {
  // Choose the rightmost element as pivot
  const pivot = arr[high];

  // Index of smaller element
  let i = low - 1;

  // Traverse through array and move smaller elements to left
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      // Swap elements
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  // Place pivot in correct position
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

  return i + 1;
}

/**
 * Quick Sort function - sorts array in place
 * @param {number[]} arr - The array to sort
 * @param {number} low - Starting index (default: 0)
 * @param {number} high - Ending index (default: arr.length - 1)
 * @returns {number[]} - The sorted array
 */
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    // Get partition index
    const pivotIndex = partition(arr, low, high);

    // Recursively sort elements before and after partition
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
  }

  return arr;
}

// Example usage
const array1 = [64, 34, 25, 12, 22, 11, 90];
console.log("Original array:", array1);
console.log("Sorted array:", quickSort(array1));

const array2 = [5, 2, 8, 1, 9, 3, 7, 4, 6];
console.log("\nOriginal array:", array2);
console.log("Sorted array:", quickSort([...array2])); // Using spread to keep original

const array3 = [1];
console.log("\nSingle element array:", quickSort(array3));

const array4 = [3, 3, 3, 3];
console.log("\nArray with duplicates:", quickSort(array4));

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = { quickSort, partition };
}
