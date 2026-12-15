# Task 01 - Longest Common Substring

## Overview

Implement a JavaScript program that finds the longest common substring shared by all strings provided as command-line arguments.

The task also introduces code golf, where the objective is to minimize the source code size while preserving correctness.

## Definition

A substring is a contiguous sequence of characters within a string.

The longest common substring is the longest contiguous sequence of characters that occurs in every input string.

Unlike a subsequence, a substring must contain consecutive characters.

## Requirements

- Use JavaScript and Node.js.
- Name the source file `lcs.js`.
- Read input strings from `process.argv`.
- Support up to 64 input strings.
- Support strings containing up to 256 characters.
- Handle Latin alphanumeric characters.
- Complete execution within 5 seconds per test.
- Do not use external packages, imports, file access, or network requests.
- Print only the result followed by a newline.
- Print an empty line when no common substring exists or no arguments are provided.
- Minimize the source code size in bytes.

## Input and Output

**Input:** strings passed as command-line arguments.

**Output:** the longest common substring shared by all input strings, followed by a newline.

## Examples

| Input | Output |
| --- | --- |
| `HELLO YELLOW` | `ELLO` |
| `ABCDE BCDEF CDEFG` | `CDE` |
| `ABC XYZ` | Empty line |
| `HELLO` | `HELLO` |
| No arguments | Empty line |

## Implementation

The algorithm examines substrings of the first input string in descending order of length.

Each candidate substring is checked against all remaining input strings. The search stops when a common substring is found.

Examining longer candidates first ensures that the first valid result has the maximum possible length.
