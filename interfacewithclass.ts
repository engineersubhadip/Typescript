interface WHO {
	screeningTest(): void;
}

interface USMedical extends WHO {
	readonly minFee: number;
	physio(): void;
	cardio(): void;
	emergency(): void;
}

interface UKMedical extends WHO {
	ent(): void;
	oncology(): void;
	emergency(): void;
}

interface IndianMedical extends WHO {
	dental(): void;
	pedia(): void;
	emergency(): void;
}

class FortisHospital implements USMedical, UKMedical, IndianMedical {
	minFee: number = 10;
	// Common method
	screeningTest(): void {
		console.log('screening test department of Fortis');
	}
	// Common method
	emergency(): void {
		console.log('emergency department of Fortis');
	}
	public physio(): void {
		console.log('physio department of Fortis');
	}
	public cardio(): void {
		console.log('cardio department of Fortis');
	}
	public ent(): void {
		console.log('ent department of Fortis');
	}
	public oncology(): void {
		console.log('oncology department of Fortis');
	}
	public dental(): void {
		console.log('dental department of Fortis');
	}
	public pedia(): void {
		console.log('pedia department of Fortis');
	}
	// Own individual method
	public gastro(): void {
		console.log('gastro department of Fortis');
	}
}

const fortisHosp: FortisHospital = new FortisHospital();
fortisHosp.gastro();
console.log(fortisHosp.minFee);

// Top casting is allowed in Interface
// Parent object/interface ref = Store object of Child Class / Class which implements an interface

const uk: UKMedical = new FortisHospital();
uk.oncology();
uk.ent();
uk.emergency();
