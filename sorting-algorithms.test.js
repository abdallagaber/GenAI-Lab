/**
 * Unit Tests for Sorting Algorithms
 * Testing Framework: Jest
 *
 * To run tests:
 * 1. Install Jest: npm install --save-dev jest
 * 2. Add to package.json: "scripts": { "test": "jest" }
 * 3. Run: npm test
 */

// Import sorting functions
const {
  quickSort,
  mergeSort,
  mergeSortInPlace,
  heapSort,
  builtInSort,
  generateTestData,
} = require("./sorting-algorithms-comparison");

// Import optimized QuickSort variants (if available)
let quickSortOptimized, quickSort3Way, quickSortIterative;
try {
  const optimized = require("./quickSort-optimized");
  quickSortOptimized = optimized.quickSortOptimized;
  quickSort3Way = optimized.quickSort3Way;
  quickSortIterative = optimized.quickSortIterative;
} catch (e) {
  console.log("Optimized implementations not found, skipping those tests");
}

describe("Sorting Algorithms - Basic Functionality", () => {
  const algorithms = [
    { name: "QuickSort", func: quickSort },
    { name: "MergeSort", func: mergeSort },
    { name: "MergeSort (In-Place)", func: mergeSortInPlace },
    { name: "HeapSort", func: heapSort },
    { name: "Built-in Sort", func: builtInSort },
  ];

  // Add optimized versions if available
  if (quickSortOptimized) {
    algorithms.push(
      { name: "QuickSort (Optimized)", func: quickSortOptimized },
      { name: "QuickSort (3-Way)", func: quickSort3Way },
      { name: "QuickSort (Iterative)", func: quickSortIterative },
    );
  }

  algorithms.forEach(({ name, func }) => {
    describe(name, () => {
      test("should sort an empty array", () => {
        const input = [];
        const result = func([...input]);
        expect(result).toEqual([]);
      });

      test("should sort a single element array", () => {
        const input = [42];
        const result = func([...input]);
        expect(result).toEqual([42]);
      });

      test("should sort two elements", () => {
        const input = [2, 1];
        const result = func([...input]);
        expect(result).toEqual([1, 2]);
      });

      test("should sort a small array", () => {
        const input = [5, 2, 8, 1, 9];
        const result = func([...input]);
        expect(result).toEqual([1, 2, 5, 8, 9]);
      });

      test("should sort an array with negative numbers", () => {
        const input = [3, -1, 4, -5, 2, 0];
        const result = func([...input]);
        expect(result).toEqual([-5, -1, 0, 2, 3, 4]);
      });

      test("should sort an array with duplicates", () => {
        const input = [5, 2, 8, 2, 9, 5, 1];
        const result = func([...input]);
        expect(result).toEqual([1, 2, 2, 5, 5, 8, 9]);
      });

      test("should sort an array with all identical elements", () => {
        const input = [7, 7, 7, 7, 7];
        const result = func([...input]);
        expect(result).toEqual([7, 7, 7, 7, 7]);
      });

      test("should handle already sorted array", () => {
        const input = [1, 2, 3, 4, 5];
        const result = func([...input]);
        expect(result).toEqual([1, 2, 3, 4, 5]);
      });

      test("should handle reverse sorted array", () => {
        const input = [5, 4, 3, 2, 1];
        const result = func([...input]);
        expect(result).toEqual([1, 2, 3, 4, 5]);
      });

      test("should sort array with decimals", () => {
        const input = [3.5, 1.2, 4.8, 2.1];
        const result = func([...input]);
        expect(result).toEqual([1.2, 2.1, 3.5, 4.8]);
      });

      test("should handle array with zero", () => {
        const input = [0, -1, 1, 0, 2];
        const result = func([...input]);
        expect(result).toEqual([-1, 0, 0, 1, 2]);
      });
    });
  });
});

