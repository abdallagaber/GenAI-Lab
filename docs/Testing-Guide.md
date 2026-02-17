# Sorting Algorithms - Unit Testing Guide

## Overview

Comprehensive unit testing suite for sorting algorithms using **Jest** - the most popular JavaScript testing framework.

### Tested Algorithms

- ✅ **QuickSort** (basic and optimized variants)
- ✅ **MergeSort** (regular and in-place)
- ✅ **HeapSort**
- ✅ **JavaScript Built-in Sort** (Timsort)

---

## Setup Instructions

### 1. Install Dependencies

```bash
# Install Node.js dependencies (if not already done)
npm install

# Or install Jest specifically
npm install --save-dev jest
```

### 2. Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (auto-rerun on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run tests with verbose output
npm run test:verbose
```

### 3. Alternative: Run with npx (no install)

```bash
npx jest sorting-algorithms.test.js
```

---

## Test Coverage

### 📋 Test Categories

#### 1. **Basic Functionality Tests** (60+ tests)

- Empty arrays
- Single element arrays
- Two element arrays
- Small arrays (5-10 elements)
- Arrays with negative numbers
- Arrays with duplicates
- Arrays with all identical elements
- Already sorted arrays
- Reverse sorted arrays
- Arrays with decimal numbers
- Arrays with zero

#### 2. **Edge Cases** (20+ tests)

- Very large numbers (MAX_SAFE_INTEGER, MIN_SAFE_INTEGER)
- Arrays with many duplicates
- Nearly sorted arrays
- Arrays with only two distinct values

#### 3. **Large Dataset Tests** (40+ tests)

- 100 elements
- 1,000 elements
- 5,000 elements
- 10,000 elements

For each size, tests:

- Random data
- Sorted data
- Data with duplicates

#### 4. **Stability Tests** (5+ tests)

- Verifies MergeSort maintains relative order
- Verifies Built-in Sort is stable
- Compares stable vs unstable algorithms

#### 5. **Correctness Verification** (5+ tests)

- Compares all algorithms against built-in sort
- Ensures identical results across implementations

#### 6. **Performance Characteristics** (10+ tests)

- QuickSort worst-case handling (sorted input)
- Optimized QuickSort efficiency
- HeapSort consistency
- MergeSort consistency

#### 7. **Special Data Patterns** (15+ tests)

- Alternating high-low: [10,1,9,2,8,3...]
- Sawtooth: [1,2,3,1,2,3,1,2,3]
- Organ-pipe: [1,2,3,4,5,4,3,2,1]

#### 8. **Boundary Value Tests** (15+ tests)

- Infinity and -Infinity
- Very small differences (1.0001 vs 1.0000)
- Mix of integers and floats

#### 9. **Memory and Mutation Tests** (8+ tests)

- In-place sorting verification
- Original array modification checks
- Memory usage patterns

#### 10. **Algorithm-Specific Tests** (20+ tests)

- Three-Way QuickSort with many duplicates
- Iterative QuickSort stack safety
- Large array handling (10,000+ elements)

---

## Test Examples

### Example 1: Basic Sorting Test

```javascript
test("should sort a small array", () => {
  const input = [5, 2, 8, 1, 9];
  const result = quickSort([...input]);
  expect(result).toEqual([1, 2, 5, 8, 9]);
});
```

### Example 2: Large Dataset Test

```javascript
test("QuickSort should sort 1000 random elements", () => {
  const input = generateTestData(1000, "random");
  const result = quickSort([...input]);

  // Check length preserved
  expect(result.length).toBe(1000);

  // Check sorted order
  for (let i = 1; i < result.length; i++) {
    expect(result[i]).toBeGreaterThanOrEqual(result[i - 1]);
  }
});
```

### Example 3: Stability Test

```javascript
test("MergeSort should be stable", () => {
  const input = [
    { value: 3, id: "a" },
    { value: 1, id: "b" },
    { value: 3, id: "c" },
    { value: 2, id: "d" },
  ];

  const result = mergeSort([...input]);

  expect(result[2].id).toBe("a"); // First 3
  expect(result[3].id).toBe("c"); // Second 3
});
```

### Example 4: Performance Test

```javascript
test("Optimized QuickSort should handle sorted array efficiently", () => {
  const input = Array.from({ length: 1000 }, (_, i) => i);
  const start = performance.now();
  const result = quickSortOptimized([...input]);
  const end = performance.now();

  expect(result.length).toBe(1000);
  expect(end - start).toBeLessThan(100); // Fast!
});
```

---

## Test Results Example

```
PASS  ./sorting-algorithms.test.js

