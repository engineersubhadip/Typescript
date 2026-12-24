// Optional parameter : using ?

function greetUser(name: string, age?: number): void {
	console.log(`Hello ${name}, welcome to the typescript family....`);
	console.log(`${name} is ${age} years old`);
}

greetUser('Somika');
/*
Hello Somika, welcome to the typescript family....
Somika is undefined years old
*/

greetUser('Somika', 28);
/*
Hello Somika, welcome to the typescript family....
Somika is 28 years old
*/