describe("Sorting Algorithms - Edge Cases", () => {
  const algorithms = [
    { name: "QuickSort", func: quickSort },
    { name: "MergeSort", func: mergeSort },
    { name: "HeapSort", func: heapSort },
  ];

  algorithms.forEach(({ name, func }) => {
    describe(`${name} - Edge Cases`, () => {
      test("should handle very large numbers", () => {
        const input = [Number.MAX_SAFE_INTEGER, 0, Number.MIN_SAFE_INTEGER];
        const result = func([...input]);
        expect(result).toEqual([
          Number.MIN_SAFE_INTEGER,
          0,
          Number.MAX_SAFE_INTEGER,
        ]);
      });

      test("should handle array with many duplicates", () => {
        const input = [3, 1, 3, 3, 2, 3, 1, 3];
        const result = func([...input]);
        expect(result).toEqual([1, 1, 2, 3, 3, 3, 3, 3]);
      });

      test("should handle nearly sorted array", () => {
        const input = [1, 2, 3, 5, 4, 6, 7];
        const result = func([...input]);
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7]);
      });

      test("should handle array with two distinct values", () => {
        const input = [2, 1, 2, 1, 2, 1];
        const result = func([...input]);
        expect(result).toEqual([1, 1, 1, 2, 2, 2]);
      });
    });
  });
});

describe("Sorting Algorithms - Large Datasets", () => {
  const testSizes = [100, 1000, 5000];

  const algorithms = [
    { name: "QuickSort", func: quickSort },
    { name: "MergeSort", func: mergeSort },
    { name: "HeapSort", func: heapSort },
    { name: "Built-in Sort", func: builtInSort },
  ];

  if (quickSortOptimized) {
    algorithms.push({
      name: "QuickSort (Optimized)",
      func: quickSortOptimized,
    });
  }

  testSizes.forEach((size) => {
    describe(`Dataset size: ${size} elements`, () => {
      algorithms.forEach(({ name, func }) => {
        test(`${name} should sort ${size} random elements`, () => {
          const input = generateTestData(size, "random");
          const result = func([...input]);

          // Check length preserved
          expect(result.length).toBe(size);

          // Check sorted order
          for (let i = 1; i < result.length; i++) {
            expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
          }
        });

        test(`${name} should sort ${size} sorted elements`, () => {
          const input = generateTestData(size, "sorted");
          const result = func([...input]);

          expect(result.length).toBe(size);
          for (let i = 1; i < result.length; i++) {
            expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
          }
        });

        test(`${name} should sort ${size} elements with duplicates`, () => {
          const input = generateTestData(size, "duplicates");
          const result = func([...input]);

          expect(result.length).toBe(size);
          for (let i = 1; i < result.length; i++) {
            expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
          }
        });
      });
    });
  });
});

describe("Sorting Algorithms - Stability Tests", () => {
  test("MergeSort should be stable", () => {
    const input = [
      { value: 3, id: "a" },
      { value: 1, id: "b" },
      { value: 3, id: "c" },
      { value: 2, id: "d" },
    ];

    const result = mergeSort([...input]);

    // Check all values with same key maintain relative order
    expect(result[0].id).toBe("b"); // value: 1
    expect(result[1].id).toBe("d"); // value: 2
    expect(result[2].id).toBe("a"); // value: 3, first
    expect(result[3].id).toBe("c"); // value: 3, second
  });

  test("Built-in sort should be stable", () => {
    const input = [
      { value: 3, id: "a" },
      { value: 1, id: "b" },
      { value: 3, id: "c" },
      { value: 2, id: "d" },
    ];

    const result = builtInSort([...input]);

    expect(result[0].id).toBe("b");
    expect(result[1].id).toBe("d");
    expect(result[2].id).toBe("a");
    expect(result[3].id).toBe("c");
  });
});

describe("Sorting Algorithms - Correctness Verification", () => {
  const algorithms = [
    { name: "QuickSort", func: quickSort },
    { name: "MergeSort", func: mergeSort },
    { name: "HeapSort", func: heapSort },
  ];

  algorithms.forEach(({ name, func }) => {
    test(`${name} result should match built-in sort`, () => {
      const input = generateTestData(100, "random");
      const expected = [...input].sort((a, b) => a - b);
      const result = func([...input]);

      expect(result).toEqual(expected);
    });
  });
});

