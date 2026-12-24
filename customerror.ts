import { BROWSER } from './enumTest';

class BrowserError extends Error {
	constructor(message: string) {
		super(message);
	}
}

// let browserName: string = BROWSER.CHROME;
let browserName: string = 'IE';

switch (browserName) {
	case 'chrome':
		console.log('Launch the Chrome browser');
		break;
	default:
		throw new BrowserError('Please provide valid browser :' + browserName);
}

console.log('enter the app url');
