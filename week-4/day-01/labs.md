# Day 1 — Lab Exercises

## Lab — Level 1: Direct exercises

Write each solution yourself.

1. Create a class named `Medicine` with `id`, `name`, and `price` properties. Give each property an appropriate type.
2. Add a constructor that receives the values needed to initialize a medicine.
3. Create two `Medicine` instances using `new` and print their details.
4. Add a method named `getDisplayName()` that returns the medicine name and its price in a readable string.
5. Add a `quantity` property to a class named `InventoryItem` and initialize it through the constructor.
6. Create a class with one `public`, one `private`, and one `protected` member. Try accessing each member from outside the class and inspect the compiler behavior.
7. Create a `readonly` property for a medicine ID. Try changing it after construction and observe the compiler error.

## Lab — Level 2: Apply the concepts

8. Create a class named `Patient` with a constructor, typed properties, and a method that returns a short patient summary. Do not store sensitive real patient data; use fictional examples only.

9. Create a class named `Supplier` with a name, phone number, and a method that returns a formatted contact string.

10. Create an `InventoryItem` class with:

```text
medicineName
unitPrice
quantity
```

Give the class a constructor and methods to calculate the total stock value and return a readable summary.

11. Create an `Order` class that owns an array of items. Add a method that calculates the total order amount. Use the classes you have already written instead of repeating all the item logic.

12. Use constructor parameter properties for one class. Rewrite the same class using separately declared properties and assignments in the constructor. Explain the difference in your own words.

13. Decide which of the following should be a class, a plain object/interface, or a standalone function, and explain why:

```text
A medicine record
An inventory item whose quantity can change
A function that calculates VAT
A pharmacy branch with its own inventory
```

## Lab — Level 3: Class design challenge

### Model a pharmacy's stock item

Design an `InventoryItem` class that represents one medicine's stock in a pharmacy.

Requirements:

- It must have a readonly medicine ID.
- It must have a medicine name and unit price.
- It must track the current quantity.
- It must calculate the total value of the stock.
- It must return a readable stock summary.
- The constructor must reject an invalid price or quantity.
- Use appropriate access modifiers; do not expose every property as freely editable.

Do not implement `addStock()` or `removeStock()` yet. Those are part of tomorrow's encapsulation work.

## End-of-day self-test

Without looking at your notes, explain:

- What is the difference between a class and an object?
- What happens when `new` is used?
- What is the purpose of a constructor?
- What is the difference between a property and a method?
- What do `public`, `private`, and `protected` mean?
- What is a `readonly` property?
- What is a constructor parameter property?
- When might a plain object be more suitable than a class?
