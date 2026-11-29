# Day 3 — Lab Exercises

## Lab — Level 1: Direct exercises

1. Create an interface named `Sellable` with a method signature named `getPrice()` that returns a number.
2. Create a class named `Medicine` that implements `Sellable`.
3. Intentionally omit the required method and compile. Read the error, then implement the contract correctly.
4. Create an interface named `StockManageable` with `addStock()` and `removeStock()` method signatures.
5. Make your `InventoryItem` class implement `StockManageable`.
6. Create an abstract class named `Person` with a protected name property and an abstract method named `getRole()`.
7. Create a concrete class named `Pharmacist` that extends `Person` and implements `getRole()`.

## Lab — Level 2: Choose the right abstraction

8. Create an interface named `Identifiable` with a readonly numeric `id` property. Make both `Medicine` and `Supplier` implement it.

9. Create an interface named `Reportable` with a method that returns a string summary. Make `Medicine` and `InventoryItem` implement it in different ways.

10. Create an abstract class named `StockMovement` with:

```text
readonly id
readonly medicineId
readonly quantity
abstract applyTo(item: InventoryItem): void
abstract getDescription(): string
```

The constructor should initialize the shared properties and reject a non-positive quantity.

11. Create a concrete `PurchaseMovement` class that extends `StockMovement`. Implement the required abstract methods so that it adds stock to the supplied inventory item.

12. Create a second concrete class named `SaleMovement`. It should remove stock and must not allow the quantity to become negative.

13. For each requirement, decide whether an interface, abstract class, concrete class, or plain object is most suitable. Give one reason:

```text
An object must expose getPrice()
Several stock movement types share an ID and quantity
A real medicine with a name and price
A function that formats a date
```

## Lab — Level 3: Contract and base-class challenge

### Stock movement model

Implement the following small model:

```text
StockMovement (abstract)
├── PurchaseMovement
└── SaleMovement
```

Requirements:

- `StockMovement` owns shared movement data.
- It declares `applyTo()` and `getDescription()` as abstract methods.
- `PurchaseMovement` adds stock to an `InventoryItem`.
- `SaleMovement` removes stock from an `InventoryItem`.
- Both concrete classes provide their own description.
- Both must reject invalid quantities.
- A sale must not cause negative stock.

You may reuse your `InventoryItem` from Day 2. Keep each class focused on one responsibility.

## End-of-day self-test

Without notes, explain:

- What does `implements` do?
- Does an interface provide method implementations?
- What is an abstract class?
- Can you instantiate an abstract class directly?
- What is an abstract method?
- What is the difference between an interface and an abstract class?
- Why can a class implement multiple interfaces but extend only one class?
- When is an abstract class unnecessary?
