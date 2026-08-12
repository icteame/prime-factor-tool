import test from "node:test";
import assert from "node:assert/strict";

import { classify, factors, factorize, isPrime } from "../src/primes.ts";
import { parseArgs, render, UsageError } from "../src/cli.ts";

test("primality holds for a small reference set", () => {
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 97];
  for (const value of primes) {
    assert.equal(isPrime(value), true, `${value} should be prime`);
  }
  const composites = [4, 6, 8, 9, 15, 21, 25, 49, 91, 100];
  for (const value of composites) {
    assert.equal(isPrime(value), false, `${value} should be composite`);
  }
});

test("numbers below two are not prime", () => {
  assert.equal(isPrime(0), false);
  assert.equal(isPrime(1), false);
  assert.equal(isPrime(-7), false);
  assert.equal(isPrime(2.5), false);
});

test("classification separates units from primes", () => {
  assert.equal(classify(1), "unit");
  assert.equal(classify(2), "prime");
  assert.equal(classify(84), "composite");
});

test("divisor list is complete and sorted", () => {
  assert.deepEqual(factors(84), [1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84]);
  assert.deepEqual(factors(97), [1, 97]);
  assert.deepEqual(factors(1), [1]);
});

test("factorization groups repeated primes", () => {
  assert.deepEqual(factorize(360), [
    { factor: 2, exponent: 3 },
    { factor: 3, exponent: 2 },
    { factor: 5, exponent: 1 },
  ]);
  assert.deepEqual(factorize(97), [{ factor: 97, exponent: 1 }]);
  assert.deepEqual(factorize(1), []);
});

test("parseArgs reads the integer and the factors flag", () => {
  assert.deepEqual(parseArgs(["97", "--factors"]), {
    value: 97,
    showFactors: true,
  });
  assert.deepEqual(parseArgs(["84"]), { value: 84, showFactors: false });
});

test("parseArgs rejects malformed input", () => {
  assert.throws(() => parseArgs([]), UsageError);
  assert.throws(() => parseArgs(["12", "30"]), UsageError);
  assert.throws(() => parseArgs(["abc"]), UsageError);
  assert.throws(() => parseArgs(["--verbose", "12"]), UsageError);
});

test("render prints factors only when asked", () => {
  assert.equal(render({ value: 97, showFactors: false }), "97 is prime");
  assert.equal(
    render({ value: 84, showFactors: true }),
    "84 is composite\nfactors: 1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84\ndecomposition: 2^2 * 3 * 7"
  );
});
