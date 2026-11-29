# Week 4 Graduation Project

## Final Week 4 Challenge — Pharmacy Inventory Domain Model

Build a small, in-memory TypeScript program that models pharmacy inventory and stock movements using OOP.

No tutorial while implementing.
No copied solution.
No AI-generated code.

Create a file:

```text
week-04/src/pharmacy-inventory.ts
```

### Required model

Your program should include these concepts:

```text
Medicine
InventoryItem
Pharmacy
StockMovement (abstract)
├── PurchaseMovement
└── SaleMovement
```

You may introduce additional interfaces when they clarify a contract, but do not add classes merely to increase the number of files or concepts.

### Requirements

1. Define a `Medicine` class with a readonly ID, name, category, and price. Validate that the name is not empty and the price is positive.
2. Define an `InventoryItem` class that **contains a `Medicine`** and tracks its quantity. Use composition; do not make it extend `Medicine`.
3. Keep the inventory quantity private. Provide methods to add and remove stock, and reject invalid adjustments.
4. Add a getter that calculates the total value of the inventory item.
5. Define an interface named `StockManageable` and make `InventoryItem` implement it.
6. Define an abstract class named `StockMovement` with readonly movement data, a constructor, and abstract `applyTo()` and `getDescription()` methods.
7. Implement `PurchaseMovement` and `SaleMovement` as subclasses. Override the abstract methods.
8. A purchase must increase stock. A sale must decrease stock and must never make quantity negative.
9. Define a `Pharmacy` class that contains a collection of inventory items. It must be able to add an item, find an item by medicine ID, and calculate total inventory value.
10. Let the pharmacy apply a list of `StockMovement` objects polymorphically. The pharmacy should not need to know the concrete type of each movement to call its shared behavior.
11. Print a readable inventory report and movement history.
12. Add enough test data to demonstrate normal cases and invalid cases.
13. Compile and run the generated JavaScript.
14. Commit the finished work and push it to GitHub.

### Quality requirements

- Do not use `any`.
- Do not use type assertions to silence compiler errors.
- Do not disable strict compiler checks.
- Keep internal state private when direct modification could violate an invariant.
- Validate constructor inputs and public method arguments.
- Use `readonly` for identifiers and values that should not be reassigned.
- Use inheritance only for the genuine `StockMovement` subtype relationship.
- Use composition for `Pharmacy` → `InventoryItem` and `InventoryItem` → `Medicine`.
- Keep classes focused; avoid one class that handles every operation.
- Avoid static mutable state.
- Keep the data in memory. No database, API, or backend framework is required this week.

---

# Week 4 Graduation Gate

Do **not** move to Week 5 just because all four days were completed.

You pass Week 4 only when you can demonstrate the following independently.

## Required abilities

- Explain the difference between a class and an object.
- Create instances with constructors.
- Define typed properties and methods.
- Explain `public`, `private`, `protected`, and `readonly`.
- Explain constructor parameter properties.
- Use encapsulation to prevent invalid object state.
- Use getters and setters appropriately.
- Distinguish static members from instance members.
- Make a class implement an interface.
- Explain the difference between an interface and an abstract class.
- Create an abstract class and concrete subclasses.
- Use `extends` and `super()` correctly.
- Override a method with the `override` keyword.
- Explain polymorphism and demonstrate it through a base-class type.
- Explain the difference between inheritance and composition.
- Recognize when a plain object or function is simpler than a class.
- Compile and run the project with strict TypeScript checks enabled.
- Commit and push the completed work using Git.

## Graduation test

Give yourself **90 minutes**.

No tutorial.
No copying.
No AI-generated solution.

### Problem — Pharmacy Stock Item And Movement

Create a small TypeScript model that tracks one medicine in stock.

Your program must:

1. Create a `Medicine` class with a readonly ID, a name, and a positive price.
2. Create an `InventoryItem` class that contains a `Medicine` and a private quantity.
3. Provide methods to add and remove stock while rejecting invalid quantities.
4. Create an abstract `StockMovement` class with an abstract `applyTo()` method.
5. Create `PurchaseMovement` and `SaleMovement` subclasses that override `applyTo()`.
6. Store both movement types in one array typed as `StockMovement[]`.
7. Apply the movements polymorphically and print the final stock quantity and value.
8. Compile successfully with strict mode enabled.

### Pass condition

You do not need perfect code.

You **must** be able to explain your design decisions before writing the implementation.

For example:

When you see:

> "An inventory item has a medicine and a quantity."

you should recognize a **composition** relationship.

When you see:

> "A purchase movement and a sale movement are both stock movements."

you should recognize a genuine **inheritance** relationship.

When you see:

> "Both movement types must provide an `applyTo()` operation."

you should recognize an **abstract method** or an interface contract.

When you see:

> "Process different movement objects through one shared collection."

you should recognize **polymorphism**.

When you see:

> "The quantity must never become negative."

you should recognize the need for **encapsulation and validation**.

That ability to translate requirements into a small, coherent object model is the real goal.
