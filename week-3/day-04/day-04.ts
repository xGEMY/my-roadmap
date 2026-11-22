interface Medicine {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

let medicine1: Medicine = {
    id: 1,
    name: "augmentin",
    price: 210,
    quantity: 40,
}

interface Medicine {
    manufacturer?: string;
}

let medicine2: Medicine = {
    id: 2,
    name: "paracetamol",
    price: 50,
    quantity: 120,
    manufacturer: "pharco",
}

let medicine3: Medicine = {
    id: 3,
    name: "warfarin",
    price: 30,
    quantity: 90,
}

interface Supplier {
    name: string;
    phoneNumber: number;
}


let medicine4: Medicine = {
    id: 4,
    name: "ibuprofen",
    price: 50,
    quantity: 110,
}

function getTotalStockValue(medicine: Medicine): number {
    return medicine.price * medicine.quantity;
}

console.log(getTotalStockValue(medicine1));
console.log(getTotalStockValue(medicine2));
console.log(getTotalStockValue(medicine3));
console.log(getTotalStockValue(medicine4));


/* DetailedMedicine*/

interface DetailedMedicine extends Medicine {
    category: string;
}

let medicine5: DetailedMedicine = {
    id: 5,
    name: "ceftriaxone",   
    price: 170,
    quantity: 60,
    category: "antibiotic"
}

type AuditInfo = {
    createdAt: Date;
    updatedAt: Date;
};

type AuditedMedicine = DetailedMedicine & AuditInfo;

let medicine6: AuditedMedicine = {
    id: 6,
    name: "meropenem",   
    price: 450,
    quantity: 37,
    category: "antibiotic",
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-06-01')

      
 /*-------------*/

interface MedicineId {
    id?: number;
    name?: string;
}

    //function processValue(value: string | number): void {
       // if (typeof value === "string") {
       //     console.log(value.toUpperCase());
       // } else if (typeof value === "number") {
     //       console.log(value + "$ EGP");
     //   }
    //}

//processValue("augmentin"); // AUGMENTIN
//processValue(210);        // 210$ EGP


type MedicineResult =
    | { success: true; data: Medicine }
    | { success: false; error: string };

    interface Medicine {
    id: number;
    name: string;
    price: number;
    quantity: number;
    manufacturer?: string;
}


function processValue(value: string | number): MedicineResult {
    if (typeof value === "number") {
        return {
            success: false,
            error: "Numbers are not accepted",
        };
    }

    if (typeof value === "string") {
        let medicine: Medicine = {
            id: 1,
            name: value,
            price: 50,
            quantity: 100,
        };

        return {
            success: true,
            data: medicine,
        };
    }

    return {
        success: false,
        error: "Invalid input",
    };
}

let result = processValue(100);

//let result = processValue("Augmentin");
if (result.success) {
    console.log(result.data.name);
} else {
    console.log(result.error);
}

function typeSpecific (value: string | number | boolean): string {
    if (typeof value === "string") {
        return `The medicine is: ${value.toUpperCase()}`;
    }

    if (typeof value === "number") {
        return `The price is: ${value.toFixed(2)} EGP`;
    }

    if (typeof value === "boolean") {
        return `The medicine is: ${value ? "Available" : "Not Available"}`;
    }

    return "wrong input";
}
console.log(typeSpecific("paracetamol"));
console.log(typeSpecific(50));
console.log(typeSpecific(true));
console.log(typeSpecific(false));

/*------------------*/

Enum MedicineCategory {
    Tablets = "Tablets",
    Capsules = "Capsules",
    Syrups = "Syrups",
    Injections = "Injections"
}

interface Medicine {
    id: number;
    name: string;
    price: number;
    quantity: number;
    manufacturer?: string;
    medicineCategory?: MedicineCategory;
    createdAt?: Date;
    updatedAt?: Date;
}

interface Supplier {
    name: string;
    phoneNumber: string;
    address?: string;
}

interface SupplierMedicine extends Medicine {
    supplier: Supplier;
}

let medicines: Medicine[] = [
    {
        id: 1,
        name: "Paracetamol",
        price: 50,
        quantity: 120,
        manufacturer: "Pharco",
        medicineCategory: MedicineCategory.Tablets
    },
    {
        id: 2,
        name: "Augmentin",
        price: 210,
        quantity: 40,
        manufacturer: "GSK",
        medicineCategory: MedicineCategory.Tablets
    },
    {
        id: 3,
        name: "Warfarin",
        price: 30,
        quantity: 0,
        medicineCategory: MedicineCategory.Tablets
    },
];

let medicineSupplier: SupplierMedicine = {
    id: 4,
    name: "Panadol",
    price: 50,
    quantity: 100,
    manufacturer: "GSK",
    medicineCategory: MedicineCategory.Tablets,

    supplier: {
        name: "Nile Company",
        phoneNumber: "01012345678",
        address: "Cairo, Egypt"
    }
};

medicines.push(medicineSupplier); // ai helped me in this to add totalStockValue within the function

function medicineStatus(value: string | number, medicines: Medicine[]): string {
    let medicine = medicines.find(med =>
        typeof value === "number"
            ? med.id === value
            : med.name.toLowerCase() === value.toLowerCase()
    );

    if (!medicine) {
        return "Medicine is not founded";
    }

    let totalStockValue = medicines.reduce(
        (total, med) => total + (med.price * med.quantity),
        0
    );

    if (medicine.quantity > 10) {
        return `${medicine.name} | ID: ${medicine.id} | price: ${medicine.price.toFixed(2)} EGP | Quantity: ${medicine.quantity} | is in stock | Total Stock Value: ${totalStockValue.toFixed(2)} EGP`;
    }

    if (medicine.quantity > 0) {
        return `${medicine.name} | ID: ${medicine.id} | price: ${medicine.price.toFixed(2)} EGP | Quantity: ${medicine.quantity} | low on stock | Total Stock Value: ${totalStockValue.toFixed(2)} EGP`;
    }

    return `${medicine.name} | ID: ${medicine.id} | price: ${medicine.price.toFixed(2)} EGP | Quantity: ${medicine.quantity} | out of stock | Total Stock Value: ${totalStockValue.toFixed(2)} EGP`;
}

console.log(medicineStatus("Paracetamol", medicines));
console.log(medicineStatus(2, medicines));
console.log(medicineStatus("Warfarin", medicines));
console.log(medicineStatus("Panadol", medicines));
console.log(medicineStatus(10, medicines));