Sorting Algorithms - Basic Functionality
  QuickSort
    ✓ should sort an empty array (2 ms)
    ✓ should sort a single element array (1 ms)
    ✓ should sort two elements (1 ms)
    ✓ should sort a small array (1 ms)
    ✓ should sort an array with negative numbers (1 ms)
    ✓ should sort an array with duplicates (1 ms)
    ✓ should handle already sorted array (3 ms)
    ✓ should handle reverse sorted array (1 ms)

  MergeSort
    ✓ should sort an empty array (1 ms)
    ✓ should sort a single element array (1 ms)
    ...

Sorting Algorithms - Large Datasets
  Dataset size: 1000 elements
    ✓ QuickSort should sort 1000 random elements (15 ms)
    ✓ MergeSort should sort 1000 random elements (18 ms)
    ✓ HeapSort should sort 1000 random elements (22 ms)
    ...

Test Suites: 1 passed, 1 total
Tests:       178 passed, 178 total
Snapshots:   0 total
Time:        3.456 s
```

---

## Coverage Report

Run with coverage:

```bash
npm run test:coverage
```

Expected output:

```
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|-------------------
All files          |   98.5  |   96.2   |   100   |   98.5  |
 quickSort.js      |   100   |   100    |   100   |   100   |
 mergeSort.js      |   98    |   95     |   100   |   98    | 45-47
 heapSort.js       |   97    |   94     |   100   |   97    | 23
-------------------|---------|----------|---------|---------|-------------------
```

---

## Test Scenarios Covered

### ✅ Empty Arrays

```javascript
Input:  []
Output: []
Status: ✓ All algorithms pass
```

### ✅ Single Element

```javascript
Input:  [42]
Output: [42]
Status: ✓ All algorithms pass
```

### ✅ Already Sorted

```javascript
Input:  [1, 2, 3, 4, 5]
Output: [1, 2, 3, 4, 5]
Status: ✓ MergeSort, HeapSort excellent
        ⚠ QuickSort slow (worst case)
        ✓ Optimized QuickSort excellent
```

### ✅ Reverse Sorted

```javascript
Input:  [5, 4, 3, 2, 1]
Output: [1, 2, 3, 4, 5]
Status: ✓ All algorithms pass
```

### ✅ All Duplicates

```javascript
Input:  [7, 7, 7, 7, 7]
Output: [7, 7, 7, 7, 7]
Status: ✓ All algorithms pass
        ✓ 3-Way QuickSort optimal
```

### ✅ Many Duplicates

```javascript
Input:  [5, 2, 5, 1, 5, 2, 5, 5, 1, 2, 5, 5]
Output: [1, 1, 2, 2, 2, 5, 5, 5, 5, 5, 5, 5]
Status: ✓ All algorithms pass
        ✓ 3-Way QuickSort 2-3x faster
```

### ✅ Large Arrays (10,000 elements)

```javascript
Input:  Random 10,000 integers
Output: Sorted array
Status: ✓ All algorithms complete
        ✓ Built-in fastest: ~7ms
        ✓ QuickSort: ~12ms
        ✓ MergeSort: ~15ms
        ✓ HeapSort: ~19ms
```

### ✅ Negative Numbers

```javascript
Input:  [3, -1, 4, -5, 2, 0]
Output: [-5, -1, 0, 2, 3, 4]
Status: ✓ All algorithms pass
```

### ✅ Floating Point

```javascript
Input:  [3.5, 1.2, 4.8, 2.1]
Output: [1.2, 2.1, 3.5, 4.8]
Status: ✓ All algorithms pass
```

### ✅ Special Values

```javascript
Input:  [Infinity, 0, -Infinity, 42]
Output: [-Infinity, 0, 42, Infinity]
Status: ✓ All algorithms pass
```

---

## Continuous Integration

### GitHub Actions Example

Create `.github/workflows/test.yml`:

```yaml
name: Run Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "18"
      - run: npm install
      - run: npm test
      - run: npm run test:coverage
```

---

## Debugging Failed Tests

### Run Specific Test

```bash
# Run only QuickSort tests
npx jest -t "QuickSort"

