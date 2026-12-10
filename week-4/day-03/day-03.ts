/*Create an interface named Sellable with a method signature named getPrice() that returns a number.
Create a class named Medicine that implements Sellable.
Intentionally omit the required method and compile. Read the error, then implement the contract correctly.
Create an interface named StockManageable with addStock() and removeStock() method signatures.
Make your InventoryItem class implement StockManageable.
Create an abstract class named Person with a protected name property and an abstract method named getRole().
Create a concrete class named Pharmacist that extends Person and implements getRole().
*/

interface Sellable {
    getPrice(): number;
}

class Medicine implements Sellable {// مكرره نحت امسحه علشان ميطلعش خطا وقت الرن
    constructor(public medicineName: string, private Price: number) {}
    getPrice(): number {
        return this.Price;
    }
}

const medicine1 = new Medicine("Aspirin", 150);
console.log(medicine1.getPrice());

/*---------------*/

interface StockManageable {
    addStock(quantity: number): void;
    removeStock(quantity: number): void;
}

class InventoryItem implements StockManageable {// مكرره نحت امسحه علشان ميطلعش خطا وقت الرن
    constructor(public itemName: string, private stock: number) {}
    addStock(quantity: number): void {
        this.stock += quantity;
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
    }
    removeStock(quantity: number): void {
        this.stock -= quantity;
        if (this.stock < 0) {
            throw new Error("Insufficient stock");
        }
    }
} 

const inventoryItem1 = new InventoryItem("Aspirin", 40);
inventoryItem1.addStock(5);
inventoryItem1.removeStock(4);
console.log(inventoryItem1.stock);

/*---------------*/

abstract class Person {
    constructor(protected name: string) {}
    abstract getRole(): string;
}

class Pharmacist extends Person {
    getRole(): string {
        return "Pharmacist";
    }
}

const pharmacist1 = new Pharmacist("Ahmed Gamal");
console.log(pharmacist1.getRole());

/*---------------*/


/*Create an interface named Identifiable with a readonly numeric id property. Make both Medicine and Supplier implement it.
Create an interface named Reportable with a method that returns a string summary. Make Medicine and InventoryItem implement it in different ways.
*/

interface Identifiable {
    readonly id: number;
}

interface Reportable {
    getSummary(): string;
}

class Medicine implements Sellable, Identifiable, Reportable {
    constructor(public medicineName: string, private Price: number, public readonly id: number) {}
    getPrice(): number {
        return this.Price;
    }
    getSummary(): string {
        return `Medicine: ${this.medicineName}, Price: ${this.Price}, ID: ${this.id}`;
    }
}

const medicine1 = new Medicine("Aspirin", 90, 1);
console.log(medicine1.getPrice());
console.log(medicine1.getSummary());

class Supplier implements Identifiable {
    constructor(public supplierName: string, public readonly id: number) {}
}

class InventoryItem implements StockManageable, Reportable {
    constructor(public itemName: string, private stock: number) {}
    addStock(quantity: number): void {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        this.stock += quantity;
    }
    removeStock(quantity: number): void {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        if (quantity > this.stock) {
            throw new Error("Insufficient stock");
        }
        this.stock -= quantity;
    }
    getSummary(): string {
        return `Item: ${this.itemName}, Stock: ${this.stock}`;
    }
}

const inventoryItem1 = new InventoryItem("Aspirin", 40);
inventoryItem1.addStock(5);
inventoryItem1.removeStock(4);
console.log(inventoryItem1.getSummary());

/*Create an abstract class named StockMovement with:
readonly id
readonly medicineId
readonly quantity
abstract applyTo(item: InventoryItem): void
abstract getDescription(): string
The constructor should initialize the shared properties and reject a non-positive quantity.

Create a concrete PurchaseMovement class that extends StockMovement. Implement the required abstract methods so that it adds stock to the supplied inventory item.
Create a second concrete class named SaleMovement. It should remove stock and must not allow the quantity to become negative.

*/

abstract class StockMovement {
    readonly id: number;
    readonly medicineId: number;
    readonly quantity: number;

    constructor(id: number, medicineId: number, quantity: number) {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        this.id = id;
        this.medicineId = medicineId;
        this.quantity = quantity;
    }

    abstract applyTo(item: InventoryItem): void;
    abstract getDescription(): string;
}

class PurchaseMovement extends StockMovement {
    applyTo(item: InventoryItem): void {
        if (this.quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        item.addStock(this.quantity);
    }

    getDescription(): string {
        return `Purchase: ${this.quantity} units of medicine ${this.medicineId}`;
    }
}

class SaleMovement extends StockMovement {
    
    applyTo(item: InventoryItem): void {
        if (this.quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        item.removeStock(this.quantity);
    }
    
    getDescription(): string {
        return `Sale: ${this.quantity} units of medicine ${this.medicineId}`;
    }
}

/*For each requirement, decide whether an interface, abstract class, concrete class, or plain object is most suitable. Give one reason:

An object must expose getPrice() ===> interface, Because it defines a contract that requires the class to implement
Several stock movement types share an ID and quantity ===> abstract class, Because it allows for shared properties and methods while enforcing implementation of specific behaviors in subclasses
A real medicine with a name and price ===> concrete class, Because it represents a specific entity with distinct properties and behaviors
A function that formats a date ===> plain object, Because it's a simple utility function without complex behavior or inheritance requirements */
