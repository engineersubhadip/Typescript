// Primitive data types :

// let var: type = value
let val: number = 10;
console.log(val);
console.log(typeof val);

let username: string = 'Subhadip';
console.log(username);
console.log(typeof username);

username += 10;

console.log(username);

let isActive: boolean = true;
console.log(isActive);
console.log(typeof isActive);

let user = null;
let x = undefined;

// Big-int
let distance: bigint = 100n;

distance += 12n;

console.log(distance);

// Any [We can also use unknown {Latest : Both are same, but better use unknown}]
let testValue: any;
console.log(typeof testValue); // undefined

testValue = 100;
testValue = true;
testValue = 'hello';
testValue = 200;
testValue += 'Debug';

console.log(testValue); // 200Debug
console.log(typeof testValue); // string

// void : Used in functions [signifying no return type]

function greetUser(userName: string): void {
	console.log(`${userName}, welcome to Ubisoft !`);
}

greetUser('Subhadip');

// never : used to throw exceptions

function throwElementException(locator: string): never {
	throw new Error(locator + ' is not found');
}

// throwElementException('loginBtn');

function throwEnvException(env: string): never {
	throw new Error('Invalid env ' + env);
}

// throwEnvException('dev');

// union types

let id: number | string; // If we want to store boolean then | boolean like this ....

id = 12;
id = 'DasUat';
// id = false; Since we can store only number or string, boolean will throw compilation error.

console.log(id);
console.log(typeof id);

// Arrays
// Array of numbers
let marks: number[] = [10, 20, 30];
console.log(marks);
console.log(typeof marks);

// Array might contain string or numbers or both : Dynamic Array
let list: (string | number)[] = [12, '13'];
console.log(list);
console.log(typeof list);

// Tuple : Fixed length array with specific types : Static Array
let myUser: [string, number] = ['somika', 34.44];
console.log(myUser);
console.log(myUser.length); // 2

let person: [string, string, number, boolean] = [
	'somika',
	'singh',
	34.44,
	false,
];

console.log(person);
console.log(typeof person); // object

// object
// 1. Create custom type for my newUser obj : Using Type alias
type userType = {
	name: string;
	readonly salary: number; // Someone cannot manipulate value of salary [Update or delete]
	isActive: boolean;
	city: string;
};

let newUser: userType = {
	city: 'Bangalore',
	name: 'somika',
	salary: 34.44,
	isActive: false,
};

newUser.city = 'Vadodara';

console.log(newUser);

// newUser.salary = 35.2; // Cannot do this, since salary is read only

// We can create our own custom types for normal variables as well

type orderIDType = string | number;

let orderID: orderIDType = 12;
orderID = '123';

function greetNewUser(userName: string): void {
	console.log(`Hello ${userName}, welcome to the family....`);
	return;
}

greetNewUser('Somika');
