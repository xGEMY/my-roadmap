class Medicine {
    medicineName: string;
    private _price: number;

    constructor(medicineName: string, price: number) {
        this.medicineName = medicineName;
        this._price = price;
    }

    get price() {
        return this._price;
    }

    set price(value: number) { // خليت الاتنين كلاسيس نفس بعض الفرق اني اخلي < او = اشيل منها = فقط
        if (value <= 0) {
            throw new Error("Price must be a positive number");
        }
        this._price = value;
    }

    static pharmacyName: string = " Ahmed Gamal Pharmacy ";

    static convertToPiastres (price: number): number {
        return price * 100;
    }
}

const medicine1 = new Medicine("Panadol", 50);
const medicine2 = new Medicine("Augmentin", 120);

console.log(medicine1.medicineName);
console.log(medicine2.medicineName);

console.log(medicine1.price);

medicine1.price = 60;

console.log(medicine1.price);

console.log(Medicine.pharmacyName);

console.log(Medicine.convertToPiastres(25));

/*-------------*/

class InventoryItem {
    medicineName: string;
    unitPrice: number;
    private _quantity: number;
    private _expiryDate: Date;

    constructor(medicineName: string, unitPrice: number, quantity: number, expiryDate: Date) {
        this.medicineName = medicineName;
        this.unitPrice = unitPrice;
        this._quantity = quantity;
        this._expiryDate = expiryDate;
    }

    // Getter
    get quantity(): number {
        return this._quantity;
    }

    // Setter
    set quantity(value: number) {
        if (value < 0) {
            throw new Error("Quantity cannot be negative");
        }
        this._quantity = value;
    }

    // Add Stock
    addStock(amount: number): void {
        if (amount <= 0) {
            throw new Error("Amount must be greater than zero");
        }

        this._quantity += amount;
    }

    // Remove Stock
    removeStock(amount: number): void {
        if (amount <= 0) {
            throw new Error("Amount must be greater than zero");
        }

        if (amount > this._quantity) {
            throw new Error("Insufficient stock");
        }

        this._quantity -= amount;
    }

    // Check Expiry --- معرفتش اعملها getter 
    isExpired(comparisonDate: Date): boolean {
    return this._expiryDate < comparisonDate;
    }

    //Discount limit
    static readonly MAX_DISCOUNT_PERCENTAGE = 50;

    MaxDiscountPercentage(amount: number): number {
        if (amount < 0 || amount > InventoryItem.MAX_DISCOUNT_PERCENTAGE) {
        throw new Error("Discount must be between 0 and 50%");
        }

        return this.unitPrice * (amount / 100);
    }


    // Inventory Summary
    getMedInventorySummary(): string {
        return 'Medicine name: ' + this.medicineName +
            ', unitPrice: ' + this.unitPrice +
            ', quantity: ' + this.quantity +
            ', expiryDate: ' + this._expiryDate;
    }
}


const inventoryItem1 = new InventoryItem("Aspirin", 40, 10, new Date("2028-12-31"));

inventoryItem1.addStock(5);
inventoryItem1.removeStock(4);
inventoryItem1.removeStock(11);
inventoryItem1.removeStock(1);
inventoryItem1.addStock(0);
inventoryItem1.addStock(-3);


console.log(inventoryItem1.quantity);
console.log(inventoryItem1.getMedInventorySummary());
console.log(inventoryItem1.isExpired(new Date("2026-12-7")));
console.log(inventoryItem2.isExpired(new Date("2026-12-7")));

//For each operation below, decide whether it should be a getter, setter, or regular method. Explain your choice:

//Read the current stock quantity ====> getter,
//Change the medicine price ====> setter,
//Remove 3 units from stock ====> regular method,
//Calculate the total inventory value ====> regular method,
//Check whether a batch is expired on a supplied date ====> regular method, 


