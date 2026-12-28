# Bug Snippets - Code Descriptions

This document describes the intended behavior and the errors in each code snippet.

## Bug 1 – bug1.py

Intended Behavior:
Ask the user to enter their age and check whether they are eligible to vote. If the age is 18 or above, display "You are eligible to vote." Otherwise, display "You are not eligible to vote."

Issue Type:
Syntax Error

Notes:
The if statement is missing a colon, preventing the program from executing.

## Bug 2 – bug2.js

Intended Behavior:
Accept an array of numbers, calculate their sum, divide the sum by the total number of elements, and display the correct average. For the input [10, 20, 30], the expected average is 20.

Issue Type:
Logical Error

Notes:
The program divides the total by 2 instead of using the actual number of elements in the array.

## Bug 3 – bug3.py

Intended Behavior:
Accept a list of items and an index, retrieve the item at that position, and display it. For example, retrieving index 0 from ["Apple", "Banana", "Orange"] should display "Apple".

Issue Type:
Runtime Exception

Notes:
The program attempts to access index 5, which does not exist in the list, causing an IndexError.

## Bug 4 – bug4.js

Intended Behavior:
Accept an array of numbers and display every element exactly once, starting from the first element and ending with the last element. For the array [1, 2, 3, 4, 5], all five numbers should be displayed.

Issue Type:
Off-by-One Error

Notes:
The loop condition uses <= instead of <, causing an additional iteration and printing undefined.

## Bug 5 – bug5.c

Intended Behavior:
Accept an array of integers, calculate their sum, divide the sum by the number of elements, and return the average with decimal precision when necessary. For the values 10, 20, and 25, the expected average is approximately 18.33.

Issue Type:
Data Type Misuse

Notes:
The program uses integer division and stores the average in an integer, causing the decimal portion of the result to be lost.

## Summary

This project contains five intentionally buggy code snippets written in Python, JavaScript, and C.

The snippets cover the following programming error categories:

- Syntax errors
- Logical errors
- Runtime exceptions
- Off-by-one errors
- Data type misuse

Purpose:
Practice identifying, understanding, and debugging common programming mistakes.
