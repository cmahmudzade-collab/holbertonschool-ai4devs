# Reflection on AI-Assisted Debugging

## Introduction

In this project, I used an AI assistant to investigate intentionally buggy programs, understand why they failed, and identify possible corrections. The snippets covered different problem types, including syntax errors, logical mistakes, runtime exceptions, loop boundaries, and incorrect data or library usage. The goal was to fix the code and evaluate how useful and reliable AI can be during debugging.

## AI Strengths

The AI was most helpful when a bug had a clear cause and the intended behavior was easy to understand. For example, in the voting-age function, the condition `if age >= 18` was missing a colon. The assistant identified the syntax problem and showed the corrected statement, `if age >= 18:`. It also recognized a calculation error in the JavaScript average function. Dividing a total by a fixed number such as `2` gives incorrect results when arrays have different lengths. Using `numbers.length` as the divisor makes the calculation depend on the actual number of elements. These explanations helped me understand why the changes were needed instead of simply copying the code.

## AI Weaknesses

The AI's suggestions were not always correct just because they sounded reasonable. It could identify a visible error but overlook the wider requirements of a program. Some problems depend on context, input conditions, or the expected behavior of a function. For example, using an array's length as a divisor still requires a decision about what should happen when the array is empty. Loop and boundary problems can also be difficult: a change that fixes one test case might skip the first or last item in another. AI suggestions also need to be tested in the actual project environment. I therefore treated its answers as proposals, not guaranteed solutions.

## Human Role

Human judgment was necessary to compare each suggestion with the intended behavior described in the project. I had to decide whether an edit fixed the underlying problem, introduced another issue, or needed additional testing. Normal inputs are not enough; unusual inputs and boundary cases matter too. For example, the average function should be checked with arrays of different lengths and an empty array. The voting-age function should be checked with ages below, equal to, and above the eligibility threshold. These checks require an understanding of the requirements, not just the ability to recognize syntax errors.

## Conclusion

Overall, AI made debugging faster by explaining errors and suggesting possible fixes. It was also a useful learning tool because it connected corrections to programming concepts. However, speed does not guarantee correctness. AI can misunderstand requirements, miss edge cases, or provide incomplete solutions. In real-world development, I see AI as an assistant, not a replacement for a programmer. The most reliable approach combines AI suggestions with human judgment, execution, testing, and code review. I would give AI a moderate level of trust: its ideas are worth considering, but every important fix should be verified before it is accepted.
