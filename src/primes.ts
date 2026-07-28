export type FactorEntry = {
  factor: number;
  exponent: number;
};

export type Classification = "prime" | "composite" | "unit";

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) {
    return false;
  }
  if (n < 4) {
    return true;
  }
  if (n % 2 === 0) {
    return false;
  }
  for (let candidate = 3; candidate * candidate <= n; candidate += 2) {
    if (n % candidate === 0) {
      return false;
    }
  }
  return true;
}

export function classify(n: number): Classification {
  if (n === 1) {
    return "unit";
  }
  return isPrime(n) ? "prime" : "composite";
}

export function factors(n: number): number[] {
  const found: number[] = [];
  for (let candidate = 1; candidate * candidate <= n; candidate += 1) {
    if (n % candidate !== 0) {
      continue;
    }
    found.push(candidate);
    const paired = n / candidate;
    if (paired !== candidate) {
      found.push(paired);
    }
  }
  return found.sort((left, right) => left - right);
}

export function factorize(n: number): FactorEntry[] {
  const entries: FactorEntry[] = [];
  let rest = n;
  for (let candidate = 2; candidate * candidate <= rest; candidate += 1) {
    if (rest % candidate !== 0) {
      continue;
    }
    let exponent = 0;
    while (rest % candidate === 0) {
      rest /= candidate;
      exponent += 1;
    }
    entries.push({ factor: candidate, exponent });
  }
  if (rest > 1) {
    entries.push({ factor: rest, exponent: 1 });
  }
  return entries;
}

export function formatDecomposition(n: number): string {
  const entries = factorize(n);
  if (entries.length === 0) {
    return String(n);
  }
  return entries
    .map((entry) =>
      entry.exponent === 1 ? `${entry.factor}` : `${entry.factor}^${entry.exponent}`
    )
    .join(" * ");
}
