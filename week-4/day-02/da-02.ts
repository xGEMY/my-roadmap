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
