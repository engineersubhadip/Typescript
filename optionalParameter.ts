// Optional parameter : using ?
// Optional parameter is always going to be the last parameter in func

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

function runFramework(env: string, headless?: boolean): void {
	if (headless) {
		console.log(`Running scripts in headless mode for env : ${env}`);
	} else {
		console.log(`Running scripts in headed mode for env : ${env}`);
	}
}

runFramework('QA', true);

function search(
	name: string,
	color: string,
	price?: number,
	seller?: string,
): void {
	if (price && seller) {
		console.log(
			`Performing search via name : ${name}, color : ${color}, price : ${price} and seller : ${seller}`,
		);
	} else {
		console.log(`Performing search via name : ${name} and color : ${color}`);
	}
}

search('tv', 'black', 10000, 'Khosla electronics');
/*
Performing search via name : tv, color : black, price : 10000 and seller : Khosla electronics
*/
search('tv', 'black');
/*
Performing search via name : tv and color : black
*/
