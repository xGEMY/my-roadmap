class Medicine {
    id: number;
    name: string;
    price: number;

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }

    getDisplayName(): string {
        return `${this.name} - $${this.price.toFixed(2)} EGP`;
    }
}

const medicine1 = new Medicine(1, "Aspirin", 40);
const medicine2 = new Medicine(2, "Ibuprofen", 50.5);

console.log(medicine1.getDisplayName());
console.log(medicine2.getDisplayName());


class InventoryItem {
    quantity: number;

    constructor(quantity: number) {
        this.quantity = quantity;
    }
}

class Account {
    public username: string;
    private password: string;
    protected email: string;

    constructor(username: string, password: string, email: string) {
        this.username = username;
        this.password = password;
        this.email = email;
    }
}

const account = new Account("GEMY", "secret123", "GEMY@gmail.com");
console.log(account.username);
console.log(account.password); 
console.log(account.email); 

class readonlyID {
    readonly id: number;

    constructor(id: number) {
        this.id = id;
}
}
const readonlyMedicine = new readonlyID(1);
readonlyMedicine.id = 2; 

/*----------------------------------------*/


class patient {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getPatientSummary(): string {
        return 'patient name: ' + this.name + ', age :' + this.age;
    }
}

const patient1 = new patient("hamada", 59);
console.log(patient1.getPatientSummary());
console.log(patient1.name);

class Supplier {
    name: string;
    phoneNumber: string;

    constructor(name: string, phoneNumber: string) {
        this.name = name;
        this.phoneNumber = phoneNumber;
    }
    getSupplierContact(): string {
        return 'supplier: ' + this.name + ', phone: ' + this.phoneNumber;
    }
}

const supplier1 = new Supplier("hassan", "01234567890");
console.log(supplier1.getSupplierContact());

class MedicineInventoryItem {
    medicineName: string;
    unitPrice: number;
    quantity: number;

    constructor(medicineName: string, unitPrice: number, quantity: number) {
        this.medicineName = medicineName;
        this.unitPrice = unitPrice;
        this.quantity = quantity;
    }

    getMedInventorySummary(): string {
        return ' medicine name: ' + this.medicineName + ', unitPrice: ' + this.unitPrice + ', quantity:' + this.quantity;
    }
}

const inventoryItem1 = new MedicineInventoryItem("Aspirin", 40, 100);
console.log(inventoryItem1.getMedInventorySummary());

/*--------------------------*/

class Order {
    items: MedicineInventoryItem[];

    constructor(items: MedicineInventoryItem[]){
        this.items = items;
    }
    
    calculateTotalAmount(): number {
        let total = 0;
        for (const item of this.items) {
            total += item.unitPrice * item.quantity;
        }
        return total;
    }
}


const order1 = new Order([inventoryItem1, inventoryItem2, inventoryItem3]);
console.log(order1.calculateTotalAmount());



class Order2 {
    constructor(
        public items: MedicineInventoryItem[]
    ) {}
    
    calculateTotalAmount2(): number {
        let total = 0;
        for (const item of this.items) {
            total += item.unitPrice * item.quantity;
        }
        return total;
    }
}

const order2 = new Order2([inventoryItem2, inventoryItem3, inventoryItem5]);
console.log(order2.calculateTotalAmount2());


//A medicine record =====> plain object/interface
//An inventory item whose quantity can change ========> Class
//A function that calculates VAT ========> standalone function
//A pharmacy branch with its own inventory =======> Class

/*--------------------------*/


class PharmacyInventoryItem {
    constructor(
        public readonly medicineID: number,
        public readonly medicineName: string,
        private unitPrice: number,
        private quantity: number
    ) {
        if (unitPrice <= 0) {
            throw new Error("Invalid price: Price must be greater than zero");
        }

        if (quantity < 0) {
            throw new Error("Invalid quantity: Quantity cannot be negative");
        }
    }

    quantityStatus(): string {
        if (this.quantity === 0) {
            return `${this.medicineName} is out of stock`;
        }

        if (this.quantity < 10) {
            return `${this.medicineName} is low in stock (only ${this.quantity} left)`;
        }

        return `${this.medicineName} is in stock (quantity: ${this.quantity})`;
    }

    calculateTotalValue(): number {
        return this.unitPrice * this.quantity;
    }

    getStockSummary(): string {
        return `
        Medicine: ${this.medicineName}
        Quantity: ${this.quantity}
        Unit Price: $${this.unitPrice.toFixed(2)}
        Total Value: $${this.calculateTotalValue().toFixed(2)}
        Stock Status: ${this.quantityStatus()}
        `;
    }
}

const pharmacyItem1 = new PharmacyInventoryItem(1, "Aspirin", 40, 100);

console.log(pharmacyItem1.getStockSummary());


