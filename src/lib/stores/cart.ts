import { writable, get } from 'svelte/store';

export interface CartItem {
	branchId: number;
	packageId: number;
	packageName: string;
	branchName: string;
	price: number;
	quantity: number;
	image: string;
}

export interface Cart {
	id: string;
	items: CartItem[];
	createdAt: string;
}

function generateCartId(): string {
	return 'cart-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function createCartStore() {
	const stored = typeof localStorage !== 'undefined'
		? localStorage.getItem('princ_cart')
		: null;
	const initial: Cart | null = stored ? JSON.parse(stored) : null;

	const { subscribe, set, update } = writable<Cart | null>(initial);

	function save(cart: Cart | null) {
		if (typeof localStorage !== 'undefined') {
			if (cart) {
				localStorage.setItem('princ_cart', JSON.stringify(cart));
			} else {
				localStorage.removeItem('princ_cart');
			}
		}
	}

	return {
		subscribe,
		addItem: (item: Omit<CartItem, 'quantity'>, quantity: number = 1) => update(cart => {
			if (!cart) {
				cart = { id: generateCartId(), items: [], createdAt: new Date().toISOString() };
			}

			const existingIndex = cart.items.findIndex(
				i => i.branchId === item.branchId && i.packageId === item.packageId
			);

			if (existingIndex >= 0) {
				cart.items[existingIndex].quantity += quantity;
			} else {
				cart.items.push({ ...item, quantity });
			}

			save(cart);
			return cart;
		}),
		updateQuantity: (branchId: number, packageId: number, quantity: number) => update(cart => {
			if (!cart) return cart;

			const item = cart.items.find(i => i.branchId === branchId && i.packageId === packageId);
			if (item) {
				if (quantity <= 0) {
					cart.items = cart.items.filter(i => !(i.branchId === branchId && i.packageId === packageId));
				} else {
					item.quantity = quantity;
				}
			}

			if (cart.items.length === 0) {
				save(null);
				return null;
			}

			save(cart);
			return cart;
		}),
		removeItem: (branchId: number, packageId: number) => update(cart => {
			if (!cart) return cart;

			cart.items = cart.items.filter(i => !(i.branchId === branchId && i.packageId === packageId));

			if (cart.items.length === 0) {
				save(null);
				return null;
			}

			save(cart);
			return cart;
		}),
		clear: () => {
			set(null);
			save(null);
		},
		getTotal: () => {
			const cart = get({ subscribe });
			if (!cart) return 0;
			return cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
		},
		getItemCount: () => {
			const cart = get({ subscribe });
			if (!cart) return 0;
			return cart.items.reduce((sum, item) => sum + item.quantity, 0);
		}
	};
}

export const cart = createCartStore();
