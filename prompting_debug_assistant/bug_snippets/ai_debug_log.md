# AI Debug Log

This document contains AI diagnoses, explanations, and suggested fixes for the five buggy code snippets.

## Bug 1 – bug1.py

**AI Diagnosis:**

The `if` statement is missing a colon (`:`) after the condition `if age >= 18`. Python requires a colon at the end of conditional statements. Without it, the program raises a SyntaxError.

**Suggested Fix:**

Add a colon after the condition.

Incorrect:
```python
if age >= 18
