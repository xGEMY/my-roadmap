# Day 4 — Lab Exercises

## Lab — Level 1: Direct exercises

1. Create a base class named `Employee` with a constructor that receives a name and a method named `getRole()`.
2. Create a class named `Pharmacist` that extends `Employee`. Call `super()` from its constructor.
3. Create a class named `StoreManager` that also extends `Employee`.
4. Override `getRole()` in both subclasses and use the `override` keyword.
5. Store a `Pharmacist` and a `StoreManager` in an array typed as `Employee[]`. Call `getRole()` for every element.
6. Create a `Medicine` class and an `InventoryItem` class. Make `InventoryItem` contain a `Medicine` property. Do not make `InventoryItem` extend `Medicine`.

## Lab — Level 2: Inheritance vs composition

7. Extend the `StockMovement` model from Day 3. Create an array containing both `PurchaseMovement` and `SaleMovement` instances, typed as `StockMovement[]`.

8. Loop through the movements and call `getDescription()` on each one. Do not check the concrete class with `instanceof` before calling the shared method.

9. Apply each movement through `applyTo()` and verify that the inventory quantity changes according to the actual movement type.

10. Create a class named `Pharmacy` that contains an `InventoryItem[]`. Add methods to add an item, find an item by medicine ID, and calculate the total inventory value. This is composition: a pharmacy has inventory items.

11. Consider these relationships and classify each as a likely **is-a** or **has-a** relationship:

```text
PurchaseMovement / StockMovement
InventoryItem / Medicine
Pharmacy / InventoryItem
Pharmacist / Employee
SaleMovement / StockMovement
Supplier / Medicine
```

12. Consider whether inheritance is actually needed in each case. For every relationship, explain your decision. Do not force a class hierarchy where a simple property or interface is enough.

## Lab — Level 3: Polymorphism challenge

### Apply a mixed list of stock movements

Use one inventory item with an initial quantity of 10. Create these movements:

```text
Purchase 5 units
Sale 3 units
Purchase 2 units
Sale 4 units
```

Requirements:

1. Store all movement objects in one array typed as `StockMovement[]`.
2. Apply each movement through the shared `applyTo()` method.
3. Print each movement's description through `getDescription()`.
4. Print the final quantity.
5. Verify the final quantity manually before running the program.
6. Add a sale that attempts to remove more units than are available. Confirm that the operation fails without leaving the inventory in an invalid state.

Then answer:

> Why can the loop work with `StockMovement[]` even though the array contains different concrete classes?

## End-of-day self-test

Without notes, explain:

- What does `extends` do?
- Why must a derived class call `super()` when the base class has a constructor?
- What is method overriding?
- What does the `override` keyword help catch?
- What is polymorphism?
- What is the difference between inheritance and composition?
- What is the difference between “is-a” and “has-a”?
- Why should composition be preferred when there is no genuine subtype relationship?
