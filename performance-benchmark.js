/**
 * Performance Benchmarking Suite
 * Comprehensive performance testing for sorting algorithms
 *
 * Usage: node performance-benchmark.js
 */

// Import sorting algorithms
const { quickSort } = require("./quickSort");
const {
  mergeSort,
  heapSort,
  builtInSort,
  generateTestData,
} = require("./sorting-algorithms-comparison");

// Import optimized QuickSort variants
let quickSortOptimized, quickSort3Way, quickSortIterative;
try {
  const optimized = require("./quickSort-optimized");
  quickSortOptimized = optimized.quickSortOptimized;
  quickSort3Way = optimized.quickSort3Way;
  quickSortIterative = optimized.quickSortIterative;
} catch (e) {
  console.log("⚠️  Optimized implementations not found, using basic only");
}

// ============================================
// BENCHMARKING UTILITIES
// ============================================

/**
 * High-precision timer using performance.now()
 * Returns time in milliseconds with sub-millisecond precision
 */
class PerformanceTimer {
  constructor() {
    this.startTime = 0;
    this.endTime = 0;
  }

  start() {
    this.startTime = performance.now();
  }

  stop() {
    this.endTime = performance.now();
    return this.elapsed();
  }

  elapsed() {
    return this.endTime - this.startTime;
  }
}

/**
 * Run a sorting function multiple times and collect statistics
 * @param {Function} sortFunc - The sorting function to benchmark
 * @param {Array} testData - The array to sort
 * @param {number} iterations - Number of times to run the test
 * @returns {Object} - Statistics object
 */
function runBenchmark(sortFunc, testData, iterations = 5) {
  const times = [];
  const timer = new PerformanceTimer();

  // Warm-up run (not counted)
  sortFunc([...testData]);

  // Actual benchmark runs
  for (let i = 0; i < iterations; i++) {
    const dataCopy = [...testData];

    timer.start();
    sortFunc(dataCopy);
    const elapsed = timer.stop();

    times.push(elapsed);
  }

  // Calculate statistics
  const sum = times.reduce((a, b) => a + b, 0);
  const avg = sum / times.length;
  const min = Math.min(...times);
  const max = Math.max(...times);

  // Calculate standard deviation
  const variance =
    times.reduce((acc, time) => acc + Math.pow(time - avg, 2), 0) /
    times.length;
  const stdDev = Math.sqrt(variance);

  return {
    times,
    average: avg,
    min,
    max,
    stdDev,
    iterations,
  };
}

/**
 * Compare multiple sorting algorithms
 * @param {Array} algorithms - Array of {name, func} objects
 * @param {Array} testData - The array to sort
 * @param {number} iterations - Number of runs per algorithm
 * @returns {Array} - Array of results
 */
function compareAlgorithms(algorithms, testData, iterations = 5) {
  console.log(
    `\n📊 Testing with ${testData.length} elements (${iterations} iterations each)...`,
  );

  const results = [];

  algorithms.forEach(({ name, func }) => {
    try {
      const stats = runBenchmark(func, testData, iterations);
      results.push({
        name,
        ...stats,
      });
      console.log(`   ✓ ${name} completed`);
    } catch (error) {
      console.log(`   ✗ ${name} failed: ${error.message}`);
    }
  });

  return results;
}

/**
 * Display results in a formatted table
 * @param {Array} results - Array of benchmark results
 * @param {string} title - Title for the results table
 */
