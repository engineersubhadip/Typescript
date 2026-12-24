import { BROWSER, ENV } from './enumTest';

switch (BROWSER.CHROME) {
	case 'chrome':
		console.log('Running in chrome');
		break;
	default:
		console.log('Invalid browser');
}
