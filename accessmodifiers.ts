class User {
	public testing(): void {
		console.log('testing method');
	}
	private coding(): void {
		console.log('coding method');
	}
	public doCoding(): void {
		this.coding();
	}
	protected management(): void {
		console.log('management method');
	}
}

class Employee extends User {
	public working(): void {
		this.testing();
		this.management();
	}
}

// Outside of the class
// const user1: User = new User();
// user1.testing();

const emp1: Employee = new Employee();
emp1.working();
emp1.testing();
emp1.doCoding();
