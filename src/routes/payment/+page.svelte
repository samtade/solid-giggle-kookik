<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import Header from '$lib/components/Header.svelte';
	import { cart } from '$lib/stores/cart';
	import { myPackages, generateRedemptionCode, getValidUntilDate } from '$lib/stores/myPackages';

	let cartId = $derived($page.url.searchParams.get('cartId'));
	let currentCart = $derived($cart);
	let isValidCart = $derived(currentCart && currentCart.id === cartId);
	let total = $derived(currentCart ? currentCart.items.reduce((sum, item) => sum + item.price * item.quantity, 0) : 0);

	let isProcessing = $state(false);
	let selectedPayment = $state('credit');

	function processPayment() {
		if (!currentCart || !isValidCart) return;

		isProcessing = true;

		setTimeout(() => {
			const newPackages = [];
			for (const item of currentCart.items) {
				for (let i = 0; i < item.quantity; i++) {
					newPackages.push({
						id: Date.now() + Math.random(),
						packageId: item.packageId,
						branchId: item.branchId,
						packageName: item.packageName,
						branchName: item.branchName,
						price: item.price,
						code: generateRedemptionCode(),
						purchaseDate: new Date().toISOString(),
						validUntil: getValidUntilDate()
					});
				}
			}
			myPackages.addMultiple(newPackages);
			cart.clear();
			goto('/payment-success');
		}, 1500);
	}
</script>

<svelte:head>
	<title>ชำระเงิน - Princ Hospital</title>
</svelte:head>

{#if isValidCart && currentCart}
	<div class="page">
		<Header title="ชำระเงิน" backHref="/" />

		<div class="content">
			<div class="payment-section">
				<h3 class="section-title">สรุปคำสั่งซื้อ</h3>
				<div class="order-items">
					{#each currentCart.items as item}
						<div class="order-item">
							<div>
								<div class="order-item-name">{item.packageName}</div>
								<div class="order-item-qty">x{item.quantity} • {item.branchName}</div>
							</div>
							<div class="order-item-price">฿{(item.price * item.quantity).toLocaleString()}</div>
						</div>
					{/each}
				</div>
				<div class="order-total">
					<span>ยอดชำระทั้งหมด</span>
					<span class="total-amount">฿{total.toLocaleString()}</span>
				</div>
			</div>

			<div class="payment-section" style="margin-bottom: 100px;">
				<h3 class="section-title">วิธีการชำระเงิน</h3>
				<div class="payment-methods">
					<label class="payment-method">
						<input type="radio" name="payment" value="credit" bind:group={selectedPayment}>
						<div class="method-content">
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
								<line x1="1" y1="10" x2="23" y2="10"></line>
							</svg>
							<span>บัตรเครดิต/เดบิต</span>
						</div>
						<span class="check-mark">✓</span>
					</label>
					<label class="payment-method">
						<input type="radio" name="payment" value="promptpay" bind:group={selectedPayment}>
						<div class="method-content">
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<rect x="3" y="3" width="18" height="18" rx="2"></rect>
								<path d="M7 7h.01M7 12h.01M7 17h.01M12 7h.01M12 12h.01M12 17h.01M17 7h.01M17 12h.01M17 17h.01"></path>
							</svg>
							<span>พร้อมเพย์ QR</span>
						</div>
						<span class="check-mark">✓</span>
					</label>
				</div>
			</div>
		</div>

		<div class="bottom-action">
			<button class="checkout-btn" onclick={processPayment} disabled={isProcessing}>
				{isProcessing ? 'กำลังดำเนินการ...' : 'ชำระเงิน'}
			</button>
		</div>
	</div>
{:else}
	<div class="page">
		<Header backHref="/" title="เกิดข้อผิดพลาด" />
		<div class="content">
			<p>ไม่พบข้อมูลตะกร้าสินค้า</p>
		</div>
	</div>
{/if}
