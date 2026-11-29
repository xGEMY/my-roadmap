# Day 3 — Interfaces, Abstract Classes, And Contracts

## Objective

Understand how classes can promise to satisfy an interface and how abstract classes can provide a shared base for related classes.

You should finish today able to implement an interface in a class, explain the difference between an interface and an abstract class, and recognize when an abstract base class is useful.

## Video slot — 11m 17s total

Watch these lessons from **Elzero Web School — Learn TypeScript In Arabic 2022**:

1. **#31 — Class Implements Interface** — 04:36  
   [YouTube](https://www.youtube.com/watch?v=klcmDKP_34s)
2. **#32 — Abstract Classes And Members** — 06:41  
   [YouTube](https://www.youtube.com/watch?v=nesuaOpNDWU)

### Concepts to understand

- The `implements` keyword
- A class satisfying an interface contract
- An interface does not provide the class's method implementation
- Abstract classes
- Abstract properties and methods
- Concrete methods inside an abstract class
- Why an abstract class cannot be instantiated directly
- Why concrete subclasses must implement inherited abstract members
- Interface vs abstract class
- Using an interface to describe a capability
- Using an abstract class when related classes share state or implementation

Starting distinction:

- An **interface** describes a contract: what members an object must provide.
- An **abstract class** can describe a shared base with both implemented behavior and members that subclasses must implement.
- A class can implement more than one interface, but it can extend only one class.
- Do not introduce an abstract class unless there is a real shared concept or behavior.
