# Day 4 — Inheritance, Composition, Overriding, And Polymorphism

## Objective

Understand how related classes can inherit behavior, how subclasses override methods, and how polymorphism allows different objects to be used through a shared type. Learn when composition is a better choice than inheritance.

You should finish today able to use `extends`, call a parent constructor with `super`, override a method safely, process different subclasses through a shared base type, and model a “has-a” relationship with composition.

## Video slot — 7m 11s total

Watch this lesson from **Elzero Web School — Learn TypeScript In Arabic 2022**:

1. **#33 — Polymorphism And Method Override** — 07:11  
   [YouTube](https://www.youtube.com/watch?v=V-CEhWbYDYY)

The lesson is short. Spend the remaining learning time drawing inheritance relationships and reproducing the examples from memory. Pay attention to the behavior of an overridden method when the object is referenced through a base-class type.

### Concepts to understand

- Inheritance and the `extends` keyword
- Base class (parent) and derived class (child)
- Calling a parent constructor with `super()`
- Inheriting accessible properties and methods
- Method overriding
- The `override` keyword
- Polymorphism
- Using a base-class or interface type to refer to different concrete objects
- Composition: one object owns or uses another object
- “Is-a” vs “has-a” relationships
- Prefer composition when objects are related by ownership or collaboration, not by a genuine subtype relationship

Practical guidance:

- Use inheritance for a genuine **is-a** relationship. For example, a `PurchaseMovement` is a `StockMovement`.
- Use composition for a **has-a** relationship. For example, an `InventoryItem` has a `Medicine`; it should not extend `Medicine`.
- Use `override` when intentionally replacing an inherited method. It helps TypeScript detect accidental misspellings or methods that do not actually override a base member.
- Polymorphism is not simply “having many classes.” It means using a shared type while the actual object supplies the appropriate implementation.
