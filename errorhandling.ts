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

function parsing(): void {
	try {
		const result = JSON.parse('Hello World');
		console.log(result);
	} catch (error: any) {
		console.log('Error encountered : ', error);
	}
}

parsing();
console.log('Somika says hello !'); // This line will still execute, since we have used try-catch block