describe("Sorting Algorithms - Performance Characteristics", () => {
  test("QuickSort should handle sorted array (worst case scenario)", () => {
    const input = Array.from({ length: 100 }, (_, i) => i);
    const start = performance.now();
    const result = quickSort([...input]);
    const end = performance.now();

    // Should still complete (even if slow)
    expect(result.length).toBe(100);
    expect(end - start).toBeLessThan(1000); // Should complete within 1 second
  });

  if (quickSortOptimized) {
    test("Optimized QuickSort should handle sorted array efficiently", () => {
      const input = Array.from({ length: 1000 }, (_, i) => i);
      const start = performance.now();
      const result = quickSortOptimized([...input]);
      const end = performance.now();

      expect(result.length).toBe(1000);
      expect(end - start).toBeLessThan(100); // Should be much faster
    });
  }

  test("HeapSort should have consistent performance", () => {
    const randomTime = measureSort(heapSort, generateTestData(1000, "random"));
    const sortedTime = measureSort(heapSort, generateTestData(1000, "sorted"));

    // Times should be similar (not 10x different)
    expect(
      Math.max(randomTime, sortedTime) / Math.min(randomTime, sortedTime),
    ).toBeLessThan(5);
  });

  test("MergeSort should have consistent performance", () => {
    const randomTime = measureSort(mergeSort, generateTestData(1000, "random"));
    const sortedTime = measureSort(mergeSort, generateTestData(1000, "sorted"));

    expect(
      Math.max(randomTime, sortedTime) / Math.min(randomTime, sortedTime),
    ).toBeLessThan(5);
  });

  function measureSort(sortFunc, data) {
    const start = performance.now();
    sortFunc([...data]);
    return performance.now() - start;
  }
});

describe("Sorting Algorithms - Special Data Patterns", () => {
  const algorithms = [
    { name: "QuickSort", func: quickSort },
    { name: "MergeSort", func: mergeSort },
    { name: "HeapSort", func: heapSort },
  ];

  algorithms.forEach(({ name, func }) => {
    test(`${name} should handle alternating high-low pattern`, () => {
      const input = [10, 1, 9, 2, 8, 3, 7, 4, 6, 5];
      const result = func([...input]);
      expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    test(`${name} should handle sawtooth pattern`, () => {
      const input = [1, 2, 3, 1, 2, 3, 1, 2, 3];
      const result = func([...input]);
      expect(result).toEqual([1, 1, 1, 2, 2, 2, 3, 3, 3]);
    });

    test(`${name} should handle organ-pipe pattern`, () => {
      const input = [1, 2, 3, 4, 5, 4, 3, 2, 1];
      const result = func([...input]);
      expect(result).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5]);
    });
  });
});

describe("Sorting Algorithms - Boundary Value Tests", () => {
  const algorithms = [
    { name: "QuickSort", func: quickSort },
    { name: "MergeSort", func: mergeSort },
    { name: "HeapSort", func: heapSort },
  ];

  algorithms.forEach(({ name, func }) => {
    test(`${name} should handle array with Infinity`, () => {
      const input = [Infinity, 0, -Infinity, 42];
      const result = func([...input]);
      expect(result).toEqual([-Infinity, 0, 42, Infinity]);
    });

    test(`${name} should handle very small differences`, () => {
      const input = [1.0001, 1.0, 1.0002];
      const result = func([...input]);
      expect(result).toEqual([1.0, 1.0001, 1.0002]);
    });

    test(`${name} should handle mix of integers and floats`, () => {
      const input = [3, 2.5, 1, 3.5, 2];
      const result = func([...input]);
      expect(result).toEqual([1, 2, 2.5, 3, 3.5]);
    });
  });
});

describe("Sorting Algorithms - Memory and Mutation Tests", () => {
  test("QuickSort should sort in-place", () => {
    const input = [3, 1, 4, 1, 5, 9, 2, 6];
    const copy = [...input];
    quickSort(input);

    // Original array should be modified
    expect(input).not.toEqual(copy);
    expect(input).toEqual([1, 1, 2, 3, 4, 5, 6, 9]);
  });

  test("HeapSort should sort in-place", () => {
    const input = [3, 1, 4, 1, 5, 9, 2, 6];
    const copy = [...input];
    heapSort(input);

    expect(input).not.toEqual(copy);
    expect(input).toEqual([1, 1, 2, 3, 4, 5, 6, 9]);
  });

  test("MergeSort should not modify original array", () => {
    const input = [3, 1, 4, 1, 5, 9, 2, 6];
    const copy = [...input];
    const result = mergeSort(input);

    // MergeSort (non-in-place) creates new array
    expect(input).toEqual(copy); // Original unchanged
    expect(result).toEqual([1, 1, 2, 3, 4, 5, 6, 9]);
  });

  test("MergeSortInPlace should sort in-place", () => {
    const input = [3, 1, 4, 1, 5, 9, 2, 6];
    const copy = [...input];
    mergeSortInPlace(input);

    expect(input).not.toEqual(copy);
    expect(input).toEqual([1, 1, 2, 3, 4, 5, 6, 9]);
  });
});

