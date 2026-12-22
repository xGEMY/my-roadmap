enum MedicineCategory { 
    PainRelief = "Pain Relief",
    Antibiotic = "Antibiotic",
    Diabetes = "Diabetes",
    BloodPressure = "Blood Pressure",
    Other = "Other"
}

class Medicine {
    readonly id: number;
    readonly name: string;
    price: number;
    readonly category: MedicineCategory;

    constructor(
        id: number,
        name: string,
        price: number,
        category: MedicineCategory,
    ) {
        if (name.trim() === "") {
            throw new Error("Medicine name cannot be empty");
        }

        if (price <= 0) {
            throw new Error("Price must be positive");
        }

        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
    }
}

interface StockManageable {
    addStock(quantity: number): void;
    removeStock(quantity: number): void;
}


class InventoryItem implements StockManageable {
    medicine: Medicine;
    private quantity: number;

    constructor(medicine: Medicine, quantity: number) {
        if (quantity < 0) {
            throw new Error("Quantity cannot be negative");
        }

        this.medicine = medicine;
        this.quantity = quantity;
    }

    addStock(quantity: number): void {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }

        this.quantity += quantity;
    }

    removeStock(quantity: number): void {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }

        if (quantity > this.quantity) {
            throw new Error("Insufficient stock");
        }

        this.quantity -= quantity;
    }

    get totalValue(): number {
    return this.medicine.price * this.quantity;
    }

    getSummary(): string {
        return `Medicine: ${this.medicine.name},
        category: ${this.medicine.category},
        Price: ${this.medicine.price},
        Stock: ${this.quantity}`;
    }
}

const medicine1 = new Medicine(1, "Paracetamol", 50, MedicineCategory.PainRelief);

const item1 = new InventoryItem(medicine1, 100);

item1.addStock(50);
item1.removeStock(30);

console.log(item1.totalValue); 
console.log(item1.getSummary());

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
console.log(item1.totalValue); 
console.log(item1.getSummary());
