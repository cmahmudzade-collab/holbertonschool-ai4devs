# Fix Validation Report

This document records the test cases, expected outputs, actual outputs, and validation results for all five corrected code snippets.

## Bug 1 – bug1_fixed.py

- **Test Case 1 Input:** 20
- **Expected Output:** You are eligible to vote.
- **Actual Output:** You are eligible to vote.
- **Test Case 2 Input:** 16
- **Expected Output:** You are not eligible to vote.
- **Actual Output:** You are not eligible to vote.
- **Test Method:** Manual testing with two different age inputs.
- **Result:** PASS - Both test cases produce the expected output.
- **Manual Tweaks:** Added the missing colon after the if condition.

## Bug 2 – bug2_fixed.js

- **Input:** [10, 20, 30]
- **Expected Output:** 20
- **Actual Output:** 20
- **Test Method:** JavaScript assertion using assert.strictEqual().
- **Result:** PASS - The assertion succeeds and the average is correct.
- **Manual Tweaks:** Replaced the incorrect divisor with numbers.length.

## Bug 3 – bug3_fixed.py

- **Input:** ["Apple", "Banana", "Orange"], index = 0
- **Expected Output:** Apple
- **Actual Output:** Apple
- **Test Method:** Python assertion checking the returned item.
- **Result:** PASS - The assertion succeeds and the correct item is returned.
- **Manual Tweaks:** Changed the invalid index from 5 to 0.

## Bug 4 – bug4_fixed.js

- **Input:** [1, 2, 3, 4, 5]
- **Expected Output:** 1, 2, 3, 4, 5, each displayed exactly once.
- **Actual Output:** 1, 2, 3, 4, 5, each displayed exactly once.
- **Test Method:** JavaScript assertion using assert.deepStrictEqual().
- **Result:** PASS - The assertion succeeds and the loop stops at the correct boundary.
- **Manual Tweaks:** Changed the loop condition from <= to <.

## Bug 5 – bug5_fixed.c

- **Input:** [10, 20, 25]
- **Expected Output:** 18.33
- **Actual Output:** 18.33
- **Test Method:** C floating-point calculation checked against an acceptable range.
- **Result:** PASS - The program calculates and displays the average with decimal precision.
- **Manual Tweaks:** Changed the return type and average variable to double, added a floating-point cast, and included the stdio.h header.

## Summary

All five corrected code snippets have corresponding test cases.

- Bug 1: PASS - Voting eligibility.
- Bug 2: PASS - Correct average calculation in JavaScript.
- Bug 3: PASS - Valid Python list indexing.
- Bug 4: PASS - Correct JavaScript loop boundaries.
- Bug 5: PASS - Floating-point precision in C.

All five fixes produce the expected results when tested with the documented inputs.