describe("Three-Way QuickSort - Duplicate Optimization", () => {
  if (!quickSort3Way) {
    test.skip("Three-way QuickSort not available", () => {});
    return;
  }

  test("should efficiently handle many duplicates", () => {
    const input = Array(1000)
      .fill(0)
      .map(() => Math.floor(Math.random() * 5));
    const result = quickSort3Way([...input]);

    // Verify sorted
    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
    }
  });

  test("should handle all identical elements", () => {
    const input = Array(100).fill(42);
    const result = quickSort3Way([...input]);
    expect(result).toEqual(input);
  });

  test("should match regular QuickSort correctness", () => {
    const input = generateTestData(500, "duplicates");
    const result1 = quickSort([...input]);
    const result2 = quickSort3Way([...input]);
    expect(result2).toEqual(result1);
  });
});

describe("Iterative QuickSort - Stack Safety", () => {
  if (!quickSortIterative) {
    test.skip("Iterative QuickSort not available", () => {});
    return;
  }

  test("should handle very large arrays without stack overflow", () => {
    const input = generateTestData(10000, "random");
    const result = quickSortIterative([...input]);

    expect(result.length).toBe(10000);
    for (let i = 1; i < result.length; i++) {
      expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
    }
  });

  test("should handle worst-case input efficiently", () => {
    const input = Array.from({ length: 5000 }, (_, i) => i);
    const start = performance.now();
    const result = quickSortIterative([...input]);
    const end = performance.now();

    expect(result.length).toBe(5000);
    expect(end - start).toBeLessThan(500);
  });
});

describe("Sorting Algorithms - Comprehensive Test Suite", () => {
  test("All algorithms should produce identical results", () => {
    const input = generateTestData(200, "random");

    const results = {
      quickSort: quickSort([...input]),
      mergeSort: mergeSort([...input]),
      heapSort: heapSort([...input]),
      builtIn: builtInSort([...input]),
    };

    // All should match
    expect(results.quickSort).toEqual(results.builtIn);
    expect(results.mergeSort).toEqual(results.builtIn);
    expect(results.heapSort).toEqual(results.builtIn);
  });

  test("All algorithms should handle empty and single-element arrays", () => {
    const empty = [];
    const single = [42];

    [quickSort, mergeSort, heapSort, builtInSort].forEach((algorithm) => {
      expect(algorithm([...empty])).toEqual([]);
      expect(algorithm([...single])).toEqual([42]);
    });
  });
});

// Summary of test coverage
describe("Test Coverage Summary", () => {
  test("should report test coverage", () => {
    console.log("\n" + "=".repeat(60));
    console.log("TEST COVERAGE SUMMARY");
    console.log("=".repeat(60));
    console.log("✓ Empty arrays");
    console.log("✓ Single element arrays");
    console.log("✓ Small arrays (2-10 elements)");
    console.log("✓ Sorted arrays (best/worst case)");
    console.log("✓ Reverse sorted arrays");
    console.log("✓ Arrays with duplicates");
    console.log("✓ Arrays with all identical elements");
    console.log("✓ Large datasets (100-10,000 elements)");
    console.log("✓ Negative numbers");
    console.log("✓ Floating point numbers");
    console.log("✓ Special values (Infinity, -Infinity)");
    console.log("✓ Stability tests");
    console.log("✓ Performance characteristics");
    console.log("✓ Edge cases and boundary values");
    console.log("✓ Memory and mutation behavior");
    console.log("✓ Special patterns (alternating, sawtooth, organ-pipe)");
    console.log("=".repeat(60) + "\n");

    expect(true).toBe(true);
  });
});
