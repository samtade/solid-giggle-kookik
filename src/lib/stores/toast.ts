import { writable } from 'svelte/store';

export const toast = writable<string | null>(null);

export function showToast(message: string, duration = 2500) {
	toast.set(message);
	setTimeout(() => toast.set(null), duration);
}