function displayResults(results, title) {
  console.log(`\n${"=".repeat(80)}`);
  console.log(`${title}`);
  console.log(`${"=".repeat(80)}`);

  // Sort by average time
  const sorted = [...results].sort((a, b) => a.average - b.average);

  // Find the fastest time for comparison
  const fastestTime = sorted[0].average;

  // Table header
  console.log(
    "\n┌─────────────────────────────┬──────────┬──────────┬──────────┬──────────┬─────────┐",
  );
  console.log(
    "│ Algorithm                   │ Min (ms) │ Avg (ms) │ Max (ms) │ StdDev   │ vs.Fast │",
  );
  console.log(
    "├─────────────────────────────┼──────────┼──────────┼──────────┼──────────┼─────────┤",
  );

  // Table rows
  sorted.forEach((result, index) => {
    const name = result.name.padEnd(27);
    const min = result.min.toFixed(3).padStart(8);
    const avg = result.average.toFixed(3).padStart(8);
    const max = result.max.toFixed(3).padStart(8);
    const stdDev = result.stdDev.toFixed(3).padStart(8);
    const ratio = (result.average / fastestTime).toFixed(2).padStart(7);

    const medal =
      index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : "  ";

    console.log(
      `│ ${medal} ${name} │ ${min} │ ${avg} │ ${max} │ ${stdDev} │ ${ratio}x │`,
    );
  });

  console.log(
    "└─────────────────────────────┴──────────┴──────────┴──────────┴──────────┴─────────┘",
  );

  // Performance insights
  console.log("\n💡 Performance Insights:");
  console.log(
    `   • Fastest: ${sorted[0].name} (${sorted[0].average.toFixed(3)}ms avg)`,
  );
  console.log(
    `   • Slowest: ${sorted[sorted.length - 1].name} (${sorted[sorted.length - 1].average.toFixed(3)}ms avg)`,
  );

  const speedup = sorted[sorted.length - 1].average / sorted[0].average;
  console.log(`   • Speed difference: ${speedup.toFixed(2)}x faster`);

  // Most consistent (lowest std dev)
  const mostConsistent = [...sorted].sort((a, b) => a.stdDev - b.stdDev)[0];
  console.log(
    `   • Most consistent: ${mostConsistent.name} (σ=${mostConsistent.stdDev.toFixed(3)}ms)`,
  );
}

/**
 * Display comparison chart (ASCII bar chart)
 * @param {Array} results - Array of benchmark results
 */
function displayChart(results) {
  console.log("\n📈 Performance Comparison Chart:");
  console.log("─".repeat(80));

  const sorted = [...results].sort((a, b) => a.average - b.average);
  const maxTime = Math.max(...sorted.map((r) => r.average));
  const maxBarLength = 50;

  sorted.forEach((result, index) => {
    const barLength = Math.round((result.average / maxTime) * maxBarLength);
    const bar = "█".repeat(barLength);
    const medal =
      index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : "  ";

    console.log(
      `${medal} ${result.name.padEnd(25)} │${bar} ${result.average.toFixed(2)}ms`,
    );
  });
  console.log("─".repeat(80));
}

// ============================================
// TEST SCENARIOS
// ============================================

/**
 * Run comprehensive benchmarks across multiple scenarios
 */
function runComprehensiveBenchmarks() {
  console.log("\n");
  console.log(
    "╔════════════════════════════════════════════════════════════════╗",
  );
  console.log(
    "║         SORTING ALGORITHMS PERFORMANCE BENCHMARK SUITE          ║",
  );
  console.log(
    "║              QuickSort vs Built-in Sort Comparison              ║",
  );
  console.log(
    "╚════════════════════════════════════════════════════════════════╝",
  );

  // Define algorithms to test
  const algorithms = [
    { name: "QuickSort (Basic)", func: quickSort },
    { name: "Built-in Sort (Timsort)", func: builtInSort },
    { name: "MergeSort", func: mergeSort },
    { name: "HeapSort", func: heapSort },
  ];

  // Add optimized versions if available
  if (quickSortOptimized) {
    algorithms.push(
      { name: "QuickSort (Optimized)", func: quickSortOptimized },
      { name: "QuickSort (3-Way)", func: quickSort3Way },
      { name: "QuickSort (Iterative)", func: quickSortIterative },
    );
  }

  // Test scenarios
  const scenarios = [
    {
      name: "Small Array (100 elements)",
      data: generateTestData(100, "random"),
      iterations: 100,
    },
    {
      name: "Medium Array (1,000 elements)",
      data: generateTestData(1000, "random"),
      iterations: 50,
    },
    {
      name: "Large Array (10,000 elements)",
      data: generateTestData(10000, "random"),
      iterations: 20,
    },
    {
      name: "Very Large Array (50,000 elements)",
      data: generateTestData(50000, "random"),
      iterations: 10,
    },
    {
      name: "Already Sorted (1,000 elements)",
      data: generateTestData(1000, "sorted"),
      iterations: 50,
    },
    {
      name: "Reverse Sorted (1,000 elements)",
      data: generateTestData(1000, "reversed"),
      iterations: 50,
    },
    {
      name: "Many Duplicates (1,000 elements)",
      data: generateTestData(1000, "duplicates"),
      iterations: 50,
    },
    {
      name: "Nearly Sorted (1,000 elements)",
      data: generateNearlySorted(1000, 10),
      iterations: 50,
    },
  ];

  // Run all scenarios
  const allResults = [];

  scenarios.forEach(({ name, data, iterations }) => {
    const results = compareAlgorithms(algorithms, data, iterations);
    displayResults(results, name);
    displayChart(results);
    allResults.push({ scenario: name, results });
  });

  // Generate summary report
  generateSummaryReport(allResults);
}

