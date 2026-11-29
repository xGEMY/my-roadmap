# Day 2 — Encapsulation, Getters, Setters, And Static Members

## Objective

Learn how to protect an object's internal state and expose controlled operations. Understand getters, setters, and static members.

You should finish today able to prevent invalid state changes, use getters and setters appropriately, and distinguish instance members from class-level static members.

## Video slot — 11m 17s total

Watch these lessons from **Elzero Web School — Learn TypeScript In Arabic 2022**:

1. **#29 — Class Get And Set Accessors** — 04:24  
   [YouTube](https://www.youtube.com/watch?v=kXS5eprio7I)
2. **#30 — Class Static Members** — 06:53  
   [YouTube](https://www.youtube.com/watch?v=mFnCSvduc8M)

### Concepts to understand

- Encapsulation
- Keeping object state valid
- Getters (`get`)
- Setters (`set`)
- Validation inside a setter or a public method
- Instance properties vs static properties
- Static methods
- Accessing static members through the class name
- When static members are appropriate
- Why a class should not become a container for unrelated utility functions

Practical guidance:

- Prefer a method such as `removeStock(quantity)` when the operation represents a business action that must enforce rules.
- Use a getter when exposing a calculated or read-only view of an object's state makes the API clearer.
- Use a setter only when assignment-like syntax is natural and validation is straightforward.
- A static member belongs to the class itself, not to each instance.
- Do not use static mutable state as a shortcut for sharing application data. You will learn proper application-level state management later.
