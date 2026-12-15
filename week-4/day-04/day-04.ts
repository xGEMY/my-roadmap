/*Create a base class named Employee with a constructor that receives a name and a method named getRole().
Create a class named Pharmacist that extends Employee. Call super() from its constructor.
Create a class named StoreManager that also extends Employee.
Override getRole() in both subclasses and use the override keyword.
Store a Pharmacist and a StoreManager in an array typed as Employee[]. Call getRole() for every element.
Create a Medicine class and an InventoryItem class. Make InventoryItem contain a Medicine property. Do not make InventoryItem extend Medicine.*/

class Employee {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    getRole(): string {
        return "Employee";
    }
}

class Pharmacist extends Employee {
    constructor(name: string) {
        super(name);
    }
    override getRole(): string {
        return "Pharmacist";
    }
}

const pharmacist1 = new Pharmacist("Mohamed");
console.log(pharmacist1.getRole());
console.log(pharmacist1.name);
console.log(pharmacist1.getRole());


class StoreManager extends Employee {
    constructor(name: string) {
        super(name);
    }
    override getRole(): string {
        return "Store Manager";
    }
}

const storeManager1 = new StoreManager("ahmed");
console.log(storeManager1.name);
console.log(storeManager1.getRole());

const employees: Employee[] = [pharmacist1, storeManager1];
for (const employee of employees) {
    console.log(employee.getRole());
}

class Medicine {
    medicineId: number;
    medicineName: string;
    medicinePrice: number;
    medicineQuantity: number;

    constructor(
        medicineId: number,
        medicineName: string,
        medicinePrice: number,
        medicineQuantity: number
    ) {
        this.medicineId = medicineId;
        this.medicineName = medicineName;
        this.medicinePrice = medicinePrice;
        this.medicineQuantity = medicineQuantity;
    }
}

const medicine1 = new Medicine(1, "Paracetamol", 50, 100);
console.log(medicine1.medicineName);
console.log(medicine1.medicinePrice);
console.log(medicine1.medicineQuantity);

class Supplier {
    supplierName: string;
    suppliedMedicines: Medicine[];

    constructor(
        supplierName: string,
        suppliedMedicines: Medicine[]
    ) {
        this.supplierName = supplierName;
        this.suppliedMedicines = suppliedMedicines;
    }
}

class InventoryItem {
    medicine: Medicine;
    constructor(medicine: Medicine) {
        this.medicine = medicine;
    }
    addStock(quantity: number): void {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        this.medicine.medicineQuantity += quantity;
    }
    removeStock(quantity: number): void {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        if (quantity > this.medicine.medicineQuantity) {
            throw new Error("Insufficient stock");
        }
        this.medicine.medicineQuantity -= quantity;
    }
    getSummary(): string {
        return `Item: ${this.medicine.medicineName}, Stock: ${this.medicine.medicineQuantity}`;
    }
}

/*Extend the StockMovement model from Day 3. Create an array containing both PurchaseMovement and SaleMovement instances, typed as StockMovement[].

Loop through the movements and call getDescription() on each one. Do not check the concrete class with instanceof before calling the shared method.

Apply each movement through applyTo() and verify that the inventory quantity changes according to the actual movement type.

Create a class named Pharmacy that contains an InventoryItem[]. Add methods to add an item, find an item by medicine ID, and calculate the total inventory value. This is composition: a pharmacy has inventory items.*/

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
    override applyTo(item: InventoryItem): void {
        if (item.medicine.medicineId !== this.medicineId) {
            throw new Error("Medicine ID mismatch");
        }

        item.addStock(this.quantity);
    }

    override getDescription(): string {
        return `Purchase: ${this.quantity} units of medicine ${this.medicineId}`;
    }
}

class SaleMovement extends StockMovement {
    override applyTo(item: InventoryItem): void {
        if (item.medicine.medicineId !== this.medicineId) {
            throw new Error("Medicine ID mismatch");
        }

        item.removeStock(this.quantity);
    }

    override getDescription(): string {
        return `Sale: ${this.quantity} units of medicine ${this.medicineId}`;
    }
}

const medicine = new Medicine(2,"ketolac",50,10);

const item = new InventoryItem(medicine);

const movements: StockMovement[] = [
    new PurchaseMovement(1, 2, 5),
    new SaleMovement(2, 2, 3),
    new PurchaseMovement(3, 2, 2),
    new SaleMovement(4, 2, 4)
];

for (const movement of movements) {
    console.log(movement.getDescription());

    movement.applyTo(item);

    console.log(`Current stock: ${item.medicine.medicineQuantity}`);
}

console.log("Final quantity:", item.medicine.medicineQuantity);

const invalidSale = new SaleMovement(5, 2, 15);//الجزء دا مش فاهمه كويس بتاع الاختبار

try {
    console.log(invalidSale.getDescription());
    invalidSale.applyTo(item);
} catch (error) {
    if (error instanceof Error) {
        console.log("Error:", error.message);
    }
}

console.log("Stock after failed sale:", item.medicine.medicineQuantity);


class Pharmacy {
    inventory: InventoryItem[] = [];

    addItem(item: InventoryItem): void {
        this.inventory.push(item);
    }

    findItemByMedicineId(id: number): InventoryItem | undefined {
        return this.inventory.find(
            item => item.medicine.medicineId === id
        );
    }

    getTotalInventoryValue(): number {
        return this.inventory.reduce(
            (total, item) =>
                total +
                item.medicine.medicinePrice *
                item.medicine.medicineQuantity,
            0
        );
    }
}

const pharmacy = new Pharmacy();

const medicine2 = new Medicine(2, "Panadol", 50, 100);
const medicine3 = new Medicine(3, "Augmentin", 120, 50);

const item2 = new InventoryItem(medicine2);
const item3 = new InventoryItem(medicine3);

pharmacy.addItem(item2);
pharmacy.addItem(item3);

console.log(item.getSummary());
console.log(pharmacy.findItemByMedicineId(2));
console.log(pharmacy.getTotalInventoryValue());



/*Consider these relationships and classify each as a likely is-a or has-a relationship:

PurchaseMovement / StockMovement ====> is-a
InventoryItem / Medicine ====> has-a
Pharmacy / InventoryItem ====> has-a
Pharmacist / Employee ====> is-a
SaleMovement / StockMovement ====> is-a
Supplier / Medicine ====> Has-a 
Consider whether inheritance is actually needed in each case. For every relationship, explain your decision. Do not force a class hierarchy where a simple property or interface is enough. */

/*----------------------*/

/*
Apply a mixed list of stock movements
Use one inventory item with an initial quantity of 10. Create these movements:

Purchase 5 units
Sale 3 units
Purchase 2 units
Sale 4 units
Requirements:

Store all movement objects in one array typed as StockMovement[].
Apply each movement through the shared applyTo() method.
Print each movement's description through getDescription().
Print the final quantity.
Verify the final quantity manually before running the program.
Add a sale that attempts to remove more units than are available. Confirm that the operation fails without leaving the inventory in an invalid state. 

Why can the loop work with StockMovement[] even though the array contains different concrete classes?
answer:
Because both PurchaseMovement and SaleMovement extend the abstract class StockMovement and implement its abstract methods.*/
