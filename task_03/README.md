# Task 03 — Least Common Multiple HTTP API

## Overview

Implement and deploy an HTTP service that calculates the least common multiple of two positive natural numbers.

The service receives numbers through HTTP query parameters and returns the calculation result as plain text.

## Definitions

### Greatest Common Divisor

The greatest common divisor (GCD) of two positive integers is the largest positive integer that divides both numbers without a remainder.

### Least Common Multiple

The least common multiple (LCM) of two positive integers is the smallest positive integer that is divisible by both numbers.

It can be calculated using the following relationship:

```text
LCM(a, b) = a × b / GCD(a, b)
```

For example:

```text
GCD(12, 18) = 6
LCM(12, 18) = 36
```

## Requirements

- Implement an HTTP service.
- Accept requests using the HTTP GET method.
- Receive two positive natural numbers through the `x` and `y` query parameters.
- Use a URL path derived from the participant's registration email.
- Calculate the least common multiple.
- Return the result as plain text.
- Make the service accessible over the Internet.

## API Reference

### Endpoint

```text
GET /<registration-email-path>?x=<number>&y=<number>
```

The implementation generates the endpoint path by replacing non-alphanumeric characters in the registration email with underscores.

For example:

```text
user@example.com
```

Becomes:

```text
/user_example_com
```

### Query Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | Positive integer | First number |
| `y` | Positive integer | Second number |

### Examples

| Query Parameters | Response |
| --- | --- |
| `x=12&y=18` | `36` |
| `x=7&y=13` | `91` |
| `x=5&y=5` | `5` |
| `x=1&y=25` | `25` |
| `x=0&y=5` | `NaN` |
| `x=abc&y=5` | `NaN` |

### Error Handling

The implementation returns:

- `NaN` for invalid numerical input.
- HTTP 404 for unknown endpoints.
- HTTP 405 for unsupported HTTP methods.

## Implementation

The greatest common divisor is calculated using the Euclidean algorithm.

The least common multiple is calculated using:

```text
LCM(a, b) = (a / GCD(a, b)) × b
```

JavaScript `BigInt` is used to support integer calculations beyond the safe integer range of the standard JavaScript `Number` type.

The HTTP server is implemented using the built-in Node.js HTTP module without external frameworks.
