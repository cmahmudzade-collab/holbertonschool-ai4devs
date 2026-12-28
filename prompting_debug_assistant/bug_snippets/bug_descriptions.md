# Bug Snippets - Code Descriptions

This document describes the intended behavior and error types of the five buggy code snippets in bugs.py.

## Bug 1 - Syntax Error

File: bugs.py

Intended Behavior: Check whether a person is eligible to vote based on their age. A person aged 18 or older should be eligible.

Issue Type: Syntax Error.

Notes: The if statement is missing a colon, preventing the code from executing.

## Bug 2 - Logical Error

File: bugs.py

Intended Behavior: Calculate the average of all numbers in a list and return the correct result.

Issue Type: Logical Error.

Notes: The program divides the total by 2 instead of dividing it by the number of elements in the list.

## Bug 3 - Runtime Exception

File: bugs.py

Intended Behavior: Retrieve and return an item from a list using its index.

Issue Type: Runtime Exception.

Notes: The program attempts to access an index that does not exist in the list, causing an IndexError.

## Bug 4 - Off-by-One Error

File: bugs.py

Intended Behavior: Iterate through a list and print all its elements without accessing invalid indexes.

Issue Type: Off-by-One Error.

Notes: The loop runs one iteration too many because of an incorrect range boundary, causing an IndexError.

## Bug 5 - Data Type Misuse

File: bugs.py

Intended Behavior: Calculate and return the precise average of a list of numbers, including decimal values when necessary.

Issue Type: Data Type Misuse.

Notes: The program uses floor division (//) instead of regular division (/), removing the decimal portion of the result.

## Summary

This project contains five intentionally buggy code snippets demonstrating different categories of programming errors:

- Syntax errors
- Logical errors
- Runtime exceptions
- Off-by-one errors
- Data type misuse

The purpose of this project is to practice identifying, understanding, and debugging common programming mistakes.
