// Interface :-> Prototype of objects or classes
// Cannot create object of interface
// Only method declaration : No method body

// Interface of Objects : How exactly the object will look like [like propertise] / Define shape[blueprint] of the object
// 1 advantage of using interface to define object proto : We can define attributes and methods
// In Custom type, we can only define attributes for object

interface User {
	name: string;
	age: number;
	salary?: number;
	readonly companyName: string;
	greet(): void;
	calculateBonus(): number;
}

const user1: User = {
	name: 'Somika',
	age: 29,
	companyName: 'IBM',
	// salary: 10000,
	greet: function () {
		console.log(this.name + ' says hello !');
	},
	calculateBonus: function () {
		return this.salary ? this.salary + 100 : 1000;
	},
};

console.log(user1);
user1.greet();
const bonus: number = user1.calculateBonus();
console.log(bonus);

/*
// Approach 2 : We already know of [Using custom type]
type voterType = {
	name: string;
	age: number;
	pincode: number;
	isPermanent?: boolean;
};

const voter1: voterType = {
	name: 'Akansha',
	age: 21,
	pincode: 400043,
};

console.log(voter1);
*/
