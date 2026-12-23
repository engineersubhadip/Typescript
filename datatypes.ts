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

// Any
let testValue: any;
testValue = 100;
testValue = true;
testValue = 'hello';
testValue = 200;
testValue += 'Debug';

console.log(testValue); // 200Debug
console.log(typeof testValue); // string
