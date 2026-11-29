# Week 4 Cheatsheet — OOP With TypeScript

Syntax reminders only. Try it yourself first.

---

## Setup & Compiler

```bash
npx tsc                 # compile src/ → dist/
npx tsc --watch         # recompile on save
node dist/day-01.js     # run the generated JS
```

Same `tsconfig.json` as Week 3 (`strict: true`, `rootDir: ./src`, `outDir: ./dist`). Keep `dist/` and `node_modules/` in `.gitignore`.

---

## Day 1 — Classes, Constructors, Access Modifiers

```ts
class Medicine {
  readonly id: number;          // set once, never reassigned
  name: string;                 // public by default
  private price: number;        // only inside this class
  protected category: string;   // this class + subclasses

  constructor(id: number, name: string, price: number, category: string) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  getDisplayName(): string {
    return `${this.name} (${this.price} EGP)`;
  }
}

const panadol = new Medicine(1, "Panadol", 50, "Pain Relief");
// panadol.price = 10;   // Error: 'price' is private
// panadol.id = 2;       // Error: 'id' is readonly
```

### Constructor parameter properties

```ts
class Supplier {
  constructor(
    public readonly id: number,
    public name: string,
    private phone: string
  ) {}                           // declares + assigns the properties
}
```

- `public` = anywhere · `private` = declaring class only · `protected` = class + subclasses.
- `private` is a compile-time check. JavaScript's `#field` is enforced at runtime.
- `readonly` blocks reassignment, not changes inside an object or array it holds.
- Class = blueprint · object/instance = value created with `new`.

---

## Day 2 — Encapsulation, Getters/Setters, Static

```ts
class InventoryItem {
  private _quantity: number;

  constructor(private readonly unitPrice: number, quantity: number) {
    if (unitPrice <= 0) throw new Error("Price must be positive");
    if (quantity < 0) throw new Error("Quantity cannot be negative");
    this._quantity = quantity;
  }

  get quantity(): number {          // read like a property: item.quantity
    return this._quantity;
  }

  get totalValue(): number {        // calculated value
    return this.unitPrice * this._quantity;
  }

  addStock(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be positive");
    this._quantity += amount;
  }

  removeStock(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be positive");
    if (amount > this._quantity) throw new Error("Not enough stock");
    this._quantity -= amount;
  }
}
```

### Setter

```ts
class Product {
  private _price = 1;
  get price(): number { return this._price; }
  set price(value: number) {
    if (value <= 0) throw new Error("Price must be positive");
    this._price = value;
  }
}
```

### Static

```ts
class Pricing {
  static readonly MAX_DISCOUNT = 30;
  static toPiastres(pounds: number): number {
    return pounds * 100;
  }
}

Pricing.MAX_DISCOUNT;       // accessed on the class, not an instance
Pricing.toPiastres(5);      // 500
```

- Business action that must enforce rules → method.
- Calculated or read-only view → getter.
- Setter only when assignment is natural and validation is simple.
- Avoid static mutable state.

---

## Day 3 — Interfaces & Abstract Classes

```ts
interface Sellable {
  getPrice(): number;
}

interface Identifiable {
  readonly id: number;
}

class Item implements Sellable, Identifiable {   // many interfaces allowed
  constructor(readonly id: number, private price: number) {}
  getPrice(): number { return this.price; }
}
```

```ts
abstract class StockMovement {
  constructor(
    readonly id: number,
    readonly medicineId: number,
    readonly quantity: number
  ) {
    if (quantity <= 0) throw new Error("Quantity must be positive");
  }

  abstract applyTo(item: InventoryItem): void;     // no body here
  abstract getDescription(): string;
}

// const m = new StockMovement(...);   // Error: cannot instantiate abstract class
```

- Interface = contract only, no implementation, erased at runtime.
- Abstract class = shared state + behavior + required members. A class extends only one.
- Concrete subclass must implement every abstract member.

---

## Day 4 — Inheritance, Polymorphism, Composition

```ts
class PurchaseMovement extends StockMovement {
  constructor(id: number, medicineId: number, quantity: number) {
    super(id, medicineId, quantity);                // call parent constructor first
  }

  override applyTo(item: InventoryItem): void {
    item.addStock(this.quantity);
  }

  override getDescription(): string {
    return `Purchase of ${this.quantity} units`;
  }
}
```

### Polymorphism

```ts
const movements: StockMovement[] = [
  new PurchaseMovement(1, 1, 5),
  new SaleMovement(2, 1, 3)
];

for (const movement of movements) {
  movement.applyTo(item);                 // each class supplies its own behavior
  console.log(movement.getDescription());
}
```

### Composition

```ts
class InventoryItem {
  constructor(readonly medicine: Medicine, private quantity: number) {}
}

class Pharmacy {
  private items: InventoryItem[] = [];
  addItem(item: InventoryItem): void { this.items.push(item); }
}
```

- **is-a** → inheritance (`PurchaseMovement` is a `StockMovement`).
- **has-a** → composition (`InventoryItem` has a `Medicine`).
- `override` makes the compiler catch misspelled or non-existent base members.
- Do not use inheritance when a property or an interface is enough.

---

## Class, Interface, Object, or Function?

- Plain data with no rules → `interface` + object.
- State + behavior + rules to protect → class.
- Standalone calculation → function.
- Do not make a class for every noun.
