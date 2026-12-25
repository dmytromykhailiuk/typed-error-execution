/**
 * typed-error-execution — errors that live in the type system.
 *
 * A `Result<T, E>` is a value that either succeeded with a `T` or failed with
 * one of the tagged errors in `E`. Errors are ordinary class instances carrying
 * a literal `_tag`, so TypeScript can track exactly which failures a call can
 * still produce, and `handleError()` removes them from that union one by one
 * until nothing is left.
 *
 * The public surface stays deliberately small: `Result`, the two error base
 * classes, and `brand` for labelling values that are the same underneath but
 * must not be interchangeable. The asynchronous half of a chain,
 * `AsyncResult`, is exported as a type only: you can name it, but there is no
 * class to construct. Everything else — the type helpers, the runtime guards —
 * is reached through `Result` itself or inferred for you.
 *
 * @packageDocumentation
 */

export { brand, InvalidBrand } from "./branded";
export { Result, ResultUnwrapError } from "./result";
export type { AsyncResult } from "./result";
export { Tagged, TaggedError } from "./tagged";
export type { Brand, Branded, BrandOf, CheckedBrand } from "./types";
