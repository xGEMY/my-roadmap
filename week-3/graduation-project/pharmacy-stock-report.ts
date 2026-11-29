
interface Medicine {
    id: number;
    name: string;
    price: number;
    quantity: number;
    category: MedicineCategory;
}

enum MedicineCategory { 
    PainRelief = "Pain Relief",
    Antibiotic = "Antibiotic",
    Diabetes = "Diabetes",
    BloodPressure = "Blood Pressure",
    Other = "Other"
}

type StockStatus = "in-stock" | "low-stock" | "out-of-stock"; 


const medicines: Medicine []= [
    { id: 1, name: "Panadol", price: 50, quantity: 10, category: MedicineCategory.PainRelief  },
    { id: 2, name: "Augmentin", price: 120, quantity: 5, category: MedicineCategory.Antibiotic},
    { id: 3, name: "Cataflam", price: 80, quantity: 0, category: MedicineCategory.PainRelief },
    { id: 4, name: "Brufen", price: 60, quantity: 20, category: MedicineCategory.PainRelief },
    { id: 5, name: "Vitamin C", price: 35, quantity: 3, category: MedicineCategory.Other}
];


interface InventoryReport {
    totalMedicines: number;
    totalUnits: number;
    totalValue: number;
    medicinesOutOfStock: string[];
}


function getStockStatus(medicine:Medicine): StockStatus {
if (medicine.quantity === 0) 
    return "out-of-stock";
if (medicine.quantity <= 5)
    return "low-stock";
return "in-stock"
}


function getTotalUnits(medicines: Medicine[]): number {
    return medicines.reduce((total, medicine) => total + medicine.quantity,0);
}


function getTotalInventoryValue(medicines: Medicine[]): number {
    return medicines.reduce((total, medicine) => total + medicine.price * medicine.quantity,0);
}

function getAvailableMedicines(medicines: Medicine[]): Medicine[] {
    return medicines.filter(medicine => medicine.quantity > 0);
}

function getLowStockMedicines(medicines: Medicine[],threshold: number): Medicine[] {
    return medicines.filter(medicine => medicine.quantity > 0 && medicine.quantity <= threshold); //
}

console.log(getLowStockMedicines(medicines, 5));

function findMedicine(medicines: Medicine[], identifier: string | number): string {
    const medicine = medicines.find(med =>
        typeof identifier === "number"
            ? med.id === identifier
            : med.name.toLowerCase() === identifier.toLowerCase()
    );

    if (!medicine) {
        return "Medicine not found";
    }

    const status = getStockStatus(medicine);
    const medicineValue = medicine.price * medicine.quantity;

    return `${medicine.name} | ID: ${medicine.id} | Price: ${medicine.price.toFixed(2)} EGP | Quantity: ${medicine.quantity} | Status: ${status} | Total Stock Value: ${medicineValue.toFixed(2)} EGP`;
}

console.log(findMedicine( medicines, "Panadol"));
console.log(findMedicine(medicines, 2));
console.log(findMedicine(medicines, "Warfarin"));
console.log(findMedicine(medicines, "Vitamin C"));
console.log(findMedicine(medicines, 10));


function createInventoryReport(medicines: Medicine[]): InventoryReport {
    return {
        totalMedicines: medicines.length,
        totalUnits: getTotalUnits(medicines),
        totalValue: getTotalInventoryValue(medicines),
        medicinesOutOfStock: medicines.filter(medicine => getStockStatus(medicine) === "out-of-stock").map(medicine => medicine.name)
    };
}

