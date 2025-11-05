
// Defining the class logic
class Vehicle {
  constructor(type, make, model, year, mileage = 0) {
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
  }
    drive(distance) {
        this.mileage += distance;
    }
    getDetails() {
        return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} miles`;
    }
}

// Creating vehicles
const car = new Vehicle('Car', 'Honda', 'Fit', 2013, 100000);
const truck = new Vehicle('Truck', 'Ford', 'F-150', 2018, 150000);
const motorcycle = new Vehicle('Motorcycle', 'Suzuki', 'Katana', 1982, 25000);

// Simulating trips
car.drive(150);
truck.drive(300);
motorcycle.drive(75);

// Displaying vehicle details
console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());

