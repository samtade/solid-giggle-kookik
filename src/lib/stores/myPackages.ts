import { writable } from 'svelte/store';
import type { MyPackage } from './data';

function createMyPackagesStore() {
	const stored = typeof localStorage !== 'undefined'
		? localStorage.getItem('princ_my_packages')
		: null;
	const initial: MyPackage[] = stored ? JSON.parse(stored) : [];

	const { subscribe, set, update } = writable<MyPackage[]>(initial);

	return {
		subscribe,
		add: (pkg: MyPackage) => update(packages => {
			const updated = [...packages, pkg];
			if (typeof localStorage !== 'undefined') {
				localStorage.setItem('princ_my_packages', JSON.stringify(updated));
			}
			return updated;
		}),
		addMultiple: (pkgs: MyPackage[]) => update(packages => {
			const updated = [...packages, ...pkgs];
			if (typeof localStorage !== 'undefined') {
				localStorage.setItem('princ_my_packages', JSON.stringify(updated));
			}
			return updated;
		}),
		clear: () => {
			set([]);
			if (typeof localStorage !== 'undefined') {
				localStorage.removeItem('princ_my_packages');
			}
		}
	};
}

export const myPackages = createMyPackagesStore();

export function generateRedemptionCode(): string {
	const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
	let code = 'PKG-';
	for (let i = 0; i < 5; i++) {
		code += chars.charAt(Math.floor(Math.random() * chars.length));
	}
	code += '-';
	for (let i = 0; i < 5; i++) {
		code += chars.charAt(Math.floor(Math.random() * chars.length));
	}
	return code;
}

export function getValidUntilDate(): string {
	const date = new Date();
	date.setFullYear(date.getFullYear() + 1);
	return date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
}
