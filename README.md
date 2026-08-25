# prime-factor-tool

Check whether a small integer is prime and, on request, print every factor
plus the prime decomposition. The implementation is deliberately plain trial
division so the code can be read next to the definition it implements.

## Quick start

```sh
node --experimental-strip-types src/cli.ts 97 --factors
```

```
97 is prime
factors: 1, 97
decomposition: 97
```

Composite input behaves the same way, just with a longer list:

```sh
node --experimental-strip-types src/cli.ts 84 --factors
```

```
84 is composite
factors: 1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84
decomposition: 2^2 * 3 * 7
```

## How it works

`isPrime` walks odd candidates up to the square root and stops at the first
divisor it finds. `factors` collects divisor pairs under the same loop bound,
so the list comes out complete and sorted. `factorize` divides out repeated
primes and reports each one with an exponent.

Input 1 is reported as neither prime nor composite, which follows the usual
number theory convention instead of treating it as a hidden edge case.

## Options

| Argument | Meaning |
| --- | --- |
| `<integer>` | required, must be a positive whole number |
| `--factors` | also print the divisor list and the decomposition |
| `--help` | print the usage line and exit with status 2 |

Exit status is 0 for a successful run and 2 for bad arguments.

## Project layout

```
src/primes.ts         primality, divisors, factorization
src/cli.ts            argument parsing and output formatting
tests/primes.test.ts  node:test coverage for both modules
```

## Development and tests

```sh
npm test
```

The suite runs through `node --test` with type stripping enabled, so there are
no npm dependencies to install before running it.

## Limits

Trial division is fine for the small inputs this tool targets and quadratic in
the worst case. Anything past a few million will feel slow, and the CLI does
not attempt big integer arithmetic.
