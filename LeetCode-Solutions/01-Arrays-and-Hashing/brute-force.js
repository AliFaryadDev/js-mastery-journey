// LeetCode #1 - Two Sum
// Approach: Brute Force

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

// Time Complexity: O(n²)
// Space Complexity: O(1)