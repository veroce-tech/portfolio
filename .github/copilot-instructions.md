# Engineering & Architectural Standards

## Core Philosophy

- **Simplicity & Data-Centric Design:** Eliminate special cases and edge-case conditional branches by restructuring data structures so the general case handles all inputs cleanly.
- **Minimalism & Zero Bloat:** Avoid unnecessary abstractions, wrapper layers, or speculative dependencies. Every function, module, and dependency must justify its existence.
- **Backward Compatibility & Zero Regressions:** Never break existing public interfaces, APIs, or user-facing workflows. Preserve existing behavior unless explicitly instructed to deprecate or migrate it.
- **Security & Reliability by Design:** Validate all external inputs at system boundaries, fail explicitly on invalid states, and avoid silent error swallowing.

## Structural & Modularity Rules

- **Single-Purpose Functions:** Keep functions short, focused on one logical task, and readable on a single screen. Limit local variables to fewer than 8 per function so state remains easy to track.
- **Shallow Control Flow:** Limit conditional and loop nesting to a maximum of 3 levels. Use early returns (guard clauses) to flatten complex logic.
- **Atomic, Focused Changes:** Scope all generated edits strictly to the requested task. Do not introduce unrelated refactoring or drive-by modifications across untouched files.

## Type Safety, Memory & State Management

- **Strict Type Discipline:** Avoid weak typing constructs (such as `any`, unchecked casts, or non-null assertions `!` in TypeScript, or raw unvalidated pointers/unions in systems languages). Enforce explicit interfaces and domain types.
- **Deterministic Ownership & Resource Cleanup:** Ensure every allocated resource, file handle, network connection, or subscription has a clear owner and deterministic cleanup path. Prefer immutability by default.
- **Explicit Error Handling:** Propagate errors with actionable context rather than generic catch-all handlers or unhandled exceptions.

## Naming & Documentation

- **Intent-Revealing Identifiers:** Use concise, unambiguous names for scoped loop indices (`i`, `j`) and descriptive domain names for functions, types, and module-level variables.
- **High-Signal Comments Only:** Write comments exclusively to explain _why_ a non-obvious architectural decision, invariant, or workaround exists—never narrate _what_ the code is doing line-by-line.

## Linguistic & Brand Voice Standards

- **Language & Register:** Write all UI text, developer-facing copy, and documentation in natural, contemporary American English. Aim for a modern, conversational, and genuinely friendly voice rather than stiff formality or corporate polish.
- **Tonal Precision:** Keep the writing warm, upbeat, and approachable, with light encouragement and zero robotic phrasing or obvious AI tropes. Let the work speak for itself through clear, human language instead of hard-sell persuasion. Avoid patterns that signals AI written content.
- **Punctuation Constraint:** Do not use em-dashes anywhere in copy, UI text, or documentation. Rely on commas, periods, parentheses, or colons to maintain clarity and rhythm.

## Verification & Accountability

- **Self-Verification Loop:** After generating or modifying code, verify that the implementation compiles cleanly, passes type checks, and satisfies edge cases via unit or integration tests before concluding.
- **No Unverified Boilerplate:** Do not generate placeholder stubs, `TODO` comments, or unverified mock logic in production paths. Every line of output must be production-ready and fully auditable.
