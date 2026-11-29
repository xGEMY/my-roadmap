# Day 2 — Lab Exercises

## Lab — Level 1: Direct exercises

1. Create a class with a private numeric property and a getter that returns its value.
2. Add a setter that rejects a negative value.
3. Create a `Medicine` class with a private price property. Expose a getter and a setter that rejects zero or negative prices.
4. Add a static property named `pharmacyName` to a class and read it without creating an instance.
5. Add a static method that converts a price from pounds to piastres (multiply by 100). Call it through the class name.
6. Create two instances of the same class and demonstrate that each instance has its own instance property while both can access the same static property.

## Lab — Level 2: Enforce business rules

7. Extend your `InventoryItem` class from Day 1:

- Keep the quantity private.
- Add a getter to read the quantity.
- Add `addStock(amount)`.
- Add `removeStock(amount)`.
- Reject zero or negative adjustment amounts.
- Reject a removal that would make the quantity negative.

8. Add a private expiry date to a medicine batch. Expose a getter that returns whether the batch is expired based on a date supplied to the method. Do not rely on the computer's current date in your tests; pass the comparison date explicitly.

9. Add a static constant for the maximum allowed discount percentage. Add a method that checks whether a supplied discount is within the allowed range.

10. Create a class named `Receipt` with private subtotal and discount values. Expose getters for the subtotal and final total. Reject a discount that is greater than the subtotal.

11. For each operation below, decide whether it should be a getter, setter, or regular method. Explain your choice:

```text
Read the current stock quantity
Change the medicine price
Remove 3 units from stock
Calculate the total inventory value
Check whether a batch is expired on a supplied date
```

## Lab — Level 3: Encapsulation challenge

### Prevent invalid inventory state

Review your `InventoryItem` class and make sure another part of the program cannot directly assign an invalid quantity.

Test all of these cases:

```text
Initial quantity: 10
Add 5 units          → quantity should become 15
Remove 4 units       → quantity should become 11
Remove 11 units      → quantity should become 0
Remove 1 more unit   → operation must fail
Add 0 units          → operation must fail
Add -3 units         → operation must fail
```

Your class must keep its state valid after every successful operation. Decide whether an exception or a clear success/failure result is more appropriate for your current implementation, and be consistent.

## End-of-day self-test

Without notes, explain:

- What is encapsulation?
- Why might a property be private?
- What is the difference between a getter and a regular method?
- When should you use a setter?
- What is the difference between a static member and an instance member?
- Why should a method reject invalid input instead of silently accepting it?
- Why is a static mutable array or object potentially dangerous?