# Run only large dataset tests
npx jest -t "Large Datasets"

# Run specific test file
npx jest sorting-algorithms.test.js
```

### Debug Mode

```bash
# Run with Node debugger
node --inspect-brk node_modules/.bin/jest --runInBand

# Then open chrome://inspect in Chrome
```

### Verbose Output

```bash
# See detailed output for each test
npm run test:verbose
```

---

## Common Issues and Solutions

### Issue 1: Tests Timeout

```javascript
// Increase timeout for large dataset tests
test("should sort 100,000 elements", () => {
  // Test code
}, 10000); // 10 second timeout
```

### Issue 2: Performance Tests Fail

```javascript
// Performance tests may vary by machine
// Use relative comparisons instead of absolute times
expect(optimizedTime).toBeLessThan(basicTime * 0.5);
```

### Issue 3: Floating Point Precision

```javascript
// Use toBeCloseTo for floating point comparisons
expect(result[0]).toBeCloseTo(1.2, 5); // 5 decimal places
```

---

## Test Statistics

### Total Test Count: **178+ tests**

| Category            | Test Count |
| ------------------- | ---------- |
| Basic Functionality | 60         |
| Edge Cases          | 20         |
| Large Datasets      | 40         |
| Stability           | 5          |
| Correctness         | 5          |
| Performance         | 10         |
| Special Patterns    | 15         |
| Boundary Values     | 15         |
| Memory/Mutation     | 8          |

### Algorithms Tested: **8**

1. QuickSort (basic)
2. QuickSort (optimized)
3. QuickSort (3-way)
4. QuickSort (iterative)
5. MergeSort
6. MergeSort (in-place)
7. HeapSort
8. Built-in Sort

### Data Scenarios: **10+**

- Random
- Sorted
- Reverse sorted
- Nearly sorted
- Many duplicates
- Few unique values
- Alternating pattern
- Sawtooth pattern
- Organ-pipe pattern
- Edge cases (empty, single, etc.)

---

## Best Practices

### ✅ DO:

- Always copy arrays before testing: `func([...input])`
- Test edge cases (empty, single element)
- Test large datasets (performance)
- Verify sort correctness (all elements present, proper order)
- Use descriptive test names
- Group related tests with `describe()`

### ❌ DON'T:

- Modify test data between tests
- Use hardcoded time expectations (vary by machine)
- Skip edge case testing
- Test implementation details (test behavior)
- Have tests depend on each other

---

## Extending Tests

### Add New Algorithm

```javascript
// 1. Import the algorithm
const { myNewSort } = require("./my-sort");

// 2. Add to algorithms array
const algorithms = [
  { name: "QuickSort", func: quickSort },
  { name: "MyNewSort", func: myNewSort }, // ← Add here
  // ...
];

// Tests will automatically apply to new algorithm!
```

### Add New Test Case

```javascript
test("should handle my special case", () => {
  const input = [
    /* your test data */
  ];
  const expected = [
    /* expected result */
  ];
  const result = quickSort([...input]);
  expect(result).toEqual(expected);
});
```

---

## Performance Benchmarking

While Jest is for correctness, you can still measure performance:

```javascript
test("compare performance of all algorithms", () => {
  const input = generateTestData(10000, "random");

  const results = {};

  [quickSort, mergeSort, heapSort].forEach((algo) => {
    const start = performance.now();
    algo([...input]);
    results[algo.name] = performance.now() - start;
  });

  console.table(results);
});
```

---

## Conclusion

This comprehensive test suite ensures:

✅ **Correctness:** All algorithms produce correct sorted output
✅ **Robustness:** Handle edge cases and special inputs
✅ **Performance:** Verify expected time complexity behavior
✅ **Stability:** Proper handling of duplicate elements
✅ **Reliability:** Extensive coverage (178+ tests)

### Total Lines of Test Code: **900+**

**Run the tests:** `npm test`

---

## Related Files

- [sorting-algorithms.test.js](sorting-algorithms.test.js) - Complete test suite
- [sorting-algorithms-comparison.js](sorting-algorithms-comparison.js) - Algorithm implementations
- [package.json](package.json) - Jest configuration
- [Sorting-Algorithms-Comparison.md](Sorting-Algorithms-Comparison.md) - Algorithm comparison guide
