# Bug Reports

This document provides formal reports describing the five bugs, their root causes, resolutions, and lessons learned during the debugging process.

## Bug Report 1 - bug1.py

- **File Name:** bug1.py
- **Bug Summary:** The Python program contained a syntax error in the voting eligibility check.
- **Root Cause:** The if statement was missing a colon after the condition `age >= 18`. Python requires a colon at the end of conditional statements.
- **Resolution:**
  - AI-generated suggestion: Add a colon after the if condition.
  - Manual fix: Updated the condition to `if age >= 18:`.
  - Corrected file: bug1_fixed.py
- **Lessons Learned:** Python syntax rules must be followed carefully. A missing colon can prevent an entire program from executing.

## Bug Report 2 - bug2.js

- **File Name:** bug2.js
- **Bug Summary:** The JavaScript program calculated an incorrect average for an array of numbers.
- **Root Cause:** The program divided the total by 2 instead of dividing it by the actual number of elements in the array.
- **Resolution:**
  - AI-generated suggestion: Replace the fixed divisor with `numbers.length`.
  - Manual fix: Changed the calculation to `let average = total / numbers.length;`.
  - Corrected file: bug2_fixed.js
- **Lessons Learned:** Calculations should use the actual size of the input data rather than fixed values. Testing arrays with different lengths helps identify logical errors.

## Bug Report 3 - bug3.py

- **File Name:** bug3.py
- **Bug Summary:** The Python program raised an IndexError when attempting to retrieve an item from a list.
- **Root Cause:** The program attempted to access index 5 in a list containing only three elements. The valid indexes were 0, 1, and 2.
- **Resolution:**
  - AI-generated suggestion: Use a valid list index or validate the index before accessing the list.
  - Manual fix: Changed the index from 5 to 0.
  - Corrected file: bug3_fixed.py
- **Lessons Learned:** List indexes must remain within valid boundaries. Input validation can prevent runtime exceptions.

## Bug Report 4 - bug4.js

- **File Name:** bug4.js
- **Bug Summary:** The JavaScript program displayed an undefined value after printing all array elements.
- **Root Cause:** The for loop used `i <= numbers.length`, causing one additional iteration beyond the last valid array index.
- **Resolution:**
  - AI-generated suggestion: Replace the less-than-or-equal operator with the less-than operator.
  - Manual fix: Changed the loop condition to `i < numbers.length`.
  - Corrected file: bug4_fixed.js
- **Lessons Learned:** Loop boundaries must be checked carefully. Using the correct comparison operator prevents off-by-one errors.

## Bug Report 5 - bug5.c

- **File Name:** bug5.c
- **Bug Summary:** The C program calculated an average but lost the decimal portion of the result.
- **Root Cause:** The program used integer division and stored the result in an integer variable. This caused decimal precision to be lost.
- **Resolution:**
  - AI-generated suggestion: Change the return type and average variable to double and cast the total to double before division.
  - Manual fix: Updated the calculation to `(double) total / size`, changed the function return type to double, and updated the output format to `%.2f`.
  - Additional manual correction: Ensured the program included the correct header `#include <stdio.h>`.
  - Corrected file: bug5_fixed.c
- **Lessons Learned:** Choosing appropriate data types is essential when performing mathematical calculations. Floating-point types should be used when decimal precision is required.

## Conclusion

This debugging exercise covered five common programming error categories:

- Syntax errors
- Logical errors
- Runtime exceptions
- Off-by-one errors
- Data type misuse

AI assistance helped identify the root causes and suggest appropriate corrections. Manual edits and testing helped prepare and verify the corrected programs.

The exercise demonstrated the importance of understanding error messages, checking program logic, selecting appropriate data types, and testing code with suitable inputs.
