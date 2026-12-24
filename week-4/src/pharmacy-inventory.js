"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var MedicineCategory;
(function (MedicineCategory) {
    MedicineCategory["PainRelief"] = "Pain Relief";
    MedicineCategory["Antibiotic"] = "Antibiotic";
    MedicineCategory["Diabetes"] = "Diabetes";
    MedicineCategory["BloodPressure"] = "Blood Pressure";
    MedicineCategory["Other"] = "Other";
})(MedicineCategory || (MedicineCategory = {}));
// 1. Medicine Class
class Medicine {
    medicineId;
    name;
    price;
    category;
    constructor(medicineId, name, price, category) {
        if (!Number.isInteger(medicineId) || medicineId <= 0) {
            throw new Error("Medicine ID must be a positive integer");
        }
        if (name.trim() === "") {
            throw new Error("Medicine name cannot be empty");
        }
        if (price <= 0) {
            throw new Error("Price must be positive");
        }
        this.medicineId = medicineId;
        this.name = name;
        this.price = price;
        this.category = category;
    }
}
// 3. InventoryItem Class
class InventoryItem {
    medicine;
    quantity;
    constructor(medicine, quantity) {
        if (quantity < 0) {
            throw new Error("Quantity cannot be negative");
        }
        this.medicine = medicine;
        this.quantity = quantity;
    }
    addStock(quantity) {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        this.quantity += quantity;
    }
    removeStock(quantity) {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        if (quantity > this.quantity) {
            throw new Error("Insufficient stock");
        }
        this.quantity -= quantity;
    }
    get totalValue() {
        return this.medicine.price * this.quantity;
    }
    get stockQuantity() {
        return this.quantity;
    }
    getSummary() {
        return `Medicine: ${this.medicine.name}
Category: ${this.medicine.category}
Price: ${this.medicine.price}
Stock: ${this.quantity}
Total Value: ${this.totalValue}`;
    }
}
// 4. Abstract StockMovement Class
class StockMovement {
    id;
    medicineId;
    quantity;
    constructor(id, medicineId, quantity) {
        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero");
        }
        this.id = id;
        this.medicineId = medicineId;
        this.quantity = quantity;
    }
}
// 5. PurchaseMovement Class
class PurchaseMovement extends StockMovement {
    applyTo(item) {
        if (item.medicine.medicineId !== this.medicineId) {
            throw new Error("Medicine ID mismatch");
        }
        item.addStock(this.quantity);
    }
    getDescription() {
        return `Purchase: Added ${this.quantity} units of Medicine ID ${this.medicineId}`;
    }
}
// 6. SaleMovement Class
class SaleMovement extends StockMovement {
    applyTo(item) {
        if (item.medicine.medicineId !== this.medicineId) {
            throw new Error("Medicine ID mismatch");
        }
        item.removeStock(this.quantity);
    }
    getDescription() {
        return `Sale: Removed ${this.quantity} units of Medicine ID ${this.medicineId}`;
    }
}
// 7. Pharmacy Class
class Pharmacy {
    inventory = [];
    movementHistory = [];
    // Add Inventory Item
    addItem(item) {
        const existingItem = this.findItem(item.medicine.medicineId);
        if (existingItem) {
            throw new Error("Medicine already exists in inventory");
        }
        this.inventory.push(item);
    }
    // Find Item By Medicine ID
    findItem(medicineId) {
        return this.inventory.find(item => item.medicine.medicineId === medicineId);
    }
    // Calculate Total Inventory Value
    get totalInventoryValue() {
        return this.inventory.reduce((total, item) => total + item.totalValue, 0);
    }
    // Apply Movements Polymorphically
    applyMovements(movements) {
        for (const movement of movements) {
            try {
                const item = this.findItem(movement.medicineId);
                if (!item) {
                    throw new Error("Medicine not found");
                }
                movement.applyTo(item);
                this.movementHistory.push(`SUCCESS: ${movement.getDescription()}`);
            }
            catch (error) {
                const message = error instanceof Error
                    ? error.message
                    : "Unknown error";
                this.movementHistory.push(`FAILED: Movement ID ${movement.id} - ${message}`);
            }
        }
    }
    // Print Inventory Report
    printInventoryReport() {
        console.log("\n========== INVENTORY REPORT ==========");
        for (const item of this.inventory) {
            console.log(item.getSummary());
            console.log("--------------------------------------");
        }
        console.log(`Total Pharmacy Value: ${this.totalInventoryValue}`);
        console.log("======================================");
    }
    // Print Movement History
    printMovementHistory() {
        console.log("\n========== MOVEMENT HISTORY ==========");
        for (const movement of this.movementHistory) {
            console.log(movement);
        }
        console.log("======================================");
    }
}
// 8. TEST DATA
const paracetamol = new Medicine(1, "Paracetamol", 50, MedicineCategory.PainRelief);
const amoxicillin = new Medicine(2, "Amoxicillin", 100, MedicineCategory.Antibiotic);
const metformin = new Medicine(3, "Metformin", 80, MedicineCategory.Diabetes);
// Create Pharmacy
const pharmacy = new Pharmacy();
// Add Items
pharmacy.addItem(new InventoryItem(paracetamol, 100));
pharmacy.addItem(new InventoryItem(amoxicillin, 50));
pharmacy.addItem(new InventoryItem(metformin, 200));
// Create Movements
const movements = [
    new PurchaseMovement(1, 1, 50),
    new SaleMovement(2, 1, 30),
    new PurchaseMovement(3, 2, 20),
    new SaleMovement(4, 2, 10),
    new SaleMovement(5, 3, 500), // Invalid: insufficient stock
    new SaleMovement(6, 99, 10), // Invalid: medicine not found
];
// Apply All Movements
pharmacy.applyMovements(movements);
// Print Reports
pharmacy.printInventoryReport();
pharmacy.printMovementHistory();
// Test Invalid Constructor
try {
    new PurchaseMovement(7, 1, 0);
}
catch (error) {
    console.log("\nInvalid Movement:", error.message);
}
// Test Duplicate Medicine
try {
    pharmacy.addItem(new InventoryItem(paracetamol, 10));
}
catch (error) {
    console.log("\nDuplicate Item:", error.message);
}
//# sourceMappingURL=index.js.map
