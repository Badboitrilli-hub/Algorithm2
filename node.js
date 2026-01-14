// ============================================================
// Project: Procedural Programming Checkpoint (JavaScript)
// Author: [Your Name]
// Date: [Date]
// Description: Solves two problems using arrays, loops, functions.
// ============================================================

// ============================================================
// Problem 1: Sum of distinct elements from two sets
// ============================================================
function sumDistinct(set1, set2) {
    let sum = 0;

    // Check elements in set1 not in set2
    for (let i = 0; i < set1.length; i++) {
        if (!set2.includes(set1[i])) {
            sum += set1[i];
        }
    }

    // Check elements in set2 not in set1
    for (let i = 0; i < set2.length; i++) {
        if (!set1.includes(set2[i])) {
            sum += set2[i];
        }
    }

    console.log("Problem 1: Sum of distinct elements =", sum);
}

// ============================================================
// Problem 2: Dot Product and Orthogonality
// ============================================================

// Function to calculate dot product of two vectors
function dotProduct(v1, v2) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

// Function to check if two vectors are orthogonal
function checkOrthogonal(v1, v2) {
    let ps = dotProduct(v1, v2);
    if (ps === 0) {
        console.log("Vectors are orthogonal");
    } else {
        console.log("Vectors are not orthogonal");
    }
}

// ============================================================
// Main Program
// ============================================================

function main() {
    // Problem 1
    let set1 = [3, 1, 7, 9];
    let set2 = [2, 4, 1, 9, 3];
    sumDistinct(set1, set2);

    // Problem 2
    let v1 = [1, 0, 0];
    let v2 = [0, 1, 0];
    checkOrthogonal(v1, v2); // Should be orthogonal

    let v3 = [1, 2,]()
}
