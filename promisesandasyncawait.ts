/* : Promises : Question 1
const weatherPromise: Promise<string> = new Promise((resolve, reject) => {
	console.log('Checking weather ....');
	const isSunny: boolean = true;
	if (isSunny) {
		resolve('Perfect weather for picnic');
	} else {
		reject('Better stay indoors');
	}
});

// Via Promise chaining
// weatherPromise
// 	.then((val: string) => {
// 		console.log('Promise resolved');
// 		console.log(val);
// 	})
// 	.catch((error: any) => {
// 		console.log('Promise rejected');
// 		console.log(error);
// 	});

// Async await

async function getWeatherData(): Promise<void> {
	try {
		const weatherData: string = await weatherPromise;
		console.log(weatherData);
	} catch (error: any) {
		console.log(error);
	} finally {
		console.log('Cleaning up resources...');
	}
}

getWeatherData();
*/

/* : Promises : Question 5
const addTenAfter1Sec = (num: number): Promise<number> => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve(num + 10);
		}, 1000);
	});
};

// Via Promise chain

addTenAfter1Sec(5)
	.then((val: number) => {
		console.log('Resolved the 1st promise with value ', val);
		return addTenAfter1Sec(val);
	})
	.then((val: number) => {
		console.log('Resolved the 2nd promise with value ', val);
		return addTenAfter1Sec(val);
	})
	.then((val: number) => {
		console.log('Resolved the final promise with value ', val);
	})
	.catch((error: any) => {
		console.log('Promise rejected ! ', error);
	})
	.finally(() => {
		console.log('Cleaning up resources ....');
	});

   // Via async await

async function keepAddingNumber(): Promise<void> {
	try {
		const firstCall = await addTenAfter1Sec(5);
		console.log('After 1st promise resolve, value : ', firstCall);

		const secondCall = await addTenAfter1Sec(firstCall);
		console.log('After 2nd promise resolve, value : ', secondCall);

		const thirdCall = await addTenAfter1Sec(secondCall);
		console.log('After 3rd promise resolve, value : ', thirdCall);
	} catch (error: any) {
		console.log('Encountered promise failure....', error);
	} finally {
		console.log('Cleaning up resources...');
	}
}

keepAddingNumber();
*/

/*
// Promise.all()

const promise1: Promise<string> = Promise.resolve('Data from api 1');
const promise2: Promise<string> = Promise.resolve('Data from api 2');
const promise3: Promise<string> = Promise.resolve('Data from api 3');

Promise.all([promise1, promise2, promise3]).then((val: string[]) => {
	console.log('All promises resolved');
	console.log(val);
});
*/

/*

// Promise.all() : Failure case
const promise1: Promise<string> = Promise.resolve('Data from api 1');
const promise2: Promise<string> = Promise.reject('API 2 failure');
const promise3: Promise<string> = Promise.resolve('Data from api 3');

// Promise.all([promise1, promise2, promise3])
// 	.then((val: string[]) => {
// 		console.log('All promises resolved');
// 		console.log(val);
// 	})
// 	.catch((error: any) => {
// 		console.log('Promise failure ', error);
// 	});

async function captureParallelAPICalls(): Promise<void> {
	try {
		const data = await Promise.all([promise1, promise2, promise3]);
		console.log(data);
	} catch (error: any) {
		console.log('API failure....', error);
	} finally {
		console.log('Cleaning up resources....');
	}
}

captureParallelAPICalls();

*/

/* : File operation
const readFile = (filename: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		console.log(`Reading data from file -> ${filename}`);
		setTimeout(() => {
			console.log('Data has been read');
			resolve('The new data center is going to be built in Wisconsin');
		}, 1000);
	});
};

const processFileContent = (filecontent: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		console.log('Processing file content');
		setTimeout(() => {
			resolve('Processed : ' + filecontent);
		}, 1000);
	});
};

const saveFile = (processedContent: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		console.log('Saving the file');
		setTimeout(() => {
			resolve('Saved : ' + processedContent);
		}, 1000);
	});
};

async function fileOperation(): Promise<void> {
	try {
		const fileContent = await readFile('data.txt');
		console.log('File content is : ' + fileContent);
		const processedContent = await processFileContent(fileContent);
		console.log(processedContent);
		const saveFileStatus = await saveFile(processedContent);
		console.log(saveFileStatus);
	} catch (error: any) {
		console.log('Operation failed ', error);
	} finally {
		console.log('Cleaning up resources...');
	}
}

fileOperation();
*/

/*
// Retry logic

function getRandomNumber(): number {
	return Math.floor(Math.random() * 10);
}

const unreliableAPI = (maxRetryCount: number) => {
	console.log('Attempt number ', maxRetryCount);

	if (maxRetryCount <= 0) {
		return Promise.reject('API is unstable to fetch data from....');
	}
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			const randNum = getRandomNumber();
			if (randNum % 2 === 0) {
				resolve('Data fetched !');
			} else {
				resolve(unreliableAPI(maxRetryCount - 1));
			}
		}, 3000);
	});
};

async function getAPIData(): Promise<void> {
	try {
		const data = await unreliableAPI(3);
		console.log(data);
	} catch (error: any) {
		console.log('Error encountered : ', error);
	} finally {
		console.log('Cleaning up resources....');
	}
}

getAPIData();
*/
// Async Await HW :-

/* : Homework 1
const generateRandomTemp = (): number => {
	return Math.floor(Math.random() * 10) + 30;
};
const fetchWeatherData = (location: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		console.log('Fetching weather details for ', location);
		setTimeout(() => {
			console.log('Weather details fetched !');
			const content = `${location} is currently at ${generateRandomTemp()}`;
			resolve(content);
		}, 5000);
	});
};

async function getWeatherInfo(location: string): Promise<void> {
	try {
		const weatherData: string = await fetchWeatherData(location);
		console.log(weatherData);
	} catch (error: any) {
		console.log(error);
	} finally {
		console.log('Cleaning up resources....');
	}
}

getWeatherInfo('Kochi');
*/

// Homework 2

const getUserId = (username: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		console.log('Fetching userid for :', username);
		setTimeout(() => {
			console.log('user id fetched');
			const content: string = username + '@092';
			resolve(content);
		}, 2000);
	});
};

const getUserProfileInfo = (userid: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		console.log('Fetching user profile info for :', userid);
		setTimeout(() => {
			console.log('Profile info fetched');
			const content: string = userid + 'is logged in yesterday';
			resolve(content);
		}, 3500);
	});
};

const getUserPosts = (userid: string): Promise<string[]> => {
	return new Promise((resolve, reject) => {
		console.log('Fetching user posts for :', userid);
		setTimeout(() => {
			console.log('Fetched user posts');
			const userPosts: string[] = ['Post1', 'Post2'];
			resolve(userPosts);
		}, 5000);
	});
};

async function getCompleteUserInfo(username: string): Promise<void> {
	try {
		const userid = await getUserId(username);
		console.log('User id : ', userid);
		const [profileInfo, profilePosts] = await Promise.all([
			getUserProfileInfo(userid),
			getUserPosts(userid),
		]);
		console.log(
			`User Profile Info : ${profileInfo} \n User Posts : ${profilePosts}`,
		);
	} catch (error: any) {
		console.log('error : ', error);
	} finally {
		console.log('Cleaning up resources...');
	}
}

getCompleteUserInfo('Dmbbk');
