// Error or exception : Both are same in JS and TS
// 1
// 2 : Some error comes up
// 3
// 4
// If we want to execute line 3 and 4 -> try / catch / finally
// If we want to terminate our program in line 2 -> throw keyword

function divide(a: number, b: number): number {
	if (b === 0) {
		throw new Error('Cannot be divided by 0');
	}
	return a / b;
}

const result1 = divide(4, 2);
console.log(result1);

// const result2 = divide(4, 0);
// console.log(result2);

// Parsing : json to JS obj

// 1. We can write try, without catch, only if we write finally
// 2. Multiple catch blocks are not allowed

function parsing(): void {
	try {
		// const result = JSON.parse('Hello World');
		const result = JSON.parse('{"name" : "Somika"}');
		console.log(result);
	} catch (error: any) {
		console.log('Error encountered : ', error);
	} finally {
		console.log('Close DB connection....');
	}
}

parsing();
console.log('Somika says hello !'); // This line will still execute, since we have used try-catch block

// never return type is used to denote that func is throwing error
function m1(): never {
	throw new Error('Some error');
}

m1();
