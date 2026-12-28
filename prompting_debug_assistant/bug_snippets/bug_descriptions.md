# Bug Snippets - Code Descriptions

This document describes the intended behavior and issue types of the five buggy code snippets in the bug_snippets directory.

## Bug 1 - bug1.py

Intended Behavior:
Ask the user to enter their age and determine whether they are eligible to vote. A person aged 18 or older should be eligible.

Issue Type:
Syntax Error.

Notes:
The if statement is missing a colon, which prevents the Python program from executing.

## Bug 2 - bug2.js

Intended Behavior:
Calculate and display the average of all numbers in an array.

Issue Type:
Logical Error.

Notes:
The program divides the total by 2 instead of dividing it by the number of elements in the array, producing an incorrect average.

## Bug 3 - bug3.py

Intended Behavior:
Retrieve and display an item from a list using its index.

Issue Type:
Runtime Exception.

Notes:
The program attempts to access an index that does not exist in the list, causing an IndexError.

## Bug 4 - bug4.js

Intended Behavior:
Iterate through an array and display all its elements.

Issue Type:
Off-by-One Error.

Notes:
The loop condition uses <= instead of <, causing an extra iteration and printing undefined.

## Bug 5 - bug5.c

Intended Behavior:
Calculate and display the average of an array of numbers, including decimal values when necessary.

Issue Type:
Data Type Misuse.

Notes:
The program uses integer division, which removes the decimal portion of the average.

## Summary

This project contains five intentionally buggy code snippets written in Python, JavaScript, and C.

The snippets demonstrate five categories of common programming errors:

- Syntax errors
- Logical errors
- Runtime exceptions
- Off-by-one errors
- Data type misuse

Purpose:
The objective is to practice identifying, understanding, and debugging common programming mistakes.

All snippets intentionally contain errors and should remain unchanged until the debugging exercise begins.
