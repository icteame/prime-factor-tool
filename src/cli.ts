import { pathToFileURL } from "node:url";

import { classify, factors, formatDecomposition } from "./primes.ts";

export class UsageError extends Error {}

export type CliOptions = {
  value: number;
  showFactors: boolean;
};

const LABELS: Record<string, string> = {
  prime: "prime",
  composite: "composite",
  unit: "neither prime nor composite",
};

export function parseArgs(argv: string[]): CliOptions {
  const positional: string[] = [];
  let showFactors = false;
  for (const arg of argv) {
    if (arg === "--factors") {
      showFactors = true;
    } else if (arg === "--help" || arg === "-h") {
      throw new UsageError("usage: primes <integer> [--factors]");
    } else if (arg.startsWith("-")) {
      throw new UsageError(`unknown flag: ${arg}`);
    } else {
      positional.push(arg);
    }
  }
  if (positional.length !== 1) {
    throw new UsageError("expected exactly one integer argument");
  }
  const value = Number(positional[0]);
  if (!Number.isInteger(value) || value < 1) {
    throw new UsageError(`not a positive integer: ${positional[0]}`);
  }
  return { value, showFactors };
}

export function render(options: CliOptions): string {
  const lines: string[] = [];
  const label = LABELS[classify(options.value)] ?? "unknown";
  lines.push(`${options.value} is ${label}`);
  if (options.showFactors) {
    lines.push(`factors: ${factors(options.value).join(", ")}`);
    lines.push(`decomposition: ${formatDecomposition(options.value)}`);
  }
  return lines.join("\n");
}

export function main(argv: string[]): number {
  try {
    const options = parseArgs(argv);
    process.stdout.write(`${render(options)}\n`);
    return 0;
  } catch (error) {
    if (error instanceof UsageError) {
      process.stderr.write(`${error.message}\n`);
      return 2;
    }
    throw error;
  }
}

const entry = process.argv[1];
const invokedDirectly =
  entry !== undefined && import.meta.url === pathToFileURL(entry).href;

if (invokedDirectly) {
  process.exitCode = main(process.argv.slice(2));
}