/**
 * Generate a nearly sorted array (mostly sorted with some random swaps)
 * @param {number} size - Array size
 * @param {number} swaps - Number of random swaps to make
 * @returns {Array} - Nearly sorted array
 */
function generateNearlySorted(size, swaps) {
  const arr = Array.from({ length: size }, (_, i) => i);

  for (let i = 0; i < swaps; i++) {
    const idx1 = Math.floor(Math.random() * size);
    const idx2 = Math.floor(Math.random() * size);
    [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
  }

  return arr;
}

/**
 * Generate summary report across all test scenarios
 * @param {Array} allResults - Results from all scenarios
 */
function generateSummaryReport(allResults) {
  console.log("\n");
  console.log(
    "╔════════════════════════════════════════════════════════════════╗",
  );
  console.log(
    "║                      SUMMARY REPORT                             ║",
  );
  console.log(
    "╚════════════════════════════════════════════════════════════════╝",
  );

  // Calculate win counts
  const winCounts = {};

  allResults.forEach(({ scenario, results }) => {
    const sorted = [...results].sort((a, b) => a.average - b.average);
    const winner = sorted[0].name;
    winCounts[winner] = (winCounts[winner] || 0) + 1;
  });

  console.log("\n🏆 Overall Winners:");
  const sortedWinners = Object.entries(winCounts).sort((a, b) => b[1] - a[1]);

  sortedWinners.forEach(([name, count], index) => {
    const medal =
      index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : "  ";
    const percentage = ((count / allResults.length) * 100).toFixed(1);
    console.log(
      `   ${medal} ${name.padEnd(30)} ${count}/${allResults.length} wins (${percentage}%)`,
    );
  });

  // Performance recommendations
  console.log("\n📋 Recommendations:");
  console.log("\n   Based on benchmark results:");

  const topPerformer = sortedWinners[0][0];

  if (topPerformer.includes("Built-in")) {
    console.log(
      "   ✓ Use JavaScript built-in sort() for general-purpose sorting",
    );
    console.log(
      "   ✓ It's highly optimized (Timsort) and handles edge cases well",
    );
    console.log(
      "   ✓ Performance is consistent across different data patterns",
    );
  } else if (topPerformer.includes("QuickSort")) {
    console.log("   ✓ QuickSort shows excellent performance in these tests");
    console.log(
      "   ✓ Consider optimized QuickSort for performance-critical code",
    );
    console.log("   ✓ Use 3-way partitioning for data with many duplicates");
  }

  console.log("\n   When to use each algorithm:");
  console.log(
    "   • QuickSort (Optimized): Best average case, in-place sorting",
  );
  console.log(
    "   • MergeSort: When stability is required, guaranteed O(n log n)",
  );
  console.log(
    "   • HeapSort: When consistent performance and in-place sorting needed",
  );
  console.log(
    "   • Built-in Sort: General purpose, well-tested, good for most cases",
  );
  console.log("   • 3-Way QuickSort: When dataset has many duplicate values");

  // Memory usage notes
  console.log("\n💾 Memory Considerations:");
  console.log("   • QuickSort: O(log n) stack space");
  console.log("   • MergeSort: O(n) extra space");
  console.log("   • HeapSort: O(1) extra space");
  console.log("   • Built-in Sort: Varies (typically O(n) worst case)");
}

/**
 * Run specific comparison test
 * @param {string} testType - Type of test to run
 */
function runSpecificTest(testType) {
  const algorithms = [
    { name: "QuickSort (Basic)", func: quickSort },
    { name: "Built-in Sort", func: builtInSort },
  ];

  if (quickSortOptimized) {
    algorithms.push({
      name: "QuickSort (Optimized)",
      func: quickSortOptimized,
    });
  }

  let testData;
  let testName;
  let iterations = 50;

  switch (testType) {
    case "small":
      testData = generateTestData(100, "random");
      testName = "Small Array Test (100 elements)";
      iterations = 100;
      break;
    case "large":
      testData = generateTestData(10000, "random");
      testName = "Large Array Test (10,000 elements)";
      iterations = 20;
      break;
    case "sorted":
      testData = generateTestData(1000, "sorted");
      testName = "Already Sorted Array Test (1,000 elements)";
      break;
    case "duplicates":
      testData = generateTestData(1000, "duplicates");
      testName = "Many Duplicates Test (1,000 elements)";
      break;
    default:
      testData = generateTestData(1000, "random");
      testName = "Random Array Test (1,000 elements)";
  }

  const results = compareAlgorithms(algorithms, testData, iterations);
  displayResults(results, testName);
  displayChart(results);
}

/**
 * Quick comparison test (faster execution)
 */
function quickComparison() {
  console.log("\n⚡ QUICK COMPARISON TEST\n");

  const sizes = [100, 500, 1000, 5000];
  const algorithms = [
    { name: "QuickSort", func: quickSort },
    { name: "Built-in Sort", func: builtInSort },
  ];

  if (quickSortOptimized) {
    algorithms.push({
      name: "QuickSort (Optimized)",
      func: quickSortOptimized,
    });
  }

  console.log(
    "┌─────────────┬──────────────────┬──────────────────┬──────────────────┐",
  );
  console.log(
    "│ Array Size  │ QuickSort (ms)   │ Built-in (ms)    │ Winner           │",
  );
  console.log(
    "├─────────────┼──────────────────┼──────────────────┼──────────────────┤",
  );

  sizes.forEach((size) => {
    const testData = generateTestData(size, "random");
    const results = [];

    algorithms.forEach(({ name, func }) => {
      const stats = runBenchmark(func, testData, 10);
      results.push({ name, time: stats.average });
    });

    const quicksortTime = results.find((r) => r.name === "QuickSort").time;
    const builtinTime = results.find((r) => r.name === "Built-in Sort").time;
    const winner =
      quicksortTime < builtinTime ? "QuickSort 🏆" : "Built-in Sort 🏆";

    console.log(
      `│ ${size.toString().padEnd(11)} │ ${quicksortTime.toFixed(3).padStart(16)} │ ${builtinTime.toFixed(3).padStart(16)} │ ${winner.padEnd(16)} │`,
    );
  });

  console.log(
    "└─────────────┴──────────────────┴──────────────────┴──────────────────┘",
  );
}

// ============================================
// MAIN EXECUTION
// ============================================

if (require.main === module) {
  // Check command line arguments
  const args = process.argv.slice(2);

  if (args.length === 0) {
    // Run comprehensive benchmarks
    runComprehensiveBenchmarks();
  } else {
    const command = args[0];

    switch (command) {
      case "quick":
        quickComparison();
        break;
      case "small":
      case "large":
      case "sorted":
      case "duplicates":
        runSpecificTest(command);
        break;
      case "help":
        console.log("\nUsage: node performance-benchmark.js [command]");
        console.log("\nCommands:");
        console.log(
          "  (none)       - Run comprehensive benchmarks (all scenarios)",
        );
        console.log(
          "  quick        - Quick comparison test with multiple sizes",
        );
        console.log("  small        - Test with small arrays (100 elements)");
        console.log(
          "  large        - Test with large arrays (10,000 elements)",
        );
        console.log("  sorted       - Test with already sorted arrays");
        console.log("  duplicates   - Test with many duplicate values");
        console.log("  help         - Show this help message\n");
        break;
      default:
        console.log(`Unknown command: ${command}`);
        console.log(
          'Run "node performance-benchmark.js help" for usage information',
        );
    }
  }
}

// Export for use in other modules
module.exports = {
  runBenchmark,
  compareAlgorithms,
  displayResults,
  displayChart,
  runComprehensiveBenchmarks,
  quickComparison,
  PerformanceTimer,
};
