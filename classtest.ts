// Inheritance

class Car {
	start(): void {
		console.log('Car is starting');
	}
	stop(): void {
		console.log('Car is stopping');
	}
	refuel(): void {
		console.log('Car is refuelling');
	}
}

class BMW extends Car {
	override start(): void {
		console.log('BMW starts..');
	}
	autoParking(): void {
		console.log('BMW is autoparking....');
	}
}

// const bmw: BMW = new BMW();
// bmw.autoParking();
// bmw.refuel();
// bmw.start();

// console.log('-------------');

// const car: Car = new Car();
// car.refuel();
// car.start();
// car.stop();

// Parent class  ref can store object of child class : Top/Up casting
// Parent ref can only access over-ridden and inherited methods
// Down-casting not allowed
const car1: Car = new BMW();
car1.start();
