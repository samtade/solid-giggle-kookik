import { writable, get } from 'svelte/store';

export interface Package {
	id: number;
	name: string;
	category: string;
	categoryName: string;
	price: number;
	originalPrice: number;
	discount: number;
	image: string;
	description: string;
	items: string[];
	conditions: string[];
}

export interface Branch {
	id: number;
	name: string;
	address: string;
	phone: string;
	image: string;
	region: string;
	lat: number;
	lng: number;
	googleMapsUrl: string;
	openHours: string;
	packages: Package[];
}

export interface MyPackage {
	id: number;
	packageId: number;
	branchId: number;
	packageName: string;
	branchName: string;
	price: number;
	code: string;
	purchaseDate: string;
	validUntil: string;
}

// Store for branches data
const branchesStore = writable<Branch[]>([]);
export const branches = { subscribe: branchesStore.subscribe };

// Loading state
export const isLoading = writable(true);
export const loadError = writable<string | null>(null);

// Load data from static JSON
export async function loadData(): Promise<void> {
	try {
		isLoading.set(true);
		loadError.set(null);
		const response = await fetch('/data.json');
		if (!response.ok) {
			throw new Error(`Failed to load data: ${response.status}`);
		}
		const data = await response.json();
		branchesStore.set(data.branches);
	} catch (error) {
		loadError.set(error instanceof Error ? error.message : 'Unknown error');
		console.error('Failed to load branches data:', error);
	} finally {
		isLoading.set(false);
	}
}

export function getBranch(id: number): Branch | undefined {
	return get(branchesStore).find(b => b.id === id);
}

export function getPackage(branchId: number, packageId: number): Package | undefined {
	const branch = getBranch(branchId);
	return branch?.packages.find(p => p.id === packageId);
}

export function getPackagesByBranch(branchId: number, category?: string): Package[] {
	const branch = getBranch(branchId);
	if (!branch) return [];

	if (!category || category === 'all') {
		return branch.packages;
	}
	return branch.packages.filter(p => p.category === category);
}
