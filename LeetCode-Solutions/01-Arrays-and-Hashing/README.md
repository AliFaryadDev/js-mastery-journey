# LeetCode #1 - Two Sum

**Difficulty:** Easy  
**Language:** JavaScript  
**Approach:** Brute Force

## Problem Description

Given an array of integers `nums` and an integer `target`, find two different numbers in the array whose sum is equal to the target.

Return the indices of those two numbers.

## Example

**Input:**

    nums = [5, 1, 4]
    target = 5

**Output:**

    [1, 2]

**Explanation:**

The numbers at index `1` and index `2` are:

- `nums[1] = 1`
- `nums[2] = 4`

Their sum is:

    1 + 4 = 5

So, the answer is `[1, 2]`.

## Approach: Brute Force

I solved this problem using the Brute Force approach with nested loops.

### How It Works

1. The outer loop selects the first number from the array.
2. The inner loop selects the next number.
3. Both numbers are added together.
4. If their sum equals the target, their indices are returned.
5. If no matching pair is found, the function returns `null`.

## JavaScript Solution

    let nums = [5, 1, 4];
    let target = 5;

    function result(arr, goal) {
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {

                if (arr[i] + arr[j] === goal) {
                    return [i, j];
                }
            }
        }

        return null;
    }

    let res = result(nums, target);
    console.log(res);

## Dry Run

| i | j | Calculation | Result |
|---|---|---|---|
| 0 | 1 | 5 + 1 = 6 | Not matched |
| 0 | 2 | 5 + 4 = 9 | Not matched |
| 1 | 2 | 1 + 4 = 5 | Matched |

**Output:** `[1, 2]`

## Complexity Analysis

### Time Complexity: O(n²)

We use two nested loops. In the worst case, the inner loop checks multiple pairs for every element.

Therefore, the time complexity is **O(n²)**.

### Space Complexity: O(1)

We only use a fixed number of extra variables, such as `i` and `j`.

We do not create any additional data structure that grows with the input size.

Therefore, the auxiliary space complexity is **O(1)**.

## What's Next?

The Brute Force approach works, but it can be slow for larger arrays.

My next goal is to solve the same problem using a **Hash Map** to improve the time complexity from O(n²) to O(n).

---

**Author:** Muhammad Ali

**Problem Link:** https://leetcode.com/problems/two-sum/