# Task 02 - File Processing and SHA3-256 Hashing

## Overview

Process a collection of 256 binary data files, calculate their cryptographic hashes, sort the hashes according to a mathematical rule, and generate a final hash associated with the participant's registration email.

## Definitions

### Cryptographic Hash

A cryptographic hash is a fixed-length representation of input data produced by a cryptographic hash function.

### SHA3-256

SHA3-256 is a cryptographic hash function that produces a 256-bit digest, commonly represented as a 64-character hexadecimal string.

### Sorting Key

The sorting key of a hexadecimal hash is calculated by converting each hexadecimal digit to its decimal value, adding one, and multiplying all resulting values.

For example, the sorting key of `a0f` is:

```text
(10 + 1) × (0 + 1) × (15 + 1) = 176
```

## Requirements

- Process exactly 256 `.data` files.
- Read the original binary contents of each file.
- Calculate a SHA3-256 hash for every file.
- Represent each hash as a hexadecimal string.
- Calculate the sorting key for every hash.
- Sort the hashes in ascending order of their sorting keys.
- Concatenate the sorted hexadecimal hashes without separators.
- Append the lowercase registration email.
- Calculate the SHA3-256 hash of the combined string.
- Output the final hexadecimal hash.

## Input and Output

### Input

- A directory containing 256 `.data` files.
- The participant's registration email passed as a command-line argument.

### Output

A 64-character hexadecimal SHA3-256 hash.

## Implementation

The solution consists of the following processing stages:

1. Read the data files.
2. Calculate individual SHA3-256 hashes.
3. Calculate numerical sorting keys.
4. Sort the hashes.
5. Concatenate the sorted hashes.
6. Append the normalized email.
7. Calculate and print the final hash.

JavaScript `BigInt` is used for sorting key calculations to avoid precision loss when multiplying large integers.

The implementation uses built-in Node.js modules without external dependencies.
