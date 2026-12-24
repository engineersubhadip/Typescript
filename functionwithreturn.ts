function launchBrowser(name: string): boolean {
	switch (name.toLowerCase().trim()) {
		case 'chrome':
			console.log('Chrome launched');
			return true;
		case 'firefox':
			console.log('Firefox launched');
			return true;
		default:
			console.log('Invalid browser name');
			return false;
	}
}

const isLaunched: boolean = launchBrowser('Chrome');
console.log(isLaunched);

// Promise based function
// We should only mention the return type of resolved promise and not rejected promise [since it will be handled by the catch block]

function getNumber(): Promise<number> {
	const target = 5;
	if (target % 2 === 0) {
		return Promise.resolve(100);
	} else {
		return Promise.reject('Odd Number');
	}
}

getNumber()
	.then((val: number) => {
		console.log('Promise resolved');
		console.log('Value is ', val);
	})
	.catch((error: string) => {
		console.log(error);
	});

const getUserData = (username: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		console.log('We are downloading the userdetails for user: ', username);
		setTimeout(() => {
			console.log('Download complete');
			resolve('User is active but, currently on furlough.');
		}, 5000);
	});
};

getUserData('DasSdd').then((val: string) => {
	console.log('Promise resolved');
	console.log('Details :- ', val);
});

type userType = { name: string; age: number };

const captureUserDetails = (username: string): Promise<userType> => {
	return new Promise((resolve, reject) => {
		console.log('We are currently fetching user details');
		setTimeout(() => {
			console.log('User details fetched successfully');
			let user: userType = {
				name: 'Somika',
				age: 28,
			};
			resolve(user);
		}, 5000);
	});
};

// Via Promise chaining....

// captureUserDetails('Somak').then((val: userType) => {
// 	console.log('Promise resolved');
// 	console.log(val);
// });

// Async Await

async function captureUserDetailsInfo(): Promise<undefined> {
	try {
		const userData: userType = await captureUserDetails('Somak');
		console.log(userData);
	} catch (error: any) {
		console.log(error);
	} finally {
		console.log('Cleaning up resources....');
	}
}

captureUserDetailsInfo();
